export function observePlayback(video) {
  const doc = video.ownerDocument;
  const win = doc.defaultView;
  // Native controls still work when automatic visibility tracking is absent.
  if (!win?.IntersectionObserver || !win.matchMedia) return undefined;
  const reducedMotion = win.matchMedia('(prefers-reduced-motion: reduce)');
  let visible = false;
  let pausedByReader = false;
  let automaticPausePending = false;

  const pause = () => {
    if (!video.paused) {
      automaticPausePending = true;
      video.pause();
    }
  };
  const syncPlayback = () => {
    if (!visible || doc.hidden) {
      pause();
      return;
    }
    // Starting a deferred video before its metadata loads can stall WebKit
    // on the first frame. Only prepare the player currently in view.
    if (video.preload === 'none') video.preload = 'metadata';
    if (video.readyState === video.HAVE_NOTHING) return;
    if (!reducedMotion.matches && !pausedByReader && video.paused && !video.ended) {
      // Browsers may decline autoplay; native controls remain available.
      video.play().catch(() => {});
    }
  };
  const onPause = () => {
    if (!automaticPausePending && !video.ended) pausedByReader = true;
    automaticPausePending = false;
  };
  const onPlay = () => {
    pausedByReader = false;
    if (!visible || doc.hidden) pause();
  };
  const onMotionChange = () => {
    if (reducedMotion.matches) pause();
    else syncPlayback();
  };
  const observer = new win.IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting && entry.intersectionRatio >= 0.25;
    syncPlayback();
  }, {threshold: [0, 0.25]});

  video.muted = true;
  video.addEventListener('loadedmetadata', syncPlayback);
  video.addEventListener('pause', onPause);
  video.addEventListener('play', onPlay);
  doc.addEventListener('visibilitychange', syncPlayback);
  reducedMotion.addEventListener('change', onMotionChange);
  observer.observe(video);

  return () => {
    observer.disconnect();
    doc.removeEventListener('visibilitychange', syncPlayback);
    reducedMotion.removeEventListener('change', onMotionChange);
    video.removeEventListener('loadedmetadata', syncPlayback);
    video.removeEventListener('pause', onPause);
    video.removeEventListener('play', onPlay);
    video.pause();
  };
}
