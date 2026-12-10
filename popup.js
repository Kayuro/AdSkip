const c = document.getElementById('c');
const b = document.getElementById('b');
let on = true;

const render = () => {
  b.textContent = on ? 'Activé' : 'Coupé';
  b.className = on ? 'on' : 'off';
  document.body.classList.toggle('dim', !on);
};

chrome.storage.local.get({ enabled: true, count: 0 }, (r) => {
  on = r.enabled;
  c.textContent = r.count;
  render();
});

b.addEventListener('click', () => {
  on = !on;
  render();
  chrome.storage.local.set({ enabled: on });
});

chrome.storage.onChanged.addListener((ch) => {
  if (ch.count) c.textContent = ch.count.newValue;
});
