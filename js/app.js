/* =============================================================================
   SOUSTR SOFTWARE SOLUTIONS — app.js
   Vanilla JS only. No jQuery / libraries.
   Features:
     1. Theme toggle (light/dark, persisted)
     2. Sticky header on scroll
     3. Mobile slide-in menu
     4. Scroll-reveal (IntersectionObserver)
     6. Active nav link highlighting (scroll spy)
     7. Copy-email button (clipboard, no mailto)
     8. Logo home link (top of page, clean URL)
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

  /* ------------------------- 7. COPY EMAIL ------------------------- */
  /* The email is plain text (no mailto link), so this button copies it.
     Uses the Clipboard API, falls back to execCommand, and as a last resort
     selects the address so the visitor can copy it manually. */
  (function copyEmail() {
    const status = $('#copyStatus');
    $$('[data-copy]').forEach((btn) => {
      const label = $('.copy-text', btn);
      let timer;

      const legacyCopy = (text) => {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0;';
        document.body.appendChild(ta);
        ta.select();
        let ok = false;
        try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
        ta.remove();
        return ok;
      };

      const selectAddress = () => {
        const el = $('#contactEmail');
        if (!el) return;
        const range = document.createRange();
        range.selectNodeContents(el);
        const sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(range);
      };

      btn.addEventListener('click', async () => {
        const text = btn.dataset.copy;
        let ok = false;
        try {
          if (navigator.clipboard && window.isSecureContext) {
            await navigator.clipboard.writeText(text);
            ok = true;
          }
        } catch (e) { ok = false; }
        if (!ok) ok = legacyCopy(text);
        if (!ok) selectAddress();

        btn.classList.toggle('copied', ok);
        label.textContent = ok ? 'Copied' : 'Selected';
        if (status) status.textContent = ok ? 'Email address copied to clipboard' : 'Email address selected, press Ctrl+C to copy';
        clearTimeout(timer);
        timer = setTimeout(() => {
          btn.classList.remove('copied');
          label.textContent = 'Copy';
          if (status) status.textContent = '';
        }, 2200);
      });
    });
  })();

  /* ------------------------- 8. LOGO HOME LINK ------------------------- */
  // The logo links to "./" (the site root). On this one-page site, scroll to
  // the top instead of reloading, and drop any #section from the address bar.
  $$('a.brand').forEach((a) => {
    a.addEventListener('click', (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
      if (location.hash) history.replaceState(null, '', location.pathname + location.search);
    });
  });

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
