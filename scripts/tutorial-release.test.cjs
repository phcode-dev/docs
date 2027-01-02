const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const path = require('node:path');
const os = require('node:os');
const {execFileSync} = require('node:child_process');
const {restorePublications} = require('./prepare-tutorial-publications.cjs');
const {TUTORIALS, projectFiles} = require('./package-tutorials.cjs');
const {PUBLICATIONS_PATH, addPublicationDates, validatePublications} = require('../plugins/tutorial-media/publications');
const tutorialMedia = require('../plugins/tutorial-media');
const {buildLibrary, buildRelatedVideos} = require('../plugins/tutorial-media/library');
const llmsTxt = require('../plugins/llms-txt');

const pro = '/tutorials/media/pro-add-image-complete.mp4';
const community = '/tutorials/media/community-add-image.mp4';
const firstDate = '2026-11-10T10:00:00.000Z';
const laterDate = '2026-12-10T10:00:00.000Z';

test('the copy exercise starts with the sample photo beside an unchanged practice website', async () => {
  const files = projectFiles('Practice');
  assert.deepEqual(files['photo.jpg'], await fs.readFile(path.join(TUTORIALS, 'photo.jpg')));
  assert.ok(files['first-website/images/trail.svg']);
  assert.equal(files['first-website/images/photo.jpg'], undefined);
  for (const [name, contents] of Object.entries(projectFiles('first-website'))) {
    assert.deepEqual(files[`first-website/${name}`], contents);
  }
});

test('Trail Club includes the Vite entry point and locked dependencies for the React exercise', () => {
  const files = projectFiles('trail-club');
  assert.deepEqual(Object.keys(files).sort(), [
    'index.html', 'package-lock.json', 'package.json', 'src/App.jsx', 'src/main.jsx', 'src/styles.css', 'vite.config.js',
  ]);
  const manifest = JSON.parse(files['package.json']);
  const lock = JSON.parse(files['package-lock.json']);
  assert.equal(manifest.scripts.dev, 'vite');
  for (const [name, version] of Object.entries({...manifest.dependencies, ...manifest.devDependencies})) {
    assert.equal(lock.packages['node_modules/' + name].version, version);
  }
  assert.match(files['index.html'].toString(), /src="\.\/src\/main\.jsx"/);
  assert.match(files['src/App.jsx'].toString(), /<h1>Meet at 9<\/h1>/);
});

function git(cwd, ...args) {
  return execFileSync('git', args, {cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe']});
}

async function fixture(t, publishedFiles = {}) {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), 'phcode-release-test-'));
  t.after(() => fs.rm(root, {recursive: true, force: true}));
  const siteDir = path.join(root, 'site');
  const remote = path.join(root, 'remote');
  await fs.mkdir(siteDir);
  await fs.mkdir(remote);
  git(remote, 'init', '-b', 'gh-pages');
  for (const [file, data] of Object.entries(publishedFiles)) {
    await fs.mkdir(path.dirname(path.join(remote, file)), {recursive: true});
    await fs.writeFile(path.join(remote, file), data);
  }
  if (Object.keys(publishedFiles).length) {
    git(remote, 'add', '.');
    git(remote, '-c', 'user.name=Tutorial release test', '-c', 'user.email=test@example.invalid', 'commit', '-m', 'Published fixture');
  }
  git(siteDir, 'init', '-b', 'main');
  git(siteDir, 'remote', 'add', 'origin', remote);
  await fs.mkdir(path.join(siteDir, 'src/data'), {recursive: true});
  for (const source of [pro, community]) {
    const file = path.join(siteDir, 'static', source);
    await fs.mkdir(path.dirname(file), {recursive: true});
    await fs.writeFile(file, 'Fixture: existence only; real media timing is verified after build.');
    const slug = path.basename(file, '.mp4');
    const video = {source, title: slug, watchPath: '/videos/' + slug, poster: source.replace(/\.mp4$/, '.jpg'),
      captions: source.replace(/\.mp4$/, '.vtt'),
      guidePath: '/docs/example', label: 'Choose a workspace',
      metadata: {duration: 'PT2S', description: 'Start with a folder.'}};
    await fs.copyFile(path.join(TUTORIALS, 'photo.jpg'), path.join(siteDir, 'static', video.poster));
    await fs.writeFile(path.join(siteDir, 'static', video.captions),
      'WEBVTT\r\n\r\nNOTE editor note\r\n\r\nstep-one\r\n00:00.000 --> 00:02.000 align:start\r\n1. Open the\r\nproject.\r\n');
    await fs.writeFile(path.join(siteDir, 'src/data', slug + '-video.json'), JSON.stringify(video));
  }
  return {siteDir, remote, output: path.join(root, 'previous.json'), outDir: path.join(root, 'build')};
}

test('first deployment assigns publication dates and saves the same dates used by the page', async t => {
  const f = await fixture(t);
  assert.deepEqual(await restorePublications(f.siteDir, f.output), {version: 1, videos: {}});
  const plugin = tutorialMedia({siteDir: f.siteDir, baseUrl: '/help/'}, {publish: true, publicationsFile: f.output});
  const before = Date.now();
  const content = await plugin.loadContent();
  for (const source of [pro, community]) {
    assert(Date.parse(content.publications.videos[source]) >= before);
    assert(Date.parse(content.publications.videos[source]) <= Date.now());
  }
  const data = new Map();
  const routes = [];
  await plugin.contentLoaded({content, actions: {
    setGlobalData(global) {assert.deepEqual(global.uploadDates, content.publications.videos);},
    createData(file, json) {data.set(file, JSON.parse(json)); return file;},
    addRoute(route) {routes.push(route);},
  }});
  const directory = routes.find(route => route.path === '/help/videos');
  const library = data.get(directory.modules.library);
  const watchRoutes = routes.filter(route => route !== directory);
  assert.deepEqual(library.map(item => '/help' + item.watchPath).sort(), watchRoutes.map(route => route.path).sort());
  assert.deepEqual(watchRoutes.map(route => route.path).sort(),
    [pro, community].map(source => '/help/videos/' + path.basename(source, '.mp4')).sort());
  assert.deepEqual(data.get('ask-ai-videos.json').map(video => video.seconds), [2, 2]);
  assert(library.every(item => item.description === 'Start with a folder.'));
  assert(library.every(item => item.label === 'Choose a workspace'));
  assert.deepEqual(library.map(item => item.instructions), [['Open the project.'], ['Open the project.']]);
  const isCompact = item => !['instructions', 'description', 'label', 'registry'].some(key => key in item);
  assert(data.get('search-videos.json').every(isCompact));
  for (const route of watchRoutes) {
    const video = data.get(route.modules.video);
    assert(!('registry' in video));
    assert(video.related.every(isCompact));
    assert.equal(route.path, '/help' + video.watchPath);
    assert.deepEqual(video.related.map(item => item.watchPath), library.filter(item =>
      item.watchPath !== video.watchPath).map(item => item.watchPath));
    assert.deepEqual(video.instructions, ['Open the project.']);
    const answerVideo = data.get('ask-ai-videos.json').find(entry => entry.watchPath === video.watchPath);
    assert.deepEqual(answerVideo.instructions, video.instructions);
  }
  await plugin.postBuild({content, outDir: f.outDir});
  for (const item of library) {
    const info = await require('sharp')(path.join(f.outDir, item.thumbnail)).metadata();
    assert.equal(info.format, 'webp');
    assert(info.width <= 640 && info.height <= 400);
  }
  assert.deepEqual(JSON.parse(await fs.readFile(path.join(f.outDir, PUBLICATIONS_PATH), 'utf8')), content.publications);
});

test('the library uses guide choices and explicit labels, with Pro first in each topic', () => {
  const clip = (id, guidePath, extra) => ({
    title: id, watchPath: '/videos/' + id, guidePath, metadata: {duration: 'PT19.7S'}, ...extra,
  });
  const library = buildLibrary([
    clip('first', '/guide?edition=community&os=macos', {topic: 'Editing'}),
    clip('second', '/guide?edition=pro&os=macos', {topic: 'Editing'}),
    clip('shared', '/guide?os=windows', {edition: 'both', topic: 'Editing'}),
    clip('phone', '/other?device=iphone', {topic: 'Photos'}),
    clip('unlabelled', '/guide#pro', {platform: 'android'}),
  ]);
  assert.deepEqual(library.slice(0, 3).map(item => item.edition), ['pro', 'both', 'community']);
  assert.equal(library[0].device, 'macOS');
  assert.equal(library[0].seconds, 20);
  assert.equal(library.find(item => item.title === 'phone').device, 'iPhone');
  assert.equal(library.find(item => item.device === 'Android').edition, undefined);
  assert.throws(() => buildLibrary([clip('bad', '/guide?os=linux', {platform: 'windows'})]), /conflicting/);
  assert.throws(() => buildLibrary([clip('bad', '/guide?edition=pro', {edition: 'both'})]), /conflicting/);
});

test('library search ranks titles across topics and explains matches in descriptions and captions', async () => {
  const {searchVideos} = await import('../src/components/Video/searchVideos.mjs');
  const caption = {title: 'Start a project', instructions: ['Open Files.', 'Choose a folder.']};
  const label = {title: 'Sort files', topic: 'Folders'};
  const description = {title: 'Manage files', description: 'Create a folder. Then open the editor.'};
  const direct = {title: 'Open a folder', topic: 'Projects'};
  const library = [caption, label, description, direct];
  const hits = searchVideos(library, '  FOLder  ');
  assert.deepEqual(hits.map(item => item.title), [direct, description, caption, label].map(item => item.title));
  assert.deepEqual(hits.map(item => item.excerpt), [undefined, 'Create a folder.', 'Choose a folder.', 'Folders']);
  assert.deepEqual(searchVideos(library, '  '), library);
  assert(library.every(item => !item.excerpt));
});

test('library search distinguishes reversed tasks and preserves the browse order on ties', async () => {
  const {searchVideos} = await import('../src/components/Video/searchVideos.mjs');
  const first = {title: 'Replace commas with line breaks'};
  const second = {title: 'Replace line breaks with commas'};
  const library = [first, second];
  assert.deepEqual(searchVideos(library, 'line breaks commas'), [second, first]);
  assert.deepEqual(searchVideos(library, 'commas with line breaks'), [first, second]);
  assert.deepEqual(searchVideos(library, 'replace'), library);
});

test('library search can combine words from the card and separate steps without matching unrelated substrings', async () => {
  const {searchVideos} = await import('../src/components/Video/searchVideos.mjs');
  const clip = {title: 'Open a terminal', device: 'Linux', editionLabel: 'Both editions', label: 'Set up a workspace',
    instructions: ['Run npm install.', 'Check package.json.']};
  const library = [{title: 'Set up pnpm on Linux'}, clip];
  assert.equal(searchVideos(library, 'npm').length, 1);
  const scattered = {title: 'Getting started', description: 'Choose npm. Install the tools.'};
  assert.equal(searchVideos([scattered, clip], 'npm install')[0].excerpt, 'Run npm install.');
  assert.equal(searchVideos(library, 'workspace terminal')[0].excerpt, clip.label);
  assert.equal(searchVideos(library, 'linux NPM package.json')[0].title, clip.title);
  assert.equal(searchVideos(library, 'editions term package json')[0].title, clip.title);
  const separate = {title: 'Save a package', instructions: ['Open a JSON file.']};
  assert.deepEqual(searchVideos([separate], 'package.json'), []);
  assert.deepEqual(searchVideos([{title: 'Save to your device'}], '--save-dev'), []);
  assert.deepEqual(searchVideos(library, 'npm windows'), []);
  assert.deepEqual(searchVideos(library, '.*'), []);
});

function suggest(clips, watchPath = '/videos/task') {
  const videos = clips.map(({watchPath, title, guidePath = '/guide', topic = 'Editing', ...extra}) => ({
    watchPath, title, guidePath, topic, metadata: {duration: 'PT15S', description: ''}, ...extra,
  }));
  return buildRelatedVideos(buildLibrary(videos), videos).get(watchPath).map(item => item.watchPath);
}

test('related videos prioritize companion steps and skip incompatible editions, devices and the explicit next link', () => {
  const task = {watchPath: '/videos/task', title: 'Join paths', registry: 'steps', edition: 'community',
    platform: 'linux', nextWatchPath: '/videos/next'};
  const other = {watchPath: '/videos/new-task', title: 'Join paths', guidePath: '/other', edition: 'both'};
  const choices = [task, other,
    {...task, watchPath: '/videos/mac', platform: 'macos'},
    {...task, watchPath: '/videos/pro', edition: 'pro'},
    {...task, watchPath: '/videos/next'},
    {watchPath: '/videos/second', registry: 'steps', title: 'Draw circles', topic: 'Shapes'},
    {watchPath: '/videos/third', registry: 'steps', title: 'Fill shapes'},
    {watchPath: '/videos/different', title: 'Adjust brightness', guidePath: '/different'},
    {watchPath: '/videos/other-topic', title: 'Join paths', topic: 'Photos', guidePath: '/photos'},
  ];
  const hits = suggest(choices);
  assert.deepEqual(hits.slice(0, 2).sort(), ['/videos/second', '/videos/third']);
  assert.deepEqual(hits.slice(2), ['/videos/new-task']);
  assert.deepEqual(suggest(choices, '/videos/different'), []);
  assert.deepEqual(suggest(choices.map(c => ({...c, topic: ''})), '/videos/new-task'), []);
});

test('a shared topic or edition label alone is insufficient and descriptive summaries can connect different guides', () => {
  const task = {watchPath: '/videos/task', guidePath: '/workspace', title: 'Motion in Phoenix Pro',
    metadata: {description: 'Animate rotating shapes', duration: 'PT14S'}};
  const related = {...task, watchPath: '/videos/animation', title: 'Draw a wheel', guidePath: '/draw'};
  const choices = [task, related, {watchPath: '/videos/other', guidePath: '/other', title: 'Phoenix Pro gallery',
    metadata: {description: 'Import a picture', duration: 'PT9S'}}];
  assert.deepEqual(suggest(choices), ['/videos/animation']);
});

test('different steps can share a guide but platform variants and other guides do not take over the list', () => {
  const task = {watchPath: '/videos/task', title: 'Join paths', registry: 'steps'};
  const choices = [task, {...task, watchPath: '/videos/mac', platform: 'macos'},
    {...task, watchPath: '/videos/windows', platform: 'windows'},
    {...task, watchPath: '/videos/shared', title: 'Fill shapes'},
    {...task, watchPath: '/videos/extra', guidePath: '/other'},
    {...task, watchPath: '/videos/alternate', guidePath: '/other'},
    {...task, watchPath: '/videos/more', guidePath: '/another'},
  ];
  const hits = suggest(choices);
  assert.equal(hits.length, 3);
  assert.equal(hits.filter(h => ['/videos/mac', '/videos/windows'].includes(h)).length, 1);
  assert(hits.includes('/videos/shared'));
  assert.equal(hits.filter(h => ['/videos/extra', '/videos/alternate'].includes(h)).length, 1);
});

test('a two-part guide keeps the previous part available even with no shared vocabulary', () => {
  const clips = [{watchPath: '/videos/task', title: 'Cut', nextWatchPath: '/videos/end'},
    {watchPath: '/videos/end', title: 'Paste'}];
  assert.deepEqual(suggest(clips), []);
  assert.deepEqual(suggest(clips, '/videos/end'), ['/videos/task']);
});

test('a new topic is picked up on reload and conflicting watch URLs fail before rendering', async t => {
  const f = await fixture(t);
  const plugin = tutorialMedia({siteDir: f.siteDir, baseUrl: '/'}, {});
  const existing = (await plugin.loadContent()).videos;
  const source = '/tutorials/media/new.mp4';
  const video = {...existing[0], source, title: 'New task', watchPath: '/videos/new'};
  const file = path.join(f.siteDir, 'src/data/example-videos.json');
  await fs.writeFile(path.join(f.siteDir, 'static', source), 'new fixture');
  await fs.writeFile(file, JSON.stringify({example: video}));
  const updated = await plugin.loadContent();
  assert.equal(updated.videos.length, existing.length + 1);
  assert(updated.library.some(item => item.watchPath === video.watchPath));
  await fs.writeFile(file, JSON.stringify({example: {...video, watchPath: existing[0].watchPath}}));
  await assert.rejects(plugin.loadContent(), /duplicate watch page/);
});

test('later deployments preserve original dates and date only newly introduced videos', async t => {
  const previous = {version: 1, videos: {[pro]: firstDate}};
  const f = await fixture(t, {[PUBLICATIONS_PATH]: JSON.stringify(previous), [pro.slice(1)]: 'Previously published video'});
  const restored = await restorePublications(f.siteDir, f.output);
  assert.deepEqual(restored, previous);
  const next = addPublicationDates(restored, [pro, community], laterDate);
  assert.equal(next.videos[pro], firstDate);
  assert.equal(next.videos[community], laterDate);
  assert.deepEqual(addPublicationDates(next, [pro, community], '2027-01-01T00:00:00.000Z'), next);
});

test('missing history for an already published video fails instead of resetting its date', async t => {
  const f = await fixture(t, {[pro.slice(1)]: 'Previously published video'});
  await assert.rejects(restorePublications(f.siteDir, f.output), /Missing original publication date/);
  await assert.rejects(fs.access(f.output));
});

test('an unavailable deployment repository fails without overwriting saved history', async t => {
  const f = await fixture(t);
  const saved = JSON.stringify({version: 1, videos: {[pro]: firstDate}});
  await fs.writeFile(f.output, saved);
  git(f.siteDir, 'remote', 'set-url', 'origin', path.join(f.siteDir, 'missing-remote'));
  await assert.rejects(restorePublications(f.siteDir, f.output), /Publication dates have not been reset/);
  assert.equal(await fs.readFile(f.output, 'utf8'), saved);
});

test('malformed deployment history and unexpected paths are rejected', () => {
  for (const value of [null, {}, {version: 1, videos: []},
    {version: 1, videos: {[pro]: 'not a date'}},
    {version: 1, videos: {'/private/video.mp4': firstDate}}]) {
    assert.throws(() => validatePublications(value));
  }
});

test('preview builds do not fabricate dates; publishing requires restored history', async t => {
  const f = await fixture(t);
  const preview = await tutorialMedia({siteDir: f.siteDir}, {publish: false}).loadContent();
  assert.deepEqual(preview.publications, {version: 1, videos: {}});
  await assert.rejects(tutorialMedia({siteDir: f.siteDir}, {publish: true}).loadContent(), /PHCODE_VIDEO_PUBLICATIONS_FILE/);
});

test('AI index lists only built public pages from the latest version', async t => {
  const f = await fixture(t);
  await fs.mkdir(f.outDir);
  const doc = (name, extra = {}) => ({title: name, description: 'Guide', sourceDirName: '10-Tutorials', source: `@site/docs/${name}.md`, permalink: `/help/docs/${name}`, ...extra});
  const docs = [doc('public'), doc('public'), doc('draft', {draft: true}), doc('unlisted', {unlisted: true}), doc('noindex'), doc('missing')];
  const plugin = llmsTxt({siteConfig: {url: 'https://docs.phcode.dev', baseUrl: '/help/'}});
  plugin.allContentLoaded({allContent: {'docusaurus-plugin-content-docs': {default: {loadedVersions: [
    {isLast: false, docs: [doc('obsolete')]}, {isLast: true, docs},
  ]}}}});
  const routesBuildMetadata = Object.fromEntries(docs.filter(d => d.title !== 'missing').map(d => [d.permalink, {noIndex: d.title === 'noindex'}]));
  await plugin.postBuild({outDir: f.outDir, routesBuildMetadata});
  const index = await fs.readFile(path.join(f.outDir, 'llms.txt'), 'utf8');
  assert.equal((index.match(/^- \[/gm) || []).length, 1);
  assert(index.includes('https://docs.phcode.dev/help/docs/public/llm.txt'));
  assert.equal(plugin.injectHtmlTags().headTags[0].attributes.href, '/help/llms.txt');
});
