# Soustr Software Solutions — Website

A premium, modern, fully-static marketing website for **Soustr Software Solutions**, rebuilt from scratch to communicate professionalism, trust, innovation and engineering excellence — in the spirit of Stripe, Linear, Vercel, Notion and Framer.

> **Tech:** HTML5 · CSS3 · Vanilla JavaScript · Bootstrap 5 (grid only)
> **No** React / Angular / Vue / jQuery. **No** build step. **No** animation libraries.

---

## ✨ Highlights

- **Premium SaaS design system** — glassmorphism, soft gradients, layered shadows, generous whitespace, rounded corners, Inter typography.
- **Light + Dark mode** with a persisted toggle (CSS custom properties + `localStorage`).
- **Full-screen animated hero** — animated gradient blobs, floating shapes, and a pure HTML/CSS/SVG dashboard mockup with a self-drawing chart.
- **Scroll-reveal animations** and **count-up statistics** via `IntersectionObserver` — no libraries.
- **Custom testimonial slider** — autoplay, dots, keyboard arrows, touch-swipe, pause-on-hover.
- **Filterable portfolio** masonry grid.
- **Accessible contact form** with live, client-side validation.
- **Responsive** mobile-first layout (mobile → 4K) with a slide-in mobile menu.
- **Accessible**: semantic HTML, ARIA, skip link, visible focus rings, `prefers-reduced-motion` support, AA-minded contrast.
- **Fast** — minimal JS, deferred scripts, font preconnect, inline SVG (near-zero image weight). Built to score **90+** on Lighthouse.

---

## 📁 Project structure

```
Soustr/
├── index.html              # Single-page site (12 sections)
├── css/
│   └── style.css           # Full design system (tokens, components, animations, responsive)
├── js/
│   └── app.js              # Theme, nav, reveal, counters, slider, filter, form, etc.
├── assets/
│   ├── icons/
│   │   └── favicon.svg     # Brand mark
│   ├── illustrations/
│   │   └── hero-dashboard.svg
│   └── images/
│       └── README.txt      # Where to drop real screenshots / OG image
└── README.md
```

---

## 🚀 Run it

It's a static site — no build, no dependencies to install.

**Option A — open directly:** double-click `index.html`.

**Option B — local server (recommended, avoids any CORS quirks):**

```bash
# Python 3
python -m http.server 8080

# or Node
npx serve .
```

Then visit `http://localhost:8080`.

> Bootstrap, the Inter font, and the favicon load from CDNs, so an internet
> connection gives the full experience. To run **fully offline**, download
> Bootstrap 5.3.3 (CSS + JS bundle) and Inter into `assets/` and update the
> `<link>`/`<script>` tags in `index.html`.

---

## 🧭 Page sections (information architecture)

A single-page conversion narrative: *hook → proof → who we are → what we do → why us → how we work → what we use → evidence → social proof → convert → contact.*

1. **Hero** — headline, sub-headline, CTAs, animated dashboard mockup
2. **Statistics** — animated counters
3. **About** — story, mission, vision, timeline, core values
4. **Services** — 6 premium service cards
5. **Why Soustr** — 6-point feature grid
6. **Process** — 7-step delivery lifecycle
7. **Technologies** — categorized tech badges
8. **Portfolio** — filterable project grid
9. **Testimonials** — glassmorphism slider
10. **Call to action**
11. **Contact** — validated form + details + socials
12. **Footer**

---

## ✏️ Customize

| What | Where |
|---|---|
| Brand colors / radius / shadows | CSS variables at the top of `css/style.css` (`:root` and `[data-theme="dark"]`) |
| Statistics numbers | `data-target` / `data-suffix` on `.counter` in `index.html` (Stats section) |
| Services / Why / Process copy | Respective sections in `index.html` |
| Tech badges | `.tech-group` blocks in `index.html` |
| Default theme | `data-theme` on `<html>` (and the auto-detect logic in `app.js`) |

### ⚠️ Replace these placeholders before going live
The following are realistic **placeholder** content and should be swapped for real data:

- **Statistics** (`150+`, `80+`, `30+`, `10+`) — set to your real figures.
- **Portfolio projects** (Atlas, Pulse, Wayfare, …) — replace with your real case studies + screenshots (see `assets/images/README.txt`).
- **Testimonials** — replace names/companies/quotes with real, approved client testimonials.
- **Phone & address** (`+1 (000) 000-0000`, "Your City, Country") — add your real details.
- **Social links** (`href="#"`) — point to your real LinkedIn / X / GitHub.

Content preserved verbatim from the existing soustr.com: the **mission**, **vision**, the **info@soustr.com** email, and the company's positioning.

### Wiring up the contact form
The form validates client-side and shows a success message, but **does not send** anything (static site). Connect it to a backend by editing the submit handler in `js/app.js` (section *9. FORM VALIDATION*) — e.g. `fetch()` POST to [Formspree](https://formspree.io), an Azure Function, or your own API.

---

## ♿ Accessibility & ⚡ performance notes

- Semantic landmarks (`header`, `main`, `nav`, `section`, `footer`), skip link, ARIA labels/roles, `aria-live` form status, keyboard-operable slider & menu.
- All motion is gated behind `prefers-reduced-motion: reduce`.
- Scripts are `defer`red; fonts use `preconnect` + `display=swap`; visuals are inline SVG to keep payload tiny.
- For best Lighthouse scores in production: serve over HTTPS with compression (gzip/brotli), add long-cache headers for `css/`, `js/`, `assets/`, and consider self-hosting Bootstrap + Inter.

---

© 2026 Soustr Software Solutions. All rights reserved.
