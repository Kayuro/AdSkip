(() => {
  const KEYS = ['adPlacements', 'adSlots', 'playerAds', 'adBreakHeartbeatParams'];
  const seen = new Set();
  const on = () => document.documentElement.dataset.asEnabled !== '0';

  const strip = (o) => {
    if (!o || typeof o !== 'object') return false;
    let hit = false;
    for (const k of KEYS) {
      if (k in o) {
        if (Array.isArray(o[k]) ? o[k].length : o[k]) hit = true;
        delete o[k];
      }
    }
    return hit;
  };

  const prune = (r) => {
    if (!on() || !r || typeof r !== 'object') return r;
    const pr = r.playerResponse && typeof r.playerResponse === 'object' ? r.playerResponse : null;
    const hit = strip(r) | strip(pr);
    if (hit) {
      const id = (r.videoDetails || (pr && pr.videoDetails) || {}).videoId || '';
      if (!seen.has(id)) {
        seen.add(id);
        document.dispatchEvent(new Event('as-ad'));
      }
    }
    return r;
  };

  const parse = JSON.parse;
  JSON.parse = function (...a) {
    return prune(parse.apply(this, a));
  };

  const json = Response.prototype.json;
  Response.prototype.json = function () {
    return json.call(this).then(prune);
  };

  let initial;
  try {
    Object.defineProperty(window, 'ytInitialPlayerResponse', {
      configurable: true,
      get: () => initial,
      set: (v) => { initial = prune(v); }
    });
  } catch {}
})();
