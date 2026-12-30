// On every page: the header steps aside while you read down, and downloads are counted (a number only, nothing about you).
const top1 = document.querySelector('.top');
let was = scrollY;
addEventListener('scroll', () => {
  const now = scrollY;
  if (Math.abs(now - was) < 6) return;
  top1.classList.toggle('away', now > was && now > 200 && !top1.contains(document.activeElement));
  was = now;
}, { passive: true });
for (const a of document.querySelectorAll('a[data-get]')) a.addEventListener('click', () => {
  const [url, key] = document.body.dataset.live.split(' ');
  if (!key) return; // the private copy counts nothing
  fetch(`${url}/rest/v1/rpc/count_download`, { method: 'POST', keepalive: true, headers: { apikey: key, 'content-type': 'application/json' }, body: '{}' }).catch(() => {});
});
