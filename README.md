<h1 align="center">
  <br />
  Meridian
  <br />
</h1>

<p align="center">
  <strong>A premium Astro v6 + TailwindCSS v4 landing page theme for SaaS founders.</strong><br />
  Dark. Fast. Polished. Ship your product page in an afternoon.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Astro-v6-FF5D01?style=flat-square&logo=astro&logoColor=white" alt="Astro v6" />
  <img src="https://img.shields.io/badge/TailwindCSS-v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="TailwindCSS v4" />
  <img src="https://img.shields.io/badge/TypeScript-Ready-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/License-Single%20%2F%20Unlimited-C8A96E?style=flat-square" alt="License" />
</p>

<p align="center">
  <a href="https://meridian-theme.vercel.app/"><strong>→ Live Demo</strong></a>
</p>

---

> **CMS integrations:** Meridian works with any data source. See [INTEGRATIONS.md](./INTEGRATIONS.md) for step-by-step setup guides for WordPress, Contentful, Sanity, Notion, and local Markdown.

## What's included

9 production-ready sections, each a clean self-contained Astro component:

| Section | File | Description |
|---|---|---|
| Navbar | `src/components/Navbar.astro` | Fixed top nav, scroll blur, mobile menu with Escape/scroll-lock |
| Hero | `src/components/Hero.astro` | Two-column layout with browser mockup and metric callouts |
| Features | `src/components/Features.astro` | 3-column icon grid with hover animations |
| How It Works | `src/components/HowItWorks.astro` | Numbered steps with connector line |
| Pricing | `src/components/Pricing.astro` | Two-tier cards, animated glow on featured, Gumroad-ready |
| Testimonials | `src/components/Testimonials.astro` | Quote cards with avatar initials and star ratings |
| FAQ | `src/components/FAQ.astro` | Native `<details>` accordion, two-column sticky layout |
| CTA | `src/components/CTA.astro` | Full-width closing section with grid overlay |
| Footer | `src/components/Footer.astro` | 5-column grid with link groups and tech badges |

---

## Design

- **Dark-only** editorial aesthetic — `#0F0F0F` base, `#C8A96E` gold accent
- **DM Serif Display** for headings, **DM Sans** for body — loaded via Google Fonts
- All design tokens live in a single `@theme {}` block in `src/styles/global.css`
- CSS-only scroll-fade animations via `IntersectionObserver`
- Zero JavaScript UI dependencies

---

## Requirements

- **Node.js** 18.17.1 or later — [nodejs.org](https://nodejs.org)
- npm (bundled with Node)
- A terminal and a text editor

---

## Quick start

```bash
# 1. Unzip and enter the directory
cd meridian-theme

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
```

Open [http://localhost:4321](http://localhost:4321) in your browser.

---

## Customizing colors and fonts

Everything lives in **`src/styles/global.css`**. Find the `@theme` block:

```css
@theme {
  --color-bg:           #0F0F0F;   /* Page background        */
  --color-surface:      #1A1A1A;   /* Card/panel backgrounds */
  --color-border:       #2A2A2A;   /* Border lines           */
  --color-text:         #F0EDE8;   /* Primary text           */
  --color-muted:        #888480;   /* Secondary text         */
  --color-accent:       #C8A96E;   /* Gold — buttons, icons  */
  --color-accent-hover: #E0C080;   /* Lighter gold on hover  */

  --font-display: 'DM Serif Display', Georgia, serif;
  --font-sans:    'DM Sans', system-ui, sans-serif;
}
```

**To swap the accent color** — update `--color-accent` and `--color-accent-hover`, then find-and-replace the raw RGB values `200, 169, 110` with your color's equivalent (used in `rgba()` calls throughout the file).

**To swap fonts** — update the two `--font-*` variables and replace the Google Fonts `<link>` tags in `src/layouts/Layout.astro`.

---

## Swapping your content

### Text and copy
Open any component file and edit the HTML directly.

### Nav links — `Navbar.astro`
```ts
const navLinks = [
  { label: 'Features', href: '#features' },
  { label: 'Pricing',  href: '#pricing'  },
  // add or remove entries
];
```

### Feature cards — `Features.astro`
```ts
const features = [
  {
    icon: `<svg>...</svg>`,  // any inline SVG
    title: 'Your Feature',
    description: 'What it does.',
  },
];
```

### Pricing tiers — `Pricing.astro`
Edit the `tiers` array and update each `href` to your Gumroad product URL.

### Testimonials — `Testimonials.astro`
Edit the `testimonials` array with real customer quotes.

### FAQ — `FAQ.astro`
Edit the `faqs` array.

### Footer links — `Footer.astro`
Update the `footerLinks` object.

### Metadata and OG image
Edit `src/layouts/Layout.astro` for title, description, and Open Graph tags. Replace `public/og-image.png` with a 1200×630px image.

---

## Site URL

Before deploying, set your domain in `astro.config.mjs`:

```js
export default defineConfig({
  site: 'https://your-domain.com',  // ← required for sitemap + canonical URLs
});
```

---

## Demo deployment

Meridian includes a **demo mode** for hosting a live preview — e.g. on Vercel — that routes all purchase CTAs directly to your Gumroad page instead of the in-page pricing section.

Set the following environment variables in your Vercel project settings:

| Variable | Value | Required |
|---|---|---|
| `PUBLIC_IS_DEMO` | `true` | Yes — enables demo mode |
| `PUBLIC_GUMROAD_URL` | Your Gumroad product URL | Yes — where CTAs point |

**What changes in demo mode (`PUBLIC_IS_DEMO=true`):**
- The **"View Demo"** secondary button in the Hero is hidden (you're already on the demo)
- The Hero primary CTA changes from **"Buy Now — $59"** to **"Buy on Gumroad — $49"** and links directly to `PUBLIC_GUMROAD_URL`
- The **"Get Started"** button in the Navbar (desktop and mobile) links directly to `PUBLIC_GUMROAD_URL`
- All Gumroad links open in a new tab with `rel="noopener noreferrer"`

**What stays the same:** all in-page anchor links (`#features`, `#pricing`, `#faq`, etc.) are unaffected. The full page renders normally — only the purchase CTAs change destination.

When `PUBLIC_IS_DEMO` is unset or set to anything other than `"true"`, the theme renders exactly as a buyer would receive it, with no changes.

---

## Deployment

### Vercel
1. Push to GitHub
2. Import at [vercel.com/new](https://vercel.com/new)
3. Vercel auto-detects Astro — click **Deploy**

Every push to `main` redeploys automatically.

### Netlify
1. Push to GitHub
2. **Add new site → Import an existing project** at [netlify.com](https://netlify.com)
3. Build command: `npm run build` · Publish directory: `dist/`

---

## Project structure

```
meridian-theme/
├── astro.config.mjs        # Astro config — set your site URL here
├── postcss.config.mjs      # TailwindCSS v4 via PostCSS
├── package.json
├── tsconfig.json
├── public/
│   ├── favicon.svg
│   └── og-image.png        # Replace with your 1200×630 OG image
└── src/
    ├── layouts/
    │   └── Layout.astro    # HTML head, meta, fonts, IntersectionObserver
    ├── pages/
    │   └── index.astro     # Assembles all 9 sections
    ├── components/
    │   ├── Navbar.astro
    │   ├── Hero.astro
    │   ├── Features.astro
    │   ├── HowItWorks.astro
    │   ├── Pricing.astro
    │   ├── Testimonials.astro
    │   ├── FAQ.astro
    │   ├── CTA.astro
    │   └── Footer.astro
    └── styles/
        └── global.css      # Design tokens + base styles — start here
```

---

## TailwindCSS v4 setup

This theme uses the **PostCSS plugin** (`@tailwindcss/postcss`) instead of the Vite plugin. This avoids a known conflict between `@tailwindcss/vite` and the rolldown version bundled with Astro 6 / Vite 8.

`postcss.config.mjs`:
```js
import tailwindcss from '@tailwindcss/postcss';
export default { plugins: [tailwindcss()] };
```

`src/styles/global.css`:
```css
@import "tailwindcss";
@theme { /* design tokens */ }
```

No `tailwind.config.js` needed — this is Tailwind v4's CSS-first config model.

---

## Commands

| Command | Action |
|---|---|
| `npm run dev` | Start dev server at `localhost:4321` |
| `npm run build` | Build for production into `dist/` |
| `npm run preview` | Preview the production build locally |

---

## License

**Starter — $49** · Single site license. Personal or solo commercial use on one domain. Community support via GitHub Issues.

**Pro — $79** · Unlimited site license. Use on as many client or personal projects as you like. Priority email support (1 business day).

In both cases: you may not resell or redistribute the theme itself as a standalone product.

---

## Support

- **Starter**: [Open a GitHub Issue](https://github.com/jordandalove/meridian-theme/issues)
- **Pro**: Email [hello@meridian-theme.com](mailto:hello@meridian-theme.com) — response within 1 business day

---

<p align="center">Built with <a href="https://astro.build">Astro</a> and <a href="https://tailwindcss.com">TailwindCSS</a>.</p>
