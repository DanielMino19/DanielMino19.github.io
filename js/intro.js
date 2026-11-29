// Entry "tag" animation: <DanielMiño /> types in, then flies into the nav brand. Once per session, skippable.
const root = document.documentElement;

export function runIntro() {
  const intro = document.getElementById('intro');
  const tag = document.getElementById('intro-tag');
  const brand = document.getElementById('brand');
  if (!intro || !root.classList.contains('intro-on')) return Promise.resolve();
  try { sessionStorage.setItem('intro', '1'); } catch {}

  return new Promise((resolve) => {
    let done = false;
    const finish = () => {
      if (done) return; done = true;
      removeEventListener('keydown', skip); intro.removeEventListener('click', skip);
      root.classList.remove('intro-on');
      intro.remove();
      resolve();
    };
    const fly = (quick) => {
      if (done) return;
      intro.classList.add('is-leaving');
      const a = tag.getBoundingClientRect(), b = brand.getBoundingClientRect();
      const s = b.width / a.width;
      const dur = quick ? 220 : 620;
      brand.style.opacity = '0';
      root.classList.remove('intro-on'); // layout is stable now; keep overlay via inline display
      intro.style.display = 'grid';
      const move = tag.animate(
        [{ transform: 'none' }, { transform: `translate(${b.left - a.left}px,${b.top - a.top}px) scale(${s})` }],
        { duration: dur, easing: 'cubic-bezier(0.16,1,0.3,1)', fill: 'forwards' });
      intro.animate([{ backgroundColor: getComputedStyle(intro).backgroundColor }, { backgroundColor: 'transparent' }],
        { duration: dur, easing: 'cubic-bezier(0.4,0,0.2,1)', fill: 'forwards' });
      tag.querySelector('.intro__bar')?.animate([{ opacity: 1 }, { opacity: 0 }], { duration: dur / 2, fill: 'forwards' });
      intro.querySelector('.intro__skip').style.display = 'none';
      move.onfinish = () => { brand.style.opacity = ''; finish(); };
    };
    const pick = (e) => {
      const b = e.target.closest('[data-lang]'); if (!b) return;
      e.stopPropagation();
      window.i18n?.set(b.dataset.lang, { inPlace: true });
      clearTimeout(t); t = setTimeout(() => fly(false), 650);
    };
    intro.querySelector('.intro__lang')?.addEventListener('click', pick);
    const skip = (e) => { if (e.type === 'keydown' && !['Enter', 'Escape', ' '].includes(e.key)) return; clearTimeout(t); fly(true); };
    addEventListener('keydown', skip); intro.addEventListener('click', skip);
    let t = setTimeout(() => fly(false), 1500);
  });
}
