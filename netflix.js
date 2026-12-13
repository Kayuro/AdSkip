(() => {
  const AD_SEL = [
    '[data-uia*="ads-info"]',
    '[data-uia*="ad-break"]',
    '[data-uia*="advert"]',
    '[data-uia*="ad-countdown"]',
    '[class*="AdsInfo"]',
    '[class*="ad-break"]',
    '[class*="adBreak"]'
  ].join(',');
  const AD_TXT = /^(publicité|publicités|pub|annonce|ad|ads|advertisement)\b|^(publicité|ad)\s*[·•|]?\s*\d+:\d{2}$/i;

  let inAd = false;
  let timer = null;

  const isAd = () => {
    if ([...document.querySelectorAll(AD_SEL)].some((e) => e.offsetParent !== null)) return true;
    const root = document.querySelector('[data-uia="watch-video"], .watch-video');
    if (!root) return false;
    for (const e of root.querySelectorAll('span, div')) {
      if (e.children.length === 0 && e.offsetParent !== null && AD_TXT.test(e.textContent.trim())) return true;
    }
    return false;
  };

  const force = () => {
    for (const v of document.querySelectorAll('video')) {
      AS.fast(v, false);
      if (v.playbackRate !== 16) {
        try { v.playbackRate = 16; } catch {}
      }
      if (!v.muted) v.muted = true;
    }
  };

  const stop = () => {
    clearInterval(timer);
    timer = null;
    inAd = false;
    AS.restore();
  };

  AS.onChange((st) => !st.enabled && inAd && stop());

  setInterval(() => {
    if (!AS.st.enabled || !location.pathname.startsWith('/watch')) {
      if (inAd) stop();
      return;
    }
    const ad = isAd();
    if (ad && !inAd) {
      inAd = true;
      AS.count();
      force();
      timer = setInterval(force, 150);
    } else if (!ad && inAd) {
      stop();
    }
  }, 400);
})();
