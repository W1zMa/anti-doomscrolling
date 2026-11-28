(() => {
  const BLOCKED_PAGE = chrome.runtime.getURL("blocked.html");

  const RULES = [
    // youtube.com/shorts, youtube.com/shorts/<id>
    { host: /(^|\.)youtube\.com$/i, path: /^\/shorts(\/|$)/i },
    // instagram.com/reels, /reel/<id>, /<username>/reels
    { host: /(^|\.)instagram\.com$/i, path: /^\/([^/]+\/)?reels?(\/|$)/i },
    // весь tiktok.com
    { host: /(^|\.)tiktok\.com$/i, path: /^/ }
  ];

  function isBlocked(url) {
    let u;
    try {
      u = new URL(url, location.href);
    } catch {
      return false;
    }
    if (u.protocol !== "http:" && u.protocol !== "https:") return false;
    return RULES.some((r) => r.host.test(u.hostname) && r.path.test(u.pathname));
  }

  let leaving = false;

  function goBlocked(replace) {
    if (leaving) return;
    leaving = true;
    if (replace) location.replace(BLOCKED_PAGE);
    else location.assign(BLOCKED_PAGE);
  }

  function checkCurrentUrl() {
    if (isBlocked(location.href)) goBlocked(true);
  }

  checkCurrentUrl();
  if (leaving) return;

  window.addEventListener(
    "click",
    (e) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = e.target instanceof Element ? e.target.closest("a[href]") : null;
      if (!link || !isBlocked(link.href)) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      goBlocked(false);
    },
    true
  );

  if (window.navigation) {
    navigation.addEventListener("navigate", (e) => {
      if (!isBlocked(e.destination.url)) return;
      if (e.cancelable) {
        e.preventDefault();
        goBlocked(false);
      }
    });
    navigation.addEventListener("navigatesuccess", checkCurrentUrl);
  }
  window.addEventListener("popstate", checkCurrentUrl);
  document.addEventListener("yt-navigate-finish", checkCurrentUrl);

  let lastUrl = location.href;
  setInterval(() => {
    if (location.href !== lastUrl) {
      lastUrl = location.href;
      checkCurrentUrl();
    }
  }, 400);
})();
