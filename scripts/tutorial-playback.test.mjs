import assert from 'node:assert/strict';
import test from 'node:test';
import {observePlayback} from '../src/components/Video/playback.mjs';

function player({reduced = false, hidden = false} = {}) {
  const motion = Object.assign(new EventTarget(), {matches: reduced});
  let intersect;
  const doc = Object.assign(new EventTarget(), {
    hidden,
    defaultView: {
      matchMedia: () => motion,
      IntersectionObserver: class {
        constructor(callback) { intersect = callback; }
        observe() {}
        disconnect() { intersect = undefined; }
      },
    },
  });
  const video = Object.assign(new EventTarget(), {
    ownerDocument: doc, preload: 'none', readyState: 0, HAVE_NOTHING: 0,
    paused: true, ended: false, plays: 0,
    async play() {
      this.plays++;
      this.paused = false;
      this.dispatchEvent(new Event('play'));
    },
    pause() {
      if (this.paused) return;
      this.paused = true;
      this.dispatchEvent(new Event('pause'));
    },
  });
  return {
    video, doc, disconnect: observePlayback(video),
    show: ratio => intersect([{isIntersecting: ratio > 0, intersectionRatio: ratio}]),
    ready() {
      video.readyState = 1;
      video.dispatchEvent(new Event('loadedmetadata'));
    },
  };
}

test('defer loading until visible and wait for metadata before autoplay', () => {
  const {video, doc, show, ready} = player({hidden: true});
  show(1);
  assert.equal(video.preload, 'none');
  show(0.1);
  doc.hidden = false;
  doc.dispatchEvent(new Event('visibilitychange'));
  assert.equal(video.preload, 'none');
  show(0.5);
  assert.equal(video.preload, 'metadata');
  assert.equal(video.plays, 0);
  ready();
  assert.equal(video.muted, true);
  assert.equal(video.plays, 1);
});

test('late metadata cannot start playback offscreen or after unmount', () => {
  const {video, show, ready, disconnect} = player();
  show(1);
  show(0);
  ready();
  assert.equal(video.plays, 0);
  show(1);
  assert.equal(video.plays, 1);
  disconnect();
  ready();
  assert.equal(video.paused, true);
  assert.equal(video.plays, 1);
});

test('returning to a video respects reduced motion, manual pauses and the end of the recording', () => {
  const reduced = player({reduced: true});
  reduced.show(1);
  reduced.ready();
  assert.equal(reduced.video.preload, 'metadata');
  assert.equal(reduced.video.plays, 0);
  const {video, show, ready} = player();
  ready();
  show(1);
  show(0);
  assert.equal(video.paused, true);
  show(1);
  assert.equal(video.plays, 2);
  video.pause();
  show(0);
  show(1);
  assert.equal(video.plays, 2);
  video.play();
  video.ended = true;
  video.pause();
  show(0);
  show(1);
  assert.equal(video.plays, 3);
});
