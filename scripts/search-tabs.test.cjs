const assert = require('node:assert/strict');
const {test} = require('node:test');
const rehypeSearchTabs = require('../plugins/search-tabs/rehype');
const {addTabQueryToRecordUrl} = require('../plugins/search-tabs/record-url');
const {onRouteDidUpdate, tabSearchForBookmark} = require('../src/clientModules/scroll-to-tab-heading');

const imports = "import Tabs from '@theme/Tabs';\nimport TabItem from '@theme/TabItem';\n\n";

test('only publish edition choices that work across the whole page', async () => {
  const {createProcessor} = await import('@mdx-js/mdx');
  const parser = createProcessor();
  const values = mdx => rehypeSearchTabs.editionValues(parser.parse(imports + mdx));
  const group = `<Tabs queryString groupId="edition">
<TabItem value="studio">
First
</TabItem>
<TabItem value={'basic'}>
Second
</TabItem>
</Tabs>`;
  assert.deepEqual(values(group + '\n\n' + group), ['studio', 'basic']);
  assert.deepEqual(values(group.replace('edition', 'os')), []);
  assert.deepEqual(values('~~~jsx\n' + group + '\n~~~'), []);
  assert.deepEqual(values(group.replace("'basic'", 'setting')), []);
  assert.deepEqual(values(group.replace("'basic'", "'studio'")), []);
  assert.deepEqual(values(group + '\n\n' + group.replace('studio', 'extra')), []);
});

test('builds the catalog from published docs and blog routes, including aliases and encoded paths', async t => {
  const fs = require('node:fs/promises');
  const path = require('node:path');
  const siteDir = await fs.mkdtemp(path.join(require('node:os').tmpdir(), 'search-tabs-'));
  t.after(() => fs.rm(siteDir, {recursive: true, force: true}));
  const plugin = require('../plugins/search-tabs')({siteDir, siteConfig: {url: 'https://example.org'}});
  await fs.writeFile(path.join(siteDir, 'guide.md'), `---
title: A guide
---
import Picker from '@theme/Tabs';
import Choice from '@theme/TabItem';

<!-- truncate -->
## Introduction {#intro}

<Picker queryString="edition">
<Choice value="one">
First
</Choice>
<Choice value="two">
Second
</Choice>
</Picker>`);
  const page = {source: '@site/guide.md', permalink: '/docs/Some Guide', title: 'Example',
    frontMatter: {sidebar_label: 'Some label'}};
  const docs = [page, {...page, permalink: '/hidden', unlisted: true}, {...page, draft: true}];
  const blogPosts = [{metadata: {...page, permalink: '/blog/post'}}, {metadata: {...page, draft: true, permalink: '/draft'}}];
  const allContent = {
    'docusaurus-plugin-content-docs': {default: {loadedVersions: [{docs}, {noIndex: true, docs: [page]}]}},
    'docusaurus-plugin-content-blog': {default: {blogPosts}},
  };
  const files = {};
  await plugin.allContentLoaded({allContent, actions: {createData(name, data) { files[name] = JSON.parse(data); }}});
  assert.deepEqual(files['editions.json'], {'/docs/Some%20Guide': ['one', 'two'], '/blog/post': ['one', 'two']});
  assert.deepEqual(files['sidebar.json'], [{path: '/docs/Some%20Guide', label: 'Some label', title: 'Example'}]);
});

async function annotations(source) {
  // Compile real MDX so tests also exercise the MDX JSX attribute/ESTree shape.
  const {compile} = await import('@mdx-js/mdx');
  const headings = [];
  await compile(source, {
    rehypePlugins: [
      rehypeSearchTabs,
      () => (tree) => {
        function visit(node) {
          if (node.type === 'element' && /^h[1-6]$/.test(node.tagName)) {
            headings.push(node.properties?.['data-search-params']);
          } else if (node.type === 'mdxJsxFlowElement' && /^h[1-6]$/.test(node.name ?? '')) {
            headings.push(node.attributes.find((attribute) => attribute.name === 'data-search-params')?.value);
          }
          for (const child of node.children ?? []) visit(child);
        }
        visit(tree);
      },
    ],
  });
  return headings;
}

test('release navigation uses published tags, the site name and matching series and patch numbers', async t => {
  const fs = require('node:fs/promises');
  const path = require('node:path');
  const siteDir = await fs.mkdtemp(path.join(require('node:os').tmpdir(), 'release-posts-'));
  t.after(() => fs.rm(siteDir, {recursive: true, force: true}));
  await fs.writeFile(path.join(siteDir, 'post.md'), 'New brush tools.');
  const siteConfig = {url: 'https://example.org', themeConfig: {navbar: {title: 'Studio'}}};
  const plugin = require('../plugins/search-tabs')({siteDir, siteConfig});
  const page = {source: '@site/post.md', permalink: '/articles/version-7.10',
    title: 'New tools in Studio 7.10.3', tags: [{label: 'Tools'}, {label: 'Release'}]};
  const blogPosts = [page, {...page, draft: true}, {...page, unlisted: true}, {...page, tags: []},
    {...page, permalink: '/articles/version-7.1'}, {...page, permalink: '/articles/news'},
    {...page, title: 'News for 2027'}].map(metadata => ({metadata}));
  const allContent = {'docusaurus-plugin-content-blog': {default: {blogPosts}}};
  const files = {};
  await plugin.allContentLoaded({allContent, actions: {createData(name, data) { files[name] = JSON.parse(data); }}});
  assert.deepEqual(files['releases.json'], [{
    path: page.permalink, title: page.title, label: 'Release 7.10.3',
    names: ['Release 7.10', 'Studio 7.10', 'Release 7.10.3', 'Studio 7.10.3'],
  }]);
});

test('publishes each edition on its own headings without changing ordinary headings', async () => {
  const result = await annotations(imports + `
## Before the tabs

<Tabs queryString="edition" defaultValue="pro">
<TabItem value="pro" label="Phoenix Pro">

### Select your photo

</TabItem>
<TabItem value="community" label="Community (free)">

### Copy your picture

</TabItem>
</Tabs>

## After the tabs
`);
  assert.deepEqual(result, [undefined, 'edition=pro', 'edition=community', undefined]);
});

test('publishes OS tab links through the platform picker, including aliased imports', async () => {
  const result = await annotations(imports + `
import Computer from '@site/src/components/OperatingSystemTabs';

<Computer groupId="tutorial-os" queryString="os">
<TabItem value="windows">

### Open File Explorer

</TabItem>
<TabItem value="macos">

### Open Finder

</TabItem>
<TabItem value="linux">

### Open Files

</TabItem>
</Computer>

## Shared steps
`);
  assert.deepEqual(result, ['os=windows', 'os=macos', 'os=linux', undefined]);
});

test('supports import aliases, queryString=true, and literal expression values', async () => {
  const result = await annotations(`
import PlatformTabs from '@theme/Tabs';
import Platform from '@theme/TabItem';

<PlatformTabs queryString={true} groupId={'system'}>
<Platform value={'macos'}>

### Install Python

</Platform>
</PlatformTabs>
`);
  assert.deepEqual(result, ['system=macos']);
});

test('nested groups combine parameters and do not leak into sibling sections', async () => {
  const result = await annotations(imports + `
<Tabs queryString="edition"><TabItem value="community">

### Outer section

<Tabs queryString="system"><TabItem value="linux">

### Inner section

</TabItem></Tabs>

### Back to the outer section

</TabItem></Tabs>
`);
  assert.deepEqual(result, ['edition=community', 'edition=community&system=linux', 'edition=community']);
});

test('uses URL encoding for tab keys and values, including explicit JSX headings', async () => {
  const result = await annotations(imports + `
<Tabs queryString="selected platform"><TabItem value="mac &amp; linux">

<h3 id="install">Install the app</h3>

</TabItem></Tabs>
`);
  assert.deepEqual(result, ['selected+platform=mac+%26+linux']);
});

test('does not invent query parameters for disabled tabs or dynamic props', async () => {
  const result = await annotations(imports + `
<Tabs queryString={false}><TabItem value="one">

### Disabled

</TabItem></Tabs>

<Tabs queryString={query}><TabItem value="one">

### Dynamic key

</TabItem></Tabs>

<Tabs queryString="edition"><TabItem value={selectedEdition}>

### Dynamic value

</TabItem></Tabs>

<Tabs groupId="memory-only"><TabItem value="one">

### No query string

</TabItem></Tabs>

<Tabs queryString=""><TabItem value="one">

### Empty query string

</TabItem></Tabs>
`);
  assert.deepEqual(result, [undefined, undefined, undefined, undefined, undefined]);
});

test('respects JSX spread precedence and never evaluates expressions', async () => {
  const result = await annotations(imports + `
<Tabs queryString="edition" {...options}><TabItem value="community">

### Unknown key

</TabItem></Tabs>

<Tabs {...options} queryString="edition"><TabItem value="community" {...itemOptions}>

### Unknown value

</TabItem></Tabs>

<Tabs {...options} queryString="edition"><TabItem {...itemOptions} value="community">

### Known parameters

</TabItem></Tabs>
`);
  assert.deepEqual(result, [undefined, undefined, 'edition=community']);
});

test('does not interpret unrelated components named Tabs as Docusaurus tabs', async () => {
  assert.deepEqual(await annotations(`
import Tabs from './another-component';
import TabItem from './another-item';

<Tabs queryString="edition"><TabItem value="community">

### Other tabs

</TabItem></Tabs>
`), [undefined]);
});

test('search links to an inactive edition select that edition and retain the exact anchor', () => {
  assert.equal(
    addTabQueryToRecordUrl('https://docs.phcode.dev/docs/tutorials/add-images#copy-your-picture', {
      'copy-your-picture': 'edition=community',
    }),
    'https://docs.phcode.dev/docs/tutorials/add-images?edition=community#copy-your-picture',
  );
});

test('a legacy bookmark restores just its missing tab without overriding manual choices', (t) => {
  const heading = {dataset: {searchParams: 'platform=linux'}};
  globalThis.document = {getElementById: (id) => id === 'open files' ? heading : null};
  t.after(() => { delete globalThis.document; });
  const link = {hash: '#open%20files', search: '?ref=docs'};
  assert.equal(tabSearchForBookmark(link, 'platform'), 'ref=docs&platform=linux');
  assert.equal(tabSearchForBookmark({...link, search: '?platform=macos'}, 'platform'), null);
  assert.equal(tabSearchForBookmark(link, 'edition'), null);
  assert.equal(tabSearchForBookmark({...link, hash: '#unknown'}, 'platform'), null);
  assert.equal(tabSearchForBookmark({...link, hash: '#%zz'}, 'platform'), null);
});

test('scrolls to the visible edition heading even when hydration replaces the original', (t) => {
  let scrolls = 0;
  let notifyMutation;
  let heading = {
    dataset: {searchParams: 'edition=community'},
    getClientRects: () => [],
    scrollIntoView: () => { scrolls++; },
  };
  const root = {dataset: {hasHydrated: 'false'}};
  globalThis.document = {documentElement: root, getElementById: (id) => id === 'table' ? heading : null};
  globalThis.MutationObserver = class {
    constructor(callback) { notifyMutation = callback; }
    observe(target) { assert.equal(target, root); }
    disconnect() { notifyMutation = undefined; }
  };
  t.after(() => {
    delete globalThis.document;
    delete globalThis.MutationObserver;
  });
  const location = {pathname: '/guide', hash: '#table', search: '?edition=community'};
  onRouteDidUpdate({location: {...location, search: '?edition=pro'}});
  assert.equal(notifyMutation, undefined);
  onRouteDidUpdate({location});
  root.dataset.hasHydrated = 'true';
  notifyMutation();
  assert.equal(scrolls, 0);
  heading = {...heading, getClientRects: () => [{}]};
  notifyMutation();
  assert.equal(scrolls, 1);
  assert.equal(notifyMutation, undefined);
  onRouteDidUpdate({location, previousLocation: {...location, search: ''}});
  assert.equal(scrolls, 2);
  onRouteDidUpdate({location, previousLocation: {...location, search: '?edition=pro'}});
  assert.equal(scrolls, 2);
  heading = {...heading, getClientRects: () => []};
  onRouteDidUpdate({location});
  onRouteDidUpdate({location: {...location, hash: ''}, previousLocation: location});
  assert.equal(notifyMutation, undefined);
});

test('realigns a cross-page anchor only when restoring tabs moves it', (t) => {
  let frame;
  let scrolls = 0;
  const heading = {
    dataset: {}, isConnected: true, offsetTop: 900,
    closest: () => ({querySelector: () => ({})}),
    getClientRects: () => [{}],
    scrollIntoView: () => { scrolls++; },
  };
  globalThis.document = {getElementById: () => heading};
  globalThis.requestAnimationFrame = (fn) => { frame = fn; return 1; };
  globalThis.cancelAnimationFrame = () => { frame = undefined; };
  t.after(() => {
    delete globalThis.document;
    delete globalThis.requestAnimationFrame;
    delete globalThis.cancelAnimationFrame;
  });
  const location = {pathname: '/guide', hash: '#start', search: ''};
  const previousLocation = {pathname: '/'};
  onRouteDidUpdate({location, previousLocation});
  heading.offsetTop = 800;
  frame();
  assert.equal(scrolls, 1);
  onRouteDidUpdate({location, previousLocation});
  frame();
  assert.equal(scrolls, 1);
  onRouteDidUpdate({location, previousLocation});
  onRouteDidUpdate({location: {...location, search: '?edition=community'}, previousLocation: location});
  assert.equal(frame, undefined);
  let type = 'navigate';
  t.mock.method(performance, 'getEntriesByType', () => [{type}]);
  onRouteDidUpdate({location});
  heading.offsetTop = 650;
  frame();
  assert.equal(scrolls, 2);
  for (type of ['reload', 'back_forward']) {
    frame = undefined;
    onRouteDidUpdate({location});
    assert.equal(frame, undefined);
  }
});

test('preserves unrelated query parameters, encoded paths, and nested tab choices', () => {
  assert.equal(
    addTabQueryToRecordUrl('https://docs.phcode.dev/docs/Pro%20Features/example?ref=search&edition=pro#copy', {
      copy: 'edition=community&system=linux',
    }),
    'https://docs.phcode.dev/docs/Pro%20Features/example?ref=search&edition=community&system=linux#copy',
  );
});

test('matches decoded Unicode anchors exactly without prefix matches', () => {
  const mapping = {'caf\u00e9': 'edition=community', copy: 'edition=pro'};
  assert.equal(addTabQueryToRecordUrl('https://docs.phcode.dev/page#caf%C3%A9', mapping),
    'https://docs.phcode.dev/page?edition=community#caf%C3%A9');
  assert.equal(addTabQueryToRecordUrl('https://docs.phcode.dev/page#copy-other', mapping),
    'https://docs.phcode.dev/page#copy-other');
});

test('leaves absent, malformed, inherited, and non-web targets unchanged', () => {
  const mapping = Object.create({copy: 'edition=community'});
  for (const url of [
    'https://docs.phcode.dev/page',
    'https://docs.phcode.dev/page#missing',
    'https://docs.phcode.dev/page#copy',
    'https://docs.phcode.dev/page#%E0%A4%A',
    '/page#copy',
    'mailto:hello@example.com#copy',
  ]) {
    assert.equal(addTabQueryToRecordUrl(url, mapping), url);
  }
});
