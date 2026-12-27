const fs = require('node:fs');
const path = require('node:path');
const {execFileSync} = require('node:child_process');
const {setTimeout: delay} = require('node:timers/promises');
const {unzipSync} = require('fflate');
const {load} = require('cheerio');
const {pageText} = require('../plugins/llms-txt/page-text');

const origin = 'https://docs.phcode.dev';
const endpoint = 'https://api.indexnow.org/indexnow';

function publicPage(value) {
  const url = new URL(value);
  if (url.origin !== origin || url.username || url.password || url.search || url.hash) {
    throw new Error('IndexNow requires canonical URLs on ' + origin);
  }
  const route = decodeURIComponent(url.pathname.slice(1));
  if (route.split(/[\\/]/).includes('..') || route.includes('\\') || route.startsWith('/')) {
    throw new Error('Invalid sitemap path');
  }
  return {url: url.href, route};
}

function sitemap(read) {
  const xml = load(read('sitemap.xml'), {xmlMode: true});
  const pages = new Map();
  xml('urlset > url > loc').each((_, node) => {
    const {url, route} = publicPage(xml(node).text());
    pages.set(url, route);
  });
  if (!pages.size) throw new Error('Cannot compare an empty sitemap');
  return pages;
}

function metadata(html) {
  const $ = load(html);
  return JSON.stringify([
    $('head title').text(),
    $('meta[name="description"]').attr('content'),
    $('meta[property="og:image"]').attr('content'),
  ]);
}

// Use the same renderer on the previous release. This also works for the
// first deployment of text copies, without submitting every historical URL.
function changedPages(previous, current) {
  const before = sitemap(previous);
  const after = sitemap(current);
  const changed = [];
  for (const [url, route] of after) {
    if (before.has(url)) {
      const file = (route || 'index') + '.html';
      const oldHtml = previous(file);
      const text = current(path.posix.join(route, 'llm.txt'));
      if (metadata(oldHtml) === metadata(current(file)) && pageText(oldHtml, url) === text) continue;
    }
    changed.push(url);
  }
  for (const url of before.keys()) {
    if (!after.has(url)) changed.push(url);
  }
  return changed.sort();
}

function releaseChanges() {
  // The publication-date restore step has fetched the deployed gh-pages tip.
  const archive = execFileSync('git', ['archive', '--format=zip', 'FETCH_HEAD', '--',
    'CNAME', 'sitemap.xml', '*.html'], {maxBuffer: 64 * 1024 * 1024});
  const files = unzipSync(archive);
  const previous = file => {
    if (!Object.hasOwn(files, file)) throw new Error('Missing published file ' + file);
    return Buffer.from(files[file]).toString('utf8');
  };
  if ('https://' + previous('CNAME').trim() !== origin) throw new Error('Unexpected previous site');
  return changedPages(previous, file => fs.readFileSync(path.join('build', file), 'utf8'));
}

async function isLive(url, expected, request) {
  try {
    const response = await request(url, {redirect: 'error', signal: AbortSignal.timeout(8000)});
    return response.status === 200 && (await response.text()).trim() === expected;
  } catch {
    return false;
  }
}

async function notify({urls, key, revision}, request = fetch, pause = delay) {
  if (!urls.length) return [];
  const unique = [...new Set(urls.map(value => publicPage(value).url))];
  // Publishing the branch starts a separate Pages deployment. Wait until
  // this exact revision and its verification file are served on the domain.
  let live = false;
  for (let i = 0; i < 24; i++) {
    if (i) await pause(10000);
    if (await isLive(origin + '/release.txt?check=' + revision + '-' + i, revision, request) &&
        await isLive(origin + '/' + key + '.txt', key, request)) {
      live = true;
      break;
    }
  }
  if (!live) throw new Error('Production revision or IndexNow verification file was not confirmed');

  const statuses = [];
  for (let i = 0; i < unique.length; i += 10000) {
    const urlList = unique.slice(i, i + 10000);
    const response = await request(endpoint, {
      method: 'POST', redirect: 'error', signal: AbortSignal.timeout(20000),
      headers: {'Content-Type': 'application/json; charset=utf-8'},
      body: JSON.stringify({host: new URL(origin).host, key, urlList}),
    });
    if (![200, 202].includes(response.status)) throw new Error('IndexNow returned HTTP ' + response.status);
    statuses.push(response.status);
  }
  return statuses;
}

async function run(mode) {
  if (mode === 'preview') {
    console.log(releaseChanges().join('\n'));
    return;
  }
  const {INDEXNOW_KEY: key, GITHUB_SHA: revision, GITHUB_REF: ref, RUNNER_TEMP: temp} = process.env;
  if (ref !== 'refs/heads/prod' || !key) {
    console.log('IndexNow disabled outside configured production deployments.');
    return;
  }
  if (!/^[a-z0-9-]{8,128}$/i.test(key) || !/^[a-f0-9]{40}$/.test(revision)) {
    throw new Error('Invalid IndexNow key or release revision');
  }
  const plan = path.join(temp, 'indexnow-urls.json');
  if (mode === 'prepare') {
    const urls = releaseChanges();
    fs.writeFileSync(plan, JSON.stringify(urls));
    fs.writeFileSync(path.join('build', key + '.txt'), key);
    fs.writeFileSync('build/release.txt', revision);
    console.log('IndexNow changed pages:', urls.length);
    return;
  }
  if (mode !== 'submit') throw new Error('Expected prepare, preview or submit');
  const urls = JSON.parse(fs.readFileSync(plan, 'utf8'));
  const statuses = await notify({urls, key, revision});
  console.log(statuses.length ? 'IndexNow accepted ' + urls.length + ' URLs. HTTP ' + statuses.join(', ') :
    'No public page changes. Skipped IndexNow.');
}

if (require.main === module) {
  run(process.argv[2]).catch(error => {
    console.error('::warning::IndexNow failed. ' + error.message);
    process.exitCode = 1;
  });
}

module.exports = {changedPages, notify};
