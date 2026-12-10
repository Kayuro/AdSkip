(() => {
  const media = new Set();
  const play = HTMLMediaElement.prototype.play;
  HTMLMediaElement.prototype.play = function (...a) {
    media.add(this);
    return play.apply(this, a);
  };

  const AD_SRC = /adswizz|doubleclick|googlesyndication|\/ads?[\/.]|advert/i;
  const AD_UI = /^(advertisement|ad|publicité|pub|annonce|sponsored|sponsorisé)$/i;
  const saved = new Map();
  let inAd = false;

  const restore = () => {
    for (const [m, s] of saved) {
      try {
        m.muted = s.muted;
        m.playbackRate = s.rate;
      } catch {}
    }
    saved.clear();
  };

  setInterval(() => {
    if (document.documentElement.dataset.asEnabled === '0') {
      if (inAd) {
        restore();
        inAd = false;
      }
      return;
    }

    const bar = document.querySelector('.playControls');
    const ui = !!bar && [...bar.querySelectorAll('span, div, a')].some(
      (e) => e.children.length === 0 && AD_UI.test(e.textContent.trim())
    );

    let any = false;
    for (const m of media) {
      if (!m.isConnected && m.paused) continue;
      const isAd = AD_SRC.test(m.currentSrc || m.src || '') || (ui && !m.paused);
      if (!isAd) continue;
      any = true;
      if (!saved.has(m)) saved.set(m, { muted: m.muted, rate: m.playbackRate === 16 ? 1 : m.playbackRate });
      m.muted = true;
      try { m.playbackRate = 16; } catch {}
      if (isFinite(m.duration) && m.duration > 0 && m.currentTime < m.duration - 0.1) {
        try { m.currentTime = m.duration - 0.05; } catch {}
      }
    }

    if (any && bar) {
      for (const b of bar.querySelectorAll('button')) {
        const t = `${b.textContent} ${b.title} ${b.getAttribute('aria-label') || ''}`;
        if (/skip ad|passer|ignorer/i.test(t)) b.click();
      }
    }

    if (any && !inAd) {
      inAd = true;
      document.dispatchEvent(new Event('as-ad'));
    }
    if (!any && inAd) {
      inAd = false;
      restore();
    }
  }, 300);
})();
