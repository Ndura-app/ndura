// Find a food by its name or its local name, with or without the accents.
const flat = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const rows = [...document.querySelectorAll('tbody tr')].map((el) => ({ el, words: ` ${flat(`${el.cells[0].textContent} ${el.dataset.a ?? ''}`).replace(/[^a-z0-9]+/g, ' ')}` }));
const q = document.getElementById('q'), found = document.getElementById('found');
function find() {
  const words = flat(q.value).split(/[^a-z0-9]+/).filter(Boolean);
  let n = 0;
  for (const r of rows) n += !(r.el.hidden = !words.every((w) => r.words.includes(` ${w}`)));
  for (const s of document.querySelectorAll('main section')) s.hidden = !s.querySelector('tbody tr:not([hidden])');
  found.textContent = !words.length ? '' : n ? `${n} found` : `No food called “${q.value}” yet. Tell us on the Help page and we will add it.`;
}
q.addEventListener('input', find);
q.form.addEventListener('submit', (e) => { e.preventDefault(); find(); });
find();
