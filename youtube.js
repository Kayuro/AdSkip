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

    if (!inAd) AS.count();
    inAd = true;

    const v = player.querySelector('video');
    if (v) AS.fast(v, true);

    player.querySelectorAll(SKIP_BTN).forEach((b) => b.offsetParent && AS.press(b));
    AS.clickSkip('button, [role="button"]', player);
  };

  setInterval(run, 100);
})();
