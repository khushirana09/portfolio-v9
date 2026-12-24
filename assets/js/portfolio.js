/* Preloader: letter cascade + curtain */
(function () {
  const L = document.getElementById('loader');
  const line1 = document.getElementById('l-line1');
  const line2 = document.getElementById('l-line2');

  function spellWord(container, word, baseDelay, colorClass) {
    word.split('').forEach((ch, i) => {
      const s = document.createElement('span');
      s.className = 'lch' + (colorClass ? ' ' + colorClass : '');
      s.textContent = ch === '.' ? ch : ch;
      s.style.transitionDelay = (baseDelay + i * 0.05) + 's';
      container.appendChild(s);
    });
  }
  spellWord(line1, 'KHUSHI', 0.1, '');
  spellWord(line2, 'RANA.', 0.45, '');
  // Highlight the trailing dot.
  line2.lastChild.style.color = '#d96845';

  requestAnimationFrame(() => requestAnimationFrame(() => L.classList.add('show')));

  setTimeout(() => { L.classList.add('exit'); }, 2400);
  setTimeout(() => { L.classList.add('done'); document.body.classList.add('go'); }, 3350);
})();

/* Cursor (desktop only) */
if (window.matchMedia('(pointer:fine)').matches) {
  const dot = document.getElementById('dot'), ring = document.getElementById('ring');
  let mx = window.innerWidth / 2, my = window.innerHeight / 2, rx = mx, ry = my;
  document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; dot.style.left = mx + 'px'; dot.style.top = my + 'px' });
  (function ar() { rx += (mx - rx) * .1; ry += (my - ry) * .1; ring.style.left = rx + 'px'; ring.style.top = ry + 'px'; requestAnimationFrame(ar) })();
  document.querySelectorAll('a,button,.proj-item,.sk-row,.ac,.mc,.orbit-node').forEach(el => {
    el.addEventListener('mouseenter', () => { dot.style.width = '18px'; dot.style.height = '18px'; ring.style.width = '50px'; ring.style.height = '50px' });
    el.addEventListener('mouseleave', () => { dot.style.width = '9px'; dot.style.height = '9px'; ring.style.width = '38px'; ring.style.height = '38px' });
  });

  /* Hero floating shapes: mouse parallax. */
  const heroEl = document.getElementById('hero');
  const hfNodes = document.querySelectorAll('.hf-p');
  if (heroEl && hfNodes.length) {
    heroEl.addEventListener('mousemove', e => {
      const r = heroEl.getBoundingClientRect();
      const cx = ((e.clientX - r.left) / r.width - .5) * 2;
      const cy = ((e.clientY - r.top) / r.height - .5) * 2;
      hfNodes.forEach(el => {
        const d = parseFloat(el.dataset.depth || 16);
        el.style.transform = `translate(${cx * d}px,${cy * d}px)`;
      });
    });
    heroEl.addEventListener('mouseleave', () => { hfNodes.forEach(el => el.style.transform = 'translate(0,0)') });
  }
}

/* Inline photo handler */
(function () {
  const img = document.getElementById('hero-inline-photo');
  const icon = document.getElementById('hs-ph-icon');
  if (!img) return;
  img.addEventListener('load', () => { if (icon) icon.style.display = 'none' });
  img.addEventListener('error', () => { img.style.display = 'none'; if (icon) icon.style.display = 'block' });
})();

/* Live clock */
function updateClock() {
  const now = new Date();
  const h = String(now.getHours()).padStart(2, '0');
  const m = String(now.getMinutes()).padStart(2, '0');
  const s = String(now.getSeconds()).padStart(2, '0');
  const el = document.getElementById('clock-time');
  const de = document.getElementById('clock-date');
  if (el) el.textContent = `${h}:${m}:${s}`;
  if (de) de.textContent = now.toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' }).toUpperCase();
}
updateClock(); setInterval(updateClock, 1000);

/* Per-section background colors based on scroll position */
const sbg = document.getElementById('sbg');
const nav = document.getElementById('nav');
const o1 = document.getElementById('o1'), o2 = document.getElementById('o2'), o3 = document.getElementById('o3'), o4 = document.getElementById('o4');
const navToggle = document.querySelector('.n-toggle');
const navLinks = document.getElementById('primary-navigation');

function closeNavMenu() {
  nav.classList.remove('menu-open');
  navToggle.setAttribute('aria-expanded', 'false');
  navToggle.setAttribute('aria-label', 'Open navigation menu');
}

navToggle.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('menu-open');
  navToggle.setAttribute('aria-expanded', String(isOpen));
  navToggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
});
navLinks.addEventListener('click', (event) => {
  if (event.target.closest('a')) closeNavMenu();
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeNavMenu();
});
window.addEventListener('resize', () => {
  if (window.innerWidth > 680) closeNavMenu();
});

const palette = [
  { id: 'hero', bg: '#f2ece0', dark: false, o1: 'rgba(217,104,69,.35)', o2: 'rgba(155,196,216,.35)', o3: 'rgba(205,184,232,.3)', o4: 'rgba(143,174,90,.35)' },
  { id: 'about', bg: '#e8e0d0', dark: false, o1: 'rgba(217,104,69,.4)', o2: 'rgba(143,174,90,.35)', o3: 'rgba(205,184,232,.3)', o4: 'rgba(155,196,216,.3)' },
  { id: 'orbit-sec', bg: '#dde8d8', dark: false, o1: 'rgba(143,174,90,.45)', o2: 'rgba(217,104,69,.35)', o3: 'rgba(155,196,216,.35)', o4: 'rgba(205,184,232,.3)' },
  { id: 'metrics', bg: '#f0ddd0', dark: false, o1: 'rgba(217,104,69,.5)', o2: 'rgba(205,184,232,.35)', o3: 'rgba(143,174,90,.3)', o4: 'rgba(155,196,216,.3)' },
  { id: 'skills', bg: '#d8e4e8', dark: false, o1: 'rgba(155,196,216,.5)', o2: 'rgba(217,104,69,.35)', o3: 'rgba(143,174,90,.3)', o4: 'rgba(205,184,232,.35)' },
  { id: 'work', bg: '#e4d8e8', dark: false, o1: 'rgba(205,184,232,.5)', o2: 'rgba(217,104,69,.35)', o3: 'rgba(155,196,216,.3)', o4: 'rgba(143,174,90,.3)' },
  { id: 'ach', bg: '#d8e8d8', dark: false, o1: 'rgba(143,174,90,.5)', o2: 'rgba(155,196,216,.35)', o3: 'rgba(217,104,69,.3)', o4: 'rgba(205,184,232,.3)' },
  { id: 'contact', bg: '#1e2d18', dark: true, o1: 'rgba(217,104,69,.5)', o2: 'rgba(205,184,232,.35)', o3: 'rgba(143,174,90,.3)', o4: 'rgba(155,196,216,.3)' },
];
let lastPid = '';
function updateBg() {
  const mid = window.scrollY + window.innerHeight * 0.45;
  let active = palette[0];
  palette.forEach(p => {
    const el = document.getElementById(p.id);
    if (el && el.offsetTop <= mid + 60) active = p;
  });
  if (active.id === lastPid) return;
  lastPid = active.id;
  sbg.style.background = active.bg;
  o1.style.background = `radial-gradient(circle,${active.o1},transparent 70%)`;
  o2.style.background = `radial-gradient(circle,${active.o2},transparent 70%)`;
  o3.style.background = `radial-gradient(circle,${active.o3},transparent 70%)`;
  o4.style.background = `radial-gradient(circle,${active.o4},transparent 70%)`;
  if (active.dark) { nav.classList.add('dark'); }
  else { nav.classList.remove('dark'); }
}

/* Scroll handler */
function onScroll() {
  const sy = window.scrollY, tot = document.documentElement.scrollHeight - window.innerHeight;
  document.getElementById('bar').style.width = (sy / Math.max(tot, 1) * 100) + '%';

  updateBg();

  /* Reveal card sections. */
  document.querySelectorAll('.card-sec').forEach(el => {
    if (el.getBoundingClientRect().top < window.innerHeight * .88) el.classList.add('in');
  });
  /* Stagger item reveals. */
  document.querySelectorAll('.item-anim').forEach(el => {
    if (el.getBoundingClientRect().top < window.innerHeight * .9) el.classList.add('in');
  });
  /* Activate skill bars. */
  document.querySelectorAll('.sk-fill').forEach(el => {
    if (el.getBoundingClientRect().top < window.innerHeight * .92) el.classList.add('on');
  });
}
window.addEventListener('scroll', onScroll, { passive: true });
/* Trigger on mobile touch scrolling too. */
window.addEventListener('touchmove', onScroll, { passive: true });
setTimeout(onScroll, 200);

/* Counter animation */
function countUp(el) {
  const to = +el.dataset.to, dur = 2000, s = performance.now();
  (function step(n) {
    const p = Math.min((n - s) / dur, 1), e = 1 - Math.pow(1 - p, 4);
    el.textContent = Math.round(e * to);
    if (p < 1) requestAnimationFrame(step);
  })(performance.now());
}
new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { countUp(e.target); e.target._ob?.unobserve(e.target) }
}), { threshold: .5 }).observe.call(
  (() => {
    const ob = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { countUp(e.target); ob.unobserve(e.target) } }), { threshold: .5 });
    document.querySelectorAll('.cnt').forEach(el => ob.observe(el)); return ob
  })(), document.body);

/* Orbit: smooth JS-driven revolution */
(function () {
  const wrap = document.getElementById('orbit-wrap');
  if (!wrap) return;
  const nodes = Array.from(document.querySelectorAll('.orbit-node'));
  const N = nodes.length;
  let angle = 0, paused = false;
  wrap.addEventListener('mouseenter', () => paused = true);
  wrap.addEventListener('mouseleave', () => paused = false);
  wrap.addEventListener('touchstart', () => { paused = !paused }, { passive: true });
  function frame() {
    const R = wrap.offsetWidth * 0.5 * 0.72;
    nodes.forEach((node, i) => {
      const a = angle + (i / N) * Math.PI * 2;
      const x = Math.cos(a) * R, y = Math.sin(a) * R;
      node.style.transform = `translate(${x}px,${y}px)`;
    });
    if (!paused) angle += 0.002;
    requestAnimationFrame(frame);
  }
  frame();
})();

/* Resize: re-check reveals */
let resizeTimer;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(onScroll, 150);
});

