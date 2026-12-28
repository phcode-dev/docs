const assert = require('node:assert/strict');
const {test} = require('node:test');
const parseFrontMatter = require('../plugins/api-description');
const {addOverview, readOverviews} = parseFrontMatter;
const {pageText} = require('../plugins/llms-txt/page-text');
const {notify} = require('./indexnow.cjs');
const {comparePages, datedSitemap} = require('./release-pages.cjs');
const {load} = require('cheerio');

const origin = 'https://docs.phcode.dev';
const guide = origin + '/docs/My%20guide';
const html = (body, title = 'My guide') =>
  `<html><head><title>${title}</title></head><body><main><h1>My guide</h1>${body}</main></body></html>`;

const apiPage = '### Import :\n```js\nconst Box = brackets.getModule("ui/Box")\n```\n\n## Box.open()\n';
const parseApi = (content, frontMatter = {}, filePath = 'api/API-Reference/ui/Box.md') =>
  parseFrontMatter({filePath, defaultParseFrontMatter: async () => ({content, frontMatter})});

test('an API overview becomes the visible opening line and the native Docusaurus excerpt', async () => {
  const overviews = readOverviews('# API\n\n## data/Box\n\nStore values.\n\n## ui/Box\n\nCall `open()`\nto open a box.');
  const source = apiPage.replaceAll('\n', '\r\n');
  const page = addOverview(source, overviews);
  assert.equal(page, 'Call `open()` to open a box.\n\n' + source);
  assert.equal(addOverview(page, overviews), page);
  assert.equal((await parseApi(page)).frontMatter.description, undefined);
});

test('new modules retain the generated description without overriding authored content', async () => {
  const overviews = readOverviews('## data/Box\n\nStore values.');
  assert.equal(addOverview(apiPage, overviews), apiPage);
  assert.match((await parseApi(apiPage)).frontMatter.description, /ui\/Box.*open\(\)/);
  const manual = 'Example\n\n' + apiPage;
  assert.equal(addOverview(manual, readOverviews('## ui/Box\n\nOpen a box.')), manual);
  assert.equal((await parseApi(manual)).frontMatter.description, undefined);
  assert.equal((await parseApi(apiPage, {description: 'Custom'})).frontMatter.description, 'Custom');
  assert.equal((await parseApi(apiPage, {}, 'docs/example.md')).frontMatter.description, undefined);
});

test('reject duplicate, missing and multi-paragraph API overviews', () => {
  assert.throws(() => readOverviews('## Box\nOne.\n## Box\nTwo.'), /Duplicate API overview for Box/);
  assert.throws(() => readOverviews('## Box\n'), /one overview paragraph for Box/);
  assert.throws(() => readOverviews('## Box\nOne.\n\nTwo.'), /one overview paragraph for Box/);
});

test('check identifiers against the imported reference, including escaped underscores', () => {
  const overviews = readOverviews('## ui/Box\n\nUse `open_box()` to start.');
  assert.throws(() => addOverview(apiPage, overviews), /ui\/Box.*open_box/);
  assert.match(addOverview(apiPage + '## open\\_box(options)', overviews), /^Use `open_box\(\)`/);
});

test('page text includes hidden tabs, nested code, answers and links without the site controls', () => {
  const text = pageText(html(`
    <nav>Site links</nav><aside>Sidebar</aside>
    <ul role="tablist"><li role="tab">Pro</li><li role="tab">Community</li></ul>
    <div>
      <div role="tabpanel"><p>First method</p></div>
      <div role="tabpanel" hidden><p>Second method</p>
        <pre class="language-html"><code><div class="token-line"><span>&lt;main&gt;</span></div><div class="token-line">  Hello</div></code></pre>
      </div>
    </div>
    <details><summary>Question</summary><p>Answer</p></details>
    <p><a href="sibling#one">Go</a> <img alt="Setting" src="/setting.png"></p>
    <a href="/full.png"><img alt="Thumbnail" src="data:image/png;base64,AAA"></a>
    <a href="javascript:alert(1)">Unsafe</a><a href="https://[">Invalid</a>
    <button>Copy me</button>`), guide);
  assert.match(text, /\*\*Pro\*\*[\s\S]*First method[\s\S]*\*\*Community\*\*[\s\S]*Second method/);
  assert.ok(text.includes('```html\n<main>\n  Hello\n```'));
  assert.ok(text.includes('[Open the original page](' + guide + ')'));
  assert.ok(text.includes('[Go](' + origin + '/docs/sibling#one)'));
  assert.ok(text.includes('![Setting](' + origin + '/setting.png)'));
  assert.ok(text.includes('[Thumbnail](' + origin + '/full.png)'));
  assert.doesNotMatch(text, /data:image|javascript:|\[Invalid\]\(/);
  assert.match(text, /Question[\s\S]*Answer/);
  assert.doesNotMatch(text, /Site links|Sidebar|Copy me/);
});

test('library text keeps the task link without filters or duplicate thumbnail labels', () => {
  const text = pageText(html(`<div role="search"><label>Find videos</label></div>
    <a href="/videos/example"><span data-no-markdown><img src="/poster.jpg">0:15</span>Open a file, 15 seconds</a>`), guide);
  assert.ok(text.includes('[Open a file, 15 seconds](' + origin + '/videos/example)'));
  assert.doesNotMatch(text, /Find videos|poster.jpg|0:15/);
});

test('double-escaped image labels are readable without decoding literal entities in code', () => {
  const text = pageText(html(`
    <img alt="Project&amp;#39;s editor" title="View &amp;gt; Themes" src="/editor.png">
    <p><code>&amp;gt;</code></p>`), guide);
  assert.ok(text.includes(`![Project's editor](${origin}/editor.png "View > Themes")`));
  assert.ok(text.includes('`&gt;`'));
});

test('page text keeps tables, the recording and the transcript', () => {
  const text = pageText(html(`
    <table><thead><tr><th>Edition</th></tr></thead><tbody><tr><td>Pro</td></tr></tbody></table>
    <video aria-label="Show me"><source src="/clip.mp4"></video>
    <details><summary>Transcript</summary><ol><li>First step</li></ol></details>`), guide);
  assert.match(text, /\| Edition \|[\s\S]*\| Pro \|/);
  assert.ok(text.includes('[Show me](' + origin + '/clip.mp4)'));
  assert.ok(text.includes('1. First step'));
});

function files(pages) {
  const output = new Map();
  const items = Object.entries(pages).map(([route, content]) => {
    const url = origin + encodeURI(route);
    output.set((route.slice(1) || 'index') + '.html', content);
    output.set(route.slice(1) + (route === '/' ? '' : '/') + 'llm.txt', pageText(content, url));
    return '<url><loc>' + url + '</loc></url>';
  });
  output.set('sitemap.xml', '<urlset>' + items.join('') + '</urlset>');
  return file => output.get(file);
}

test('only added, updated and removed canonical pages are reported', () => {
  const previous = files({
    '/': html('<nav>Old links</nav>Same'),
    '/docs/My guide': html('Original'),
    '/removed': html('Gone'),
    '/title': html('Unchanged'),
  });
  const current = files({
    '/': html('<nav>New links</nav>Same'),
    '/docs/My guide': html('Edited'),
    '/new': html('Added'),
    '/title': html('Unchanged', 'Improved title'),
  });
  assert.deepEqual(comparePages(previous, current).urls, [guide, origin + '/new', origin + '/removed', origin + '/title']);
  assert.deepEqual(comparePages(current, current).urls, []);
  assert.throws(() => comparePages(previous, files({})), /empty sitemap/);
});

function withSitemap(read, xml) {
  return file => file === 'sitemap.xml' ? xml : read(file);
}

test('sitemap dates follow changes to content or metadata and survive a no-op deployment', () => {
  const first = '2026-01-01T00:00:00.000Z';
  const now = '2026-03-01T00:00:00.000Z';
  const src = files({'/': html('<nav>Old</nav>Home'), '/docs/My guide': html('Guide'), '/removed': html('Old')});
  const published = withSitemap(src, src('sitemap.xml').replaceAll('</loc>', '</loc><lastmod>' + first + '</lastmod>'));
  const current = files({'/': html('<nav>New</nav>Home'), '/docs/My guide': html('Guide', 'New title'), '/new': html('New')});
  const video = '<video:video><video:title>A &amp; B</video:title></video:video>';
  const latest = withSitemap(current, current('sitemap.xml')
    .replace('<urlset>', '<urlset xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">')
    .replace('</loc>', '</loc>' + video));
  const result = datedSitemap(comparePages(published, latest), now);
  const $ = load(result, {xmlMode: true});
  assert.deepEqual($('url > lastmod').map((_, e) => $(e).text()).get(), [first, now, now]);
  assert.ok(result.includes(video));
  assert.ok(result.includes('My%20guide'));
  assert.ok(!result.includes('/removed'));
  const next = comparePages(withSitemap(latest, result), latest);
  assert.deepEqual(next.urls, []);
  assert.equal(datedSitemap(next, '2026-03-02T00:00:00.000Z'), result);
});

test('migrate missing and shallow checkout dates from the last substantive deployment', () => {
  const src = files({'/': html('Current'), '/docs/My guide': html('Same')});
  const legacy = withSitemap(src, src('sitemap.xml').replace('</loc>', '</loc><lastmod>2026-02-03</lastmod>'));
  const last = '2026-02-02T11:00:00Z';
  const earlier = '2026-01-20T11:00:00Z';
  const result = datedSitemap(comparePages(legacy, src), '2026-02-05T10:00:00Z', [
    {stamp: last, previous: files({'/': html('Prior'), '/docs/My guide': html('Same')})},
    {stamp: earlier, previous: files({'/': html('Prior')})},
  ]);
  const $ = load(result, {xmlMode: true});
  assert.deepEqual($('lastmod').map((_, el) => $(el).text()).get(), [last, earlier]);
  assert.throws(() => datedSitemap(comparePages(legacy, src), last, []), /Incomplete deployment history/);
});

const plan = {key: 'example-key', revision: 'test-release', urls: [guide, guide]};
const response = (status, body) => ({status, text: async () => body});

test('IndexNow waits for the live revision and verified key, then submits each URL once', async () => {
  let checks = 0;
  const posted = [];
  const statuses = await notify(plan, async (url, options) => {
    if (url.startsWith(origin + '/release.txt?')) return response(200, ++checks === 1 ? 'old' : plan.revision);
    if (url === origin + '/' + plan.key + '.txt') return response(200, checks === 2 ? 'wrong' : plan.key);
    assert.equal(url, 'https://api.indexnow.org/indexnow');
    assert.equal(options.method, 'POST');
    assert.equal(options.redirect, 'error');
    posted.push(JSON.parse(options.body));
    return response(202);
  }, async () => {});
  assert.equal(checks, 3);
  assert.deepEqual(statuses, [202]);
  assert.deepEqual(posted, [{host: 'docs.phcode.dev', key: plan.key, urlList: [guide]}]);
});

test('empty, foreign and noncanonical URL lists produce no requests', async () => {
  let calls = 0;
  const request = async () => {calls++;};
  assert.deepEqual(await notify({...plan, urls: []}, request), []);
  for (const url of ['https://phcode.dev/', guide + '?tab=1', guide + '#step', 'https://user@docs.phcode.dev/']) {
    await assert.rejects(notify({...plan, urls: [url]}, request), /canonical URLs/);
  }
  assert.equal(calls, 0);
});

test('an unpublished deployment never posts and rejected submissions are reported', async () => {
  const posts = [];
  await assert.rejects(notify(plan, async (url, options) => {
    if (options.method === 'POST') posts.push(url);
    return response(404);
  }, async () => {}), /not confirmed/);
  assert.equal(posts.length, 0);
  await assert.rejects(notify(plan, async (url, options) => {
    if (options.method === 'POST') return response(429);
    return response(200, url.includes('release.txt') ? plan.revision : plan.key);
  }), /HTTP 429/);
});
