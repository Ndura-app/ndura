// On every page: the header steps aside while you read down, and downloads are counted (a number only, nothing about you).
const top1 = document.querySelector('.top');
let was = scrollY;
addEventListener('scroll', () => {
  const now = scrollY;
  if (Math.abs(now - was) < 6) return;
  top1.classList.toggle('away', now > was && now > 200 && !top1.contains(document.activeElement));
  was = now;
}, { passive: true });
// The download page: a download button elsewhere leads to #start, and then the file starts by itself.
const file = document.querySelector('a[data-get]');
let counted = false;
file?.addEventListener('click', () => {
  document.getElementById('started').innerHTML = '<b>Your download is starting.</b> If nothing happens, press the button to download it again.';
  file.textContent = 'Download again';
  if (counted) return; // pressing again is still one download
  counted = true;
  const [url, key] = document.body.dataset.live.split(' ');
  if (!key) return; // the private copy counts nothing
  fetch(`${url}/rest/v1/rpc/count_download`, { method: 'POST', keepalive: true, headers: { apikey: key, 'content-type': 'application/json' }, body: '{}' }).catch(() => {});
});
const start = () => {
  if (!file || location.hash !== '#start') return;
  history.replaceState(null, '', location.pathname); // so that reloading or coming back doesn't fetch it again
  scrollTo(0, 0);
  if (/iPhone|iPad/.test(navigator.userAgent)) document.getElementById('started').textContent = 'There is no iPhone version yet. This file only works on Android phones.';
  else file.click();
};
addEventListener('hashchange', start);
start();
