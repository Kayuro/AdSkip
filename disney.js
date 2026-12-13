(() => {
  const RE = /^(publicités|publicité|pub|annonce|ad|ads|advertisement)(?![a-zà-ÿ])[\s·•:|\-\d\/surof]*$/i;
  const SEL = '[class*="ad-badge" i], [data-testid*="ad-badge" i], [class*="adBadge"], [data-gv2elementkey*="adBadge" i], [class*="ad-countdown" i]';

  const playing = () => /^\/([a-z]{2}-[a-z]{2}\/)?(play|video)\//i.test(location.pathname);
  const area = () => document.querySelector('disney-web-player, #hudson-wrapper, .btm-media-player') || document.querySelector('video')?.parentElement;

  AS.watch({
    isAd: () => {
      if (!playing()) return false;
      if ([...document.querySelectorAll(SEL)].some((e) => e.offsetParent !== null)) return true;
      return AS.leaves(area(), RE);
    },
    videos: () => {
      const out = [...document.querySelectorAll('video')];
      const p = document.querySelector('disney-web-player');
      if (p && p.shadowRoot) out.push(...p.shadowRoot.querySelectorAll('video'));
      return out;
    },
    every: 500
  });
})();
