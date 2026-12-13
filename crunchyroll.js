(() => {
  const RE = /^(publicités|publicité|pub|annonce|ad|ads|advertisement|anuncio|werbung)(?![a-zà-ÿ])[\s·•:|\-\d\/surof]*$/i;

  const imaVideos = () =>
    [...document.querySelectorAll('.ima-ad-container video, [class*="ima-ad"] video, [class*="ad-player" i] video')].filter(
      (v) => v.offsetParent !== null && !v.paused
    );

  const area = () => {
    const v = document.querySelector('video');
    return v && (v.closest('[id*="player" i], [class*="player" i]') || v.parentElement);
  };

  AS.watch({
    isAd: () => imaVideos().length > 0,
    videos: imaVideos,
    seek: true
  });

  AS.watch({
    isAd: () =>
      !imaVideos().length &&
      ([...document.querySelectorAll('[data-testid*="ad-break" i], [class*="ad-overlay" i], [class*="adBreak"]')].some(
        (e) => e.offsetParent !== null
      ) ||
        AS.leaves(area(), RE)),
    videos: () => document.querySelectorAll('video')
  });
})();
