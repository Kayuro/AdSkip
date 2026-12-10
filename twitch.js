(() => {
  const AD = [
    '[data-a-target="video-ad-label"]',
    '[data-a-target="video-ad-countdown"]',
    '[data-test-selector="ad-banner-default-text"]',
    '[aria-label*="Ad break" i]',
    '[aria-label*="Pause publicitaire" i]'
  ].join(',');

  const root = document.documentElement;
  let inAd = false;
  let saved = null;

  const stop = () => {
    root.classList.remove('as-tw-ad');
    const v = document.querySelector('video');
    if (v && saved) v.muted = saved.muted;
    saved = null;
    inAd = false;
  };

  AS.onChange((st) => !st.enabled && inAd && stop());

  setInterval(() => {
    if (!AS.st.enabled) return;
    const ad = [...document.querySelectorAll(AD)].some((e) => e.offsetParent !== null);
    const v = document.querySelector('video');

    if (!ad) {
      if (inAd) stop();
      return;
    }
    if (!inAd) {
      inAd = true;
      AS.count();
      if (v) saved = { muted: v.muted };
      root.classList.add('as-tw-ad');
    }
    if (v) v.muted = true;
  }, 300);
})();
