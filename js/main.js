import { runIntro } from './intro.js';

const root = document.documentElement;
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const mobile = matchMedia('(max-width: 899px)');
const finePointer = matchMedia('(pointer:fine)').matches;
const conn = navigator.connection || {};
const saveData = conn.saveData || /2g/.test(conn.effectiveType || '');
const nav = $('#nav');
const tr = (k) => window.i18n?.t(k) ?? { _menu: 'Menu', _close: 'Close' }[k];
const introDone = runIntro();
// language switches after the intro reload the page (split text can't be re-translated in place)
introDone.then(() => { if (window.i18n) window.i18n.locked = true; });

// ---------------- nav: stuck state, mobile menu ----------------
const links = $('#nav-links'), menu = $('#menu');
const setMenu = (o) => { links.classList.toggle('is-open', o); menu.setAttribute('aria-expanded', o); root.classList.toggle('menu-open', o); menu.textContent = tr(o ? '_close' : '_menu'); };
const closeMenu = () => { if (links.classList.contains('is-open')) setMenu(false); };
menu.addEventListener('click', () => setMenu(!links.classList.contains('is-open')));
matchMedia('(min-width: 821px)').addEventListener('change', (e) => { if (e.matches) closeMenu(); });
links.addEventListener('click', (e) => { if (e.target.closest('a')) closeMenu(); });
addEventListener('keydown', (e) => { if (e.key === 'Escape') closeMenu(); });

// ---------------- HUD: clock, section counter, progress ----------------
const clockEl = $('#clock'), secEl = $('#hud-sec'), bar = $('#hud-bar');
const fmt = new Intl.DateTimeFormat('en-GB', { timeZone: 'America/Argentina/Buenos_Aires', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });
const tickClock = () => { clockEl.textContent = 'CNQ ' + fmt.format(new Date()); };
tickClock(); setInterval(tickClock, 1000);
const hudSecs = $$('[data-hud]');
const navLinks = new Map($$('.nav__links a[data-sec]').map((a) => [a.dataset.sec, a]));
let hudIdx = 0;
const renderHud = () => { const s = hudSecs[hudIdx]; secEl.textContent = `${String(hudIdx + 1).padStart(2, '0')} / ${String(hudSecs.length).padStart(2, '0')} — ${s.dataset.hud}`; };
const hudIO = new IntersectionObserver((es) => es.forEach((e) => {
  if (!e.isIntersecting) return;
  const i = hudIdx = hudSecs.indexOf(e.target);
  secEl.textContent = `${String(i + 1).padStart(2, '0')} / ${String(hudSecs.length).padStart(2, '0')} — ${e.target.dataset.hud}`;
  navLinks.forEach((a, id) => a.classList.toggle('is-on', id === e.target.id));
}), { rootMargin: '-45% 0px -50% 0px' });
hudSecs.forEach((s) => hudIO.observe(s));
function onScrollUI() {
  nav.classList.toggle('is-stuck', scrollY > 40);
  const max = document.documentElement.scrollHeight - innerHeight;
  bar.style.transform = `scaleX(${max > 0 ? Math.min(1, scrollY / max) : 0})`;
}
addEventListener('scroll', onScrollUI, { passive: true }); onScrollUI();

// ---------------- hero: cycling bracket-selected tags + slip parallax ----------------
{
  const tags = $$('#hero-tags li');
  if (!reduced && tags.length) {
    let i = 0;
    setInterval(() => { tags[i].classList.remove('is-on'); i = (i + 1) % tags.length; tags[i].classList.add('is-on'); }, 2400);
  }
  const slip = $('.hero__pwrap'), hero = $('.hero');
  if (!reduced && finePointer && slip) {
    hero.addEventListener('pointermove', (e) => {
      const r = hero.getBoundingClientRect();
      slip.style.setProperty('--px', ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
      slip.style.setProperty('--py', ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
    }, { passive: true });
  }
}

// ---------------- hero portrait: color reveal through a halftone circle ----------------
{
  const wrap = $('.hero__pwrap');
  if (wrap) import('./reveal.js').then((m) => m.initReveal(wrap, { reduced, coarse: !finePointer })).catch(() => {});
}

// ---------------- Story: scroll position -> pipeline position (0..5) ----------------
const box = $('#scene').parentElement;
const stage = $('#stage');
const steps = $$('.step');
const rail = $$('#rail li');
const statusEl = $('#status'), figcap = $('#figcap');
let centers = [], sceneApi = null, activeIdx = -1;

function measure() { const y = scrollY; centers = steps.map((s) => { const r = s.getBoundingClientRect(); return r.top + y + r.height / 2; }); }
function pipelinePos() {
  const navH = nav.offsetHeight;
  const sticky = !reduced && getComputedStyle(stage).position === 'sticky';
  const top = sticky && mobile.matches ? navH + stage.offsetHeight : navH;
  const line = scrollY + top + (innerHeight - top) / 2;
  const c = centers, n = c.length;
  if (line <= c[0]) return Math.max(0, 1 - (c[0] - line) / (c[1] - c[0]));
  for (let i = 0; i < n - 1; i++) if (line < c[i + 1]) return i + 1 + (line - c[i]) / (c[i + 1] - c[i]);
  return n;
}
let ticking = false;
function onScroll() {
  ticking = false;
  const u = pipelinePos();
  sceneApi?.setProgress(u);
  const idx = Math.max(0, Math.min(steps.length - 1, Math.round(u - 1)));
  if (idx !== activeIdx) {
    activeIdx = idx;
    steps.forEach((s, i) => s.classList.toggle('is-active', i === idx));
    rail.forEach((li, i) => { li.classList.toggle('is-active', i === idx); li.classList.toggle('is-done', i < idx); });
    statusEl.textContent = steps[idx].dataset.status;
    figcap.textContent = `FIG. 0${idx + 1} — ${steps[idx].dataset.fig}`;
  }
}
const schedule = () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } };
addEventListener('scroll', schedule, { passive: true });
addEventListener('resize', () => { measure(); schedule(); });
document.fonts?.ready.then(() => { measure(); schedule(); });
new ResizeObserver(() => { measure(); schedule(); }).observe($('#steps'));
measure(); onScroll();
addEventListener('langchange', () => { activeIdx = -1; onScroll(); renderHud(); menu.textContent = tr(links.classList.contains('is-open') ? '_close' : '_menu'); });

// 3D scene (lazy, only when the story is near the viewport)
function loadScene() {
  if (saveData) return;
  const lite = mobile.matches || (navigator.deviceMemory && navigator.deviceMemory <= 2) || (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2);
  let started = false;
  const go = async () => {
    if (started) return; started = true;
    try {
      const probe = document.createElement('canvas');
      if (!(probe.getContext('webgl2') || probe.getContext('webgl'))) return;
      const { createScene } = await import('./scene.js');
      sceneApi = createScene($('#scene'), { lite, staticFrame: reduced });
      sceneApi.setProgress(pipelinePos());
      sceneApi.start();
      box.classList.add('is-ready');
    } catch (err) { console.warn('3D disabled:', err); }
  };
  new IntersectionObserver((es, io) => { if (es.some((e) => e.isIntersecting)) { io.disconnect(); (window.requestIdleCallback || ((f) => setTimeout(f, 50)))(go, { timeout: 800 }); } }, { rootMargin: '900px 0px' }).observe(box);
}
introDone.then(loadScene); // after the intro, so compiling the 3D scene never stutters it

// ---------------- footer halftone (lazy) ----------------
{
  const ht = $('#halftone');
  new IntersectionObserver((es, io) => {
    if (!es.some((e) => e.isIntersecting)) return;
    io.disconnect();
    import('./halftone.js').then((m) => m.initHalftone(ht, $('#halftone-canvas'), { reduced })).catch(() => {});
  }, { rootMargin: '600px 0px' }).observe(ht);
}

// ---------------- Motion layer (skipped for reduced motion) ----------------
function split(node) {
  [...node.childNodes].forEach((n) => {
    if (n.nodeType === 3) {
      const frag = document.createDocumentFragment();
      n.textContent.split(/(\s+)/).forEach((t) => {
        if (!t) return;
        if (/^\s+$/.test(t)) frag.append(' ');
        else { const w = document.createElement('span'); w.className = 'w'; const i = document.createElement('span'); i.textContent = t; w.append(i); frag.append(w); }
      });
      n.replaceWith(frag);
    } else if (n.nodeType === 1 && !n.classList.contains('dot')) split(n);
  });
  // keep the trailing accent square glued to the last word
  node.querySelectorAll(':scope > .dot').forEach((d) => {
    const prev = d.previousElementSibling;
    if (prev && prev.classList.contains('w')) { const nb = document.createElement('span'); nb.className = 'nb'; prev.before(nb); nb.append(prev, d); }
  });
}

async function motion() {
  if (reduced) return;
  try {
    const [{ gsap }, { ScrollTrigger }, { default: Lenis }] = await Promise.all([import('gsap'), import('gsap/ScrollTrigger'), import('lenis')]);
    gsap.registerPlugin(ScrollTrigger);
    if (!finePointer) ScrollTrigger.config({ ignoreMobileResize: true });
    await introDone; // the language can still change during the intro; split only after it
    if (window.i18n) window.i18n.locked = true;
    const splits = $$('[data-split]');
    splits.forEach(split);
    const done = (el) => { el.style.filter = 'none'; };

    let lenis = null;
    if (finePointer) {
      lenis = new Lenis({ lerp: 0.11, wheelMultiplier: 0.95 });
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add((t) => lenis.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);
    }
    document.addEventListener('click', (e) => {
      const a = e.target.closest('a[href^="#"]');
      if (!a) return;
      const id = a.getAttribute('href').slice(1);
      const el = id === 'top' ? null : document.getElementById(id);
      if (id !== 'top' && !el) return;
      e.preventDefault();
      if (lenis) lenis.scrollTo(el || 0, { offset: el ? -nav.offsetHeight + 1 : 0, duration: 1.4 });
      else scrollTo({ top: el ? el.getBoundingClientRect().top + scrollY - nav.offsetHeight + 1 : 0, behavior: 'smooth' });
    });

    // split headings: staggered blur/opacity words
    splits.forEach((el) => {
      const words = $$('.w > span', el);
      const play = () => gsap.fromTo(words, { opacity: 0, filter: 'blur(12px)', yPercent: 35 }, { opacity: 1, filter: 'blur(0px)', yPercent: 0, duration: 1.1, ease: 'expo.out', stagger: 0.07, onComplete: () => words.forEach(done) });
      if (el.closest('.hero')) { introDone.then(() => play()); return; }
      ScrollTrigger.create({ trigger: el, start: 'top 88%', once: true, onEnter: play });
    });
    ScrollTrigger.batch('[data-reveal]', {
      start: 'top 90%', once: true,
      onEnter: (els) => gsap.fromTo(els, { opacity: 0, filter: 'blur(10px)', y: 22 }, { opacity: 1, filter: 'blur(0px)', y: 0, duration: 0.9, ease: 'expo.out', stagger: 0.08, overwrite: true, onComplete: () => els.forEach(done) }),
    });
    // frames, rows and figures rise in
    const rise = $$('.svc__row, .proj__fig, .tl__row, .social li, .about__fig, .skills, .edu, .xp .label');
    gsap.set(rise, { opacity: 0, y: 36 });
    ScrollTrigger.batch(rise, { start: 'top 92%', once: true, onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 0.9, ease: 'expo.out', stagger: 0.07, overwrite: true, clearProps: 'opacity,transform' }) });

    // hero extras
    introDone.then(() => {
      gsap.from('.hero__portrait', { y: 60, opacity: 0, duration: 1.4, ease: 'expo.out', delay: 0.15 });
      gsap.to('.hero__pcap .cursor', { x: 10, y: 8, duration: 1.7, ease: 'sine.inOut', repeat: -1, yoyo: true });
    });

    // ---------- manifesto ----------
    const stageEl = $('#mstage');
    const scenes = $$('.mscene');
    const canPin = !mobile.matches;
    const nodes = (s, q) => $$(q, s);
    if (canPin) {
      root.classList.add('pin');
      const lightLayer = $('.mlight');
      gsap.set(scenes.slice(1), { autoAlpha: 0 });
      nodes(stageEl, '.anno__sel').forEach((s) => gsap.set(s, { opacity: 0, scale: 0.6 }));
      nodes(stageEl, '.cursor').forEach((c) => gsap.set(c, { opacity: 0, x: 90, y: 70 }));
      nodes(stageEl, '.draw path').forEach((p) => gsap.set(p, { strokeDashoffset: 1 }));
      gsap.set('.mscene__pills .pill', { opacity: 0, y: 14 });
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: stageEl, pin: true, scrub: 0.6, anticipatePin: 1,
          start: () => `top ${nav.offsetHeight + parseFloat(getComputedStyle($('#manifesto')).paddingLeft)}px`,
          end: () => `+=${innerHeight * 4.6}`,
          invalidateOnRefresh: true,
          onUpdate: () => { stageEl.dataset.surface = tl.time() >= 3.02 ? 'light' : 'dark'; if (stageEl.dataset.surface === 'dark') delete stageEl.dataset.surface; },
        },
      });
      scenes.forEach((s, i) => {
        if (i > 0) tl.fromTo(s, { autoAlpha: 0, filter: 'blur(16px)', scale: 1.05 }, { autoAlpha: 1, filter: 'blur(0px)', scale: 1, duration: 0.28 }, i);
        if (i < scenes.length - 1) tl.to(s, { autoAlpha: 0, filter: 'blur(16px)', scale: 0.96, duration: 0.2 }, i + 0.8);
        const g = nodes(s, '.mghost span');
        if (g.length) tl.fromTo(g, { yPercent: (k) => 14 + k * 5 }, { yPercent: (k) => -14 - k * 5, duration: 1 }, i);
      });
      tl.to('.mscene__pills .pill', { opacity: 1, y: 0, stagger: 0.08, duration: 0.2 }, 0.1);
      tl.to(lightLayer, { opacity: 1, duration: 0.14 }, 2.88);
      tl.to(scenes[1].querySelector('.anno__sel'), { opacity: 1, scale: 1, duration: 0.18 }, 1.3);
      tl.to(scenes[1].querySelector('.cursor'), { opacity: 1, x: 0, y: 0, duration: 0.3, ease: 'power2.out' }, 1.15);
      tl.to(scenes[4].querySelector('.draw path'), { strokeDashoffset: 0, duration: 0.35 }, 4.25);
      tl.to(scenes[4].querySelector('.cursor'), { opacity: 1, x: 0, y: 0, duration: 0.35, ease: 'power2.out' }, 4.1);
      tl.to({}, { duration: 0.3 }, 4.75);
    } else {
      scenes.forEach((s) => {
        const t = $('.mtext', s);
        gsap.set(t, { opacity: 0, filter: 'blur(14px)', y: 28 });
        const gh = $('.mghost', s);
        if (gh) gsap.fromTo(gh, { yPercent: 10 }, { yPercent: -10, ease: 'none', scrollTrigger: { trigger: s, start: 'top bottom', end: 'bottom top', scrub: true } });
        ScrollTrigger.create({ trigger: s, start: 'top 78%', once: true, onEnter: () => {
          gsap.to(t, { opacity: 1, filter: 'blur(0px)', y: 0, duration: 1, ease: 'expo.out', onComplete: () => done(t) });
          const p = $('.draw path', s); if (p) gsap.fromTo(p, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.9, delay: 0.5, ease: 'power2.inOut' });
          const c = $('.cursor', s); if (c && !c.closest('.hero')) gsap.from(c, { opacity: 0, x: 60, y: 40, duration: 0.8, delay: 0.7, ease: 'power2.out' });
        } });
      });
    }
    addEventListener('load', () => ScrollTrigger.refresh());
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
  } catch (err) {
    console.warn('Motion layer disabled:', err);
    root.classList.add('reveal-all');
    root.classList.remove('pin');
  }
}
// after a language switch the page reloads: go back to where the reader was once the layout is final
function restoreScroll() {
  let y = null; try { y = sessionStorage.getItem('restoreY'); sessionStorage.removeItem('restoreY'); } catch {}
  if (y == null) return;
  const go = () => requestAnimationFrame(() => { scrollTo(0, +y); history.scrollRestoration = 'auto'; });
  if (document.readyState === 'complete') go(); else addEventListener('load', () => setTimeout(go, 60), { once: true });
}
motion().then(restoreScroll);
