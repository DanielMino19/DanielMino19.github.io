// Blueprint v3: "Follow a transaction": a receipt travels a stylized pipeline (POS -> card terminal -> e-invoice -> deploy -> team).
// Lazy-loaded by main.js. Render loop only runs while visible. All colors come from the Ledger CSS tokens.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const SP = 3.9; // distance between stations
const P = (u, v = new THREE.Vector3()) => v.set(u * SP, Math.sin(u * 1.1) * 0.22, Math.sin(u * 0.7 + 0.4) * 0.3);
const clamp01 = (x) => Math.min(1, Math.max(0, x));
const smooth = (a, b, x) => { const t = clamp01((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const css = (n) => getComputedStyle(document.documentElement).getPropertyValue(n).trim();
const isDark = () => true; // Blueprint v3 stage is always dark

function palette() {
  return {
    dark: isDark(), bg: css('--color-bg'), surface: css('--color-surface'), text: css('--color-text'),
    muted: css('--color-text-muted'), line: css('--color-line-strong'), accent: css('--color-accent'),
    device: isDark() ? '#2a303b' : '#20242c', paper: isDark() ? '#f3f0e7' : '#ffffff', ink: '#15171c',
  };
}
const mono = '"JetBrains Mono", ui-monospace, Menlo, monospace';

function canvasTex(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
  tex.userData = { c, draw, w, h };
  return tex;
}
const redraw = (tex, pal) => { const { c, draw, w, h } = tex.userData; const g = c.getContext('2d'); g.clearRect(0, 0, w, h); draw(g, w, h, pal); tex.needsUpdate = true; };
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };

function drawReceipt(g, w, h, p) {
  const z = 14, teeth = 22;
  g.beginPath(); g.moveTo(0, 0);
  for (let i = 0; i <= teeth; i++) g.lineTo((i / teeth) * w, i % 2 ? 0 : z);
  g.lineTo(w, h - z);
  for (let i = teeth; i >= 0; i--) g.lineTo((i / teeth) * w, h - (i % 2 ? 0 : z));
  g.closePath(); g.fillStyle = p.paper; g.fill();
  g.lineWidth = 2; g.strokeStyle = 'rgba(21,23,28,.28)'; g.stroke();
  g.fillStyle = p.ink;
  g.font = `700 34px ${mono}`; g.fillText('RECEIPT', 40, 96);
  g.fillStyle = p.accent; g.fillRect(40, 116, 70, 6);
  g.fillStyle = 'rgba(21,23,28,.18)';
  for (let i = 0; i < 6; i++) { const y = 170 + i * 46; rr(g, 40, y, 190 + (i * 53) % 120, 14, 7); g.fill(); rr(g, w - 120, y, 80, 14, 7); g.fill(); }
  g.setLineDash([8, 8]); g.strokeStyle = 'rgba(21,23,28,.35)'; g.beginPath(); g.moveTo(40, 462); g.lineTo(w - 40, 462); g.stroke(); g.setLineDash([]);
  g.fillStyle = p.ink; g.font = `700 26px ${mono}`; g.fillText('TOTAL', 40, 508); rr(g, w - 170, 486, 130, 26, 8); g.fill();
}
function drawStamp(text, sub, color) {
  return (g, w, h, p) => {
    g.save(); g.translate(w / 2, h / 2); g.rotate(-0.1);
    const c = color(p); g.strokeStyle = c; g.fillStyle = c; g.lineWidth = 8;
    rr(g, -w / 2 + 14, -h / 2 + 14, w - 28, h - 28, 20); g.stroke();
    g.lineWidth = 2; rr(g, -w / 2 + 28, -h / 2 + 28, w - 56, h - 56, 12); g.stroke();
    g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `700 ${sub ? 66 : 84}px ${mono}`; g.fillText(text, 0, sub ? -18 : 4);
    if (sub) { g.font = `500 32px ${mono}`; g.fillText(sub, 0, 52); }
    g.restore();
  };
}
function drawPOS(g, w, h, p) {
  g.fillStyle = '#0d1014'; g.fillRect(0, 0, w, h);
  g.fillStyle = p.accent; g.fillRect(0, 0, w, 44);
  for (let i = 0; i < 6; i++) { const x = 20 + (i % 3) * 112, y = 66 + Math.floor(i / 3) * 96; g.fillStyle = '#1c222b'; rr(g, x, y, 100, 84, 10); g.fill(); g.fillStyle = 'rgba(255,255,255,.25)'; rr(g, x + 14, y + 52, 60, 10, 5); g.fill(); }
  g.fillStyle = '#161b22'; g.fillRect(364, 44, w - 364, h - 44);
  for (let i = 0; i < 5; i++) { g.fillStyle = 'rgba(255,255,255,.28)'; rr(g, 378, 66 + i * 34, 70 + (i * 29) % 40, 10, 5); g.fill(); g.fillStyle = 'rgba(255,255,255,.18)'; rr(g, w - 66, 66 + i * 34, 40, 10, 5); g.fill(); }
  g.fillStyle = p.accent; rr(g, 378, h - 82, w - 400, 54, 12); g.fill();
}
function drawTerminal(g, w, h, p) {
  g.fillStyle = '#0d1014'; g.fillRect(0, 0, w, h);
  g.fillStyle = 'rgba(255,255,255,.3)'; rr(g, 28, 34, 120, 14, 7); g.fill();
  g.fillStyle = '#fff'; g.font = `700 78px ${mono}`; g.fillText('$ ••••', 28, 140);
  g.strokeStyle = p.accent; g.lineWidth = 6; rr(g, 28, h - 76, w - 56, 48, 24); g.stroke();
}
function drawDoc(g, w, h, p) {
  g.fillStyle = p.paper; g.fillRect(0, 0, w, h);
  g.fillStyle = 'rgba(21,23,28,.7)'; g.font = `700 30px ${mono}`; g.fillText('INVOICE', 36, 70);
  g.fillStyle = 'rgba(21,23,28,.16)';
  for (let i = 0; i < 7; i++) { rr(g, 36, 118 + i * 44, 200 + (i * 47) % 140, 14, 7); g.fill(); }
  g.strokeStyle = 'rgba(21,23,28,.4)'; g.lineWidth = 3; g.setLineDash([8, 8]); rr(g, 36, h - 150, w - 72, 90, 12); g.stroke();
}

export function createScene(canvas, { lite = false, staticFrame = false } = {}) {
  const stage = canvas.parentElement;
  const dprCap = lite ? 1.25 : 1.75;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: !lite, alpha: true, powerPreference: 'low-power' });
  renderer.setClearColor(0x000000, 0);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 80);
  let pal = palette();
  const fog = new THREE.Fog(pal.bg, 9, 27); scene.fog = fog;

  if (!lite) { const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture; scene.environmentIntensity = 0.6; pm.dispose(); }
  scene.add(new THREE.AmbientLight(0xffffff, lite ? 1.3 : 0.5));
  const key = new THREE.DirectionalLight(0xffffff, lite ? 2 : 1.6); key.position.set(-3, 5, 6); scene.add(key);
  const rim = new THREE.DirectionalLight(0xffffff, 0.8); rim.position.set(4, 2, -4); scene.add(rim);

  const mats = {
    device: new THREE.MeshStandardMaterial({ roughness: 0.42, metalness: 0.25 }),
    accent: new THREE.MeshStandardMaterial({ roughness: 0.4, metalness: 0.1 }),
    paper: new THREE.MeshStandardMaterial({ roughness: 0.85, metalness: 0 }),
    gate: new THREE.MeshBasicMaterial(), trackBase: new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.55 }),
    trackLit: new THREE.MeshBasicMaterial(), dots: new THREE.PointsMaterial({ size: 0.045, transparent: true, opacity: 0.55, sizeAttenuation: true }),
  };
  const texes = [];
  const tex = (w, h, d) => { const t = canvasTex(w, h, d); texes.push(t); return t; };
  const screenMat = (t) => new THREE.MeshBasicMaterial({ map: t, toneMapped: false });

  // ---- track + grid + particles
  const pts = []; for (let u = -1; u <= 5.8; u += 0.1) { const q = P(u); q.y -= 1.12; pts.push(q); }
  const curve = new THREE.CatmullRomCurve3(pts);
  const base = new THREE.Mesh(new THREE.TubeGeometry(curve, 160, 0.012, 6, false), mats.trackBase);
  const lit = new THREE.Mesh(new THREE.TubeGeometry(curve, 160, 0.026, 8, false), mats.trackLit);
  const litCount = lit.geometry.index.count;
  scene.add(base, lit);
  const grid = new THREE.GridHelper(70, 35, 0x888888, 0x888888); grid.position.y = -1.45; grid.material.transparent = true; grid.material.opacity = lite ? 0.1 : 0.2; scene.add(grid);
  const N = lite ? 70 : 170, dp = new Float32Array(N * 3), seeds = [];
  for (let i = 0; i < N; i++) { seeds.push([Math.random() * 6.8 - 1, (Math.random() - 0.5) * 5, (Math.random() - 0.5) * 7 - 1, Math.random() * 6.28]); }
  const dotsGeo = new THREE.BufferGeometry(); dotsGeo.setAttribute('position', new THREE.BufferAttribute(dp, 3));
  const dots = new THREE.Points(dotsGeo, mats.dots); dots.frustumCulled = false; scene.add(dots);

  // ---- receipt
  const receipt = new THREE.Group(); scene.add(receipt);
  const recTex = tex(512, 900, drawReceipt);
  const recMesh = new THREE.Mesh(new THREE.PlaneGeometry(1.15, 2.02), new THREE.MeshStandardMaterial({ map: recTex, side: THREE.DoubleSide, transparent: true, alphaTest: 0.05, roughness: 0.9, emissive: 0xffffff, emissiveMap: recTex, emissiveIntensity: 0.12 }));
  recMesh.renderOrder = 1; receipt.add(recMesh);
  const stamps = [
    { t: tex(640, 220, drawStamp('PAID', '', (p) => p.accent)), y: -0.28, at: 2.0 },
    { t: tex(640, 220, drawStamp('CAE ✓', 'AUTHORIZED', (p) => p.dark ? '#0f7a6c' : p.accent)), y: -0.58, at: 3.0 },
    { t: tex(640, 220, drawStamp('LIVE', '', (p) => p.dark ? '#b8650a' : '#9a4a06')), y: -0.88, at: 4.0 },
  ].map((s) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(0.86, 0.3), new THREE.MeshBasicMaterial({ map: s.t, transparent: true, depthWrite: false, opacity: 0, toneMapped: false }));
    m.renderOrder = 2; m.position.set(0, s.y, 0.006); m.userData.at = s.at; receipt.add(m); return m;
  });

  // ---- gates (one per station) + stations
  const gates = [], stationGroups = [];
  const gateGeo = new THREE.TorusGeometry(1.3, 0.022, 10, 72);
  for (let i = 1; i <= 4; i++) {
    const g = new THREE.Mesh(gateGeo, mats.gate.clone()); g.rotation.y = Math.PI / 2; P(i, g.position); gates.push(g); scene.add(g);
  }
  const rbox = (w, h, d, r, m) => new THREE.Mesh(new RoundedBoxGeometry(w, h, d, lite ? 2 : 4, r), m);
  const station = (i) => { const g = new THREE.Group(); P(i, g.position); g.position.x += 1.9; g.position.z -= 1.5; g.position.y -= 0.1; stationGroups.push(g); scene.add(g); return g; };

  // 1: POS
  const s1 = station(1);
  { const stand = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.5, 0.1, 40), mats.device); stand.position.y = -0.75;
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, 0.7, 20), mats.device); neck.position.y = -0.4;
    const head = rbox(1.9, 1.25, 0.14, 0.06, mats.device); head.position.y = 0.2; head.rotation.x = -0.12;
    const scr = new THREE.Mesh(new THREE.PlaneGeometry(1.74, 1.09), screenMat(tex(512, 320, drawPOS))); scr.position.z = 0.075; head.add(scr);
    s1.add(stand, neck, head); s1.userData.head = head; }
  // 2: card terminal
  const s2 = station(2); let card, waves = [];
  { const body = rbox(0.95, 1.6, 0.22, 0.09, mats.device); body.rotation.z = 0.1; body.position.y = -0.05;
    const scr = new THREE.Mesh(new THREE.PlaneGeometry(0.75, 0.52), screenMat(tex(384, 260, drawTerminal))); scr.position.set(0, 0.42, 0.115); body.add(scr);
    for (let k = 0; k < 9; k++) { const key = rbox(0.17, 0.12, 0.04, 0.03, mats.accent); key.position.set(-0.24 + (k % 3) * 0.24, -0.08 - Math.floor(k / 3) * 0.2, 0.12); body.add(key); key.material = k === 8 ? mats.accent : mats.device; }
    s2.add(body);
    card = rbox(0.86, 0.54, 0.025, 0.05, mats.accent); card.position.set(0.1, 1.25, 0.2); card.rotation.set(-0.4, 0.15, 0.1); s2.add(card);
    for (let k = 0; k < 3; k++) { const w = new THREE.Mesh(new THREE.TorusGeometry(0.28 + k * 0.17, 0.012, 6, 40, Math.PI * 0.8), mats.gate.clone()); w.position.set(0.1, 0.78, 0.3); w.rotation.set(0, 0, Math.PI * 0.6); w.userData.k = k; waves.push(w); s2.add(w); } }
  // 3: e-invoice stamp
  const s3 = station(3); let stampHead;
  { const doc = new THREE.Mesh(new THREE.PlaneGeometry(1.25, 1.7), screenMat(tex(400, 544, drawDoc))); doc.position.y = -0.05; doc.rotation.x = -0.1; doc.material.side = THREE.DoubleSide;
    stampHead = new THREE.Group();
    const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.13, 0.5, 24), mats.device); handle.position.y = 0.45;
    const knob = new THREE.Mesh(new THREE.SphereGeometry(0.17, 24, 16), mats.device); knob.position.y = 0.74;
    const plate = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.12, 40), mats.accent); plate.position.y = 0.12;
    stampHead.add(handle, knob, plate); stampHead.position.set(0.05, 1.05, 0.15);
    s3.add(doc, stampHead); }
  // 4: servers
  const s4 = station(4); const leds = [];
  { for (let k = 0; k < 3; k++) { const slab = rbox(1.7, 0.36, 0.85, 0.06, mats.device); slab.position.y = -0.6 + k * 0.46; s4.add(slab);
      for (let j = 0; j < 4; j++) { const led = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.07, 0.02), new THREE.MeshBasicMaterial({ color: 0x555555 })); led.position.set(-0.7 + j * 0.16, 0, 0.44); led.userData.idx = k * 4 + j; slab.add(led); leds.push(led); } }
    const cubes = new THREE.Group(); for (let k = 0; k < 3; k++) { const c = rbox(0.26, 0.26, 0.26, 0.04, mats.accent); c.position.set(-0.45 + k * 0.45, 1.15 + (k % 2) * 0.2, 0); cubes.add(c); } s4.add(cubes); s4.userData.cubes = cubes; }
  // 5: team graph
  const s5 = new THREE.Group(); P(5, s5.position); s5.position.x += 1.2; s5.position.z -= 0.6; scene.add(s5); stationGroups.push(s5);
  { const nodes = [[0, 0, 0, 0.26], [-0.9, 0.7, 0.2, 0.17], [0.9, 0.8, -0.2, 0.17], [-0.8, -0.8, -0.1, 0.17], [0.9, -0.7, 0.2, 0.17]]; const lp = [];
    nodes.forEach(([x, y, z, r], i) => { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 28, 18), i === 0 ? mats.accent : mats.device); m.position.set(x, y, z); s5.add(m); if (i) lp.push(0, 0, 0, x, y, z); });
    const ls = new THREE.LineSegments(new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(lp, 3)), new THREE.LineBasicMaterial({ transparent: true, opacity: 0.7 })); s5.add(ls); s5.userData.lines = ls; }

  // ---- theme sync
  const C = (c) => new THREE.Color(c);
  function applyTheme() {
    pal = palette();
    fog.color.set(pal.bg);
    mats.device.color.set(pal.device); mats.accent.color.set(pal.accent); mats.accent.emissive.set(pal.accent); mats.accent.emissiveIntensity = pal.dark ? 0.25 : 0.12;
    mats.trackBase.color.set(pal.line); mats.trackLit.color.set(pal.accent);
    mats.dots.color.set(pal.muted); grid.material.color.set(pal.line);
    s5.userData.lines.material.color.set(pal.accent);
    texes.forEach((t) => redraw(t, pal));
  }
  applyTheme();
  const themeObs = new MutationObserver(() => { applyTheme(); if (!running) frame(true); });
  themeObs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  document.fonts?.ready.then(() => { texes.forEach((t) => redraw(t, pal)); if (!running) frame(true); });

  // ---- sizing
  let W = 1, H = 1, aspect = 1;
  function resize() {
    const r = stage.getBoundingClientRect(); W = Math.max(1, Math.round(r.width)); H = Math.max(1, Math.round(r.height));
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, dprCap)); renderer.setSize(W, H, false);
    aspect = W / H; camera.aspect = aspect; camera.updateProjectionMatrix();
  }
  new ResizeObserver(() => { resize(); if (!running) frame(true); }).observe(stage);
  resize();

  // ---- frame
  let target = 0, u = 0, running = false, raf = 0, last = 0, tAcc = 0, visible = true;
  const px = { x: 0, y: 0, tx: 0, ty: 0 };
  const v1 = new THREE.Vector3(), v2 = new THREE.Vector3();
  function frame(force, dt = 0.016) {
    tAcc += dt;
    if (!staticFrame) u += (target - u) * (1 - Math.exp(-dt * 5.5)); else u = target;
    px.x += (px.tx - px.x) * 0.06; px.y += (px.ty - px.y) * 0.06;
    P(u, receipt.position);
    receipt.position.y += Math.sin(tAcc * 1.3) * 0.045;
    receipt.rotation.set(Math.sin(tAcc * 0.9) * 0.025, -0.5 + Math.sin(u * 2.0) * 0.12 + px.x * 0.12, Math.sin(tAcc * 0.7) * 0.02 + Math.sin(u * 1.5) * 0.04);
    // camera
    const fov = camera.fov * Math.PI / 180, visW = (dist) => 2 * Math.tan(fov / 2) * dist * aspect;
    const fin = smooth(4.2, 5, u);
    const dist = Math.max(aspect > 1.1 ? 6.1 : 6.8, 4.2 / (2 * Math.tan(fov / 2) * aspect)) + fin * 1.6;
    const cx = receipt.position.x + 1.35 * (1 - 0.6 * fin);
    camera.position.set(cx - 0.9 + px.x * 0.35, 1.25 + px.y * -0.25, dist);
    camera.lookAt(cx, 0.05, 0);
    // stamps
    stamps.forEach((m) => { const a = smooth(m.userData.at + 0.05, m.userData.at + 0.4, u); m.material.opacity = a; m.scale.setScalar(1 + (1 - a) * 0.5); });
    // gates + stations
    gates.forEach((g, i) => { const a = 1 - smooth(0, 0.9, Math.abs(u - (i + 1))); g.material.color.set(pal.line).lerp(C(pal.accent), a); g.scale.setScalar(1 + a * 0.07); g.rotation.z = tAcc * 0.2; });
    stationGroups.forEach((g, i) => { g.rotation.y = Math.sin(tAcc * 0.5 + i) * 0.12 + 0.35 - 0.1 * i; });
    const a2 = 1 - smooth(0, 1.1, Math.abs(u - 2));
    card.position.z = 0.55 - a2 * 0.33 + Math.sin(tAcc * 2) * 0.02; card.position.y = 1.25 - a2 * 0.3;
    waves.forEach((w) => { const ph = (tAcc * 1.4 - w.userData.k * 0.25) % 1; w.material.color.set(pal.accent); w.material.opacity = 1; w.visible = a2 > 0.15; w.scale.setScalar(0.9 + ph * 0.25); w.material.transparent = true; w.material.opacity = a2 * (1 - ph); });
    const press = smooth(2.75, 3.0, u) * (1 - smooth(3.0, 3.35, u)); stampHead.position.y = 1.05 - press * 0.65;
    const a4 = smooth(3.4, 4.0, u);
    leds.forEach((l) => { const on = a4 * 12 > l.userData.idx + 0.5; l.material.color.set(on ? pal.accent : '#555555'); });
    s4.userData.cubes.rotation.y = tAcc * 0.8; s4.userData.cubes.position.y = Math.sin(tAcc * 1.5) * 0.06;
    s5.rotation.y = tAcc * 0.4; s5.rotation.x = Math.sin(tAcc * 0.3) * 0.15;
    // track + particles
    lit.geometry.setDrawRange(0, Math.floor(litCount * clamp01((u + 1) / 6.8)));
    grid.position.x = Math.round(receipt.position.x / 2) * 2;
    const arr = dotsGeo.attributes.position.array;
    for (let i = 0; i < N; i++) { const s = seeds[i]; P(s[0] + ((tAcc * 0.05 + i * 0.013) % 0.4), v2); arr[i * 3] = v2.x + Math.sin(tAcc * 0.3 + s[3]) * 0.4; arr[i * 3 + 1] = s[1] * 0.7 + Math.cos(tAcc * 0.4 + s[3]) * 0.2; arr[i * 3 + 2] = s[2] + Math.sin(tAcc * 0.2 + s[3]) * 0.3; }
    dotsGeo.attributes.position.needsUpdate = true;
    renderer.render(scene, camera);
  }
  function loop(now) {
    if (!running) return;
    const dt = Math.min(0.05, (now - last) / 1000 || 0.016); last = now;
    frame(false, dt); raf = requestAnimationFrame(loop);
  }
  function setRunning(on) {
    if (staticFrame) return;
    on = on && visible && !document.hidden;
    if (on === running) return; running = on;
    if (on) { last = performance.now(); raf = requestAnimationFrame(loop); } else cancelAnimationFrame(raf);
  }
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; setRunning(true); if (!visible) setRunning(false); }, { rootMargin: '100px' }).observe(stage);
  document.addEventListener('visibilitychange', () => setRunning(true));
  if (!lite && !staticFrame && matchMedia('(pointer:fine)').matches) {
    addEventListener('pointermove', (e) => { px.tx = (e.clientX / innerWidth) * 2 - 1; px.ty = (e.clientY / innerHeight) * 2 - 1; }, { passive: true });
  }
  canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); setRunning(false); stage.classList.remove('is-ready'); });

  return {
    setProgress(v) { target = v; },
    start() { if (staticFrame) { target = 4.5; u = 4.5; frame(true, 0); } else { setRunning(true); } },
    dispose() { setRunning(false); renderer.dispose(); },
  };
}
