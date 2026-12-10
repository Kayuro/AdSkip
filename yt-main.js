(() => {
  let contentId = '';
  let contentTime = 0;
  let adSince = 0;
  let lastReload = 0;
  let resume = null;
  let tries = { id: '', n: 0, at: 0 };
  let adT = -1;

  const urlId = () => new URLSearchParams(location.search).get('v');

  setInterval(() => {
    if (document.documentElement.dataset.asEnabled === '0') return;
    const p = document.getElementById('movie_player');
    if (!p) return;

    if (!p.classList.contains('ad-showing')) {
      adSince = 0;
      try {
        const d = p.getVideoData && p.getVideoData();
        const t = p.getCurrentTime();
        if (!d || !d.video_id) return;

        if (resume && resume.id === d.video_id) {
          if (Date.now() - resume.at > 8000) resume = null;
          else if (t > 0.5 || p.getPlayerState() === 1) {
            if (Math.abs(t - resume.time) > 1.5) p.seekTo(resume.time, true);
            resume = null;
          }
          return;
        }

        if (d.video_id !== contentId) {
          contentId = d.video_id;
          contentTime = t;
        } else if (t > 0) {
          contentTime = t;
        }
      } catch {}
      return;
    }

    if (location.hostname.startsWith('music.')) return;
    const now = Date.now();
    const v = p.querySelector('video');
    const t = v ? v.currentTime : 0;
    if (!adSince || Math.abs(t - adT) > 0.05) {
      adSince = now;
      adT = t;
    }
    if (now - adSince < 1500 || now - lastReload < 3000) return;

    const id = urlId() || contentId;
    if (!id || typeof p.loadVideoById !== 'function') return;
    if (tries.id !== id || now - tries.at > 30000) tries = { id, n: 0, at: now };
    if (tries.n >= 2) return;
    tries.n++;
    lastReload = now;
    const time = id === contentId ? contentTime : 0;
    resume = { id, time, at: now };
    try { p.loadVideoById({ videoId: id, startSeconds: time }); } catch {}
  }, 100);
})();
