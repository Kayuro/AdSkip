const HIT = 'https://abacus.jasoncameron.dev/hit/kayuro-adskip/ads';

chrome.runtime.onMessage.addListener((msg) => {
  if (msg === 'ad') fetch(HIT).catch(() => {});
});
