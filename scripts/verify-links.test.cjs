const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const {spawnSync} = require('node:child_process');
const {verify} = require('./verify-links.cjs');
const apiAnchors = require('../plugins/api-anchors.js');

function fixture(t, files) {
  const build = fs.mkdtempSync(path.join(os.tmpdir(), 'phcode-links-'));
  t.after(() => fs.rmSync(build, {recursive: true, force: true}));
  for (const [name, content] of Object.entries(files)) {
    const file = path.join(build, name);
    fs.mkdirSync(path.dirname(file), {recursive: true});
    fs.writeFileSync(file, content);
  }
  return build;
}

test('accepts clean URLs, encoded paths, relative downloads, queries and redirect aliases', t => {
  const build = fixture(t, {
    'index.html': '<a href="https://docs.phcode.dev/docs/A%20Guide?edition=community#steps">Guide</a>' +
      '<a href="/docs/legacy/">Old address</a><a href="/docs/legacy">Old address without slash</a>' +
      '<a href="//docs.phcode.dev/docs/A%20Guide">Guide</a>',
    'docs/A Guide.html': '<a href="../downloads/project.zip">Download</a>' +
      '<a href="#steps">Steps</a><h2 id="steps">Steps</h2>',
    'docs/legacy/index.html': '<link rel="canonical" href="/docs/A%20Guide">' +
      '<meta http-equiv="refresh" content="0; url=/docs/A%20Guide">',
    'downloads/project.zip': 'fixture',
  });
  assert.match(verify(build), /^PASS: 3 HTML files/);
});

test('resolves section links across pages, including named API anchors and text fragments', t => {
  const build = fixture(t, {
    'index.html': '<a href="/topic/#caf%C3%A9%20menu:~:text=Coffee">Menu</a>' +
      '<a href="topic/#Thing+run">Method</a><a href="#TOP">Top</a>' +
      '<a href="#:~:text=Menu">Text</a><a href="/manual.pdf#page=2">Page 2</a>' +
      '<a href="https://external.invalid/#other">External</a><h2 id="contents">Contents</h2>',
    'topic/index.html': '<h2 id="café menu">Menu</h2><a name="Thing+run"></a>' +
      '<a href="/#contents">Back</a>',
    'manual.pdf': 'fixture',
  });
  assert.match(verify(build), /^PASS:/);
});

test('reports stale headings even when the page exists and another page has that heading', t => {
  const build = fixture(t, {
    'index.html': '<h2 id="old">Old</h2><a href="https://docs.phcode.dev/guide?mode=one#old">Old</a>' +
      '<area href="#missing"><a href="#missing">Again</a><a href="#bad%ZZ">Malformed</a>',
    'guide.html': '<h2 id="new">New</h2>',
  });
  assert.throws(() => verify(build), error => {
    assert.match(error.message, /Found 3 broken local reference/);
    for (const link of ['https://docs.phcode.dev/guide?mode=one#old', '#missing', '#bad%ZZ']) {
      assert.ok(error.message.includes('index.html -> ' + link));
    }
    return true;
  });
});

test('requires valid named anchors inside imported API pages and in guides linking to them', t => {
  const file = 'api/API-Reference/Module.html';
  const build = fixture(t, {
    'index.html': '<a href="/api/API-Reference/Module#public">Module</a>',
    [file]: '<a name="public"></a><a href="#public">Method</a>',
  });
  assert.match(verify(build), /^PASS:/);
  fs.appendFileSync(path.join(build, file), '<a href="#private">Internal</a>');
  assert.throws(() => verify(build), error => error.message.includes(file + ' -> #private (missing section)'));
  fs.appendFileSync(path.join(build, 'index.html'), '<a href="/api/API-Reference/Module#private">Private</a>');
  fs.appendFileSync(path.join(build, file), '<a href="/#wrong">Home</a>');
  assert.throws(() => verify(build), error =>
    error.message.includes('Found 3 broken local reference') &&
    error.message.includes('index.html -> /api/API-Reference/Module#private') &&
    error.message.includes(file + ' -> /#wrong'));
});

test('requires a direct target for a section instead of a page-only redirect', t => {
  const build = fixture(t, {
    'index.html': '<a href="/old/#steps">Steps</a><a href="/old/">Old page</a>',
    'old/index.html': '<meta http-equiv="refresh" content="0; url=/guide">',
    'guide.html': '<h2 id="steps">Steps</h2>',
  });
  assert.throws(() => verify(build), error =>
    error.message.includes('Found 1 broken local reference') &&
    error.message.includes('index.html -> /old/#steps (missing section)'));
});

test('checks the target heading when a redirect points to a section', t => {
  const build = fixture(t, {
    'index.html': '<meta http-equiv="refresh" content="0; url=/guide#install">',
    'guide.html': '<h2 id="install">Install</h2>',
  });
  assert.match(verify(build), /^PASS:/);
  fs.writeFileSync(path.join(build, 'guide.html'), '<h2 id="other">Other</h2>');
  assert.throws(() => verify(build), error =>
    error.message.includes('index.html -> /guide#install (missing section)'));
});

test('catches the absolute Editor Rulers URL in a rendered blog post', t => {
  const build = fixture(t, {
    'index.html': '<a href="/blog/release-3.6">Release</a>',
    'blog/release-3.6.html': '<a href="https://docs.phcode.dev/docs/Features/editor-rulers/">Read more</a>',
  });
  assert.throws(() => verify(build),
    /blog\/release-3\.6\.html -> https:\/\/docs\.phcode\.dev\/docs\/Features\/editor-rulers\//);
});

test('reports missing media, canonical pages and redirect destinations together', t => {
  const build = fixture(t, {
    'index.html': '<link rel="canonical" href="/missing-page">' +
      '<video poster="/missing-poster.png"><source src="/missing-video.mp4">' +
      '<track src="/missing-captions.vtt"></video>' +
      '<meta http-equiv="Refresh" content="0; URL=/missing-redirect">',
  });
  assert.throws(() => verify(build), error => {
    for (const target of ['missing-page', 'missing-poster.png', 'missing-video.mp4',
      'missing-captions.vtt', 'missing-redirect']) assert(error.message.includes(target));
    return true;
  });
});

test('does not contact external sites or reject non-HTTP links', t => {
  const build = fixture(t, {
    'index.html': '<a href="https://external.invalid/missing">External</a>' +
      '<a href="mailto:help@example.invalid">Email</a><a href="tel:123">Call</a>' +
      '<img src="data:image/svg+xml;base64,AAAA"><a href="#">Top</a>',
  });
  assert.match(verify(build), /^PASS:/);
});

test('rejects malformed paths and does not confuse a file with its trailing-slash URL', t => {
  const build = fixture(t, {
    'index.html': '<a href="/guide/">Missing directory index</a><a href="/bad%ZZ">Invalid escape</a>',
    'guide.html': '<h1>Guide</h1>',
  });
  assert.throws(() => verify(build), error =>
    error.message.includes('/guide/') && error.message.includes('/bad%ZZ'));
});

test('resolves relative references against an HTML base URL', t => {
  const build = fixture(t, {
    'index.html': '<base href="/docs/"><a href="guide">Guide</a>',
    'docs/guide.html': '<h1>Guide</h1>',
  });
  assert.match(verify(build), /^PASS:/);
});

test('CLI fails the build for broken references or an incomplete build directory', t => {
  const build = fixture(t, {'index.html': '<a href="/missing">Broken</a>'});
  const script = path.join(__dirname, 'verify-links.cjs');
  const env = {...process.env};
  delete env.NODE_TEST_CONTEXT;
  const result = spawnSync(process.execPath, [script, '--build-dir', build], {encoding: 'utf8', env});
  assert.ifError(result.error);
  assert.equal(result.status, 1);
  assert.match(result.stderr, /index\.html -> \/missing/);
  fs.unlinkSync(path.join(build, 'index.html'));
  assert.throws(() => verify(build), /build the website first/);
});

function mdxAnchor(name, children = []) {
  return {
    type: 'mdxJsxFlowElement', name: 'a', children,
    attributes: [{type: 'mdxJsxAttribute', name: 'name', value: name}],
  };
}

test('registers empty generated targets once and respects IDs anywhere on the page', () => {
  const duplicate = mdxAnchor('Module+method');
  const existing = mdxAnchor('example');
  const tree = {type: 'root', children: [
    {type: 'element', tagName: 'p', children: [mdxAnchor('Module+method')]},
    duplicate, existing, {type: 'element', tagName: 'h2', properties: {id: 'example'}, children: []},
  ]};
  apiAnchors()(tree);
  const target = tree.children[0].children[0];
  assert.equal(target.type, 'element');
  assert.equal(target.tagName, 'a');
  assert.deepEqual(target.properties, {name: 'Module+method', id: 'Module+method'});
  assert.equal(tree.children[1], duplicate);
  assert.equal(tree.children[2], existing);
});

test('preserves links, dynamic attributes and existing content in API pages', () => {
  const link = mdxAnchor('page');
  link.attributes.push({type: 'mdxJsxAttribute', name: 'href', value: '/docs'});
  const tree = {type: 'root', children: [
    link, mdxAnchor({type: 'mdxJsxAttributeValueExpression', value: 'name'}),
    mdxAnchor('title', [{type: 'text', value: 'Title'}]),
  ]};
  const original = structuredClone(tree);
  apiAnchors()(tree);
  assert.deepEqual(tree, original);
});
