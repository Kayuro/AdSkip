window.AS = (() => {
  const st = { enabled: true };
  const subs = [];
  const root = document.documentElement;

  const sync = () => {
    root.classList.toggle('as-on', st.enabled);
    root.dataset.asEnabled = st.enabled ? '1' : '0';
    subs.forEach((f) => f(st));
  };

  chrome.storage.local.get(st, (r) => {
    Object.assign(st, r);
    sync();
  });
  chrome.storage.onChanged.addListener((c) => {
    for (const k in c) if (k in st) st[k] = c[k].newValue;
    sync();
  });

  const alive = () => {
    try { return !!chrome.runtime?.id; } catch { return false; }
  };
  const count = () => {
    if (!alive()) return;
    try {
      chrome.storage.local.get({ count: 0 }, (r) => chrome.storage.local.set({ count: r.count + 1 }));
      chrome.runtime.sendMessage('ad', () => void chrome.runtime.lastError);
    } catch {}
  };
  document.addEventListener('as-ad', count);

  const saved = new Map();
  const fast = (v, seek) => {
    if (!saved.has(v)) saved.set(v, { rate: v.playbackRate === 16 ? 1 : v.playbackRate, muted: v.muted });
    v.muted = true;
    try { v.playbackRate = 16; } catch {}
    if (seek && isFinite(v.duration) && v.duration > 0 && v.currentTime < v.duration - 0.1) {
      try { v.currentTime = v.duration - 0.05; } catch {}
    }
    if (v.paused) v.play().catch(() => {});
  };
  const restore = () => {
    for (const [v, s] of saved) {
      try {
        v.playbackRate = s.rate;
        v.muted = s.muted;
      } catch {}
    }
    saved.clear();
  };

  const visible = (el) => el && el.offsetParent !== null && el.textContent.trim() !== '';
  const SKIP_RE = /^(skip|passer|ignorer|überspringen|saltar|salta)\b/i;
  const press = (b) => {
    const o = { bubbles: true, cancelable: true, view: window };
    for (const t of ['pointerdown', 'mousedown', 'pointerup', 'mouseup']) {
      b.dispatchEvent(new (t.startsWith('pointer') ? PointerEvent : MouseEvent)(t, o));
    }
    b.click();
  };
  const clickSkip = (sel, scope = document) => {
    for (const b of scope.querySelectorAll(sel)) {
      const txt = `${b.textContent.trim()} ${b.getAttribute('aria-label') || ''}`.trim();
      if (b.offsetParent && SKIP_RE.test(txt)) {
        press(b);
        return true;
      }
    }
    return false;
  };

  return { st, onChange: (f) => subs.push(f), count, fast, restore, visible, clickSkip, press };
})();
