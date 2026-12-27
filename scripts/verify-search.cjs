#!/usr/bin/env node
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const cheerio = require('cheerio');
const {addTabQueryToRecordUrl} = require('../plugins/search-tabs/record-url');
const {readWatchVideos} = require('../plugins/tutorial-media/watch-videos');

function verifyEditionOrder(readPage) {
  const groups = new Map();
  for (const video of readWatchVideos(path.resolve(__dirname, '..'))) {
    const guide = new URL(video.guidePath, 'https://docs.phcode.dev');
    if (!guide.searchParams.has('edition') || guide.searchParams.size !== 1) continue;
    if (!groups.has(guide.pathname)) groups.set(guide.pathname, []);
    groups.get(guide.pathname).push(video);
  }
  for (const [page, videos] of groups) {
    if (videos.length < 2) continue;
    const $ = readPage(decodeURIComponent(page.slice(1)) + '.html');
    const first = $('source[src="' + videos[0].source + '"]').closest('[role="tabpanel"]');
    assert.equal(first.length, 1, page + ' must place its first edition recording inside its tab');
    assert.ok(!first.is('[hidden]'), page + ' must list the default edition first in its video metadata');
  }
}

// Check the initial HTML a crawler sees. The sitemap excludes redirects,
// practice files and search results, which intentionally lack page metadata.
function verifyPageMetadata(buildDirectory, readPage) {
  const sitemap = cheerio.load(fs.readFileSync(path.join(buildDirectory, 'sitemap.xml')), {xmlMode: true});
  const locations = sitemap('urlset > url > loc');
  assert.ok(locations.length, 'The sitemap must list public pages');
  const titles = new Map();
  const descriptions = new Map();

  function checkUnique(values, field, value, file) {
    assert.ok(value, `${file} needs a ${field}`);
    assert.ok(!values.has(value), `${file} and ${values.get(value)} share a ${field}: ${value}`);
    values.set(value, file);
  }

  locations.each((_, element) => {
    const {pathname} = new URL(sitemap(element).text());
    const route = decodeURIComponent(pathname.slice(1));
    const file = route ? route + '.html' : 'index.html';
    const $ = readPage(file);
    assert.equal($('h1').length, 1, `${file} needs one main heading`);
    assert.equal($('head title').length, 1, `${file} needs one title`);
    assert.equal($('head meta[name="description"]').length, 1, `${file} needs one description`);
    checkUnique(titles, 'title', $('head title').text().trim(), file);
    checkUnique(descriptions, 'description', $('head meta[name="description"]').attr('content')?.trim(), file);
  });
}

function verifySearchBuild(buildDirectory = path.resolve(__dirname, '../build')) {
  const readPage = (relative) => cheerio.load(fs.readFileSync(path.join(buildDirectory, relative), 'utf8'));
  verifyPageMetadata(buildDirectory, readPage);
  verifyEditionOrder(readPage);
  const search = readPage('search.html');
  const robots = search('meta[name="robots"]').attr('content') || '';
  assert.ok(robots.split(/[,\s]+/).includes('noindex'), 'Search results must emit a valid robots noindex tag in initial HTML');
  assert.equal(search('meta[property="robots"]').length, 0, 'Robots instructions use name, not property');

  const markdown = readPage('docs/Pro Features/markdown-editor.html');
  const editions = markdown('head meta[name="docsearch:edition"]').attr('content') || '';
  assert.deepEqual(editions.split(',').map(value => value.trim()).sort(), ['community', 'pro'],
    'The Markdown guide must declare both editions so its legacy Pro URL does not restrict printing in Ask AI');

  const sections = [
    ['docs/tutorials/add-images.html', 'copy-your-picture', 'community'],
    ['docs/tutorials/image-text-layout.html', 'add-four-css-settings', 'community'],
    ['docs/tutorials/image-text-layout.html', 'set-the-layout', 'pro'],
    ['docs/tutorials/add-html-table.html', 'pro-insert-table', 'pro'],
    ['docs/tutorials/add-html-table.html', 'community-add-row', 'community'],
    ['docs/tutorials/link-to-section.html', 'pro-set-link', 'pro'],
    ['docs/tutorials/link-to-section.html', 'community-set-id', 'community'],
    ['docs/tutorials/center-text-and-buttons.html', 'pro-center-buttons', 'pro'],
    ['docs/tutorials/center-text-and-buttons.html', 'community-center', 'community'],
  ];
  for (const [file, anchor, edition] of sections) {
    const $ = readPage(file);
    const heading = $('[id]').filter((_, element) => $(element).attr('id') === anchor);
    assert.equal(heading.length, 1, `${file}: expected one heading for ${anchor}`);
    const parameters = heading.attr('data-search-params');
    assert.equal(new URLSearchParams(parameters).get('edition'), edition,
      `${file}#${anchor}: missing tab metadata in built HTML`);
    const pageUrl = `https://docs.phcode.dev/${file.replace(/\.html$/, '')}`;
    const result = new URL(addTabQueryToRecordUrl(`${pageUrl}#${anchor}`, {[anchor]: parameters}));
    assert.equal(result.searchParams.get('edition'), edition, 'Search result must select the target edition');
    assert.equal(result.hash, `#${anchor}`, 'Search result must keep its target section');
  }
  const tutorial = readPage('docs/tutorials/add-images.html');
  const inlineIcons = tutorial('svg[data-tutorial-icon-src]');
  assert.ok(inlineIcons.length > 0, 'Tutorial control icons need published image URLs for Ask AI');
  inlineIcons.each((_, element) => {
    const url = tutorial(element).attr('data-tutorial-icon-src');
    assert.match(url, /^\/img\/tutorial-icons\/[a-zA-Z][a-zA-Z0-9-]*\.svg$/);
    const xml = fs.readFileSync(path.join(buildDirectory, url.slice(1)), 'utf8');
    const $ = cheerio.load(xml, {xmlMode: true});
    assert.equal($('svg').attr('viewBox'), tutorial(element).attr('viewBox'), `${url}: control geometry must match the article`);
    assert.equal($('svg').attr('width'), '20', `${url}: icons must have an intrinsic inline size`);
  });
  console.log('Search release checks passed: page metadata, robots, edition links, and published control icons.');
}

if (require.main === module) verifySearchBuild(process.argv[2]);
module.exports = {verifySearchBuild};
