/* ======================================
   PROJECT DATA
   - To add: copy one {} block and paste after the last one.
   - To edit: update the values directly.
   - liveUrl / codeUrl: keep '#' if no link yet.
====================================== */
const PROJECTS = [
  {
    id: 1,
    num: '01',
    name: 'Golfoy India',
    cat: 'eCommerce - Live Production',
    tagline: "India's premier golf eCommerce platform - live with daily traffic.",
    desc: 'Led frontend development on a national golf platform. Engineered a scalable React component library using Hooks and Context API, accelerating team delivery by 25% and standardising UI across the platform. Spearheaded a mobile-first product listing and checkout redesign that directly improved engagement and revenue metrics. Integrated 10 REST APIs and resolved 50 cross-browser bugs pre-launch.',
    impact: [{ val: '89', lbl: 'Lighthouse' }, { val: '-30%', lbl: 'Load Time' }, { val: '-18%', lbl: 'Cart Drop' }, { val: '+25%', lbl: 'Dev Speed' }],
    tech: ['React', 'Tailwind CSS', 'SCSS', 'Magento 2', 'REST APIs', 'jQuery', 'Git'],
    liveUrl: 'https://golfoy.com/',
    codeUrl: '',
    color: 'rgba(212,96,58,.85)',
    image: 'assets/images/golfoy.png',
    filter: ['ecommerce', 'react', 'client'],
  },
  {
    id: 2,
    num: '02',
    name: 'Fleur Store',
    cat: 'React eCommerce UI - Personal',
    tagline: 'A production-grade React storefront with 90 Lighthouse score.',
    desc: 'Architected a complete eCommerce storefront with custom useDebounce search, multi-filter product listing, price sorting and cart management via useContext. Skeleton loading states and lazy-loaded images deliver a 90 Lighthouse score in production on Vercel. Demonstrates custom hooks, state management and performance optimisation.',
    impact: [{ val: '90', lbl: 'Lighthouse' }, { val: '0ms', lbl: 'CLS' }, { val: '<1s', lbl: 'LCP' }],
    tech: ['React', 'Tailwind CSS', 'Context API', 'Custom Hooks', 'Vercel'],
    liveUrl: '#',
    codeUrl: '#',
    color: 'rgba(155,196,216,.85)',
    filter: ['ecommerce', 'react'],
  },
  {
    id: 3,
    num: '03',
    name: 'ChatApp',
    cat: 'Full Stack - Real-Time',
    tagline: 'Real-time WebSocket chat with 99 commits and live deployment.',
    desc: 'Built a full-stack real-time messaging application with WebSocket (Socket.IO) messaging, user authentication, private rooms and a fully responsive mobile UI. Monorepo architecture with separate client/server packages. 99 commits of disciplined development, all live on Vercel.',
    impact: [{ val: '<100ms', lbl: 'Latency' }, { val: '99', lbl: 'Commits' }, { val: '100%', lbl: 'Mobile' }],
    tech: ['React', 'Node.js', 'Express.js', 'Socket.IO', 'MongoDB', 'Vercel'],
    liveUrl: '#',
    codeUrl: '#',
    color: 'rgba(143,174,90,.85)',
    filter: ['react', 'fullstack'],
  },
  {
    id: 4,
    num: '04',
    name: 'Perfume Essence',
    cat: 'Luxury eCommerce - Client',
    tagline: 'Premium fragrance platform with conversion-focused UX and 92 Lighthouse.',
    desc: 'Designed and built a luxury fragrance eCommerce platform on Magento 2. Focused on optimised product discovery, conversion-centric navigation and a mobile-first responsive layout for a premium shopping experience. Implemented schema markup and meta tag SEO strategy with measurable post-launch search visibility gains.',
    impact: [{ val: '92', lbl: 'Lighthouse' }, { val: '-15%', lbl: 'Bounce Rate' }, { val: 'SEO Up', lbl: 'Search Rank' }],
    tech: ['Magento 2', 'JavaScript', 'SCSS', 'Tailwind CSS', 'jQuery', 'SEO'],
    liveUrl: 'https://perfume-essence.com/',
    codeUrl: '',
    color: 'rgba(205,184,232,.85)',
    image: 'assets/images/perfume-essence.png',
    filter: ['ecommerce', 'client'],
  },
  /* Paste next project here.
  {
    id: 5,
    num: '05',
    name: 'Your Project Name',
    cat: 'Category - Platform',
    tagline: 'One sentence about what this project does.',
    desc: 'Detailed description - role, problem solved, outcome.',
    impact: [{ val: 'X', lbl: 'Metric' }, { val: 'Y', lbl: 'Metric' }],
    tech: ['React', 'Tailwind', 'Etc'],
    liveUrl: 'https://your-live-url.com',
    codeUrl: 'https://github.com/your-repo',
    color: 'rgba(224,160,64,.85)',
    filter: ['react', 'ecommerce'],
  },
  */
];

/* Cursor */
if (window.matchMedia('(pointer:fine)').matches) {
  const dot = document.getElementById('dot');
  const ring = document.getElementById('ring');
  let mx = window.innerWidth / 2;
  let my = window.innerHeight / 2;
  let rx = mx;
  let ry = my;

  document.addEventListener('mousemove', (e) => {
    mx = e.clientX;
    my = e.clientY;
    dot.style.left = mx + 'px';
    dot.style.top = my + 'px';
  });

  (function animateRing() {
    rx += (mx - rx) * 0.1;
    ry += (my - ry) * 0.1;
    ring.style.left = rx + 'px';
    ring.style.top = ry + 'px';
    requestAnimationFrame(animateRing);
  })();

  document.addEventListener('mouseover', (e) => {
    if (e.target.closest('a,button,.pc')) {
      dot.style.width = '18px';
      dot.style.height = '18px';
      ring.style.width = '50px';
      ring.style.height = '50px';
    } else {
      dot.style.width = '8px';
      dot.style.height = '8px';
      ring.style.width = '36px';
      ring.style.height = '36px';
    }
  });
}

/* Render cards */
const grid = document.getElementById('proj-grid');

function renderCards(filter = 'all') {
  grid.innerHTML = '';
  const list = filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.filter.includes(filter));

  list.forEach((p, i) => {
    const c = document.createElement('div');
    c.className = 'pc';
    c.setAttribute('data-id', p.id);
    const stripBg = p.image
      ? `background-image:linear-gradient(rgba(26,26,20,.28),rgba(26,26,20,.45)),url('${p.image}');background-size:cover;background-position:center;`
      : '';
    const stripOrb = p.image
      ? ''
      : `<div class="pc-strip-orb" style="background:radial-gradient(circle,${p.color},transparent 70%)"></div>`;
    c.innerHTML = `
      <div class="pc-strip" style="${stripBg}">
        ${stripOrb}
        <div class="pc-live">Live</div>
        <div class="pc-num-big">${p.num}</div>
      </div>
      <div class="pc-body">
        <div class="pc-cat">${p.cat}</div>
        <div class="pc-name">${p.name}</div>
        <p class="pc-desc">${p.desc}</p>
        <div class="pc-pills">${p.tech.slice(0, 4).map((t) => `<span class="pc-pill">${t}</span>`).join('')}${p.tech.length > 4 ? `<span class="pc-pill">+${p.tech.length - 4} more</span>` : ''}</div>
        <div class="pc-footer">
          <div><div class="pc-score">${p.impact[0]?.val || ''}</div><div class="pc-score-l">${p.impact[0]?.lbl || ''}</div></div>
          <div class="pc-cta">View Details -></div>
        </div>
      </div>`;

    c.addEventListener('click', () => openModal(p.id));
    grid.appendChild(c);
    setTimeout(() => c.classList.add('in'), i * 90);
  });
}

renderCards();

/* Filter tabs */
document.querySelectorAll('.ftab').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.ftab').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    renderCards(btn.dataset.filter);
  });
});

/* Modal */
let currentId = null;
const overlay = document.getElementById('modal-overlay');
const modal = document.getElementById('modal');

function openModal(id) {
  const p = PROJECTS.find((x) => x.id === id);
  if (!p) return;

  currentId = id;
  const modalStripOrb = document.getElementById('modal-strip-orb');
  if (p.image) {
    modalStripOrb.style.backgroundImage = `linear-gradient(rgba(26,26,20,.3),rgba(26,26,20,.5)),url('${p.image}')`;
    modalStripOrb.style.backgroundSize = 'cover';
    modalStripOrb.style.backgroundPosition = 'center';
  } else {
    modalStripOrb.style.backgroundImage = '';
    modalStripOrb.style.backgroundSize = '';
    modalStripOrb.style.backgroundPosition = '';
    modalStripOrb.style.background = `radial-gradient(circle,${p.color},transparent 70%)`;
  }
  document.getElementById('modal-strip-num').textContent = p.num;
  document.getElementById('modal-cat').textContent = p.cat;
  document.getElementById('modal-name').textContent = p.name;
  document.getElementById('modal-tagline').textContent = p.tagline;
  document.getElementById('modal-desc').textContent = p.desc;
  document.getElementById('modal-impact').innerHTML = p.impact.map((m) => `<div class="mi-block"><div class="mi-val">${m.val}</div><div class="mi-lbl">${m.lbl}</div></div>`).join('');
  document.getElementById('modal-pills').innerHTML = p.tech.map((t) => `<span class="mpill">${t}</span>`).join('');

  const btns = document.getElementById('modal-btns');
  btns.innerHTML = '';

  if (p.liveUrl && p.liveUrl !== '#') {
    const a = document.createElement('a');
    a.href = p.liveUrl;
    a.target = '_blank';
    a.className = 'mb-fill';
    a.innerHTML = 'View Live Site';
    btns.appendChild(a);
  }
  if (p.codeUrl && p.codeUrl !== '#') {
    const a = document.createElement('a');
    a.href = p.codeUrl;
    a.target = '_blank';
    a.className = 'mb-out';
    a.innerHTML = '{ } View Code';
    btns.appendChild(a);
  }
  if ((!p.liveUrl || p.liveUrl === '#') && (!p.codeUrl || p.codeUrl === '#')) {
    btns.innerHTML = '<p style="font-size:13px;color:var(--soft);font-style:italic">Links coming soon - add liveUrl/codeUrl in project data</p>';
  }

  const ids = PROJECTS.map((x) => x.id);
  const idx = ids.indexOf(id);
  const pb = document.getElementById('prev-btn');
  const nb = document.getElementById('next-btn');
  pb.disabled = idx === 0;
  nb.disabled = idx === ids.length - 1;
  pb.onclick = () => openModal(ids[idx - 1]);
  nb.onclick = () => openModal(ids[idx + 1]);

  overlay.classList.add('open');
  modal.scrollTop = 0;
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  overlay.classList.remove('open');
  document.body.style.overflow = '';
  currentId = null;
}

document.getElementById('modal-close').addEventListener('click', closeModal);
overlay.addEventListener('click', (e) => {
  if (e.target === overlay) closeModal();
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeModal();
    return;
  }
  if (!currentId) return;

  const ids = PROJECTS.map((x) => x.id);
  const idx = ids.indexOf(currentId);
  if (e.key === 'ArrowRight' && idx < ids.length - 1) openModal(ids[idx + 1]);
  if (e.key === 'ArrowLeft' && idx > 0) openModal(ids[idx - 1]);
});
