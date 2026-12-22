/* Homepage hero mark: leans toward the mouse, and rests while it is off screen. */
(() => {
  const el = document.getElementById('heroLogo');
  if (!el) return;
  if ('IntersectionObserver' in window) new IntersectionObserver(([e]) => el.classList.toggle('rest', !e.isIntersecting)).observe(el);
  const hero = el.closest('.hero');
  if (!hero || !matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) return;
  const set = (x, y) => {
    el.style.setProperty('--ry', `${x * 16}deg`); el.style.setProperty('--rx', `${y * -12}deg`);
    el.style.setProperty('--dx', `${x * 16}px`); el.style.setProperty('--dy', `${y * 12}px`);
  };
  let frame = 0;
  hero.addEventListener('pointermove', (e) => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      const r = el.getBoundingClientRect();
      const part = (v) => Math.max(-0.5, Math.min(0.5, v));
      set(part((e.clientX - r.left - r.width / 2) / innerWidth), part((e.clientY - r.top - r.height / 2) / innerHeight));
    });
  });
  hero.addEventListener('pointerleave', () => { cancelAnimationFrame(frame); set(0, 0); });
})();
