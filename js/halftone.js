// Footer name rendered as a halftone dot pattern on <canvas>. The real text stays in the DOM (visually hidden once ready).
export async function initHalftone(box, canvas, { reduced = false } = {}) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  try { await Promise.race([document.fonts.load('900 120px Satoshi'), new Promise((r) => setTimeout(r, 2500))]); } catch {}
  const css = (n) => getComputedStyle(document.documentElement).getPropertyValue(n).trim();
  const parent = box.parentElement;
  const inner = () => parent.clientWidth - parseFloat(getComputedStyle(parent).paddingLeft) - parseFloat(getComputedStyle(parent).paddingRight);
  let dots = [], W = 0, H = 0, dpr = 1, step = 8, mx = -999, my = -999, raf = 0, hot = 0;
  const TEXT = 'DANIEL MIÑO';

  function build() {
    W = Math.round(inner());
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    const probe = document.createElement('canvas').getContext('2d');
    probe.font = '900 200px Satoshi, Inter, system-ui, sans-serif';
    if ('letterSpacing' in probe) probe.letterSpacing = '-8px';
    const w200 = probe.measureText(TEXT).width + 200 * 0.22;
    const fs = (W * 0.99 / w200) * 200;
    H = Math.round(fs * 1.0);
    box.style.height = H + 'px';
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    const off = document.createElement('canvas'); off.width = W; off.height = H;
    const o = off.getContext('2d', { willReadFrequently: true });
    o.font = `900 ${fs}px Satoshi, Inter, system-ui, sans-serif`;
    if ('letterSpacing' in o) o.letterSpacing = `${-0.04 * fs}px`;
    o.textBaseline = 'alphabetic'; o.fillStyle = '#fff';
    const tw = o.measureText(TEXT).width;
    const base = H * 0.94, x0 = (W - (tw + fs * 0.2)) / 2;
    o.fillText(TEXT, x0, base);
    o.fillStyle = '#f00'; o.fillRect(x0 + tw + fs * 0.05, base - fs * 0.15, fs * 0.15, fs * 0.15);
    const data = o.getImageData(0, 0, W, H).data;
    step = Math.max(5, Math.min(10, W / 130));
    dots = [];
    for (let y = step / 2; y < H; y += step) for (let x = step / 2; x < W; x += step) {
      const i = (Math.floor(y) * W + Math.floor(x)) * 4, a = data[i + 3] / 255;
      if (a < 0.08) continue;
      dots.push({ x, y, r: step * 0.46 * Math.min(1, a * 1.1), acc: data[i + 1] < 90 && data[i] > 150 });
    }
  }
  function draw() {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
    const text = css('--color-text'), muted = css('--color-text-muted'), acc = css('--color-accent');
    const R = Math.max(110, W * 0.1);
    for (const d of dots) {
      let k = 0;
      if (hot > 0.01) { const q = 1 - Math.hypot(d.x - mx, d.y - my) / R; if (q > 0) k = q * q * hot; }
      const on = d.acc || k > 0.25;
      ctx.fillStyle = on ? acc : (d.y < H * 0.55 ? text : muted);
      ctx.globalAlpha = on ? 1 : 0.6 + (1 - d.y / H) * 0.35;
      ctx.beginPath(); ctx.arc(d.x, d.y, d.r * (1 + k * 0.5), 0, 6.2832); ctx.fill();
    }
    ctx.globalAlpha = 1;
  }
  function tick() { hot *= 0.93; draw(); raf = hot > 0.02 ? requestAnimationFrame(tick) : 0; }
  build(); draw(); box.classList.add('is-ready');
  if (!reduced) {
    canvas.addEventListener('pointermove', (e) => { const r = canvas.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; hot = 1; if (!raf) raf = requestAnimationFrame(tick); }, { passive: true });
    const touch = (e) => { const p = e.touches ? e.touches[0] : e; if (!p) return; const r = canvas.getBoundingClientRect(); mx = p.clientX - r.left; my = p.clientY - r.top; hot = 1; if (!raf) raf = requestAnimationFrame(tick); };
    canvas.addEventListener('touchstart', touch, { passive: true });
    canvas.addEventListener('touchmove', touch, { passive: true });
  }
  let t; new ResizeObserver(() => { clearTimeout(t); t = setTimeout(() => { if (Math.abs(inner() - W) > 2) { build(); draw(); } }, 120); }).observe(parent);
}
