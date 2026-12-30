// The front page: fill the plate, roll it through a day, slide the money, switch the language.
// eslint-disable-next-line import/no-unresolved -- site/build.mjs writes this file from src/lib/serving.ts
import { serve } from './plate.js';

const D = JSON.parse(document.getElementById('data').textContent);
const $ = (q, el = document) => el.querySelector(q);
const $$ = (q, el = document) => [...el.querySelectorAll(q)];
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const num = (n) => Math.round(n).toLocaleString('en');
const clamp = (n, a = 0, b = 1) => Math.min(b, Math.max(a, n));
const mix = (a, b, t) => a + (b - a) * t;
const smooth = (t) => t * t * (3 - 2 * t);
const make = (tag, props) => Object.assign(document.createElement(tag), props);

/** Lays food on a plate at the size it has in a kitchen, by the same rules as the app. */
function lay(into, eaten, onTake) {
  into.replaceChildren(...serve(eaten).foods.map((b) => {
    const img = make('img', { src: D.img + D.art[b.img], alt: '', className: 'bit', decoding: 'async' });
    const id = b.id.replace(/-\d+$/, '');
    img.style.cssText = `width:${b.w * 50}%;left:${50 + b.x * 50}%;top:${50 + b.y * 50}%;transform:translate(-50%,-50%) rotate(${b.r}deg)`;
    if (onTake) img.onclick = () => onTake(id);
    img.dataset.id = id;
    return img;
  }));
}

/* ---------- the plate at the top ---------- */
const zone = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
const home = /Lagos/.test(zone) ? 'ng' : /Accra/.test(zone) ? 'gh' : /Kolkata|Calcutta|Karachi|Dhaka|Colombo|Kathmandu/.test(zone) ? 'south'
  : /Nairobi|Kampala|Dar_es_Salaam|Kigali|Addis/.test(zone) ? 'east' : /Mexico|Bogota|Lima|Santiago|Buenos|Sao_Paulo|Caracas|Guayaquil|Monterrey|Tijuana/.test(zone) ? 'latin'
  : /Tokyo|Seoul|Singapore|Manila|Bangkok|Hong_Kong|Taipei|Jakarta/.test(zone) ? 'asia' : 'ng';
const naira = home === 'ng' && /Lagos/.test(zone);
const flat = $('#plate .flat'), bill = $('.bill'), bench = $('.bench ul');
const first = { ng: 'jollof-rice', gh: 'waakye', south: 'biryani', east: 'ugali-maize-meal', latin: 'tacos-beef', asia: 'sushi-salmon-nigiri' }[home];
let on = [];

function show(fresh) {
  lay(flat, on.map((f) => ({ foodId: f.id, grams: f.g })), take);
  const kcal = on.reduce((a, f) => a + f.kcal, 0), cost = on.reduce((a, f) => a + f.cost, 0);
  // The paper is short on a phone, so the older ones share a line.
  const rest = innerWidth <= 900 && on.length > 3 ? on.slice(0, -2) : [];
  const rows = rest.length ? [{ name: `${rest.length} others`, kcal: rest.reduce((a, f) => a + f.kcal, 0) }, ...on.slice(-2)] : on;
  $('ul', bill).replaceChildren(...rows.map((f, i) => {
    const li = make('li', { className: fresh && i === rows.length - 1 ? 'new' : '' });
    li.append(make('span', { textContent: f.name }), make('span', { textContent: num(f.kcal) }));
    return li;
  }));
  $('.sum b', bill).textContent = num(kcal);
  $('.sum small', bill).textContent = !on.length ? 'calories. Pick a food below.' : naira ? `calories, about ₦${num(cost)}` : 'calories on this plate';
  $('button', bill).hidden = !on.length;
}
function take(id) {
  on = on.filter((f) => f.id !== id);
  show();
}
/** The food flies from the counter and lands where it belongs. */
function add(id, from) {
  const f = D.bench.find((x) => x.id === id);
  if (on.some((x) => x.id === id)) return take(id);
  on = [...on, f].slice(-5);
  show(true);
  if (calm.matches || !from) return;
  for (const img of $$('.bit', flat).filter((x) => x.dataset.id === id)) {
    const to = img.getBoundingClientRect(), dx = from.left + from.width / 2 - to.left - to.width / 2, dy = from.top + from.height / 2 - to.top - to.height / 2;
    const base = img.style.transform, k = from.width / Math.max(1, to.width);
    img.animate([
      { transform: `translate(${dx}px,${dy}px) ${base} scale(${k}) rotate(-40deg)`, easing: 'cubic-bezier(.3,0,.4,1)' },
      { transform: `translate(${dx * 0.3}px,${dy * 0.45 - 130}px) ${base} scale(1.16) rotate(10deg)`, offset: 0.6, easing: 'cubic-bezier(.5,0,1,.6)' },
      { transform: `${base} scale(.94)`, offset: 0.88 }, { transform: base },
    ], { duration: 640 });
  }
  nudge = 5;
}
bench.addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (b && !dragged) add(b.dataset.id, $('img', b).getBoundingClientRect());
});
$('button', bill).onclick = () => { on = []; show(); };

// With a mouse the food can also be dragged on to the plate.
let dragged = false;
bench.addEventListener('pointerdown', (e) => {
  const b = e.target.closest('button');
  dragged = false;
  if (!b || e.pointerType !== 'mouse') return;
  const img = $('img', b);
  let ghost;
  const move = (m) => {
    if (!ghost && Math.hypot(m.clientX - e.clientX, m.clientY - e.clientY) < 8) return;
    if (!ghost) {
      dragged = true;
      ghost = img.cloneNode();
      ghost.style.cssText = 'position:fixed;left:0;top:0;width:130px;height:130px;object-fit:contain;pointer-events:none;z-index:60;margin:-65px;filter:drop-shadow(0 18px 12px #0f1b4c66)';
      document.body.append(ghost);
    }
    ghost.style.transform = `translate(${m.clientX}px,${m.clientY}px)`;
  };
  const up = (m) => {
    removeEventListener('pointermove', move);
    if (!ghost) return;
    const r = ghost.getBoundingClientRect(), p = flat.getBoundingClientRect();
    ghost.remove();
    if (Math.hypot(m.clientX - p.left - p.width / 2, m.clientY - p.top - p.height / 2) < p.width / 2 && !on.some((f) => f.id === b.dataset.id)) add(b.dataset.id, r);
  };
  addEventListener('pointermove', move);
  addEventListener('pointerup', up, { once: true });
});
bench.addEventListener('dragstart', (e) => e.preventDefault());

// Food from the visitor's own part of the world comes first.
if (home !== 'ng') {
  const li = (id) => $(`[data-id="${id}"]`, bench).parentElement;
  bench.prepend(...D.bench.filter((f) => f.home === home || f.id === first).map((f) => li(f.id)));
}
for (const id of { ng: ['fried-plantain-dodo', 'fried-chicken'], latin: ['avocado'], south: ['samosa'], east: ['suya-beef'], gh: ['fried-egg-omelette'], asia: [] }[home].concat(first)) on.push(D.bench.find((f) => f.id === id));
show();

/* ---------- the plate leans towards the pointer, or with the phone ---------- */
const plate = $('#plate'), gloss = $('#plate .gloss');
let tx = 0, ty = 0, ax = 0, ay = 0, nudge = 0;
if (!calm.matches) {
  addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    tx = (e.clientX / innerWidth - 0.5) * 2;
    ty = (e.clientY / innerHeight - 0.5) * 2;
    wake();
  }, { passive: true });
  let level;
  addEventListener('deviceorientation', (e) => {
    if (e.gamma === null) return;
    level ??= e.beta;
    level += (e.beta - level) * 0.02;
    tx = clamp(e.gamma / 28, -1, 1);
    ty = clamp((e.beta - level) / 22, -1, 1);
    wake();
  });
}

/* ---------- one day, rolled by the same plate ---------- */
const day = $('.day'), stage = $('.stage'), stops = $$('.stop'), wheel = $('.wheel'), tree = $('.tree'), head = $('.day h2');
const back = $('.back').getContext('2d'), front = $('.front').getContext('2d');
const steps = $('#steps'), clock = $('#clock'), part = $('#part');
const pic = {};
const need = (name, file) => { if (!pic[name]) { pic[name] = make('img', { src: D.img + file, decoding: 'async' }); pic[name].onload = () => wake(); } };
const HOURS = [390, ...D.stops.map((s) => s.min), 1320], COUNT = [0, ...D.stops.map((s) => s.steps), D.stops.at(-1).steps];
const SKY = [[390, [217, 230, 252]], [640, [201, 219, 252]], [800, [178, 205, 252]], [1010, [146, 176, 246]], [1085, [92, 120, 219]], [1170, [42, 62, 158]], [1290, [13, 26, 92]], [1440, [13, 26, 92]]];
const any = (n) => { const x = Math.sin(n * 127.1 + 3.7) * 43758.5453; return x - Math.floor(x); };
const STARS = Array.from({ length: 170 }, (_, i) => [any(i), any(i + 500) ** 1.3 * 0.7, 0.5 + any(i + 900) ** 3 * 2.4]);
let W, H, R, wx, small, xs, cam = 0, long, dayTop, heroX, heroY, heroR, dpr, live = false;

const surface = (x) => H * (small ? 0.8 : 0.775) + Math.sin(x / (small ? 260 : 470)) * (small ? 9 : 20) + Math.sin(x / 173) * (small ? 4 : 9);
const at = (list, t) => { const i = clamp(Math.floor(t), 0, list.length - 2); return mix(list[i], list[i + 1], clamp(t - i)); };

function measure() {
  live = !calm.matches && innerHeight > 480;
  day.classList.toggle('on', live);
  if (!live) return;
  W = stage.clientWidth || innerWidth;
  small = innerWidth <= 760;
  day.style.setProperty('--long', small ? '1250vh' : '1080vh');
  H = stage.clientHeight;
  R = small ? 42 : W < 1100 ? 58 : clamp(H * 0.105, 60, 92);
  day.style.setProperty('--r', `${R}px`);
  wx = small ? Math.max(R + 6, W * 0.13) : W < 1100 ? 64 : W * 0.23;
  const gap = small ? W * 1.32 : Math.max(W * 0.86, 940);
  xs = [0, ...stops.map((_, i) => gap * (i + 1)), gap * (stops.length + 1)];
  long = day.offsetHeight - H;
  dpr = Math.min(devicePixelRatio || 1, 1.5);
  for (const c of [back, front]) { c.canvas.width = W * dpr; c.canvas.height = H * dpr; }
  dayTop = day.getBoundingClientRect().top + scrollY;
  plate.style.transform = '';
  const p = plate.getBoundingClientRect();
  heroR = plate.offsetWidth / 2;
  heroX = p.left + p.width / 2;
  heroY = p.top + p.height / 2 + scrollY;
  for (const s of stops) s.size = [s.offsetWidth, s.offsetHeight];
  tree.size = tree.offsetWidth;
}

function draw(t) {
  const min = at(HOURS, t), night = clamp((min - 1000) / 230);
  const k = SKY.findIndex((s) => s[0] > min), [a, b] = [SKY[k - 1], SKY[k]], f = (min - a[0]) / (b[0] - a[0]);
  const sky = `rgb(${a[1].map((c, i) => Math.round(mix(c, b[1][i], f)))})`;
  const g = back;
  g.setTransform(dpr, 0, 0, dpr, 0, 0);
  g.fillStyle = sky;
  g.fillRect(0, 0, W, H);
  if (night > 0.35) {
    g.fillStyle = '#EAF0FF';
    g.globalAlpha = (night - 0.35) / 0.65;
    for (const [x, y, r] of STARS) { g.beginPath(); g.arc(((x * W * 1.2 - cam * 0.03) % (W * 1.2) + W * 1.2) % (W * 1.2) - W * 0.1, y * H, r, 0, 7); g.fill(); }
    g.globalAlpha = 1;
  }
  // The sun is a fried egg, the moon a ball of pounded yam.
  const day1 = (min - 360) / 760, big = small ? 92 : 150;
  if (pic.sun?.complete && day1 < 1.15) {
    const x = mix(W * 0.08, W * 0.94, day1), y = H * (0.74 - Math.sin(clamp(day1, 0, 1.15) * Math.PI) * 0.62);
    g.save(); g.translate(x, y); g.rotate(day1 * 2.4); g.drawImage(pic.sun, -big / 2, -big / 2, big, big); g.restore();
  }
  if (pic.moon?.complete && min > 1090) {
    const m = (min - 1090) / 230;
    g.drawImage(pic.moon, W * mix(0.9, 0.78, m) - big / 2, H * mix(0.8, 0.13, smooth(clamp(m * 1.25))) - big / 2, big, big);
  }
  // A town of things from a kitchen shelf.
  const unit = H * (small ? 0.0125 : 0.0165), far = cam * 0.34;
  const wide = D.town.reduce((n, c) => n + (c.w + 0.8) * unit, 0);
  let x = -(far % wide), i = 0;
  while (x < W + 60) {
    const c = D.town[i++ % D.town.length], w = c.w * unit, h = c.h * unit;
    if (x + w > -20 && pic[c.id]?.complete) g.drawImage(pic[c.id], x, surface(0) - H * 0.055 - h + c.foot * unit, w, h);
    x += w + 0.8 * unit;
  }
  // Far away, so it takes on the colour of the air.
  const air = g.createLinearGradient(0, H * 0.3, 0, H * 0.8);
  air.addColorStop(0, sky.replace(')', ',0)').replace('rgb', 'rgba'));
  air.addColorStop(1, sky.replace(')', `,${mix(0.42, 0.72, night)})`).replace('rgb', 'rgba'));
  g.fillStyle = air;
  g.fillRect(0, H * 0.3, W, H);
  // Hills
  const hill = (c, lift, slow, tall, colour) => {
    c.fillStyle = colour;
    c.beginPath(); c.moveTo(0, H);
    for (let px = 0; px <= W + 24; px += 24) c.lineTo(px, slow === 1 ? surface(px + cam) : surface(0) - lift + Math.sin((px + cam * slow) / tall) * lift * 0.45);
    c.lineTo(W, H); c.fill();
  };
  const dim = (r, gg, bb) => `rgb(${[r, gg, bb].map((c, n) => Math.round(mix(c, [16, 30, 104][n], night * 0.8)))})`;
  hill(back, H * 0.075, 0.5, 330, dim(86, 122, 226));
  hill(back, H * 0.03, 0.72, 240, dim(43, 76, 205));
  const n = front;
  n.setTransform(dpr, 0, 0, dpr, 0, 0);
  n.clearRect(0, 0, W, H);
  hill(front, 0, 1, 0, '#132A92');
  // White footprints, left behind the plate as in the app.
  n.fillStyle = '#F2F6FF';
  const every = small ? 34 : 46, foot = small ? 5.4 : 7.4, end = cam + wx;
  for (let s = Math.ceil((cam - 20) / every) * every; s < end - R * 0.4 && s < xs.at(-1) + W; s += every) {
    if (s < wx + 30) continue;
    const y = surface(s) + (Math.round(s / every) % 2 ? 0.55 : 1.15) * R * 0.62, tilt = Math.atan((surface(s + 6) - surface(s - 6)) / 12) - 0.12;
    n.save(); n.translate(s - cam, y); n.rotate(tilt); n.globalAlpha = clamp((end - R * 0.4 - s) / 60);
    n.beginPath(); n.ellipse(foot * 0.5, 0, foot, foot * 0.56, 0, 0, 7); n.fill();
    n.beginPath(); n.ellipse(-foot * 1.05, 0, foot * 0.46, foot * 0.44, 0, 0, 7); n.fill();
    n.restore();
  }
  n.globalAlpha = 1;
  steps.textContent = num(at(COUNT, t));
  const m = Math.round(min / 5) * 5;
  clock.textContent = `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`;
  part.textContent = m < 720 ? 'in the morning' : m < 1020 ? 'in the afternoon' : m < 1260 ? 'in the evening' : 'at night';
}

let asked = false, last = -1;
function wake() { if (!asked) { asked = true; requestAnimationFrame(frame); } }
function frame() {
  asked = false;
  const s = scrollY;
  // Lean
  ax += (tx - ax) * 0.12; ay += (ty - ay) * 0.12; nudge *= 0.86;
  const still = Math.abs(tx - ax) + Math.abs(ty - ay) < 0.004 && nudge < 0.05;
  if (!still) wake();
  const down = live ? clamp((s - 10) / Math.max(1, dayTop - 10)) : 0;
  if (s < (dayTop ?? innerHeight) + 10) {
    const lean = 1 - clamp(down * 3);
    let move = '';
    if (down > 0) {
      const k = smooth(down), size = R / heroR;
      move = `translate(${mix(0, wx - heroX, k)}px,${mix(0, dayTop + surface(wx) - R - heroY, down)}px) scale(${mix(1, size, k)}) rotate(${mix(0, 540, k)}deg)`;
      const bits = $$('.bit', flat);
      bits.forEach((b, i) => { b.style.opacity = down * 2.6 > (i + 0.6) / bits.length ? 0 : 1; });
    } else for (const b of $$('.bit', flat)) b.style.opacity = '';
    plate.style.transform = `${move} rotateX(${-ay * 9 * lean - nudge}deg) rotateY(${ax * 11 * lean}deg)`;
    gloss.style.background = `radial-gradient(circle at ${50 - ax * 34}% ${22 - ay * 26}%,#ffffffb0,#ffffff00 34%)`;
    plate.style.visibility = down >= 1 ? 'hidden' : '';
  }
  if (live && s > dayTop - innerHeight * 1.2 && s < dayTop + long + innerHeight) {
    if (!pic.sun) { need('sun', D.art.friedEgg); need('moon', D.art.ballWhite); for (const c of D.town) need(c.id, `m-${c.id}.webp`); for (const i of $$('img[loading]', day)) i.loading = 'eager'; }
    const p = clamp((s - dayTop) / long), raw = p * (xs.length - 1), i = Math.min(xs.length - 2, Math.floor(raw)), f = raw - i;
    const t = i + mix(f, smooth(f), 0.78);
    cam = at(xs, t);
    if (cam !== last || !still || Object.values(pic).some((x) => !x.complete) || last === -1) {
      last = cam;
      draw(t);
      const place = (el, x, w, h, up) => {
        const left = x - cam + Math.min((small ? W / 2 : W * 0.62) - w / 2, W - w - 14), seen = left < W + 40 && left + w > -60;
        el.style.visibility = seen ? 'visible' : 'hidden';
        if (seen) el.style.transform = `translate(${left}px,${surface(left + w / 2 + cam) - h + up}px)`;
      };
      stops.forEach((el, n) => place(el, xs[n + 1], ...el.size, small ? 34 : 46));
      place(tree, xs.at(-1), tree.size, tree.size, tree.size * 0.1);
      tree.classList.toggle('full', t > xs.length - 1.45);
      head.style.opacity = clamp(1 - t * 2.4);
      const wy = surface(wx + cam) - R;
      wheel.style.visibility = down >= 1 ? 'visible' : 'hidden';
      wheel.style.transform = `translate(${wx}px,${wy}px) rotate(${540 + (cam / R) * 57.2958}deg)`;
    }
  }
}
function again() { measure(); last = -1; wake(); }
addEventListener('scroll', wake, { passive: true });
addEventListener('load', again);
let was = innerWidth;
// A phone's address bar sliding away is not a new size.
addEventListener('resize', () => { if (innerWidth !== was || !small) { was = innerWidth; again(); } });
calm.addEventListener('change', again);
document.fonts?.ready.then(again);
measure();
wake();

/* ---------- what does this money buy ---------- */
const slide = $('#money'), out = $('#sum'), meals = $('.meals'), notes = $$('.notes i');
let shown = '';
function buy() {
  const b = +slide.value;
  out.textContent = `₦${num(b)}`;
  slide.style.setProperty('--at', `${((b - slide.min) / (slide.max - slide.min)) * 100}%`);
  slide.setAttribute('aria-valuetext', `${num(b)} naira`);
  const many = Math.max(1, Math.round((b / slide.max) * notes.length));
  notes.forEach((n, i) => { const seen = i < many; n.style.opacity = +seen; n.style.transform = seen ? `rotate(${many < 2 ? 0 : -30 + (56 * i) / (many - 1)}deg)` : 'translateY(60%)'; });
  const pick = [];
  for (const m of D.meals.filter((x) => x.cost <= b).reverse()) if (pick.length < 4 && !pick.some((x) => x.items[0].foodId === m.items[0].foodId)) pick.push(m);
  const key = pick.map((m) => m.name).join();
  if (key === shown) return;
  const old = shown;
  shown = key;
  meals.replaceChildren(...pick.map((m) => {
    const li = make('li', { className: old && !old.includes(m.name) ? 'in' : '' });
    li.innerHTML = `<div class="plate"><img src="${D.img}plate.webp" alt="" width="760" height="760" loading="lazy"><div class="flat"></div></div><b></b><span></span>`;
    lay($('.flat', li), m.items);
    $('b', li).textContent = m.name;
    $('span', li).textContent = `₦${num(m.cost)}, ${num(m.kcal)} calories`;
    return li;
  }));
}
slide.addEventListener('input', buy);
buy();

/* ---------- nine languages ---------- */
const face = $('#tongue');
$('.names').addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  for (const x of $$('.names button')) x.setAttribute('aria-pressed', x === b);
  face.src = `${D.screens}lang-${b.lang}.webp`;
  face.alt = `The Today page of Ndura in ${b.dataset.name}`;
});
