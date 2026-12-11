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
  let timer = null;
  let lastT = -1;
  let lastMove = 0;

  const force = () => {
    const v = player && player.querySelector('video');
    if (!v) return;
    if (!v.muted) v.muted = true;
    if (v.playbackRate !== 16) {
      try { v.playbackRate = 16; } catch {}
    }
    if (v.paused) v.play().catch(() => {});

    const now = Date.now();
    if (Math.abs(v.currentTime - lastT) > 0.01) {
      lastT = v.currentTime;
      lastMove = now;
    }
    if (isFinite(v.duration) && v.duration > 0) {
      const b = v.buffered;
      const end = b.length ? b.end(b.length - 1) : 0;
      const target = Math.min(v.duration - 0.1, end - 0.25);
      if (target > v.currentTime + 1) {
        try { v.currentTime = target; } catch {}
      }
      if (v.duration - v.currentTime < 0.5 && now - lastMove > 400) {
        lastMove = now;
        try { v.currentTime = v.duration; } catch {}
        v.dispatchEvent(new Event('ended'));
      }
    }
    skip();
  };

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
      const v = player.querySelector('video');
      if (v) AS.fast(v, false);
      lastT = -1;
      lastMove = Date.now();
      skipObs = new MutationObserver(skip);
      skipObs.observe(player, { childList: true, subtree: true });
      timer = setInterval(force, 150);
    }
    if (!ad && inAd) {
      inAd = false;
      skipObs && skipObs.disconnect();
      skipObs = null;
      clearInterval(timer);
      timer = null;
      AS.restore();
      return;
    }
    if (ad) force();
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
