import assert from 'node:assert/strict';
import {test} from 'node:test';
import {fileURLToPath} from 'node:url';
import catalog from '../plugins/tutorial-media/watch-videos.js';
import {findAnswerVideo} from '../src/components/SearchPageAskAi/find-answer-video.mjs';

const origin = 'https://docs.phcode.dev';
const videos = catalog.readWatchVideos(fileURLToPath(new URL('../', import.meta.url)));
const byWatchPath = new Map(videos.map(video => [video.watchPath, video]));
const match = (...urls) => findAnswerVideo(videos, urls.map(url => ({url})), origin)?.watchPath;

test('every published video file selects its own player and written sources work as links', () => {
  for (const video of videos) {
    assert.equal(match(video.source), video.watchPath);
    assert.equal(match(origin + video.source, video.watchPath, video.guidePath), video.watchPath);
    assert.equal(match(origin + video.guidePath), undefined);
    assert.equal(match(video.watchPath, video.guidePath), undefined);
    assert.equal(match(video.source + '/', video.watchPath), undefined);
    assert.equal(match(video.source + '#t=5'), undefined);
  }
});

test('repeating the same recording is unambiguous, but two distinct recordings need a reader choice', () => {
  const community = byWatchPath.get('/videos/add-image-phoenix-community');
  const pro = byWatchPath.get('/videos/add-image-phoenix-pro');
  assert.equal(match(community.watchPath + '/?ref=chat', community.source, origin + community.source), community.watchPath);
  assert.equal(match(community.source, pro.source), undefined);
  assert.equal(match(pro.watchPath, community.source), undefined);
  assert.equal(match(community.source, pro.watchPath), undefined);
});

test('factual answers and nearby tasks can cite multiple guides without recommending a recording', () => {
  assert.equal(match('/blog/how-to-convert-png-to-pdf-free-online',
    '/blog/how-to-convert-png-to-pdf-without-losing-quality'), undefined);
  assert.equal(match('/docs/tutorials/add-images?edition=community#copy-your-picture',
    '/docs/tutorials/add-images#add-another-image'), undefined);
});

test('a media link cannot override conflicting edition or platform evidence', () => {
  const pro = byWatchPath.get('/videos/add-image-phoenix-pro');
  assert.equal(match(pro.source, '/docs/tutorials/add-images?edition=community#copy-your-picture'), undefined);
  assert.equal(match(pro.source, pro.watchPath + '?edition=community'), undefined);
  assert.equal(match(byWatchPath.get('/videos/add-html-table-phoenix-pro').source, '/docs/tutorials/add-html-table#community-insert-table'), undefined);
  assert.equal(match('/docs/startup-crash#linux', byWatchPath.get('/videos/repair-phoenix-code-windows').source), undefined);
  const linux = byWatchPath.get('/videos/repair-phoenix-code-linux');
  assert.equal(match(linux.source, '/docs/startup-crash#linux'), linux.watchPath);
  assert.equal(match('/docs/Features/find-in-files?edition=community', '/tutorials/media/find-in-files.mp4'), '/videos/find-in-files');
});

test('Quick Start recordings match both the cited edition and the operating system', () => {
  const project = videos.filter(video => new URL(video.guidePath, origin).pathname === '/docs/quick-start-project');
  // Only the opening walkthrough has a separate recording for each edition and OS.
  const walkthrough = project.filter(video => new URL(video.guidePath, origin).hash === '#open-folder');
  const pairs = walkthrough.map(video => {
    const params = new URL(video.guidePath, origin).searchParams;
    return [params.get('edition'), params.get('os')];
  });
  const systems = ['linux', 'macos', 'windows'];
  assert.deepEqual(pairs.sort(), ['community', 'pro'].flatMap(edition => systems.map(os => [edition, os])));
  for (const video of project) {
    for (const guide of project) {
      assert.equal(match(video.source, guide.guidePath), guide === video ? video.watchPath : undefined);
    }
  }
});

test('unknown media, malformed links and lookalike hosts cannot supply a player', () => {
  const media = '/tutorials/media/find-in-files.mp4';
  for (const url of ['https://example.com' + media, '//example.com' + media,
    'https://docs.phcode.dev.example.com' + media, 'https://user@docs.phcode.dev' + media,
    'https://[', 'javascript:alert(1)', '/videos/missing', '/tutorials/media/unpublished.mp4', '#windows']) {
    assert.equal(match(url), undefined, url);
  }
  assert.equal(match('/videos/find-in-files', '/tutorials/media/unpublished.mp4'), undefined);
  assert.equal(match('https://[', media), '/videos/find-in-files');
  assert.equal(findAnswerVideo(videos, [{url: media}], origin + '/').watchPath, '/videos/find-in-files');
});

test('new guide variants use all the parameters in their metadata', () => {
  const video = {source: '/tutorials/media/arrange.mp4', watchPath: '/videos/customize-a-layout',
    guidePath: '/guide/layout?input=touch&layout=wide#arrange'};
  const select = (...urls) => findAnswerVideo([video], urls.map(url => ({url})), origin);
  assert.equal(select(video.source, '/guide/layout?layout=wide&input=touch&ref=search'), video);
  assert.equal(select(video.source, '/guide/layout?layout=compact'), undefined);
  assert.equal(select(video.source, '/guide/layout?layout=wide&input=touch&input=keys'), undefined);
  assert.equal(select(video.source + '?input=keys'), undefined);
  assert.equal(select(video.guidePath), undefined);
});
