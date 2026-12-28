// The home page's motion. Without it everything can still be read, seen and played.
(() => {
  const root = document.documentElement, $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches, rtl = root.dir === 'rtl';
  root.classList.add('js');

  // The counter in the bar: a million at the top of the page, one at its end.
  const cells = $$('.bar .reels b');
  let shown = -1, asked = false;
  const count = () => {
    asked = false;
    const way = root.scrollHeight - innerHeight, n = Math.max(1, Math.round(1e6 * (1 - Math.min(1, Math.max(0, scrollY / way)))));
    if (n === shown) return;
    shown = n;
    const s = String(n).padStart(7, '0'), first = s.search(/[1-9]/);
    cells.forEach((c, i) => { c.textContent = s[i]; c.className = i < first ? 'off' : ''; });
  };
  const ask = () => { if (!asked) { asked = true; requestAnimationFrame(count); } };
  addEventListener('scroll', ask, { passive: true });
  addEventListener('resize', ask);
  count();

  // Parts come in once; silent scenes run only while they can be seen.
  const come = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); come.unobserve(e.target); } }), { rootMargin: '0px 0px -12% 0px' });
  $$('[data-in]').forEach((e) => come.observe(e));
  if (!still) {
    const run = new IntersectionObserver((es) => es.forEach(({ target: v, isIntersecting: on }) => {
      if (!on) v.pause(); else if (!v.ended) v.play().catch(() => {});
    }), { rootMargin: '15% 0px' });
    $$('video.loop').forEach((v) => { if (v.classList.contains('once')) v.loop = false; run.observe(v); });
  }

  // The door: opens once and stays open. Snow falls in front of it.
  const door = $('.door'), snow = $('.snow');
  if (still) { door.autoplay = false; door.pause(); door.removeAttribute('autoplay'); door.addEventListener('loadedmetadata', () => { door.currentTime = Math.max(0, door.duration - 0.1); }, { once: true }); }
  else if (snow) {
    const c = snow.getContext('2d'), flakes = Array.from({ length: 90 }, () => ({ x: Math.random(), y: Math.random(), d: 0.3 + Math.random() * 0.9, p: Math.random() * 6.3 }));
    let w = 0, h = 0, on = false, last = 0;
    const size = () => { const k = Math.min(devicePixelRatio || 1, 1.5); w = snow.clientWidth; h = snow.clientHeight; snow.width = w * k; snow.height = h * k; c.setTransform(k, 0, 0, k, 0, 0); c.fillStyle = '#fff'; };
    const draw = (t) => {
      if (!on) return;
      const dt = Math.min(0.05, (t - last) / 1000); last = t;
      c.clearRect(0, 0, w, h);
      for (const f of flakes) {
        f.y += dt * 0.055 * f.d * 2; f.x += dt * 0.012 * Math.sin(t / 1400 + f.p);
        if (f.y > 1.02) { f.y = -0.02; f.x = Math.random(); }
        c.globalAlpha = 0.25 + 0.5 * f.d * 0.8;
        c.beginPath(); c.arc(f.x * w, f.y * h, 0.8 + f.d * 1.7, 0, 6.3); c.fill();
      }
      requestAnimationFrame(draw);
    };
    addEventListener('resize', size); size();
    new IntersectionObserver(([e]) => { const was = on; on = e.isIntersecting; if (on && !was) { last = performance.now(); requestAnimationFrame(draw); } }).observe(snow);
  }

  // Films: one large button instead of the small one in the bar of controls; one film at a time.
  const films = $$('.film video'), word = $('.films')?.dataset.play;
  films.forEach((v) => {
    v.controls = false;
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'go'; b.setAttribute('aria-label', `${word}: ${v.getAttribute('aria-label')}`);
    b.innerHTML = '<span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3.5v17l15-8.5z"/></svg></span>';
    b.onclick = () => { b.remove(); v.controls = true; v.play().catch(() => {}); v.focus(); };
    v.parentNode.append(b);
    v.addEventListener('play', () => films.forEach((o) => { if (o !== v) o.pause(); }));
  });

  // Pictures: the arrows move the line, a tap shows one large.
  const strip = $('.strip'), links = $$('.strip a');
  $$('.arrows button').forEach((b) => { b.onclick = () => strip.scrollBy({ left: +b.dataset.go * (rtl ? -1 : 1) * (links[0].offsetWidth + 32), behavior: still ? 'auto' : 'smooth' }); });
  if (window.HTMLDialogElement && links.length) {
    const box = document.createElement('dialog'), img = new Image(), words = $$('.arrows button').map((b) => b.getAttribute('aria-label'));
    const make = (cls, label, path) => { const b = document.createElement('button'); b.type = 'button'; b.className = cls; b.setAttribute('aria-label', label); b.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${path}"/></svg>`; box.append(b); return b; };
    let at = 0;
    const show = (i) => { at = (i + links.length) % links.length; img.src = links[at].href; img.alt = $('img', links[at]).alt; };
    box.className = 'box'; box.append(img);
    make('x', $('.pictures').dataset.close, 'M5 5l14 14M19 5L5 19').onclick = () => box.close();
    const l = make('p', words[rtl ? 1 : 0], 'M15 5l-7 7 7 7'), r = make('n', words[rtl ? 0 : 1], 'M9 5l7 7-7 7'), step = rtl ? -1 : 1;
    l.onclick = () => show(at - step); r.onclick = () => show(at + step);
    box.addEventListener('click', (e) => { if (e.target === box) box.close(); });
    box.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft') show(at - step); if (e.key === 'ArrowRight') show(at + step); });
    let from = null;
    box.addEventListener('touchstart', (e) => { from = e.touches[0].clientX; }, { passive: true });
    box.addEventListener('touchend', (e) => { const d = e.changedTouches[0].clientX - from; if (Math.abs(d) > 50) show(at + (d < 0 ? step : -step)); }, { passive: true });
    document.body.append(box);
    links.forEach((a, i) => a.addEventListener('click', (e) => { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); show(i); box.showModal(); }));
  }

  // The list of languages closes when something else is touched.
  const langs = $('.langs');
  document.addEventListener('click', (e) => { if (!langs.contains(e.target)) langs.open = false; });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') langs.open = false; });
})();
