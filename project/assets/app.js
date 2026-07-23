/* =========================================================
   Portfolio — interactions
   ========================================================= */
(() => {
  'use strict';

  /* ---------- Theme toggle ---------- */
  const themeKey = 'mk-theme';
  const themeBtn = document.getElementById('theme-toggle');
  const setTheme = (t) => {
    document.documentElement.dataset.theme = t;
    localStorage.setItem(themeKey, t);
    if (themeBtn) themeBtn.setAttribute('aria-label', t === 'light' ? 'Switch to dark mode' : 'Switch to light mode');
  };
  const saved = localStorage.getItem(themeKey);
  setTheme(saved || 'dark');
  themeBtn?.addEventListener('click', () => {
    setTheme(document.documentElement.dataset.theme === 'light' ? 'dark' : 'light');
  });

  /* ---------- Nav active section ---------- */
  const navLinks = document.querySelectorAll('.nav__link');
  const sections = [...document.querySelectorAll('section[id]')];
  const activate = () => {
    const y = window.scrollY + 140;
    let cur = sections[0]?.id;
    for (const s of sections) if (s.offsetTop <= y) cur = s.id;
    navLinks.forEach(a => a.classList.toggle('is-active', a.dataset.link === cur));
  };
  window.addEventListener('scroll', activate, { passive: true });
  activate();

  navLinks.forEach(a => a.addEventListener('click', (e) => {
    const id = a.dataset.link;
    const el = document.getElementById(id);
    if (el) { e.preventDefault(); window.scrollTo({ top: el.offsetTop - 90, behavior: 'smooth' }); }
  }));

  document.querySelectorAll('[data-scroll]').forEach(el => {
    el.addEventListener('click', (e) => {
      const id = el.dataset.scroll;
      const target = document.getElementById(id);
      if (target) { e.preventDefault(); window.scrollTo({ top: target.offsetTop - 90, behavior: 'smooth' }); }
    });
  });

  /* ---------- Reveal on scroll ---------- */
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (e.isIntersecting) {
        e.target.classList.add('in');
        io.unobserve(e.target);
      }
    }
  }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));

  /* ---------- Counter animation ---------- */
  const counters = document.querySelectorAll('[data-count]');
  const cio = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      const el = e.target;
      const target = parseFloat(el.dataset.count);
      const dur = 1200;
      const start = performance.now();
      const decimals = (el.dataset.count.split('.')[1] || '').length;
      const step = (t) => {
        const p = Math.min(1, (t - start) / dur);
        const eased = 1 - Math.pow(1 - p, 3);
        const val = target * eased;
        el.textContent = decimals ? val.toFixed(decimals) : Math.round(val).toString();
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
      cio.unobserve(el);
    }
  }, { threshold: 0.4 });
  counters.forEach(c => cio.observe(c));

  /* ---------- Edu bar fill ---------- */
  const eio = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (e.isIntersecting) {
        const bar = e.target.querySelector('i');
        if (bar) bar.style.width = bar.dataset.w || '0%';
        eio.unobserve(e.target);
      }
    }
  }, { threshold: 0.4 });
  document.querySelectorAll('.edu-bar').forEach(b => eio.observe(b));

  /* ---------- Typed roles ---------- */
  const roles = [
    'Software Developer',
    'Cloud Engineer',
    'DevOps Engineer',
    'AI/ML Engineer',
    'Data Analyst',
  ];
  const typeEl = document.querySelector('.hero__roles .type');
  if (typeEl) {
    let i = 0, j = 0, del = false;
    const tick = () => {
      const word = roles[i];
      if (!del) {
        typeEl.textContent = word.slice(0, ++j);
        if (j === word.length) { del = true; return setTimeout(tick, 1400); }
      } else {
        typeEl.textContent = word.slice(0, --j);
        if (j === 0) { del = false; i = (i + 1) % roles.length; }
      }
      setTimeout(tick, del ? 30 : 65);
    };
    tick();
  }

  /* ---------- Skill card mouse-glow ---------- */
  document.querySelectorAll('.skill-card').forEach(card => {
    card.addEventListener('mousemove', (ev) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${ev.clientX - r.left}px`);
      card.style.setProperty('--my', `${ev.clientY - r.top}px`);
    });
  });

  /* ---------- Button ripple ---------- */
  document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      if (btn.classList.contains('is-disabled') || btn.disabled) return;
      const r = btn.getBoundingClientRect();
      const rp = document.createElement('span');
      rp.className = 'ripple';
      const size = Math.max(r.width, r.height);
      rp.style.width = rp.style.height = size + 'px';
      rp.style.left = (e.clientX - r.left - size / 2) + 'px';
      rp.style.top  = (e.clientY - r.top  - size / 2) + 'px';
      btn.appendChild(rp);
      setTimeout(() => rp.remove(), 600);
    });
  });

  /* ---------- Certification tabs ---------- */
  document.querySelectorAll('.cert-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      const filter = tab.dataset.filter;
      document.querySelectorAll('.cert-tab').forEach(t => t.classList.toggle('is-active', t === tab));
      document.querySelectorAll('.cert-card').forEach(c => {
        const show = filter === 'all' || c.dataset.status === filter;
        c.style.display = show ? '' : 'none';
      });
    });
  });

  /* ---------- Contact form → mailto ---------- */
  const form = document.getElementById('contact-form');
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const name = data.get('name') || '';
    const email = data.get('email') || '';
    const subject = data.get('subject') || 'Portfolio enquiry';
    const message = data.get('message') || '';
    const body = `Hi Madan,%0D%0A%0D%0A${encodeURIComponent(message)}%0D%0A%0D%0A— ${encodeURIComponent(name)} (${encodeURIComponent(email)})`;
    window.location.href = `mailto:madhansenthil204@gmail.com?subject=${encodeURIComponent(subject)}&body=${body}`;
    const btn = form.querySelector('button[type="submit"]');
    if (btn) {
      const orig = btn.innerHTML;
      btn.innerHTML = 'Opening your mail client…';
      setTimeout(() => (btn.innerHTML = orig), 2500);
    }
  });

  /* ---------- Back to top ---------- */
  document.querySelectorAll('[data-top]').forEach(el => {
    el.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  });

  /* ---------- Particle background (hero) ---------- */
  const canvas = document.getElementById('hero-canvas');
  if (canvas && canvas.getContext) {
    const ctx = canvas.getContext('2d');
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let W = 0, H = 0;
    let particles = [];
    let raf = 0;
    const config = { count: 60, maxDist: 130, speed: 0.25 };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      W = rect.width; H = rect.height;
      canvas.width = W * dpr; canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const init = () => {
      resize();
      const density = Math.floor((W * H) / 22000);
      const n = Math.max(24, Math.min(config.count, density));
      particles = Array.from({ length: n }, () => ({
        x: Math.random() * W,
        y: Math.random() * H,
        vx: (Math.random() - 0.5) * config.speed,
        vy: (Math.random() - 0.5) * config.speed,
        r: Math.random() * 1.4 + 0.6,
      }));
    };
    const step = () => {
      ctx.clearRect(0, 0, W, H);
      const isLight = document.documentElement.dataset.theme === 'light';
      const brand = isLight ? '37, 99, 235' : '106, 161, 255';
      for (const p of particles) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1;
        if (p.y < 0 || p.y > H) p.vy *= -1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${brand}, ${isLight ? 0.5 : 0.6})`;
        ctx.fill();
      }
      // links
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i], b = particles[j];
          const dx = a.x - b.x, dy = a.y - b.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < config.maxDist * config.maxDist) {
            const d = Math.sqrt(d2);
            const alpha = (1 - d / config.maxDist) * (isLight ? 0.18 : 0.22);
            ctx.strokeStyle = `rgba(${brand}, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }
      raf = requestAnimationFrame(step);
    };
    init();
    step();
    window.addEventListener('resize', () => { cancelAnimationFrame(raf); init(); step(); });
  }

  /* ---------- Hero parallax on mouse ---------- */
  const portrait = document.querySelector('.portrait-frame');
  const cards = document.querySelectorAll('.floating-card');
  const hero = document.querySelector('.hero');
  hero?.addEventListener('mousemove', (e) => {
    const r = hero.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width - 0.5;
    const ny = (e.clientY - r.top) / r.height - 0.5;
    if (portrait) portrait.style.transform = `rotate(${-1.5 + nx * 2}deg) translate(${nx * 6}px, ${ny * 6}px)`;
    cards.forEach((c, i) => {
      const k = (i + 1) * 6;
      c.style.translate = `${nx * k}px ${ny * k}px`;
    });
  });
  hero?.addEventListener('mouseleave', () => {
    if (portrait) portrait.style.transform = '';
    cards.forEach(c => c.style.translate = '');
  });

  console.log('Portfolio ready');
})();
