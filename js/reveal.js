// Portrait color reveal: the grayscale portrait gets its color back inside a large circle
// that follows the pointer. The circle's edge is a halftone ring (dots shrink outwards),
// so the color "bleeds" in through a dot pattern. Touch: tap and drag to reveal.
export function initReveal(wrap, { reduced = false, coarse = false } = {}) {
  const img = wrap.querySelector('img');
  const canvas = document.createElement('canvas');
  canvas.className = 'hero__reveal';
  canvas.setAttribute('aria-hidden', 'true');
  wrap.append(canvas);
  const ctx = canvas.getContext('2d');
  const color = new Image();
  color.decoding = 'async';
  color.src = img.currentSrc || img.src;

  let W = 0, H = 0, dpr = 1, rect = { x: 0, y: 0, w: 0, h: 0 };
  let px = 0, py = 0, tx = 0, ty = 0, r = 0, tr = 0, raf = 0, t0 = performance.now(), hideT = 0;

  function size() {
    const b = wrap.getBoundingClientRect();
    dpr = Math.min(2, devicePixelRatio || 1);
    W = b.width; H = b.height;
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    // replicate object-fit: contain + object-position of the <img>
    const iw = color.naturalWidth || img.naturalWidth || 900, ih = color.naturalHeight || img.naturalHeight || 987;
    const s = Math.min(W / iw, H / ih), dw = iw * s, dh = ih * s;
    const [ox, oy] = getComputedStyle(img).objectPosition.split(' ').map((v) => (v.endsWith('%') ? parseFloat(v) / 100 : 0.5));
    rect = { x: (W - dw) * ox, y: (H - dh) * oy, w: dw, h: dh };
  }

  function draw(now) {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    if (r < 0.5) return;
    const inner = r * 0.5, ring = r * 0.6, g = Math.max(6, Math.min(9, W / 80));
    const time = (now - t0) / 1000;
    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = '#000';
    ctx.beginPath(); ctx.arc(px, py, inner, 0, 6.2832); ctx.fill();
    const x0 = Math.max(0, Math.floor((px - r * 1.12) / g)), x1 = Math.min(Math.ceil(W / g), Math.ceil((px + r * 1.12) / g));
    const y0 = Math.max(0, Math.floor((py - r * 1.12) / g)), y1 = Math.min(Math.ceil(H / g), Math.ceil((py + r * 1.12) / g));
    ctx.beginPath();
    for (let j = y0; j <= y1; j++) for (let i = x0; i <= x1; i++) {
      const x = i * g + (j % 2 ? g / 2 : 0), y = j * g;
      const d = Math.hypot(x - px, y - py);
      if (d < inner - g) continue;
      let t = (d - inner) / ring;
      if (!reduced) t += 0.07 * Math.sin(time * 2.4 + i * 0.55 + j * 0.4);
      if (t >= 1) continue;
      const rad = g * 0.74 * Math.pow(Math.max(0, 1 - Math.max(0, t)), 1.15);
      if (rad < 0.4) continue;
      ctx.moveTo(x + rad, y); ctx.arc(x, y, rad, 0, 6.2832);
    }
    ctx.fill();
    ctx.globalCompositeOperation = 'source-in';
    ctx.drawImage(color, rect.x, rect.y, rect.w, rect.h);
    ctx.globalCompositeOperation = 'source-over';
  }

  // Idle "autopilot": while nobody controls it, the circle wanders slowly over the face.
  // When the mouse enters the portrait it takes over (the lerp makes the handoff smooth);
  // when it leaves, the circle drifts back to its path.
  let mode = 'auto', visible = true;
  const auto = !reduced;
  function path(time) {
    return [rect.x + rect.w * (0.43 + 0.13 * Math.sin(time * 0.31) + 0.04 * Math.sin(time * 0.83)),
            rect.y + rect.h * (0.30 + 0.10 * Math.sin(time * 0.47 + 1.3) + 0.03 * Math.cos(time * 0.71))];
  }

  function tick(now) {
    if (mode === 'auto' && auto) { [tx, ty] = path((now - t0) / 1000); tr = radius(); }
    const k = reduced ? 1 : mode === 'auto' ? 0.06 : 0.16, kr = reduced ? 1 : 0.09;
    px += (tx - px) * k; py += (ty - py) * k; r += (tr - r) * kr;
    draw(now);
    const settled = Math.abs(tr - r) < 0.4 && Math.abs(tx - px) < 0.3 && Math.abs(ty - py) < 0.3;
    const idle = (tr === 0 && r < 0.5) || (reduced && settled) || !visible;
    raf = idle ? 0 : requestAnimationFrame(tick);
    if (!raf) draw(now);
  }
  const kick = () => { if (!raf && visible) raf = requestAnimationFrame(tick); };
  const local = (e) => { const b = wrap.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top, b]; };
  const radius = () => Math.min(W, H) * (coarse ? 0.24 : 0.26);
  const inside = (x, y, b) => x > -20 && y > -20 && x < b.width + 20 && y < b.height + 20;
  const release = () => { mode = 'auto'; if (!auto) tr = 0; kick(); };

  const hero = wrap.closest('.hero') || wrap.parentElement;
  if (!coarse) {
    hero.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
      const [x, y, b] = local(e);
      if (inside(x, y, b)) {
        if (r < 0.5) { px = x; py = y; }
        mode = 'user'; tx = x; ty = y; tr = radius(); kick();
      } else if (mode === 'user') release();
    }, { passive: true });
    hero.addEventListener('pointerleave', release, { passive: true });
  } else {
    const show = (e) => {
      const [x, y, b] = local(e);
      if (!inside(x, y, b)) return;
      if (r < 0.5) { px = x; py = y; }
      mode = 'user'; tx = x; ty = y; tr = radius(); kick();
      clearTimeout(hideT); hideT = setTimeout(release, 1600);
    };
    hero.addEventListener('pointerdown', (e) => { if (!e.target.closest('a,button')) show(e); }, { passive: true });
    hero.addEventListener('touchmove', (e) => { const t = e.touches[0]; if (t && mode === 'user') show(t); }, { passive: true });
  }

  // only animate while the hero is on screen and the tab is visible
  const setVis = (v) => { visible = v && document.visibilityState === 'visible'; kick(); };
  let onScreen = true;
  new IntersectionObserver(([en]) => { onScreen = en.isIntersecting; setVis(onScreen); }).observe(hero);
  document.addEventListener('visibilitychange', () => setVis(onScreen));

  const ro = new ResizeObserver(() => { size(); draw(performance.now()); });
  const ready = () => {
    size(); ro.observe(wrap);
    if (auto) { [px, py] = path(0); tx = px; ty = py; kick(); }
  };
  if (color.complete && color.naturalWidth) ready(); else color.addEventListener('load', ready, { once: true });
}
