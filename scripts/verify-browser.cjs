// Run against the PR build or, on an explicit post-release check, the published site.
const assert = require('node:assert/strict');
const {execFileSync} = require('node:child_process');
const {once} = require('node:events');
const fs = require('node:fs');
const path = require('node:path');
const {createServer} = require('http-server');
const {chromium} = require('playwright');
const {readWatchVideos} = require('../plugins/tutorial-media/watch-videos');
const {readCaptionCues} = require('../plugins/tutorial-media/captions');

const output = '.docusaurus/browser-checks';
const live = process.env.CHECK_PUBLISHED === 'true';

function selectVideos(routes) {
  const videos = readWatchVideos(process.cwd());
  if (routes.length) {
    return routes.map(route => {
      const video = videos.find(item => item.watchPath === route);
      assert(video, 'Unknown watch page ' + route);
      return video;
    });
  }

  // On a pull_request runner HEAD is the test merge and HEAD^ is its base.
  const diff = execFileSync('git', ['diff', '--name-only', '-z', '--diff-filter=ACMR', 'HEAD^', 'HEAD']);
  const files = new Set(diff.toString().split('\0'));
  const sources = new Set();
  for (const file of files) {
    if (!/^src\/data\/[^/]+-videos?\.json$/.test(file)) continue;
    const registry = JSON.parse(fs.readFileSync(file, 'utf8'));
    for (const item of registry.watchPath ? [registry] : Object.values(registry)) sources.add(item.source);
  }
  return videos.filter(video => sources.has(video.source) ||
    [video.source, video.poster, video.captions].some(asset => files.has('static' + asset)));
}

// /docs/foo.html and /docs/foo/llm.txt coexist. Serve the page before its directory.
function resolvePage(req, res) {
  const url = new URL(req.url, 'http://localhost');
  const file = url.pathname + '.html';
  if (fs.existsSync('build' + decodeURI(file))) req.url = file + url.search;
  res.emit('next');
}

async function checkRecording(page, origin, video, width) {
  const name = path.basename(video.watchPath) + '-' + width;
  const cues = readCaptionCues(fs.readFileSync('static' + video.captions, 'utf8'), video.captions);
  const ready = async () => {
    await page.waitForSelector('html[data-has-hydrated=true]');
    await page.evaluate(() => document.fonts.ready);
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1),
      'Horizontal overflow on ' + page.url());
  };

  await page.goto(origin + video.guidePath);
  await ready();
  const player = page.locator('article video').filter({has: page.locator('source[src="' + video.source + '"]')});
  await player.waitFor({state: 'visible'});
  await player.evaluate(el => el.scrollIntoView({block: 'center', behavior: 'instant'}));
  await player.evaluate(el => { el.textTracks[0].mode = 'showing'; });
  await page.waitForFunction(el => el.readyState >= 1 && el.textTracks[0].cues?.length, await player.elementHandle());
  assert(await player.evaluate(el => el.paused && el.controls && el.muted && !el.error && !el.loop),
    'Expected an initially paused player with reduced motion');
  assert.equal(await player.evaluate(el => el.textTracks[0].cues.length), cues.length);
  await player.evaluate(el => el.play());
  await page.waitForFunction(el => el.currentTime > 0.4, await player.elementHandle());
  await player.evaluate(el => el.pause());
  // Save a frame from each step at phone width so a reviewer can check caption overlap.
  for (const [index, cue] of cues.entries()) {
    if (width > 400 && index > 0) break;
    await player.evaluate((el, time) => { el.currentTime = time; }, (cue.start + cue.end) / 2);
    await page.waitForFunction(el => !el.seeking && el.textTracks[0].activeCues?.length,
      await player.elementHandle());
    await player.screenshot({path: output + '/' + name + '-step-' + (index + 1) + '.png'});
  }

  const link = page.locator('article a[href="' + video.watchPath + '"]:visible').first();
  await link.press('Enter');
  await page.waitForURL(origin + video.watchPath);
  // Client navigation changes the URL before React replaces the guide.
  const watchPage = page.locator('article[aria-labelledby="video-title"]');
  await watchPage.waitFor({state: 'visible'});
  await ready();
  const watch = watchPage.locator('video');
  assert.equal(await watch.locator('source').getAttribute('src'), video.source);
  await watch.scrollIntoViewIfNeeded();
  await watch.evaluate(el => el.play());
  await page.waitForFunction(el => el.currentTime > 0.4, await watch.elementHandle());
  await watch.evaluate(el => { el.currentTime = el.duration - 0.5; });
  await page.waitForFunction(el => el.ended && el.paused && !el.error, await watch.elementHandle());
  await watchPage.locator('details summary').click();
  assert.equal(await watchPage.locator('details li').count(), cues.length);
  // Client navigation can render spaces in the attribute where the URL uses %20.
  const guideLink = watchPage.getByRole('link', {name: video.guideLinkText || 'Read the full guide', exact: true});
  const destination = new URL(video.guidePath, origin).href;
  assert.equal(await guideLink.evaluate(link => link.href), destination);
  if (video.nextWatchPath) {
    const next = readWatchVideos(process.cwd()).find(item => item.watchPath === video.nextWatchPath);
    assert(next && next.source !== video.source, 'Expected a different recording for ' + video.nextWatchPath);
    const nextLink = watchPage.locator('a[rel="next"]');
    assert((await nextLink.innerText()).includes(next.title));
    await nextLink.press('Enter');
    await page.waitForURL(origin + next.watchPath);
    await page.waitForFunction(url => {
      const media = document.querySelector('article video');
      return media?.currentSrc === url && media.readyState >= 1;
    }, origin + next.source);
    await page.goBack();
    await page.waitForURL(origin + video.watchPath);
  }
  await guideLink.click();
  await page.waitForURL(destination);
  await watchPage.waitFor({state: 'detached'});
  await player.waitFor({state: 'visible'});

  await page.goto(origin + '/videos');
  await ready();
  await page.getByRole('searchbox').fill(video.title);
  await page.locator('main a[href="' + video.watchPath + '"]').waitFor({state: 'visible'});
  console.log('PASS', video.watchPath, width + 'px', cues.length, 'captions, playback, transcript, return link and library');
}

async function run() {
  const requested = process.env.WATCH_PATHS?.trim();
  const videos = selectVideos(requested ? requested.split(/\s+/) : process.argv.slice(2));
  if (!videos.length) return console.log('No changed recordings or video registries.');
  fs.mkdirSync(output, {recursive: true});
  const server = live ? null : createServer({root: 'build', before: [resolvePage]});
  let browser;
  try {
    let origin = 'https://docs.phcode.dev';
    if (server) {
      server.listen(0, '127.0.0.1');
      await once(server.server, 'listening');
      origin = 'http://127.0.0.1:' + server.server.address().port;
    }
    browser = await chromium.launch(process.env.CHROME_BIN ?
      {executablePath: process.env.CHROME_BIN} : {channel: 'chrome'});
    for (const width of [320, 1440]) {
      const page = await browser.newPage({viewport: {width, height: 850}, reducedMotion: 'reduce',
        isMobile: width === 320, hasTouch: width === 320, colorScheme: width === 320 ? 'light' : 'dark'});
      page.setDefaultTimeout(15000);
      await page.route('**/*', route => new URL(route.request().url()).origin === origin ?
        route.continue() : route.abort());
      try {
        for (const video of videos) await checkRecording(page, origin, video, width);
      } catch (error) {
        console.error('Browser check failed on', page.url());
        await page.screenshot({path: output + '/failure-' + width + '.png'});
        throw error;
      } finally {
        await page.close();
      }
    }
  } finally {
    await browser?.close();
    server?.close();
  }
}

run().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
