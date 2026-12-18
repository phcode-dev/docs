let pendingScroll;

function onRouteDidUpdate({location, previousLocation}) {
  pendingScroll?.disconnect();
  pendingScroll = undefined;
  const {pathname, hash, search} = location;
  if (!hash || (pathname === previousLocation?.pathname && hash === previousLocation.hash)) {
    return;
  }

  let id;
  try {
    id = decodeURIComponent(hash.slice(1));
  } catch {
    return;
  }
  const target = document.getElementById(id);
  const tabParams = target?.dataset.searchParams;
  if (!tabParams) {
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
  for (const [key, value] of new URLSearchParams(tabParams)) {
    if (query.get(key) !== value) return;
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

module.exports = {onRouteDidUpdate};
