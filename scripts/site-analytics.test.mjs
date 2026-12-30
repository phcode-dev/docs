import test from 'node:test';
import assert from 'node:assert/strict';
import {installAnalytics} from '../src/clientModules/site-analytics.mjs';

const site = {
  url: 'https://docs.example.org',
  baseUrl: '/',
  customFields: {practiceArchives: ['hello.zip', 'example.zip']},
};

function browser({url = site.url, webdriver = false, storage = new Map()} = {}) {
  const scripts = [];
  const listeners = {};
  const win = {
    location: new URL(url),
    navigator: {webdriver},
    sessionStorage: {getItem: key => storage.get(key), setItem: (key, value) => storage.set(key, value)},
    document: {
      createElement: tagName => ({tagName}),
      head: {appendChild: script => scripts.push(script.src)},
      addEventListener: (type, fn) => (listeners[type] ??= []).push(fn),
    },
    cancelAnimationFrame() {},
    requestAnimationFrame: fn => fn(),
  };
  const client = installAnalytics(win, site);
  return {
    win, scripts,
    navigate: path => client.onRouteDidUpdate({location: new URL(path, site.url)}),
    fire: (type, target, props) => listeners[type].forEach(fn => fn({type, target, ...props})),
    events: () => win.dataLayer.filter(([kind]) => kind === 'event').map(([, name, data]) => [name, data]),
  };
}

test('previews, automation and explicit QA sessions load neither vendor', () => {
  const storage = new Map();
  for (const options of [
    {url: 'http://127.0.0.1:8208'}, {url: 'https://docs.example.org.preview.test'},
    {webdriver: true}, {url: site.url + '/?docs-qa=1', storage}, {storage},
  ]) {
    const {win, scripts} = browser(options);
    assert.deepEqual(scripts, []);
    assert.equal(win.dataLayer, undefined);
  }
  assert.equal(browser().scripts.length, 2);
});

test('the initial page, another guide and back each count once across tab and hash changes', () => {
  const {win, navigate, events} = browser();
  for (const path of ['/one?utm_source=docs&q=private', '/one?system=linux', '/one#help',
    '/one/', '/two?edition=pro#steps', '/two?edition=community', '/one']) navigate(path);
  const config = win.dataLayer.find(([kind]) => kind === 'config');
  assert.equal(config[2].send_page_view, false);
  assert.deepEqual(events().map(([name]) => name), Array(3).fill('page_view'));
  assert.deepEqual(win.dataLayer.filter(([kind]) => kind === 'set').map(([, data]) => data), [
    {page_location: site.url + '/one?utm_source=docs'},
    {page_location: site.url + '/two', page_referrer: site.url + '/one'},
    {page_location: site.url + '/one', page_referrer: site.url + '/two'},
  ]);
});

test('client navigation uses the new title and skips superseded renders', () => {
  const {win, navigate, events} = browser();
  const frames = new Set();
  win.requestAnimationFrame = fn => { frames.add(fn); return fn; };
  win.cancelAnimationFrame = fn => frames.delete(fn);
  function frame() {
    for (const callback of [...frames]) {
      frames.delete(callback);
      callback();
    }
  }
  win.document.title = 'First';
  navigate('/one');
  navigate('/two');
  frame();
  navigate('/three');
  frame();
  win.document.title = 'Third';
  frame();
  assert.deepEqual(events().map(([, data]) => data.page_title), ['First', 'Third']);
});

test('tab events require a selection change and work with Enter and clicks', () => {
  const {win, fire, events} = browser();
  let selected = false;
  const tab = {
    getAttribute: () => String(selected),
    textContent: 'Linux',
    isConnected: true,
    closest: selector => selector.includes('role="tab"') ? tab : null,
  };
  let frame;
  win.requestAnimationFrame = callback => { frame = callback; };
  fire('keydown', tab, {key: 'ArrowRight'});
  assert.equal(frame, undefined);
  fire('keydown', tab, {key: 'Enter'});
  selected = true;
  frame();
  frame = undefined;
  fire('click', tab);
  assert.equal(frame, undefined);
  selected = false;
  fire('click', tab);
  frame(); // No change to aria-selected.
  fire('click', tab);
  selected = true;
  frame();
  assert.deepEqual(events(), [
    ['tab_select', {tab_name: 'Linux'}],
    ['tab_select', {tab_name: 'Linux'}],
  ]);
});

test('download clicks include the starter and its built ZIP, excluding off-site and cancelled links', () => {
  const {fire, events} = browser();
  function click(path, download = false, defaultPrevented = false) {
    const link = new URL(path, site.url);
    link.hasAttribute = attr => attr === 'download' && download;
    fire('click', {closest: selector => selector === 'article a[href]' ? link : null}, {defaultPrevented});
  }
  click('/tutorials/hello.zip');
  click('/tutorials/assets/notes.md?source=test', true);
  click('/assets/files/example-' + 'a'.repeat(32) + '.zip');
  click('/assets/files/unrelated-' + 'a'.repeat(32) + '.zip');
  click('/tutorials/media/image.jpg');
  click('https://other.example/tutorials/file.zip', true);
  click('/tutorials/ignored.zip', true, true);
  assert.deepEqual(events().map(([name, data]) => [name, data.file_name]), [
    ['practice_file_download', 'hello.zip'],
    ['practice_file_download', 'notes.md'],
    ['practice_file_download', 'example.zip'],
  ]);
  assert.equal(events()[1][1].link_url, site.url + '/tutorials/assets/notes.md');
});

test('a video resuming after buffering does not generate another start', () => {
  const {fire, events} = browser();
  const video = {tagName: 'VIDEO', currentSrc: site.url + '/tutorials/media/guide.mp4'};
  for (const type of ['playing', 'playing', 'ended', 'ended']) fire(type, video);
  fire('playing', {...video, currentSrc: 'https://example.com/tutorials/media/guide.mp4'});
  assert.deepEqual(events().map(([name]) => name), ['tutorial_video_start', 'tutorial_video_complete']);
});

function playedRanges(...ranges) {
  return {length: ranges.length, start: i => ranges[i][0], end: i => ranges[i][1]};
}

test('video milestones count distinct playback once, including the last update at the end', () => {
  const {fire, events} = browser();
  const url = site.url + '/tutorials/media/demo.mp4';
  const video = {tagName: 'VIDEO', currentSrc: url + '?private=1#t=5', duration: 20};
  fire('playing', video);
  for (const seconds of [4, 5, 5, 13, 16]) {
    video.played = playedRanges([0, seconds]);
    fire('timeupdate', video);
  }
  fire('playing', video);
  video.played = playedRanges([0, 19.9999]);
  fire('ended', video);
  fire('ended', video);
  assert.deepEqual(events(), [
    ['tutorial_video_start', {video_url: url}],
    ...[25, 50, 75, 100].map(n => ['tutorial_video_' + n, {video_url: url, video_percent: n}]),
    ['tutorial_video_complete', {video_url: url}],
  ]);
});

test('a seek to the end counts only the ranges played, even if updates were sparse', () => {
  const {fire, events} = browser();
  const video = {tagName: 'VIDEO', currentSrc: site.url + '/tutorials/media/a.mp4',
    duration: 20, currentTime: 20, played: playedRanges([0, 9], [18, 20])};
  fire('playing', video);
  fire('ended', video);
  assert.deepEqual(events().map(([name]) => name), [
    'tutorial_video_start', 'tutorial_video_25', 'tutorial_video_50', 'tutorial_video_complete',
  ]);
});

test('milestones require a started local video and a finite duration, and follow a new source', () => {
  const {fire, events} = browser();
  const video = {tagName: 'VIDEO', currentSrc: site.url + '/tutorials/media/a.mp4',
    played: playedRanges([0, 4]), duration: 12};
  fire('timeupdate', video);
  for (const src of ['https://example.org/tutorials/media/a.mp4', site.url + '/unrelated/a.mp4']) {
    const other = {...video, currentSrc: src};
    fire('playing', other);
    fire('timeupdate', other);
    fire('ended', other);
  }
  assert.deepEqual(events(), []);
  fire('playing', video);
  for (const duration of [0, NaN, Infinity, 12]) {
    video.duration = duration;
    fire('timeupdate', video);
  }
  video.currentSrc = site.url + '/tutorials/media/b.mp4';
  video.played = playedRanges([0, 7]);
  fire('timeupdate', video);
  fire('playing', video);
  fire('timeupdate', video);
  assert.deepEqual(events().map(([name, data]) => [name, data.video_url.split('/').pop()]), [
    ['tutorial_video_start', 'a.mp4'], ['tutorial_video_25', 'a.mp4'],
    ['tutorial_video_start', 'b.mp4'], ['tutorial_video_25', 'b.mp4'], ['tutorial_video_50', 'b.mp4'],
  ]);
});

test('a resumed player and another player on the page have independent coverage', () => {
  const {fire, events} = browser();
  const first = {tagName: 'VIDEO', currentSrc: site.url + '/tutorials/media/a.mp4',
    duration: 20, played: playedRanges([0, 5])};
  const second = {...first, currentSrc: site.url + '/tutorials/media/b.mp4'};
  for (const player of [first, second]) {
    fire('playing', player);
    fire('timeupdate', player);
  }
  first.currentSrc += '#t=5';
  first.played = playedRanges([0, 10]);
  fire('playing', first);
  fire('timeupdate', first);
  assert.deepEqual(events().map(([name]) => name), [
    'tutorial_video_start', 'tutorial_video_25', 'tutorial_video_start', 'tutorial_video_25',
    'tutorial_video_50',
  ]);
});

function videoLibrary() {
  const {win, fire, events} = browser();
  const timers = new Map();
  let id = 0;
  win.setTimeout = callback => { timers.set(++id, callback); return id; };
  win.clearTimeout = key => timers.delete(key);
  const library = {dataset: {videoResults: '8'}};
  const input = {
    type: 'search', isConnected: true, value: 'private words',
    closest: selector => selector === '[data-video-results]' ? library : null,
  };
  function click(videoList, path, defaultPrevented = false) {
    const link = Object.assign(new URL(path, site.url), {dataset: {videoList}});
    fire('click', {closest: selector => selector === 'a[data-video-list]' ? link : null}, {defaultPrevented});
  }
  function settle() {
    for (const callback of [...timers.values()]) callback();
    timers.clear();
  }
  return {fire, events, input, library, click, settle};
}

test('video selections distinguish the library from related links and omit URL parameters', () => {
  const {fire, input, events, click, settle} = videoLibrary();
  fire('input', input);
  click('library', '/videos/example?private=query#time');
  settle(); // A quick selection records the search once before navigation.
  click('related', '/videos/next');
  click('related', 'https://other.example/videos/other');
  click('library', '/blog/article');
  click('library', '/videos/cancelled', true);
  click('other', '/videos/unknown');
  assert.deepEqual(events(), [
    ['video_library_search', {result_count: 8}],
    ['video_library_select', {video_path: '/videos/example'}],
    ['video_related_select', {video_path: '/videos/next'}],
  ]);
});

test('library searches send only the final result count after typing settles', () => {
  const {fire, input, library, events, settle} = videoLibrary();
  fire('input', input);
  fire('input', input);
  assert.deepEqual(events(), []);
  library.dataset.videoResults = '0';
  settle();
  fire('input', input);
  library.dataset.videoResults = '2';
  settle();
  fire('input', input);
  fire('input', input, {isComposing: true});
  settle();
  fire('input', {...input, closest: () => null});
  settle();
  fire('input', input);
  input.value = ' ';
  settle();
  fire('input', {...input, value: 'another search', isConnected: false});
  settle();
  assert.deepEqual(events(), [
    ['video_library_no_results', {result_count: 0}],
    ['video_library_search', {result_count: 2}],
  ]);
});
