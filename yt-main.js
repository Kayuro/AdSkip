(() => {
  const ORDER = ['highres', 'hd2880', 'hd2160', 'hd1440', 'hd1080', 'hd720', 'large', 'medium', 'small', 'tiny'];
  const HEIGHT = { highres: 4320, hd2880: 2880, hd2160: 2160, hd1440: 1440, hd1080: 1080, hd720: 720, large: 480, medium: 360, small: 240, tiny: 144 };
  let lastKey = '';
  let contentId = '';
  let contentTime = 0;
  let adSince = 0;
  let lastReload = 0;

  const unstick = () => {
    if (document.documentElement.dataset.asEnabled === '0') return;
    if (location.hostname.startsWith('music.')) return;
    const p = document.getElementById('movie_player');
    if (!p || !p.classList.contains('ad-showing')) {
      adSince = 0;
      return;
    }
    const now = Date.now();
    if (!adSince) adSince = now;
    if (now - adSince < 1500 || now - lastReload < 4000) return;
    const id = new URLSearchParams(location.search).get('v') || contentId;
    if (!id || typeof p.loadVideoById !== 'function') return;
    lastReload = now;
    const t = id === contentId ? contentTime : 0;
    try { p.loadVideoById({ videoId: id, startSeconds: t }); } catch {}
  };
  setInterval(unstick, 300);

    const targetHeight = () => Math.round(Math.max(screen.width, (screen.height * 16) / 9) * devicePixelRatio * 9 / 16);

  setInterval(() => {
    if (document.documentElement.dataset.asEnabled === '0') return;
    const p = document.getElementById('movie_player');
    if (!p || typeof p.getAvailableQualityLevels !== 'function') return;
    if (p.classList.contains('ad-showing')) {
      lastKey = '';
      return;
    }
    adSince = 0;
    try {
      const d = p.getVideoData && p.getVideoData();
      if (d && d.video_id) {
        contentId = d.video_id;
        contentTime = p.getCurrentTime();
      }
    } catch {}
    const levels = p.getAvailableQualityLevels().filter((q) => q !== 'auto');
    if (!levels.length) return;

    const id = (p.getVideoData && p.getVideoData().video_id) || location.href;
    const key = id;
    if (key === lastKey) return;

    const max = targetHeight();
    const sorted = levels.sort((a, b) => ORDER.indexOf(a) - ORDER.indexOf(b));
    const pick = sorted.find((q) => HEIGHT[q] <= max + 50) || sorted[sorted.length - 1];
    try {
      p.setPlaybackQualityRange && p.setPlaybackQualityRange(pick, pick);
      p.setPlaybackQuality && p.setPlaybackQuality(pick);
      lastKey = key;
    } catch {}
  }, 1000);
})();
