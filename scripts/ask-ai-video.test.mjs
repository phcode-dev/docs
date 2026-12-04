import assert from 'node:assert/strict';
import {test} from 'node:test';
import {fileURLToPath} from 'node:url';
import catalog from '../plugins/tutorial-media/watch-videos.js';
import {findAnswerVideo, prefersTextOnly} from '../src/components/SearchPageAskAi/find-answer-video.mjs';

const origin = 'https://docs.phcode.dev';
const videos = catalog.readWatchVideos(fileURLToPath(new URL('../', import.meta.url)));
const match = (...urls) => findAnswerVideo(videos, urls.map(url => ({url})), origin)?.watchPath;

test('every published watch URL selects its own recording in relative and absolute form', () => {
  for (const video of videos) {
    assert.equal(match(video.watchPath), video.watchPath);
    assert.equal(match(origin + video.watchPath, video.guidePath), video.watchPath);
    assert.equal(match(origin + video.guidePath), undefined);
  }
});

test('repeating the same recording is unambiguous, but two distinct recordings need a reader choice', () => {
  const watch = '/videos/add-image-phoenix-community';
  assert.equal(match('/docs/tutorials/find-and-replace', watch + '/?ref=chat', watch), watch);
  const pro = '/videos/add-image-phoenix-pro';
  assert.equal(match(watch, pro), undefined);
  assert.equal(match(pro, watch), undefined);
});

test('factual answers and nearby tasks can cite multiple guides without recommending a recording', () => {
  assert.equal(match('/blog/how-to-convert-png-to-pdf-free-online',
    '/blog/how-to-convert-png-to-pdf-without-losing-quality'), undefined);
  assert.equal(match('/docs/tutorials/add-images?edition=community#copy-your-picture',
    '/docs/tutorials/add-images#add-another-image'), undefined);
});

test('a watch link cannot override conflicting edition or platform evidence', () => {
  const watch = '/videos/add-image-phoenix-pro';
  assert.equal(match(watch, '/docs/tutorials/add-images?edition=community#copy-your-picture'), undefined);
  assert.equal(match(watch + '?edition=community'), undefined);
  assert.equal(match('/videos/add-html-table-phoenix-pro', '/docs/tutorials/add-html-table#community-insert-table'), undefined);
  assert.equal(match('/docs/startup-crash#linux', '/videos/repair-phoenix-code-windows'), undefined);
  assert.equal(match('/videos/repair-phoenix-code-linux', '/docs/startup-crash#linux'), '/videos/repair-phoenix-code-linux');
  assert.equal(match('/docs/Features/find-in-files?edition=community', '/videos/find-in-files'), '/videos/find-in-files');
});

test('unknown media, malformed links and lookalike hosts cannot supply a player', () => {
  for (const url of ['https://example.com/videos/find-in-files', '//example.com/videos/find-in-files',
    'https://docs.phcode.dev.example.com/videos/find-in-files', 'https://user@docs.phcode.dev/videos/find-in-files',
    'https://[', 'javascript:alert(1)', '/videos/missing', '/tutorials/media/find-in-files.mp4', '#windows']) {
    assert.equal(match(url), undefined, url);
  }
  assert.equal(match('https://[', '/videos/find-in-files'), '/videos/find-in-files');
  assert.equal(findAnswerVideo(videos, [{url: '/videos/find-in-files'}], origin + '/').watchPath, '/videos/find-in-files');
});

test('respects plain-text requests and permits questions about text editing', () => {
  for (const question of ['Text only, please.', 'Give me text-only instructions.', 'How do I add a photo without a video?']) {
    assert.equal(prefersTextOnly(question), true);
  }
  assert.equal(prefersTextOnly('How can I find a text-only file?'), false);
});
