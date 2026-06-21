/* =============================================================================
   SOUSTR SOFTWARE SOLUTIONS — app.js
   Vanilla JS only. No jQuery / libraries.
   Features:
     1. Theme toggle (light/dark, persisted)
     2. Sticky header on scroll
     3. Mobile slide-in menu
     4. Scroll-reveal (IntersectionObserver)
     5. Animated count-up statistics
     6. Active nav link highlighting (scroll spy)
     7. Testimonial slider (auto, dots, swipe, keyboard)
     8. Portfolio filtering
     9. Contact form validation
    10. Back-to-top button
    11. Footer year
============================================================================= */
(function () {
  'use strict';

  const $  = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------------------- 1. THEME TOGGLE ---------------------------- */
  (function theme() {
    const root = document.documentElement;
    const toggle = $('#themeToggle');
    const saved = localStorage.getItem('soustr-theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const initial = saved || (prefersDark ? 'dark' : 'light');

    apply(initial);

    function apply(mode) {
      root.setAttribute('data-theme', mode);
      if (toggle) toggle.setAttribute('aria-pressed', String(mode === 'dark'));
      const meta = $('meta[name="theme-color"]');
      if (meta) meta.setAttribute('content', mode === 'dark' ? '#07090f' : '#4f46e5');
    }
    toggle && toggle.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      apply(next);
      localStorage.setItem('soustr-theme', next);
    });
  })();

  /* ------------------------- 2. STICKY HEADER ------------------------- */
  (function header() {
    const el = $('#siteHeader');
    if (!el) return;
    const onScroll = () => el.classList.toggle('scrolled', window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  })();

  /* ------------------------- 3. MOBILE MENU ------------------------- */
  (function mobileMenu() {
    const btn = $('#menuToggle');
    const menu = $('#mobileMenu');
    const overlay = $('#menuOverlay');
    if (!btn || !menu || !overlay) return;

    const open = () => {
      menu.classList.add('open');
      menu.setAttribute('aria-hidden', 'false');
      btn.setAttribute('aria-expanded', 'true');
      btn.setAttribute('aria-label', 'Close menu');
      overlay.hidden = false;
      document.body.style.overflow = 'hidden';
    };
    const close = () => {
      menu.classList.remove('open');
      menu.setAttribute('aria-hidden', 'true');
      btn.setAttribute('aria-expanded', 'false');
      btn.setAttribute('aria-label', 'Open menu');
      overlay.hidden = true;
      document.body.style.overflow = '';
    };

    btn.addEventListener('click', () => (menu.classList.contains('open') ? close() : open()));
    overlay.addEventListener('click', close);
    $$('a', menu).forEach((a) => a.addEventListener('click', close));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && menu.classList.contains('open')) close(); });
  })();

  /* ------------------------- 4. SCROLL REVEAL ------------------------- */
  (function reveal() {
    const items = $$('[data-reveal]');
    if (!items.length) return;
    if (prefersReduced || !('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('in'));
      return;
    }
    const io = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const delay = parseInt(el.dataset.revealDelay || '0', 10);
        setTimeout(() => el.classList.add('in'), delay);
        obs.unobserve(el);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    items.forEach((el) => io.observe(el));
  })();

  /* ------------------------- 5. COUNT-UP STATS ------------------------- */
  (function counters() {
    const nums = $$('.counter');
    if (!nums.length) return;

    const run = (el) => {
      const target = parseFloat(el.dataset.target) || 0;
      const suffix = el.dataset.suffix || '';
      const duration = 1600;
      if (prefersReduced) { el.textContent = target + suffix; return; }
      const start = performance.now();
      const tick = (now) => {
        const p = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 3); // easeOutCubic
        el.textContent = Math.round(target * eased) + suffix;
        if (p < 1) requestAnimationFrame(tick);
        else el.textContent = target + suffix;
      };
      requestAnimationFrame(tick);
    };

    if (!('IntersectionObserver' in window)) { nums.forEach(run); return; }
    const io = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { run(entry.target); obs.unobserve(entry.target); }
      });
    }, { threshold: 0.5 });
    nums.forEach((el) => io.observe(el));
  })();

  /* ------------------------- 6. SCROLL SPY ------------------------- */
  /* Scroll-position based: highlights the section currently in view, clears
     all when in the hero/top region, and forces the last nav section active
     at the very bottom of the page (where short sections can't reach the band). */
  (function scrollSpy() {
    const links = $$('.nav-links a');
    if (!links.length) return;
    const items = links
      .map((link) => ({ link, sec: document.getElementById(link.getAttribute('href').slice(1)) }))
      .filter((o) => o.sec);
    if (!items.length) return;

    let ticking = false;

    const update = () => {
      ticking = false;
      const headerH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--header-h'), 10) || 76;
      const pos = window.scrollY + headerH + 48;
      const atBottom = (window.innerHeight + window.scrollY) >= (document.documentElement.scrollHeight - 2);

      let current = null;
      if (atBottom) {
        current = items[items.length - 1];
      } else {
        for (const o of items) {
          if (o.sec.offsetTop <= pos && (!current || o.sec.offsetTop > current.sec.offsetTop)) current = o;
        }
      }
      links.forEach((l) => l.classList.remove('active'));
      if (current) current.link.classList.add('active');
    };

    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
  })();

  /* ------------------------- 7. TESTIMONIAL SLIDER ------------------------- */
  (function slider() {
    const track = $('#sliderTrack');
    const dotsWrap = $('#sliderDots');
    const prev = $('#prevBtn');
    const next = $('#nextBtn');
    if (!track) return;
    const slides = $$('.quote-card', track);
    let index = 0;
    let timer = null;

    // Build dots
    slides.forEach((_, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('role', 'tab');
      b.setAttribute('aria-label', 'Go to testimonial ' + (i + 1));
      if (i === 0) b.classList.add('active');
      b.addEventListener('click', () => go(i, true));
      dotsWrap && dotsWrap.appendChild(b);
    });
    const dots = dotsWrap ? $$('button', dotsWrap) : [];

    function go(i, user) {
      index = (i + slides.length) % slides.length;
      track.style.transform = `translateX(-${index * 100}%)`;
      dots.forEach((d, di) => d.classList.toggle('active', di === index));
      if (user) restart();
    }
    const nextSlide = () => go(index + 1);
    const prevSlide = () => go(index - 1);

    function start() { stop(); if (!prefersReduced) timer = setInterval(nextSlide, 7000); }
    function stop() { clearInterval(timer); timer = null; }
    function restart() { stop(); start(); }

    next && next.addEventListener('click', () => go(index + 1, true));
    prev && prev.addEventListener('click', () => go(index - 1, true));

    const slider = $('.slider');
    if (slider) {
      slider.addEventListener('mouseenter', stop);
      slider.addEventListener('mouseleave', start);
      slider.addEventListener('focusin', stop);
      slider.addEventListener('focusout', start);
    }

    // Touch swipe
    let x0 = null;
    track.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; stop(); }, { passive: true });
    track.addEventListener('touchend', (e) => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 45) (dx < 0 ? nextSlide() : prevSlide());
      x0 = null; start();
    });

    // Keyboard
    track.setAttribute('tabindex', '0');
    track.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') go(index + 1, true);
      if (e.key === 'ArrowLeft') go(index - 1, true);
    });

    start();
  })();

  /* ------------------------- 8. PORTFOLIO FILTER ------------------------- */
  (function portfolio() {
    const filters = $$('.filter');
    const cards = $$('.work-card');
    if (!filters.length) return;

    filters.forEach((btn) => {
      btn.addEventListener('click', () => {
        filters.forEach((b) => { b.classList.remove('is-active'); b.setAttribute('aria-pressed', 'false'); });
        btn.classList.add('is-active');
        btn.setAttribute('aria-pressed', 'true');
        const cat = btn.dataset.filter;
        cards.forEach((card) => {
          const match = cat === 'all' || (card.dataset.cat || '').includes(cat);
          card.classList.toggle('hide', !match);
        });
      });
    });
  })();

  /* ------------------------- 9. FORM VALIDATION ------------------------- */
  (function contactForm() {
    const form = $('#contactForm');
    if (!form) return;
    const status = $('#formStatus');
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const rules = {
      name:    (v) => (v.trim().length >= 2 ? '' : 'Please enter your name.'),
      email:   (v) => (emailRe.test(v.trim()) ? '' : 'Please enter a valid email address.'),
      message: (v) => (v.trim().length >= 10 ? '' : 'Please tell us a little more (10+ characters).'),
    };

    function validateField(input) {
      const rule = rules[input.name];
      if (!rule) return true;
      const msg = rule(input.value);
      const field = input.closest('.field');
      const err = $(`[data-error-for="${input.name}"]`, form);
      if (msg) {
        field && field.classList.add('invalid');
        input.setAttribute('aria-invalid', 'true');
        if (err) err.textContent = msg;
        return false;
      }
      field && field.classList.remove('invalid');
      input.removeAttribute('aria-invalid');
      if (err) err.textContent = '';
      return true;
    }

    // Live-clear errors after a field has been touched
    form.addEventListener('input', (e) => {
      if (e.target.matches('input, textarea') && e.target.closest('.field')?.classList.contains('invalid')) {
        validateField(e.target);
      }
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let ok = true;
      ['name', 'email', 'message'].forEach((n) => {
        const input = form.elements[n];
        if (input && !validateField(input)) ok = false;
      });

      if (!ok) {
        if (status) { status.textContent = 'Please fix the highlighted fields.'; status.className = 'form-status bad'; }
        const firstInvalid = $('.field.invalid input, .field.invalid textarea', form);
        firstInvalid && firstInvalid.focus();
        return;
      }

      // NOTE: static site — no backend. Wire this to your endpoint (Formspree,
      // Azure Function, etc.) by replacing the block below with a fetch() POST.
      if (status) { status.textContent = 'Thanks! Your message has been sent — we’ll reply within one business day.'; status.className = 'form-status ok'; }
      form.reset();
    });
  })();

  /* ------------------------- 10. BACK TO TOP ------------------------- */
  (function toTop() {
    const btn = $('#toTop');
    if (!btn) return;
    const onScroll = () => btn.classList.toggle('show', window.scrollY > 600);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' }));
  })();

  /* ------------------------- 11. FOOTER YEAR ------------------------- */
  (function year() {
    const el = $('#year');
    if (el) el.textContent = new Date().getFullYear();
  })();

})();
