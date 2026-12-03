{
  const hdr = document.querySelector('.hdr');
  const bar = document.querySelector('.progress');
  const burger = document.getElementById('burger');
  const nav = document.getElementById('nav');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Header shrink + reading progress
  const onScroll = () => {
    const y = scrollY;
    hdr && hdr.classList.toggle('is-scrolled', y > 20);
    if (bar) { const h = document.documentElement.scrollHeight - innerHeight; bar.style.width = (h > 0 ? (y / h) * 100 : 0) + '%'; }
    if (!reduce) document.querySelectorAll('.pband__img').forEach(el => {
      const r = el.parentElement.getBoundingClientRect();
      const lim = r.height * 0.15; const v = Math.max(-lim, Math.min(lim, (r.top + r.height / 2 - innerHeight / 2) * -0.12)); el.style.transform = 'translateY(' + v + 'px)';
    });
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  // Mobile menu
  if (burger && nav) {
    burger.addEventListener('click', () => {
      const open = nav.getAttribute('data-open') === 'true';
      nav.setAttribute('data-open', String(!open));
      burger.setAttribute('aria-expanded', String(!open));
      document.body.style.overflow = open ? '' : 'hidden';
    });
    nav.querySelectorAll('.nav__top[data-sub]').forEach(b => b.addEventListener('click', e => {
      if (innerWidth <= 1040) { e.preventDefault(); b.parentElement.classList.toggle('is-open'); }
    }));
  }

  // Scroll reveals
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { threshold: 0.14, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.rv,.rv-l,.stagger,.img-reveal,.intro').forEach(el => io.observe(el));

  // Count-up stats
  const co = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target, end = +el.dataset.count, t0 = performance.now(), d = reduce ? 0 : 1600;
    const tick = t => { const p = d ? Math.min((t - t0) / d, 1) : 1; el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick); co.unobserve(el);
  }), { threshold: 0.5 });
  document.querySelectorAll('[data-count]').forEach(el => co.observe(el));

  // Voices carousel
  document.querySelectorAll('.voices').forEach(v => {
    const track = v.querySelector('.voices__track');
    const items = [...track.children];
    const fill = v.querySelector('.voices__bar i');
    const step = () => items[0].getBoundingClientRect().width + 22;
    const update = () => { const max = track.scrollWidth - track.clientWidth; fill.style.width = (max > 0 ? 10 + 90 * track.scrollLeft / max : 100) + '%'; };
    track.addEventListener('scroll', update, { passive: true }); update();
    const go = dir => {
      const max = track.scrollWidth - track.clientWidth;
      if (dir > 0 && track.scrollLeft >= max - 4) track.scrollTo({ left: 0, behavior: 'smooth' });
      else track.scrollBy({ left: dir * step(), behavior: 'smooth' });
    };
    v.querySelector('[data-prev]').addEventListener('click', () => go(-1));
    v.querySelector('[data-next]').addEventListener('click', () => go(1));
    track.tabIndex = 0;
    track.addEventListener('keydown', e => { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); });
    if (!reduce) { let timer = setInterval(() => go(1), 6500); v.addEventListener('mouseenter', () => clearInterval(timer)); v.addEventListener('focusin', () => clearInterval(timer)); }
  });
}
