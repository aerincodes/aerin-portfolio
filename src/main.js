import { createStages } from './stage.js';
import photo from '../assets/img/aryan-cutout.webp'; // embedded, so the page also works from a double-click

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const root = document.documentElement;
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
if (reduced) root.classList.add('calm');

/* ---------- your details: change them here ---------- */
const ME = { whatsapp: '919777887178', email: 'aryanprof2308@gmail.com' };

/* ---------- 3D ---------- */
let stages = null;
try {
  stages = createStages({ photo, reduced });
} catch (e) {
  console.warn('3D is off, showing the still version.', e);
  root.classList.add('no-3d');
}
const state = stages ? stages.state : { open: 0, layers: 0, focus: -1, power: 0, black: false, px: 0, py: 0 };

/* ---------- paint job ---------- */
const paintBtn = $('#paint'), themeMeta = $('meta[name="theme-color"]');
function setPaint(black) {
  root.dataset.paint = black ? 'black' : 'red';
  state.black = black;
  paintBtn.setAttribute('aria-pressed', black);
  paintBtn.setAttribute('aria-label', black ? 'Switch to the red and gold mask' : 'Switch to the black and violet mask');
  themeMeta.content = black ? '#17131f' : '#a50d18';
  try { localStorage.setItem('aerin-paint', black ? 'black' : 'red'); } catch (e) { /* private mode */ }
}
setPaint(root.dataset.paint === 'black');
paintBtn.addEventListener('click', () => setPaint(!state.black));

/* ---------- the mask: scroll opens it, a tap flips it ---------- */
const hero = $('.hero'), pin = $('.hero-pin'), shut = $('#hero-shut'), opened = $('#hero-open');
let manual = null; // null: follow the scroll, 1 / 0: the visitor opened / closed it
const noThree = root.classList.contains('no-3d');
function flip() { manual = state.open > 0.5 ? 0 : 1; onScroll(); }
const hit = $('#mask-hit');
// drag sideways to turn the mask and look at its side; a plain tap opens it
let grab = null, turned = false, rest = 0;
hit.addEventListener('pointerdown', (e) => { clearTimeout(rest); grab = { x: e.clientX, from: state.spin || 0 }; turned = false; });
addEventListener('pointermove', (e) => {
  if (!grab) return;
  const d = e.clientX - grab.x;
  if (!turned && Math.abs(d) < 8) return;
  turned = true; state.held = true;
  state.spin = Math.max(-1.55, Math.min(1.55, grab.from + (d / Math.min(innerWidth, 620)) * 3.4));
}, { passive: true });
for (const end of ['pointerup', 'pointercancel']) addEventListener(end, () => {
  if (!grab) return;
  grab = null; state.held = false; rest = setTimeout(() => { state.spin = 0; }, 1600);
});
hit.addEventListener('click', () => { if (turned) turned = false; else flip(); });
$$('[data-mask]').forEach((b) => b.addEventListener('click', () => {
  flip();
  // keep keyboard users on the matching button in the other panel
  const next = $('[data-mask]', state.open > 0.5 ? opened : shut);
  requestAnimationFrame(() => next.focus({ preventScroll: true }));
}));

/* ---------- scroll ---------- */
const services = $('.services'), layers = $$('.layer'), builds = $$('.build'), dock = $('#dock'), contact = $('#contact');
builds.forEach((b, i) => b.style.setProperty('--i', i));
const links = $$('.dock a'), spots = links.map((a) => $(a.hash));

// measure the text once, so the 3D and the pinned cards fit any screen height
const servicesPin = $('.services-pin');
function measure() {
  const h = pin.offsetHeight;
  state.shutTop = shut.offsetTop / h;
  state.openTop = opened.offsetTop / h;
  pin.style.setProperty('--shut-top', shut.offsetTop + 'px');
  state.cardTop = reduced ? 1 : Math.min(...layers.map((l) => l.offsetTop)) / servicesPin.offsetHeight;
  state.nameMid = (62 + innerWidth * 0.276) / h; // the mask may cover only the lower third of the name
  // every card gets the height of the tallest, so the stack lines up
  builds.forEach((b) => b.style.removeProperty('--h'));
  const tallest = Math.max(...builds.map((b) => b.offsetHeight));
  builds.forEach((b) => b.style.setProperty('--h', tallest + 'px'));
}
measure();
document.fonts?.ready.then(measure);
new ResizeObserver(measure).observe(document.body);

function onScroll() {
  const vh = innerHeight, r = hero.getBoundingClientRect();
  const run = Math.max(1, r.height - pin.offsetHeight), prog = reduced ? 0 : clamp(-r.top / run);
  const byScroll = smooth(0.06, 0.66, prog);
  // hand control back to the scroll once both agree, so nothing snaps
  if (r.bottom < 0 || (manual === 1 && byScroll > 0.98) || (manual === 0 && byScroll < 0.02)) manual = null;
  state.open = noThree ? 0 : manual ?? byScroll;

  const s = services.getBoundingClientRect();
  if (s.top < vh && s.bottom > 0) {
    const q = clamp(-s.top / (s.height - vh)), focus = q < 0.16 ? -1 : q < 0.44 ? 0 : q < 0.72 ? 1 : 2;
    state.focus = focus;
    state.layers = smooth(0.03, 0.2, q);
    if (services.dataset.on !== String(focus)) {
      services.dataset.on = focus;
      layers.forEach((l, i) => { l.dataset.at = i === focus ? 'now' : i < focus ? 'past' : 'next'; });
    }
  }
  for (const b of builds) {
    const q = b.getBoundingClientRect();
    if (q.top < vh && q.bottom > 0) b.style.setProperty('--p', clamp(1 - (q.top - 60) / (vh * 0.85)).toFixed(3));
  }
  dock.classList.toggle('on', r.bottom < vh * 0.72 && contact.getBoundingClientRect().top > vh * 0.45 && !document.body.classList.contains('typing'));
  let here = -1;
  spots.forEach((el, i) => { if (el.getBoundingClientRect().top < vh * 0.5) here = i; });
  links.forEach((a, i) => (i === here ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
}
let queued = false;
addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; onScroll(); }); } }, { passive: true });
addEventListener('resize', () => { measure(); onScroll(); });
onScroll();

// text follows the mask as it really moves, not the raw scroll position
let shown = -1;
(function follow() {
  requestAnimationFrame(follow);
  const o = stages ? stages.live.open : 0;
  if (Math.abs(o - shown) < 0.002) return;
  shown = o;
  pin.style.setProperty('--open', o.toFixed(3));
  shut.inert = o > 0.4; opened.inert = o < 0.62;
})();
opened.inert = true;

/* ---------- pointer and touch tilt ---------- */
if (!reduced) {
  addEventListener('pointermove', (e) => {
    state.px = (e.clientX / innerWidth) * 2 - 1;
    state.py = (e.clientY / innerHeight) * 2 - 1;
  }, { passive: true });
  if (matchMedia('(hover: hover)').matches) {
    for (const b of builds) {
      b.addEventListener('pointermove', (e) => {
        const q = b.getBoundingClientRect();
        b.style.setProperty('--tx', (((e.clientX - q.left) / q.width) * 2 - 1).toFixed(2));
        b.style.setProperty('--ty', (((e.clientY - q.top) / q.height) * 2 - 1).toFixed(2));
      });
      b.addEventListener('pointerleave', () => { b.style.setProperty('--tx', 0); b.style.setProperty('--ty', 0); });
    }
  } else {
    addEventListener('touchend', () => { state.px = 0; state.py = 0; }, { passive: true });
  }
}

/* ---------- tape ---------- */
for (const t of $$('[data-tape]')) {
  const one = t.dataset.tape.split('|').map((w) => `<span>${w}<svg><use href="#mark"/></svg></span>`).join('');
  t.innerHTML = one.repeat(6);
}

/* ---------- receipt prints when it comes into view ---------- */
const paper = $('#paper');
new IntersectionObserver(([e], o) => { if (e.isIntersecting) { paper.classList.add('out'); o.disconnect(); } }, { threshold: 0, rootMargin: '0px 0px -30% 0px' }).observe($('.slot'));

/* ---------- contact: answers charge the core ---------- */
const form = $('#charge'), who = $('#who'), idea = $('#idea'), meter = $('#meter'), meterText = $('#meter-text');
const fireBtn = $('#fire'), mailBtn = $('#mail');
function charge() {
  const need = form.need.value, name = who.value.trim(), text = idea.value.trim();
  const n = [need, name, text].filter(Boolean).length, pct = [0, 34, 67, 100][n];
  state.power = n / 3;
  $$('i', meter).forEach((b, i) => b.classList.toggle('lit', i < n));
  meter.setAttribute('aria-valuenow', pct);
  meterText.textContent = n === 3 ? 'Core at 100%. Send it.' : `Core at ${pct}%`;
  const msg = [`Hi Aryan!${name ? ` I'm ${name}.` : ''}`, need ? `I need ${need}.` : 'I have a project for you.', text].filter(Boolean).join('\n');
  fireBtn.href = `https://wa.me/${ME.whatsapp}?text=${encodeURIComponent(msg)}`;
  mailBtn.href = `mailto:${ME.email}?subject=${encodeURIComponent('A project for aerin')}&body=${encodeURIComponent(msg)}`;
}
form.addEventListener('input', charge);
form.addEventListener('submit', (e) => { e.preventDefault(); fireBtn.click(); });
for (const b of [fireBtn, mailBtn]) b.addEventListener('click', () => { if (!reduced) stages?.fire(); });
charge();

// the dock would sit on top of the phone keyboard
form.addEventListener('focusin', (e) => { if (e.target.matches('input[type=text], textarea')) { document.body.classList.add('typing'); onScroll(); } });
form.addEventListener('focusout', () => { document.body.classList.remove('typing'); onScroll(); });

// used by the screenshot tests
window.__aerin = { stages, state };
