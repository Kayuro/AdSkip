(() => {
  const SKIP_BTN = [
    '.ytp-skip-ad-button',
    '.ytp-ad-skip-button',
    '.ytp-ad-skip-button-modern',
    '.ytp-ad-skip-button-slot button',
    '.ytp-ad-overlay-close-button',
    'button[id^="skip-button"]'
  ].join(',');

  let inAd = false;
  let observed = null;
  let lastT = -1;
  let lastMove = 0;

  const push = (v) => {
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

      const nearEnd = v.duration - v.currentTime < 0.5;
      if (nearEnd && now - lastMove > 400) {
        lastMove = now;
        try { v.currentTime = v.duration; } catch {}
        v.dispatchEvent(new Event('ended'));
      }
    }
  };

  AS.onChange((st) => {
    if (!st.enabled && inAd) {
      AS.restore();
      inAd = false;
    }
  });

  const findPlayer = () =>
    document.querySelector('#movie_player, ytmusic-player .html5-video-player, .html5-video-player');

  const run = () => {
    if (!AS.st.enabled) return;
    const player = findPlayer();
    if (!player) return;

    if (observed !== player) {
      observed = player;
      new MutationObserver(run).observe(player, {
        attributes: true,
        attributeFilter: ['class', 'style', 'aria-hidden'],
        childList: true,
        subtree: true
      });
    }

    const isAd = player.classList.contains('ad-showing') || player.classList.contains('ad-interrupting');

    if (!isAd) {
      if (inAd) {
        AS.restore();
        inAd = false;
      }
      return;
    }

    if (!inAd) {
      AS.count();
      lastT = -1;
      lastMove = Date.now();
    }
    inAd = true;

    const v = player.querySelector('video');
    if (v) {
      AS.fast(v, false);
      push(v);
    }

    player.querySelectorAll(SKIP_BTN).forEach((b) => b.offsetParent && AS.press(b));
    AS.clickSkip('button, [role="button"]', player);
  };

  setInterval(run, 100);
})();
