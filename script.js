/* =========================================================
   mihaii. — portfolio map
   Edit the SITES list to add / change a stop on the map.
   Order = newest first, oldest last.
   path    = folder of this version inside the site  -> mihaii.com/<path>/  ("View site")
   current = where the up-to-date version lives now  ("View current site")
   ========================================================= */
const SITES = [
  {
    name: 'ItsMihai Official', em: '2.0', mark: 'IM', year: '2026', tag: 'Creator hub', accent: '#ff4d6d',
    path: 'its-mihaii-remake', current: 'https://its.mihaii.com',
    desc: 'The rebuilt home of the ItsMihai channel: latest YouTube videos, Shorts, Roblox community events and the Discord server, all in one place.'
  },
  {
    name: 'Profinex', em: 'Remake', mark: 'PX', year: '2026', tag: 'Business', accent: '#4cc9f0',
    path: 'profinex-remake', current: 'https://profinex.org',
    desc: 'A full redesign for an accounting firm: bookkeeping, payroll, audit and real-estate valuations, presented clean and modern.'
  },
  {
    name: 'ItsMihai Official', em: '1.0', mark: 'IM', year: '2026', tag: 'Creator hub', accent: '#f72585',
    path: 'its-mihaii', current: 'https://its.mihaii.com',
    desc: 'The first creator website for ItsMihai: videos, Shorts, Roblox events, the Discord community and merch drops.'
  },
  {
    // runs on a Node.js server + database, so it can't live as a folder here: only the live game link
    name: 'Estate Empire', em: '', mark: 'EE', year: '2025', tag: 'Online game', accent: '#f9c74f',
    path: '', current: 'https://game.mihaii.com', button: 'Play the game',
    desc: 'A browser game where you build and manage your own real-estate empire: buy houses, apartments and shops, earn money and dominate the market.'
  },
  {
    name: 'Mesagerii Dragostei', em: '', mark: 'MD', year: '2025', tag: 'Non-profit', accent: '#f4845f',
    path: 'msd', current: 'https://asociatiamsd.com',
    desc: 'The website of a non-profit association that helps children and families in need, with its humanitarian projects and online donations.'
  },
  {
    name: 'DMA', em: '', mark: 'DMA', year: '2025', tag: 'Agency', accent: '#7b61ff',
    path: 'dma', current: 'https://dma.mihaii.com',
    desc: 'Digitalizarea Micilor Afaceri: a studio site offering modern websites to small businesses that want to get online.'
  },
  {
    name: 'Coffee & Tea', em: '', mark: 'C&T', year: '2025', tag: 'Café', accent: '#d4a373',
    path: 'coffee', current: 'https://coffee.mihaii.com',
    desc: 'The site of a practice company: an online presence for a café, its full drinks menu and online ordering.'
  },
  {
    name: 'devMihai', em: '2.0', mark: 'dM', year: '2025', tag: 'Portfolio', accent: '#00f5d4',
    path: 'devmihai-2', current: 'https://mihaii.com',
    desc: 'The second version of my personal portfolio, with a video hero, project gallery and live analytics.'
  },
  {
    name: 'Profinex', em: '1.0', mark: 'PX', year: '2025', tag: 'First client', accent: '#4895ef',
    path: 'profinex', current: 'https://profinex.org',
    desc: 'My first website for a real client: an accounting company presenting its services in a modern way.'
  },
  {
    name: 'devMihai', em: 'first one', mark: 'dM', year: '2025', tag: 'Portfolio', accent: '#b5e48c',
    path: 'devmihai-first', current: 'https://mihaii.com',
    desc: 'The very first version of my personal site, where I started collecting my projects in one place.'
  },
  {
    name: 'ePlants', em: '', mark: 'eP', year: '2025', tag: 'Where it began', accent: '#52b788',
    path: 'eplants', current: 'https://eplants.mihaii.com',
    desc: 'The project where it all started: a plant shop with a catalogue, mini games like "Guess the Number" and my first scroll animations.'
  }
];

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
const pad = n => String(n).padStart(2, '0');
const host = url => url.replace(/^https?:\/\//, '').replace(/\/$/, '');
const siteUrl = s => s.path ? `${s.path}/index.html` : s.current;
const shown = s => s.path ? `mihaii.com/${s.path}` : host(s.current);

if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
window.scrollTo(0, 0);

/* ---------------- BUILD STOPS ---------------- */
const stopsEl = document.getElementById('stops');
const minimap = document.getElementById('minimap');

stopsEl.innerHTML = SITES.map((s, i) => `
  <li class="stop" id="stop-${i + 1}" style="--accent:${s.accent}">
    <div class="stop__node">
      <span class="stop__pulse"></span>
      <span class="stop__dot"></span>
      <span class="stop__year">${s.year}</span>
    </div>
    <div class="stop__card">
      <article class="card">
        <div class="preview">
          <div class="preview__bar"><i></i><i></i><i></i><span>${shown(s)}</span></div>
          <div class="preview__screen">
            <span class="preview__shape preview__shape--a"></span>
            <span class="preview__shape preview__shape--b"></span>
            <span class="preview__shape preview__shape--c"></span>
            <span class="preview__mark">${s.mark}</span>
          </div>
        </div>
        <div class="card__body">
          <div class="card__meta">
            <span class="card__idx">${pad(i + 1)} / ${pad(SITES.length)}</span>
            <span>${s.year}</span>
            <span class="card__tag">${s.tag}</span>
          </div>
          <h3>${s.name}${s.em ? ` <em>${s.em}</em>` : ''}</h3>
          <p>${s.desc}</p>
          <p class="card__live">Current website: <a href="${s.current}" target="_blank" rel="noopener">${host(s.current)}</a></p>
          <div class="card__actions">
            ${s.path
              ? `<a class="card__link" href="${siteUrl(s)}" target="_blank" rel="noopener">View website <b>↗</b></a>
            <a class="card__link card__link--ghost" href="${s.current}" target="_blank" rel="noopener">Current website <b>↗</b></a>`
              : `<a class="card__link" href="${s.current}" target="_blank" rel="noopener">${s.button || 'Current website'} <b>↗</b></a>`}
          </div>
        </div>
      </article>
    </div>
  </li>`).join('');

minimap.innerHTML = SITES.map((s, i) =>
  `<button type="button" data-i="${i}" style="--accent:${s.accent}"><span>${pad(i + 1)} ${s.name}</span><i></i></button>`
).join('');

const stops = [...document.querySelectorAll('.stop')];
const miniBtns = [...minimap.querySelectorAll('button')];
miniBtns.forEach(b => b.addEventListener('click', () => {
  stops[+b.dataset.i].scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
}));

/* ---------------- LOADER ---------------- */
const loader = document.getElementById('loader');
const loaderBar = document.getElementById('loaderBar');
const loaderCount = document.getElementById('loaderCount');
const loaderText = document.getElementById('loaderText');
const MIN_TIME = reduceMotion ? 200 : 2000;
const t0 = performance.now();
let pageLoaded = document.readyState === 'complete';
window.addEventListener('load', () => { pageLoaded = true; });
setTimeout(() => { pageLoaded = true; }, 5000); // never get stuck

const easeOut = t => 1 - Math.pow(1 - t, 3);
function loaderTick(now) {
  const t = Math.min((now - t0) / MIN_TIME, 1);
  let p = easeOut(t);
  if (!pageLoaded) p = Math.min(p, .92);
  loaderBar.style.transform = `scaleX(${p})`;
  loaderCount.textContent = String(Math.round(p * 100)).padStart(3, '0');
  if (p > .45) loaderText.textContent = 'Placing the stops';
  if (p > .85) loaderText.textContent = 'Ready';
  if (p >= 1) return finishLoading();
  requestAnimationFrame(loaderTick);
}
requestAnimationFrame(loaderTick);

function finishLoading() {
  loader.classList.add('done');
  document.body.classList.remove('is-loading');
  document.body.classList.add('loaded');
  setTimeout(() => loader.remove(), 1600);
  startRotator();
  layoutRoad();
}

/* ---------------- HERO ROTATOR ---------------- */
function startRotator() {
  const items = [...document.querySelectorAll('#rotator span')];
  let idx = 0;
  setInterval(() => {
    const cur = items[idx];
    cur.classList.remove('is-active');
    cur.classList.add('is-out');
    setTimeout(() => cur.classList.remove('is-out'), 800);
    idx = (idx + 1) % items.length;
    items[idx].classList.add('is-active');
  }, 2600);
}

/* ---------------- HEADER ---------------- */
const topBar = document.querySelector('.top');

/* ---------------- ABOUT: word reveal ---------------- */
const aboutText = document.getElementById('aboutText');
aboutText.innerHTML = aboutText.textContent.trim().split(/\s+/).map(w => `<span class="w">${w}</span>`).join(' ');
const aboutWords = [...aboutText.querySelectorAll('.w')];

function updateAbout() {
  const r = aboutText.getBoundingClientRect();
  const vh = window.innerHeight;
  const p = Math.min(Math.max((vh * .85 - r.top) / (r.height + vh * .35), 0), 1);
  const lit = Math.round(p * aboutWords.length);
  aboutWords.forEach((w, i) => w.classList.toggle('lit', i < lit));
}

/* ---------------- REVEAL + COUNTERS ---------------- */
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in');
    const num = e.target.querySelector('[data-count]');
    if (num) countUp(num);
    io.unobserve(e.target);
  });
}, { threshold: .18, rootMargin: '0px 0px -8% 0px' });
document.querySelectorAll('.reveal, .stop').forEach(el => io.observe(el));

function countUp(el) {
  const target = +el.dataset.count;
  const start = performance.now();
  const dur = reduceMotion ? 1 : 1400;
  (function step(now) {
    const t = Math.min((now - start) / dur, 1);
    el.textContent = Math.round(easeOut(t) * target);
    if (t < 1) requestAnimationFrame(step);
  })(start);
}

/* ---------------- THE ROAD (SVG map path) ---------------- */
const track = document.getElementById('track');
const svg = document.getElementById('mapSvg');
const road = document.getElementById('road');
const roadBg = document.getElementById('roadBg');
const head = document.getElementById('roadHead');
const grad = document.getElementById('roadGrad');
let roadLen = 0, samples = [], nodeYs = [];

function layoutRoad() {
  const tr = track.getBoundingClientRect();
  const w = tr.width, h = tr.height;
  svg.setAttribute('width', w);
  svg.setAttribute('height', h);
  svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
  grad.setAttribute('y2', h);

  const pts = stops.map(s => {
    const r = s.querySelector('.stop__node').getBoundingClientRect();
    return { x: r.left + r.width / 2 - tr.left, y: r.top + r.height / 2 - tr.top };
  });
  nodeYs = pts.map(p => p.y);

  const all = [{ x: pts[0].x, y: 0 }, ...pts, { x: pts[pts.length - 1].x, y: h }];
  let d = `M ${all[0].x} ${all[0].y}`;
  for (let i = 1; i < all.length; i++) {
    const a = all[i - 1], b = all[i];
    const dy = (b.y - a.y) * .5;
    d += ` C ${a.x} ${a.y + dy}, ${b.x} ${b.y - dy}, ${b.x} ${b.y}`;
  }
  road.setAttribute('d', d);
  roadBg.setAttribute('d', d);

  roadLen = road.getTotalLength();
  road.style.strokeDasharray = roadLen;
  samples = [];
  const N = 600;
  for (let i = 0; i <= N; i++) {
    const l = roadLen * i / N;
    samples.push({ l, y: road.getPointAtLength(l).y });
  }
  updateRoad();
}

function lengthAtY(y) {
  if (y <= samples[0].y) return 0;
  if (y >= samples[samples.length - 1].y) return roadLen;
  let lo = 0, hi = samples.length - 1;
  while (hi - lo > 1) {
    const mid = (lo + hi) >> 1;
    samples[mid].y < y ? lo = mid : hi = mid;
  }
  const a = samples[lo], b = samples[hi];
  const t = (y - a.y) / ((b.y - a.y) || 1);
  return a.l + (b.l - a.l) * t;
}

function updateRoad() {
  if (!samples.length) return;
  const tr = track.getBoundingClientRect();
  const vh = window.innerHeight;
  const y = vh * .6 - tr.top;
  const len = lengthAtY(y);
  road.style.strokeDashoffset = roadLen - len;
  const p = road.getPointAtLength(len);
  head.setAttribute('cx', p.x);
  head.setAttribute('cy', p.y);
  head.style.opacity = len > 2 && len < roadLen - 2 ? 1 : 0;

  let active = -1;
  stops.forEach((s, i) => {
    const on = nodeYs[i] <= y + 1;
    s.classList.toggle('on', on);
    if (on) active = i;
  });
  miniBtns.forEach((b, i) => b.classList.toggle('active', i === active));
  minimap.classList.toggle('visible', tr.top < vh * .5 && tr.bottom > vh * .5);
}

/* ---------------- SCROLL LOOP ---------------- */
let ticking = false;
function onScroll() {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    topBar.classList.toggle('scrolled', window.scrollY > 30);
    updateAbout();
    updateRoad();
    ticking = false;
  });
}
window.addEventListener('scroll', onScroll, { passive: true });
window.addEventListener('resize', () => { layoutRoad(); onScroll(); });
if ('ResizeObserver' in window) new ResizeObserver(() => layoutRoad()).observe(track);
if (document.fonts) document.fonts.ready.then(layoutRoad);
layoutRoad();
updateAbout();

/* ---------------- CARD TILT ---------------- */
if (finePointer && !reduceMotion) {
  document.querySelectorAll('.card').forEach(card => {
    card.addEventListener('pointermove', e => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      card.style.setProperty('--mx', `${x * 100}%`);
      card.style.setProperty('--my', `${y * 100}%`);
      card.style.transform = `perspective(900px) rotateX(${(.5 - y) * 7}deg) rotateY(${(x - .5) * 7}deg) translateY(-4px)`;
    });
    card.addEventListener('pointerleave', () => { card.style.transform = ''; });
  });
}

/* ---------------- CURSOR GLOW ---------------- */
const glow = document.getElementById('glow');
let mx = innerWidth / 2, my = innerHeight / 2, gx = mx, gy = my;
window.addEventListener('pointermove', e => { mx = e.clientX; my = e.clientY; }, { passive: true });

/* ---------------- STARFIELD ---------------- */
const canvas = document.getElementById('stars');
const ctx = canvas.getContext('2d');
let stars = [], cw = 0, ch = 0, dpr = 1;

function resizeStars() {
  dpr = Math.min(window.devicePixelRatio || 1, 2);
  cw = innerWidth; ch = innerHeight;
  canvas.width = cw * dpr; canvas.height = ch * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const count = Math.round(Math.min(160, cw * ch / 9000));
  stars = Array.from({ length: count }, () => ({
    x: Math.random() * cw,
    y: Math.random() * ch,
    z: Math.random() * .9 + .1,
    r: Math.random() * 1.2 + .2,
    t: Math.random() * Math.PI * 2
  }));
}
resizeStars();
window.addEventListener('resize', resizeStars);

function frame(now) {
  // cursor glow
  gx += (mx - gx) * .08; gy += (my - gy) * .08;
  glow.style.transform = `translate(${gx}px, ${gy}px)`;

  // stars
  ctx.clearRect(0, 0, cw, ch);
  const ox = (mx / cw - .5) * 30, oy = (my / ch - .5) * 30;
  const sy = window.scrollY * .05;
  for (const s of stars) {
    if (!reduceMotion) s.y -= s.z * .08;
    if (s.y < -5) { s.y = ch + 5; s.x = Math.random() * cw; }
    const tw = .45 + Math.sin(now * .0015 + s.t) * .35;
    let y = (s.y - sy * s.z) % ch; if (y < 0) y += ch;
    ctx.globalAlpha = tw * s.z;
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.arc(s.x + ox * s.z, y + oy * s.z, s.r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
