const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const toast = (m) => { const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(toast.id); toast.id = setTimeout(() => t.classList.remove('on'), 1500); };

// ---- swatches read the live CSS variables of their surface
const NAMES = ['bg', 'surface', 'surface-2', 'text', 'text-muted', 'line', 'line-strong', 'accent', 'accent-hover', 'accent-ink', 'focus'];
function swatches(host) {
  const cs = getComputedStyle(host);
  host.innerHTML = NAMES.map((n) => {
    const v = cs.getPropertyValue('--color-' + n).trim();
    return `<div class="sw"><div class="sw__chip" style="background:var(--color-${n});color:${n === 'bg' || n === 'surface' ? 'var(--color-text)' : 'var(--color-text)'};outline:1px solid var(--color-line-strong);outline-offset:-1px"></div><div class="sw__meta"><b>${n}</b><span>${v}</span><span>--color-${n}</span></div></div>`;
  }).join('');
}
swatches($('#sw-dark')); swatches($('#sw-light'));

// ---- contrast table from the generated report (tools/build-tokens.py)
fetch('contrast-report.json').then((r) => r.json()).then((rows) => {
  const tb = $('#contrast tbody');
  const t = fetch('tokens.json').then((r) => r.json()).catch(() => null);
  t.then((tok) => {
    const use = Object.fromEntries((tok?.contrast || []).map((p) => [p.fg + '>' + p.bg, p.use]));
    tb.innerHTML = rows.map((r) => `<tr><td>${r.surface}</td><td><code>${r.fg}</code></td><td><code>${r.bg}</code></td><td>${r.ratio.toFixed(2)}:1</td><td>${r.min}:1</td><td>${use[r.fg + '>' + r.bg] || ''}</td><td class="${r.ratio >= r.min ? 'pass' : 'fail'}">${r.ratio >= r.min ? 'PASS' : 'FAIL'}</td></tr>`).join('');
  });
}).catch(() => { $('#contrast tbody').innerHTML = '<tr><td colspan="7">Serve this page over http to load contrast-report.json.</td></tr>'; });

// ---- copy buttons
$$('.ds-code .copy').forEach((b) => b.addEventListener('click', async () => {
  const text = b.parentElement.querySelector('code').textContent;
  try { await navigator.clipboard.writeText(text); toast('Copied'); } catch { toast('Select and copy'); }
}));

// ---- reveal demo (word split + blur, same spec as the site)
const demo = $('#rv-demo');
const words = demo.textContent.split(' ');
demo.innerHTML = words.map((w) => `<span class="rw" style="display:inline-block;white-space:pre">${w} </span>`).join('');
function play() {
  if (reduced) return;
  $$('.rw', demo).forEach((w, i) => {
    w.animate([{ opacity: 0, filter: 'blur(12px)', transform: 'translateY(35%)' }, { opacity: 1, filter: 'blur(0)', transform: 'none' }],
      { duration: 1100, delay: i * 70, easing: 'cubic-bezier(0.16,1,0.3,1)', fill: 'backwards' });
  });
}
$('#rv-replay').addEventListener('click', play);
if (reduced) $('#rv-replay').hidden = true;
new IntersectionObserver((es, io) => { if (es.some((e) => e.isIntersecting)) { play(); io.disconnect(); } }).observe(demo);
