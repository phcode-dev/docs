const measurementId = 'G-XMWSCV9SP1';
const clarityId = 'nq44d74m1v';

function isTestSession(win) {
  if (win.navigator.webdriver) return true;
  const optOut = new URLSearchParams(win.location.search).get('docs-qa') === '1';
  try {
    if (optOut) win.sessionStorage.setItem('docs-qa', '1');
    return win.sessionStorage.getItem('docs-qa') === '1';
  } catch {
    // A browser may block storage even when the page itself loads.
    return optOut;
  }
}

function loadScript(doc, src) {
  const script = doc.createElement('script');
  script.async = true;
  script.src = src;
  doc.head.appendChild(script);
}

function trackVideos(doc, origin, mediaPath, send) {
  // Capture native events, which don't bubble. A tab or client-side navigation
  // can reuse a player for a different recording.
  const players = new WeakMap();
  doc.addEventListener('playing', ({target}) => {
    if (target.tagName !== 'VIDEO' || !target.currentSrc) return;
    const url = new URL(target.currentSrc);
    if (url.origin !== origin || !url.pathname.startsWith(mediaPath)) return;
    const videoUrl = url.origin + url.pathname;
    const previous = players.get(target);
    if (previous?.videoUrl === videoUrl) {
      previous.source = target.currentSrc;
      return;
    }
    players.set(target, {source: target.currentSrc, videoUrl, next: 25, ended: false});
    send('tutorial_video_start', {video_url: videoUrl});
  }, true);

  function progress({target, type}) {
    const state = players.get(target);
    if (!state || target.currentSrc !== state.source) return;

    // played merges overlapping ranges. Skipping ahead and replaying the same
    // section must not count as watching more of the recording.
    const {duration, played} = target;
    if (state.next <= 100 && Number.isFinite(duration) && duration > 0) {
      let seconds = 0;
      for (let i = 0; i < played.length; i++) seconds += played.end(i) - played.start(i);
      // Allow a millisecond for media timestamp rounding.
      while (state.next <= 100 && seconds + 0.001 >= duration * state.next / 100) {
        send('tutorial_video_' + state.next, {video_url: state.videoUrl, video_percent: state.next});
        state.next += 25;
      }
    }
    // Keep the historical end event separate. A seek can reach the end.
    if (type === 'ended' && !state.ended) {
      state.ended = true;
      send('tutorial_video_complete', {video_url: state.videoUrl});
    }
  }
  doc.addEventListener('timeupdate', progress, true);
  doc.addEventListener('ended', progress, true);
}

function trackInteractions(win, {baseUrl, customFields}, send) {
  const doc = win.document;
  const assets = baseUrl + 'tutorials/';

  function selectTab(event) {
    if (event.type === 'keydown' && event.key !== 'Enter') return;
    const tab = event.target.closest?.('article .tabs [role="tab"]');
    if (tab?.getAttribute('aria-selected') !== 'false') return;
    // Docusaurus updates the selected tab after this capture-phase event.
    win.requestAnimationFrame(() => {
      if (tab.isConnected && tab.getAttribute('aria-selected') === 'true') {
        send('tab_select', {tab_name: tab.textContent.trim().slice(0, 100)});
      }
    });
  }
  doc.addEventListener('click', selectTab, true);
  doc.addEventListener('keydown', selectTab, true);

  // Read the filtered count after typing settles or just before a selection.
  // Never put search terms in analytics.
  let searchTimer;
  let pendingSearch;
  function recordSearch() {
    if (!pendingSearch) return;
    win.clearTimeout(searchTimer);
    const input = pendingSearch;
    pendingSearch = undefined;
    if (!input.isConnected || !input.value.trim()) return;
    const count = Number(input.closest('[data-video-results]')?.dataset.videoResults);
    if (!Number.isInteger(count) || count < 0) return;
    send(count ? 'video_library_search' : 'video_library_no_results', {result_count: count});
  }
  doc.addEventListener('input', ({target, isComposing}) => {
    if (target.type !== 'search' || !target.closest('[data-video-results]')) return;
    win.clearTimeout(searchTimer);
    pendingSearch = undefined;
    if (isComposing || !target.value.trim()) return;
    pendingSearch = target;
    searchTimer = win.setTimeout(recordSearch, 1000);
  });

  // Capture the click before Docusaurus handles navigation. A visit to a
  // watch page alone can't tell us whether a reader picked a recommendation.
  doc.addEventListener('click', event => {
    const link = event.target.closest?.('a[data-video-list]');
    if (event.defaultPrevented || !link || link.origin !== win.location.origin ||
        !link.pathname.startsWith(baseUrl + 'videos/')) return;
    const list = link.dataset.videoList;
    if (list === 'library' || list === 'related') {
      if (list === 'library') recordSearch();
      send(list === 'library' ? 'video_library_select' : 'video_related_select', {video_path: link.pathname});
    }
  }, true);

  doc.addEventListener('click', event => {
    if (event.defaultPrevented) return;
    const link = event.target.closest?.('article a[href]');
    if (!link || link.origin !== win.location.origin) return;
    const file = link.pathname.split('/').pop();
    // Markdown ZIP links can be fingerprinted by the Docusaurus asset loader.
    const tutorial = link.pathname.startsWith(assets);
    const bundled = link.pathname.startsWith(baseUrl + 'assets/files/');
    const name = bundled ? file.replace(/-[a-f0-9]{32}\.zip$/, '.zip') : file;
    const project = (tutorial || bundled) && customFields.practiceArchives.includes(name);
    if (!project && !(tutorial && link.hasAttribute('download'))) return;
    send('practice_file_download', {file_name: name, link_url: link.origin + link.pathname});
  });

  trackVideos(doc, win.location.origin, assets + 'media/', send);
}

export function installAnalytics(win, site) {
  const {url} = site;
  if (win.location.origin !== url || isTestSession(win)) return {};

  const doc = win.document;
  win.dataLayer = win.dataLayer || [];
  function gtag() { win.dataLayer.push(arguments); }
  win.gtag = gtag;
  gtag('js', new Date());
  gtag('config', measurementId, {send_page_view: false, anonymize_ip: true});
  loadScript(doc, 'https://www.googletagmanager.com/gtag/js?id=' + measurementId);
  win.clarity = win.clarity || function () {
    (win.clarity.q = win.clarity.q || []).push(arguments);
  };
  loadScript(doc, 'https://www.clarity.ms/tag/' + clarityId);

  const send = (event, params) => gtag('event', event, params);
  trackInteractions(win, site, send);

  // GA4 history-based views must be disabled for this stream. Docusaurus
  // changes history on a tab switch, a heading jump and a real navigation.
  let lastPath;
  let pendingView;
  function onRouteDidUpdate({location}) {
    const path = location.pathname.replace(/\/$/, '') || '/';
    if (path === lastPath) return;
    const previous = lastPath;
    lastPath = path;
    // Keep campaign attribution on entry without passing search text or tab state.
    const page = new URL(url + path);
    if (!previous) {
      for (const [key, value] of new URLSearchParams(location.search)) {
        if (/^(utm_\w+|gclid|dclid|gbraid|wbraid)$/.test(key)) page.searchParams.set(key, value);
      }
    }
    gtag('set', {
      page_location: page.href,
      ...(previous && {page_referrer: url + previous}),
    });
    // Helmet defers title updates to an animation frame. Wait until that frame
    // has finished, even when the tab switches again during rendering.
    win.cancelAnimationFrame(pendingView);
    const recordView = () => {
      send('page_view', {page_title: doc.title});
    };
    if (!previous) {
      recordView(); // The initial title is already in the server-rendered HTML.
    } else {
      pendingView = win.requestAnimationFrame(() => {
        pendingView = win.requestAnimationFrame(recordView);
      });
    }
  }
  return {onRouteDidUpdate};
}
