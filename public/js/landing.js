/* Darsh public pages: header, forms, review row, small effects.
   Everything here is an extra. Without it the pages still read and link in full. */

(() => {
  const prefersReduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ----- Footer year ----- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ----- Header -----
     Below 880px, or whenever the links do not fit on one line (long CMS labels),
     the header gets "compact": a menu button that opens #navLinks. */
  const nav = document.getElementById('nav');
  const burger = document.getElementById('navBurger');
  const navLinks = document.getElementById('navLinks');
  if (nav && burger && navLinks) {
    const setOpen = (open) => {
      navLinks.classList.toggle('open', open);
      burger.setAttribute('aria-expanded', String(open));
    };
    const fit = () => {
      const wasOpen = navLinks.classList.contains('open');
      nav.classList.remove('compact');
      const compact = innerWidth <= 880 || navLinks.scrollWidth > navLinks.clientWidth + 1;
      nav.classList.toggle('compact', compact);
      if (wasOpen && !compact) setOpen(false);
    };
    fit();
    let lastWidth = innerWidth;
    addEventListener('resize', () => { if (innerWidth !== lastWidth) { lastWidth = innerWidth; fit(); } });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);

    burger.addEventListener('click', () => setOpen(!navLinks.classList.contains('open')));
    navLinks.addEventListener('click', (e) => { if (e.target.closest('a')) setOpen(false); });
    document.addEventListener('click', (e) => { if (!nav.contains(e.target)) setOpen(false); });
    nav.addEventListener('focusout', (e) => { if (e.relatedTarget && !nav.contains(e.relatedTarget)) setOpen(false); });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navLinks.classList.contains('open')) { setOpen(false); burger.focus(); }
    });
  }

  /* ----- Glass edges light up under the pointer ----- */
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    document.querySelectorAll('[data-light]').forEach((el) => {
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        el.style.setProperty('--x', `${e.clientX - r.left}px`);
        el.style.setProperty('--y', `${e.clientY - r.top}px`);
        el.classList.add('lit');
      });
      el.addEventListener('pointerleave', () => el.classList.remove('lit'));
    });
  }

  /* ----- Numbers count up once, when they come into view ----- */
  const counters = document.querySelectorAll('.kpi-value[data-count]');
  if (counters.length && 'IntersectionObserver' in window && !prefersReduced) {
    const countUp = (el) => {
      const target = parseFloat(el.dataset.count) || 0;
      const done = el.textContent;
      if (target < 4) return; // "1 day" has nothing to count
      const start = performance.now();
      const step = (now) => {
        const t = Math.min((now - start) / 1100, 1);
        el.textContent = t < 1 ? Math.round(target * (1 - (1 - t) ** 3)) + (el.dataset.suffix || '') : done;
        if (t < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    const io = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      io.unobserve(entry.target);
      countUp(entry.target);
    }), { threshold: 0.6 });
    counters.forEach((el) => io.observe(el));
  }

  const focusFirstError = (form) => {
    form.querySelectorAll('.field.invalid').forEach((field) => {
      const input = field.querySelector('input, textarea');
      const err = field.querySelector('.field-err');
      if (!input || !err) return;
      err.id = err.id || `${form.id}-err-${err.dataset.err}`;
      input.setAttribute('aria-invalid', 'true');
      input.setAttribute('aria-describedby', err.id);
    });
    const first = form.querySelector('.field.invalid input, .field.invalid textarea');
    if (first) first.focus();
  };

  /* ----- Contact form (real submit) ----- */
  const form = document.getElementById('contactForm');
  if (form) {
    const submitBtn = document.getElementById('contactSubmit');
    const statusEl = document.getElementById('contactStatus');
    const label = submitBtn ? submitBtn.querySelector('.btn-label') : null;
    const defaultLabel = label ? label.textContent : 'Send message';

    const clearErrors = () => {
      form.querySelectorAll('.field-err').forEach((el) => (el.textContent = ''));
      form.querySelectorAll('.field.invalid').forEach((el) => el.classList.remove('invalid'));
      form.querySelectorAll('[aria-invalid]').forEach((el) => el.removeAttribute('aria-invalid'));
    };
    const showError = (key, msg) => {
      const el = form.querySelector(`.field-err[data-err="${key}"]`);
      if (el) {
        el.textContent = msg;
        const field = el.closest('.field');
        if (field) field.classList.add('invalid');
      }
    };
    const setStatus = (msg, kind) => {
      if (!statusEl) return;
      statusEl.textContent = msg;
      statusEl.className = 'contact-status' + (kind ? ' ' + kind : '');
    };

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      clearErrors();
      setStatus('', '');

      const data = Object.fromEntries(new FormData(form).entries());
      // Anti-spam token rendered by the server (see lib/spam.js). Added here,
      // not as a hidden input, so bots that scrape the HTML without running JS
      // don't get it.
      data._ft = form.dataset.ft || '';

      if (submitBtn) submitBtn.disabled = true;
      if (label) label.textContent = 'Sending…';

      try {
        const res = await fetch('/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(data),
        });
        const json = await res.json().catch(() => ({}));

        if (res.ok && json.ok) {
          form.reset();
          if (label) label.textContent = 'Message sent';
          setStatus("Thanks — we'll be in touch within one business day.", 'success');
          setTimeout(() => {
            if (label) label.textContent = defaultLabel;
            if (submitBtn) submitBtn.disabled = false;
          }, 4000);
          return;
        }

        if (json.errors) {
          Object.entries(json.errors).forEach(([k, v]) => showError(k, v));
          setStatus('Please fix the highlighted fields.', 'error');
          focusFirstError(form);
        } else {
          setStatus(json.error || 'Something went wrong. Please try again.', 'error');
        }
      } catch (_) {
        setStatus('Network error — please check your connection and try again.', 'error');
      }

      if (label) label.textContent = defaultLabel;
      if (submitBtn) submitBtn.disabled = false;
    });
  }

  /* ----- Review form (real submit) ----- */
  const rForm = document.getElementById('reviewForm');
  if (rForm) {
    const rBtn = document.getElementById('reviewSubmit');
    const rStatus = document.getElementById('reviewStatus');
    const rLabel = rBtn ? rBtn.querySelector('.btn-label') : null;
    const rDefault = rLabel ? rLabel.textContent : 'Submit review';

    const rClear = () => {
      rForm.querySelectorAll('.field-err').forEach((el) => (el.textContent = ''));
      rForm.querySelectorAll('.field.invalid').forEach((el) => el.classList.remove('invalid'));
      rForm.querySelectorAll('[aria-invalid]').forEach((el) => el.removeAttribute('aria-invalid'));
    };
    const rErr = (key, msg) => {
      const el = rForm.querySelector(`.field-err[data-err="${key}"]`);
      if (el) { el.textContent = msg; const f = el.closest('.field'); if (f) f.classList.add('invalid'); }
    };
    const rSet = (msg, kind) => { if (rStatus) { rStatus.textContent = msg; rStatus.className = 'contact-status' + (kind ? ' ' + kind : ''); } };

    rForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      rClear();
      rSet('', '');
      const data = Object.fromEntries(new FormData(rForm).entries());
      if (rBtn) rBtn.disabled = true;
      if (rLabel) rLabel.textContent = 'Sending…';
      try {
        const res = await fetch('/reviews', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(data),
        });
        const json = await res.json().catch(() => ({}));
        if (res.ok && json.ok) {
          rForm.reset();
          if (rLabel) rLabel.textContent = 'Submitted';
          rSet("Thank you! Your review was submitted and will appear once it's approved.", 'success');
          setTimeout(() => { if (rLabel) rLabel.textContent = rDefault; if (rBtn) rBtn.disabled = false; }, 4500);
          return;
        }
        if (json.errors) {
          Object.entries(json.errors).forEach(([k, v]) => rErr(k, v));
          rSet('Please fix the highlighted fields.', 'error');
          focusFirstError(rForm);
        } else {
          rSet(json.error || 'Something went wrong. Please try again.', 'error');
        }
      } catch (_) {
        rSet('Network error — please try again.', 'error');
      }
      if (rLabel) rLabel.textContent = rDefault;
      if (rBtn) rBtn.disabled = false;
    });
  }

  /* ----- Reviews: buttons for the scrolling row, only when it overflows ----- */
  document.querySelectorAll('[data-reviews-carousel]').forEach((root) => {
    const track = root.querySelector('.rc-track');
    const bar = root.querySelector('.rc-nav');
    if (!track || !bar) return;
    const prev = bar.querySelector('.rc-prev');
    const next = bar.querySelector('.rc-next');
    const update = () => {
      const max = track.scrollWidth - track.clientWidth;
      bar.hidden = max < 8;
      track.tabIndex = max < 8 ? -1 : 0;
      prev.disabled = track.scrollLeft < 8;
      next.disabled = track.scrollLeft > max - 8;
    };
    const go = (dir) => {
      const slide = track.querySelector('.rc-slide');
      track.scrollBy({ left: dir * (slide.offsetWidth + 28), behavior: prefersReduced ? 'auto' : 'smooth' });
    };
    prev.addEventListener('click', () => go(-1));
    next.addEventListener('click', () => go(1));
    track.addEventListener('scroll', update, { passive: true });
    addEventListener('resize', update);
    update();
  });
})();
