(() => {
  const SKIP = [
    '.ytp-skip-ad-button',
    '.ytp-ad-skip-button',
    '.ytp-ad-skip-button-modern',
    '.ytp-ad-skip-button-slot button',
    '.ytp-ad-overlay-close-button',
    'button[id^="skip-button"]'
  ].join(',');

  let player = null;
  let inAd = false;
  let skipObs = null;

  const skip = () => {
    if (!player) return;
    player.querySelectorAll(SKIP).forEach((b) => b.offsetParent && AS.press(b));
    AS.clickSkip('button, [role="button"]', player);
  };

  const check = () => {
    if (!player) return;
    const ad = AS.st.enabled && (player.classList.contains('ad-showing') || player.classList.contains('ad-interrupting'));

    if (ad && !inAd) {
      inAd = true;
      AS.count();
      skipObs = new MutationObserver(skip);
      skipObs.observe(player, { childList: true, subtree: true });
    }
    if (!ad && inAd) {
      inAd = false;
      skipObs && skipObs.disconnect();
      skipObs = null;
      AS.restore();
      return;
    }
    if (!ad) return;

    const v = player.querySelector('video');
    if (v) AS.fast(v, false);
    skip();
  };

  const attach = (p) => {
    player = p;
    new MutationObserver(check).observe(p, { attributes: true, attributeFilter: ['class'] });
    p.addEventListener('playing', check, true);
    check();
  };

  const find = () => document.querySelector('#movie_player, ytmusic-player .html5-video-player, .html5-video-player');

  const wait = new MutationObserver(() => {
    const p = find();
    if (p && p !== player) {
      wait.disconnect();
      attach(p);
    }
  });

  const start = () => {
    const p = find();
    if (p) attach(p);
    else wait.observe(document.documentElement, { childList: true, subtree: true });
  };

  AS.onChange(check);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
