const fs = require('node:fs');
const path = require('node:path');
const {execFileSync} = require('node:child_process');
const {unzipSync} = require('fflate');
const {load} = require('cheerio');
const {pageText} = require('../plugins/llms-txt/page-text');

const origin = 'https://docs.phcode.dev';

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
    const loc = xml(node);
    const {url, route} = publicPage(loc.text());
    pages.set(url, {loc, file: (route || 'index') + '.html', text: path.posix.join(route, 'llm.txt')});
  });
  if (!pages.size) throw new Error('Cannot compare an empty sitemap');
  return {xml, pages};
}

// Compare the page a reader sees, ignoring unrelated navigation and bundle changes.
// Render historical HTML with the same converter as the current text copies.
function content(html, url, text) {
  const $ = load(html);
  if (!$('h1').length || !$('main').length) return null;
  return JSON.stringify([
    $('head title').text(),
    $('meta[name="description"]').attr('content'),
    $('meta[property="og:image"]').attr('content'),
    text ?? pageText(html, url),
  ]);
}

function comparePages(previous, current) {
  const before = sitemap(previous).pages;
  const {xml, pages} = sitemap(current);
  const changed = new Set();
  const undated = new Map();
  for (const [url, page] of pages) {
    const old = before.get(url);
    const value = content(current(page.file), url, current(page.text));
    if (!value) throw new Error('Missing release content for ' + url);
    if (!old || content(previous(page.file), url) !== value) {
      changed.add(url);
      continue;
    }
    // Old date-only entries came from the shallow checkout, not page history.
    const stamp = old.loc.next('lastmod').text();
    if (/^\d{4}-\d{2}-\d{2}T/.test(stamp) && Number.isFinite(Date.parse(stamp))) {
      page.modified = stamp;
    } else {
      undated.set(url, {page, value});
    }
  }
  for (const url of before.keys()) {
    if (!pages.has(url)) changed.add(url);
  }
  return {urls: [...changed].sort(), undated, xml, pages};
}

function git(...args) {
  return execFileSync('git', args, {maxBuffer: 64 * 1024 * 1024});
}

function snapshot(revision, names) {
  const files = names.length
    ? unzipSync(git('archive', '--format=zip', revision, '--', ...names))
    : {};
  return name => Object.hasOwn(files, name) ? Buffer.from(files[name]).toString('utf8') : undefined;
}

// Only needed to migrate old sitemaps. Once a URL has a verified timestamp,
// later releases need just the last published copy.
function* history(revision, undated) {
  if (git('rev-parse', '--is-shallow-repository').toString().trim() === 'true') {
    git('fetch', '--quiet', '--unshallow', '--no-tags', '--no-write-fetch-head', 'origin', 'refs/heads/gh-pages');
  }
  const commits = git('log', '--first-parent', '--format=%H %cI', revision).toString().trim().split('\n');
  for (let i = 0; i < commits.length && undated.size; i++) {
    const [, stamp] = commits[i].split(' ');
    const parent = commits[i + 1]?.split(' ')[0];
    const paths = [...undated.values()].map(({page}) => page.file);
    const present = parent
      ? git('ls-tree', '-r', '-z', '--name-only', parent, '--', ...paths).toString().split('\0').filter(Boolean)
      : [];
    yield {stamp, previous: snapshot(parent, present)};
  }
}

function datedSitemap(comparison, now, snapshots) {
  const {undated, pages, xml} = comparison;
  if (undated.size) {
    for (const {stamp, previous} of snapshots) {
      for (const [url, {page, value}] of undated) {
        const html = previous(page.file);
        if (html && content(html, url) === value) continue;
        page.modified = stamp;
        undated.delete(url);
      }
      if (!undated.size) break;
    }
    if (undated.size) throw new Error('Incomplete deployment history for sitemap dates');
  }
  for (const {loc, modified} of pages.values()) {
    loc.siblings('lastmod').remove();
    loc.after(xml('<lastmod/>').text(modified || now));
  }
  return xml.xml();
}

function releaseChanges({prepare = false} = {}) {
  // The video publication restore step has fetched the deployed gh-pages tip.
  const revision = git('rev-parse', 'FETCH_HEAD').toString().trim();
  const previous = snapshot(revision, ['CNAME', 'sitemap.xml', '*.html']);
  if ('https://' + previous('CNAME').trim() !== origin) throw new Error('Unexpected previous site');
  const comparison = comparePages(previous, file => fs.readFileSync(path.join('build', file), 'utf8'));
  if (prepare) {
    const recovered = comparison.undated.size;
    const snapshots = history(revision, comparison.undated);
    const xml = datedSitemap(comparison, new Date().toISOString(), snapshots);
    fs.writeFileSync('build/sitemap.xml.tmp', xml);
    fs.renameSync('build/sitemap.xml.tmp', 'build/sitemap.xml');
    console.log(`Dated ${comparison.pages.size} sitemap URLs, including ${recovered} from deployment history.`);
  }
  return comparison.urls;
}

module.exports = {origin, publicPage, comparePages, datedSitemap, releaseChanges};
