let pendingScroll;

function headingId(hash) {
  try {
    return decodeURIComponent(hash.slice(1));
  } catch {
    return null;
  }
}

// Preserve older bookmarks when a section moves into a tab. An explicit
// choice must always win, including when a reader switches tabs manually.
function tabSearchForBookmark({hash, search}, key) {
  if (!hash || !key) return null;
  const query = new URLSearchParams(search);
  if (query.has(key)) return null;
  const id = headingId(hash);
  if (!id) return null;
  const params = document.getElementById(id)?.dataset.searchParams;
  const value = new URLSearchParams(params).get(key);
  if (!value) return null;
  query.set(key, value);
  return query.toString();
}

function onRouteDidUpdate({location, previousLocation}) {
  pendingScroll?.disconnect();
  pendingScroll = undefined;
  const {pathname, hash, search} = location;
  const id = hash && headingId(hash);
  if (!id) return;
  const sameAnchor = pathname === previousLocation?.pathname && hash === previousLocation.hash;
  const target = document.getElementById(id);
  const tabParams = target?.dataset.searchParams;
  if (!tabParams) {
    if (sameAnchor) return;
    // Both the browser and Docusaurus can follow an anchor before tabs restore
    // saved choices. Leave reloads and browser history restoration alone.
    const enteringPage = previousLocation
      ? previousLocation.pathname !== pathname
      : performance.getEntriesByType('navigation')[0]?.type === 'navigate';
    if (enteringPage && target?.closest('article')?.querySelector('[role="tablist"]')) {
      const top = target.offsetTop;
      const frame = requestAnimationFrame(() => {
        pendingScroll = undefined;
        if (target.isConnected && target.offsetTop !== top && target.getClientRects().length) {
          target.scrollIntoView({behavior: 'instant'});
        }
      });
      pendingScroll = {disconnect: () => cancelAnimationFrame(frame)};
    }
    return;
  }
  if (!search) return;
  const query = new URLSearchParams(search);
  const previousQuery = sameAnchor ? new URLSearchParams(previousLocation.search) : null;
  for (const [key, value] of new URLSearchParams(tabParams)) {
    // Only scroll on a query-only update when filling a missing bookmark key.
    if (query.get(key) !== value || previousQuery?.has(key)) return;
  }

  // Hydration can replace the original heading before its tab becomes visible.
  function scrollWhenVisible() {
    if (document.documentElement.dataset.hasHydrated === 'false') return;
    const heading = document.getElementById(id);
    if (heading?.getClientRects().length) {
      observer.disconnect();
      pendingScroll = undefined;
      heading.scrollIntoView();
    }
  }
  const observer = new MutationObserver(scrollWhenVisible);
  pendingScroll = observer;
  observer.observe(document.documentElement, {
    subtree: true, childList: true, attributes: true, attributeFilter: ['hidden', 'data-has-hydrated'],
  });
  scrollWhenVisible();
}

module.exports = {onRouteDidUpdate, tabSearchForBookmark};
