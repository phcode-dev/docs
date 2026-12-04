import assert from 'node:assert/strict';
import {test} from 'node:test';
import {fileURLToPath} from 'node:url';
import catalog from '../plugins/tutorial-media/watch-videos.js';
import {findAnswerVideo, prefersTextOnly} from '../src/components/SearchPageAskAi/find-answer-video.mjs';

const origin = 'https://docs.phcode.dev';
const videos = catalog.readWatchVideos(fileURLToPath(new URL('../', import.meta.url)));
const match = (...urls) => findAnswerVideo(videos, urls.map(url => ({url})), origin)?.watchPath;

test('every published watch page and edition or section-specific guide matches its recording', () => {
  for (const video of videos) {
    assert.equal(match(video.watchPath), video.watchPath);
    assert.equal(match(origin + video.guidePath), video.watchPath);
  }
});

test('one explicit watch link wins over guide links and repeated references', () => {
  const watch = '/videos/add-image-phoenix-community';
  assert.equal(match('/docs/tutorials/find-and-replace', watch + '/?ref=chat', watch), watch);
  assert.equal(match('/docs/tutorials/add-images?edition=pro#turn-on-visual-editing',
    '/docs/tutorials/add-images?edition=community#copy-your-picture'), '/videos/add-image-phoenix-pro');
});

test('distinguishes editions, operating systems and different tasks on the same page', () => {
  assert.equal(match('/docs/tutorials/add-images?edition=community#copy-your-picture'), '/videos/add-image-phoenix-community');
  assert.equal(match('/docs/tutorials/add-html-table#community-insert-table'), '/videos/add-html-table-phoenix-community');
  assert.equal(match('/docs/startup-crash?source=help#linux'), '/videos/repair-phoenix-code-linux');
  assert.equal(match('/docs/Features/find-in-files?edition=community'), '/videos/find-in-files');
  assert.equal(match('/docs/tutorials/add-images'), undefined);
  assert.equal(match('/docs/startup-crash'), undefined);
  assert.equal(match('/docs/tutorials/image-text-layout?edition=community'), undefined);
  assert.equal(match('/docs/tutorials/link-to-section#test-your-link'), undefined);
  assert.equal(match('/docs/tutorials/add-html-table?edition=community#pro-insert-table'), undefined);
  assert.equal(match('/docs/Features/keyboard-shortcuts'), undefined);
});

test('unknown media, malformed links and lookalike hosts cannot supply a player', () => {
  for (const url of ['https://example.com/videos/find-in-files', '//example.com/videos/find-in-files',
    'https://docs.phcode.dev.example.com/videos/find-in-files', 'https://user@docs.phcode.dev/videos/find-in-files',
    'https://[', 'javascript:alert(1)', '/videos/missing', '/tutorials/media/find-in-files.mp4', '#windows']) {
    assert.equal(match(url), undefined, url);
  }
  assert.equal(match('https://[', '/docs/Features/find-in-files#results'), '/videos/find-in-files');
  assert.equal(findAnswerVideo(videos, [{url: '/videos/find-in-files'}], origin + '/').watchPath, '/videos/find-in-files');
});

test('respects plain-text requests and permits questions about text editing', () => {
  for (const question of ['Text only, please.', 'Give me text-only instructions.', 'How do I add a photo without a video?']) {
    assert.equal(prefersTextOnly(question), true);
  }
  assert.equal(prefersTextOnly('How can I find a text-only file?'), false);
});
