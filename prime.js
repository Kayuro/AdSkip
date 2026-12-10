(() => {
  const AD_TIMER = [
    '.atvwebplayersdk-ad-timer-text',
    '.atvwebplayersdk-adtimeindicator-text',
    '[class*="ad-timer"]',
    '[class*="adtimeindicator"]',
    '[data-testid*="ad-timer"]'
  ].join(',');

  let inAd = false;
  let lastSeek = 0;

  AS.onChange((st) => {
    if (!st.enabled && inAd) {
      AS.restore();
      inAd = false;
    }
  });

  const remaining = (txt) => {
    const m = txt.match(/(\d+):(\d{2})(?!.*\d+:\d{2})/);
    return m ? +m[1] * 60 + +m[2] : null;
  };

  setInterval(() => {
    if (!AS.st.enabled) return;
    const timer = [...document.querySelectorAll(AD_TIMER)].find(AS.visible);

    if (!timer) {
      if (inAd) {
        AS.restore();
        inAd = false;
      }
      return;
    }

    if (!inAd) AS.count();
    inAd = true;

    if (AS.clickSkip('button, [role="button"], div[class*="skip"]')) return;

    const left = remaining(timer.textContent);
    const now = Date.now();
    for (const v of document.querySelectorAll('video')) {
      if (!(v.readyState > 0 && v.duration > 0)) continue;
      AS.fast(v, false);
      if (left && left > 1 && now - lastSeek > 1500 && isFinite(v.duration)) {
        lastSeek = now;
        try { v.currentTime = Math.min(v.currentTime + left - 0.5, v.duration - 0.2); } catch {}
      }
    }
  }, 250);
})();
