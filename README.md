# Soustr Software Solutions — Website

A premium, modern, fully-static marketing website for **Soustr Software Solutions**, rebuilt from scratch to communicate professionalism, trust, innovation and engineering excellence — in the spirit of Stripe, Linear, Vercel, Notion and Framer.

> **Tech:** HTML5 · CSS3 · Vanilla JavaScript · Bootstrap 5 (grid only)
> **No** React / Angular / Vue / jQuery. **No** build step. **No** animation libraries.

---

## ✨ Highlights

- **Premium SaaS design system** — glassmorphism, soft gradients, layered shadows, generous whitespace, rounded corners, Inter typography.
- **Light + Dark mode** with a persisted toggle (CSS custom properties + `localStorage`).
- **Animated hero** — soft gradient blobs and a pure HTML/CSS AI booking-engine mockup (search, multi-source results, live fare/PNR cards).
- **Scroll-reveal animations** via `IntersectionObserver` — no libraries.
- **AI capabilities panels**, grouped capability cards with check lists, numbered engagement models.
- **Direct contact cards** (email, phone, location) — no form, so no backend is needed.
- **Responsive** mobile-first layout (mobile → 4K) with a slide-in mobile menu.
- **Accessible**: semantic HTML, ARIA, skip link, visible focus rings, `prefers-reduced-motion` support, AA-minded contrast.
- **Fast** — minimal JS, deferred scripts, font preconnect, inline SVG (near-zero image weight). Built to score **90+** on Lighthouse.

---

## 📁 Project structure

```
Soustr/
├── index.html              # Single-page site (11 sections)
├── css/
│   └── style.css           # Full design system (tokens, components, animations, responsive)
├── js/
│   └── app.js              # Theme, nav, reveal, scroll spy, back-to-top, etc.
├── assets/
│   ├── icons/
│   │   ├── logo-mark.png   # Brand mark (cropped from the client logo)
│   │   ├── favicon-64.png
│   │   └── apple-touch-icon.png
│   ├── illustrations/
│   │   └── hero-dashboard.svg
│   └── images/
│       ├── soustr-logo-full.png  # Full client logo (from the brief)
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

Positioning: **AI-first travel technology engineering.** Copy follows the client brief
`Soustr_Software_Solutions_Travel_Technology-v2.docx` (Dec 2026).

1. **Hero** — "Your AI technology partner for global travel", AI booking-engine mockup, integration-expertise strip
2. **About** (`#about`) — Who We Are, mission, vision, "Proven global delivery" (live booking engine) card
3. **AI capabilities** (`#ai`) — AI travel solutions + AI-accelerated engineering
4. **Travel expertise** (`#expertise`) — airline/NDC, GDS & suppliers, OTA/TMC platforms, payments
5. **Platforms, SaaS & cloud** (`#platforms`) — web & mobile, SaaS & hosting, security & compliance
6. **Why Soustr** (`#why`) — 6 reasons
7. **Engagement models** (`#engagement`) — 5 models + IP ownership (*conditions apply*)
8. **Process** — 7-step AI-accelerated lifecycle
9. **Call to action** — "Let's build your next AI-powered travel platform"
10. **Contact** — email / phone / location cards
11. **Footer** — with the "Innovate · Build · Transform" tagline

---

## ✏️ Customize

| What | Where |
|---|---|
| Brand colors / radius / shadows | CSS variables at the top of `css/style.css` (`:root` and `[data-theme="dark"]`) |
| Services / Why / Process copy | Respective sections in `index.html` |
| Tech badges | `.tech-group` blocks in `index.html` |
| Default theme | `data-theme` on `<html>` (and the auto-detect logic in `app.js`) |

### ⚠️ Replace these placeholders before going live
The following are realistic **placeholder** content and should be swapped for real data:

- **Phone** (`+91 1234567890`) — add the real number.

Content preserved verbatim from the existing soustr.com: the **mission**, **vision**, the **info@soustr.com** email, and the company's positioning.

---

## ♿ Accessibility & ⚡ performance notes

- Semantic landmarks (`header`, `main`, `nav`, `section`, `footer`), skip link, ARIA labels/roles, keyboard-operable mobile menu.
- All motion is gated behind `prefers-reduced-motion: reduce`.
- Scripts are `defer`red; fonts use `preconnect` + `display=swap`; visuals are inline SVG to keep payload tiny.
- For best Lighthouse scores in production: serve over HTTPS with compression (gzip/brotli), add long-cache headers for `css/`, `js/`, `assets/`, and consider self-hosting Bootstrap + Inter.

---

© 2026 Soustr Software Solutions. All rights reserved.
