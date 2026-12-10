(() => {
  let contentId = '';
  let contentTime = 0;
  let adSince = 0;
  let lastReload = 0;

  setInterval(() => {
    if (document.documentElement.dataset.asEnabled === '0') return;
    const p = document.getElementById('movie_player');
    if (!p) return;

    if (!p.classList.contains('ad-showing')) {
      adSince = 0;
      try {
        const d = p.getVideoData && p.getVideoData();
        if (d && d.video_id) {
          contentId = d.video_id;
          contentTime = p.getCurrentTime();
        }
      } catch {}
      return;
    }

    if (location.hostname.startsWith('music.')) return;
    const now = Date.now();
    if (!adSince) adSince = now;
    if (now - adSince < 1500 || now - lastReload < 4000) return;

    const id = new URLSearchParams(location.search).get('v') || contentId;
    if (!id || typeof p.loadVideoById !== 'function') return;
    lastReload = now;
    try { p.loadVideoById({ videoId: id, startSeconds: id === contentId ? contentTime : 0 }); } catch {}
  }, 300);
})();
