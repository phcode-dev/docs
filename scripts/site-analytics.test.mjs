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
