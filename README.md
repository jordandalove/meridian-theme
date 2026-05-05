# Meridian Theme

**A premium Astro v6 + TailwindCSS v4 landing page theme for SaaS founders.**

Clean, fast, and fully customizable. Built to make your product look polished on day one.

---

## What's included

| Section | File |
|---|---|
| Navigation | `src/components/Navbar.astro` |
| Hero | `src/components/Hero.astro` |
| Features | `src/components/Features.astro` |
| How It Works | `src/components/HowItWorks.astro` |
| Pricing | `src/components/Pricing.astro` |
| Testimonials | `src/components/Testimonials.astro` |
| FAQ | `src/components/FAQ.astro` |
| Final CTA | `src/components/CTA.astro` |
| Footer | `src/components/Footer.astro` |

---

## Requirements

- **Node.js** 18.17.1 or later ([download](https://nodejs.org))
- A terminal (macOS Terminal, Windows Terminal, or VS Code's built-in terminal)
- Basic comfort editing text files

---

## Installation

1. **Unzip** the downloaded file into a folder of your choice.

2. **Open your terminal** and navigate into that folder:
   ```bash
   cd meridian-theme
   ```

3. **Install dependencies:**
   ```bash
   npm install
   ```

4. **Start the dev server:**
   ```bash
   npm run dev
   ```

5. Open [http://localhost:4321](http://localhost:4321) in your browser. You should see the full landing page.

---

## Customizing colors and fonts

Everything lives in one file: **`src/styles/global.css`**

Open it and find the `@theme` block near the top:

```css
@theme {
  /* ← Change any of these values */
  --color-bg:           #0F0F0F;   /* Page background */
  --color-surface:      #1A1A1A;   /* Card/panel backgrounds */
  --color-border:       #2A2A2A;   /* Border lines */
  --color-text:         #F0EDE8;   /* Primary text */
  --color-muted:        #888480;   /* Secondary/subdued text */
  --color-accent:       #C8A96E;   /* Gold — buttons, icons, highlights */
  --color-accent-hover: #E0C080;   /* Lighter gold on hover */

  --font-display: 'DM Serif Display', Georgia, serif;  /* Headings */
  --font-sans:    'DM Sans', system-ui, sans-serif;     /* Body text */
}
```

**To change the accent color** (e.g., to a blue): update `--color-accent` and `--color-accent-hover`.  
You'll also want to update the matching `rgba()` values in the file — search for `200, 169, 110` and replace with your new color's RGB values.

**To change fonts**: update `--font-display` and `--font-sans`, then swap the Google Fonts `<link>` in `src/layouts/Layout.astro` with your chosen font URLs.

---

## Swapping your content

Each section is a self-contained Astro component. Here's where to edit what:

### Headlines and copy
Open the component file (e.g., `src/components/Hero.astro`) and edit the text directly in the HTML.

### Navigation links
In `src/components/Navbar.astro`, find the `navLinks` array at the top:
```ts
const navLinks = [
  { label: 'Features', href: '#features' },
  { label: 'Pricing',  href: '#pricing'  },
  // Add or remove items here
];
```

### Feature cards
In `src/components/Features.astro`, edit the `features` array:
```ts
const features = [
  {
    icon: `<svg>...</svg>`,   // Replace with your own SVG
    title: 'Your Feature',
    description: 'What it does.',
  },
  // ...
];
```

### Pricing tiers
In `src/components/Pricing.astro`, edit the `tiers` array. Update the `href` on each tier to your actual Gumroad product URL.

### Testimonials
In `src/components/Testimonials.astro`, edit the `testimonials` array with real customer quotes.

### FAQ answers
In `src/components/FAQ.astro`, edit the `faqs` array.

### Footer links
In `src/components/Footer.astro`, update the `footerLinks` object with your real URLs.

### Site metadata (title, description, OG image)
Edit `src/layouts/Layout.astro`. The default values are in the `Props` destructuring at the top of the frontmatter. You can also pass custom values per-page via props on the `<Layout>` component.

### OG image
Replace `public/og-image.png` with a 1200×630px PNG image for social sharing previews.

---

## Site URL

Before deploying, update the `site` value in `astro.config.mjs`:
```js
export default defineConfig({
  site: 'https://your-actual-domain.com',  // ← change this
  // ...
});
```

This is required for the sitemap and canonical URLs to generate correctly.

---

## Deploying to Vercel

1. Push your project to a GitHub repository.
2. Go to [vercel.com](https://vercel.com) and click **Add New Project**.
3. Import your GitHub repository.
4. Vercel will auto-detect Astro. Leave the default settings.
5. Click **Deploy**.

Your site will be live in under a minute. Every push to `main` auto-deploys.

---

## Deploying to Netlify

1. Push your project to a GitHub repository.
2. Go to [netlify.com](https://www.netlify.com) and click **Add new site → Import an existing project**.
3. Connect your GitHub repository.
4. Set the build command to `npm run build` and the publish directory to `dist/`.
5. Click **Deploy site**.

---

## Project structure

```
meridian-theme/
├── astro.config.mjs        # Astro config (site URL, sitemap integration)
├── postcss.config.mjs      # TailwindCSS v4 PostCSS plugin config
├── package.json
├── tsconfig.json
├── public/
│   ├── favicon.svg         # Replace with your own
│   └── og-image.png        # Replace with your 1200×630 OG image
└── src/
    ├── layouts/
    │   └── Layout.astro    # HTML head, meta tags, font imports
    ├── pages/
    │   └── index.astro     # Main landing page (assembles all sections)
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
        └── global.css      # ← Design tokens + base styles. Edit here first.
```

---

## TailwindCSS v4 — How It's Wired

This theme uses TailwindCSS v4 via the **PostCSS plugin** (`@tailwindcss/postcss`) rather than the Vite plugin. Both are official Tailwind approaches; PostCSS avoids a version-conflict between `@tailwindcss/vite` and the rolldown version bundled with Astro 6 / Vite 8.

The setup is in `postcss.config.mjs`:

```js
import tailwindcss from '@tailwindcss/postcss';
export default { plugins: [tailwindcss()] };
```

And the CSS entrypoint is `src/styles/global.css`, which starts with:
```css
@import "tailwindcss";
@theme { /* your design tokens */ }
```

This is Tailwind v4's CSS-first config model — no `tailwind.config.js` needed.

---

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Start local dev server at `localhost:4321` |
| `npm run build` | Build for production into `dist/` |
| `npm run preview` | Preview the production build locally |

---

## License

**Starter plan** — Single site license. Personal or solo commercial use on one domain.  
**Pro plan** — Unlimited site license. Use on as many client or personal projects as you like.

In both cases: you may not resell or redistribute the theme itself as a product.

---

## Support

- **Starter plan**: Open a GitHub Issue on the theme's repository.
- **Pro plan**: Email [hello@meridian-theme.com](mailto:hello@meridian-theme.com) for priority support (response within 1 business day).

---

*Built with [Astro](https://astro.build) and [TailwindCSS](https://tailwindcss.com).*
