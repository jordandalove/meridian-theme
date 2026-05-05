# Meridian Blocks

12 premium, drop-in Astro components built on the Meridian design system. Every block uses the CSS variables from `src/styles/global.css`, works with the dark theme out of the box, and is fully responsive.

**How to use any block:**
1. Import it in `src/pages/index.astro` (or any other page)
2. Drop the component tag into your template
3. Optionally pass props — every block has sensible defaults and works with zero configuration

```astro
---
import AnnouncementBar from '../blocks/AnnouncementBar.astro';
---
<AnnouncementBar message="Meridian v1.1 is out!" ctaHref="/changelog" />
```

All 12 blocks are also exported from `src/blocks/index.ts` — you can copy any import line from there.

---

## Table of Contents

1. [AnnouncementBar](#1-announcementbar)
2. [SocialProofBar](#2-socialproofbar)
3. [MetricsBar](#3-metricsbar)
4. [FeatureShowcase](#4-featureshowcase)
5. [PricingToggle](#5-pricingtoggle)
6. [TestimonialCarousel](#6-testimonialcarousel)
7. [FAQAccordion](#7-faqaccordion)
8. [CTAWithVideo](#8-ctawithvideo)
9. [NewsletterSection](#9-newslettersection)
10. [StickyHeader](#10-stickyheader)
11. [ComparisonTable](#11-comparisontable)
12. [BlogGrid](#12-bloggrid)

---

## 1. AnnouncementBar

**File:** `src/blocks/AnnouncementBar.astro`

A slim full-width gold bar that sits above the Navbar with an announcement message and a linked CTA. Dismissible — clicking ✕ collapses it with an animation and stores the dismissal in `localStorage` so it stays hidden on refresh.

### Props

| Prop | Type | Default |
|---|---|---|
| `message` | `string` | `"✨ Meridian v1.1 is out — new blocks, new integrations."` |
| `ctaText` | `string` | `"See what's new"` |
| `ctaHref` | `string` | `"#"` |
| `storageKey` | `string` | `"meridian_announcement_dismissed"` |

Change `storageKey` if you use multiple announcement bars on different pages — each needs a unique key.

### Usage

```astro
---
import AnnouncementBar from '../blocks/AnnouncementBar.astro';
---

<!-- Add above <Navbar> so it appears at the very top of the page -->
<AnnouncementBar
  message="🎉 Black Friday — 40% off all plans this week only."
  ctaText="Claim discount"
  ctaHref="https://gumroad.com/l/your-product"
/>
<Navbar />
```

### Notes
- Uses a small inline `<script>` with `define:vars` to pass the `storageKey` prop into the client-side dismissal logic
- z-index is 300 (above Navbar's 200) so it always renders on top
- The gold background (`var(--color-accent)`) ensures high contrast for the dark text

---

## 2. SocialProofBar

**File:** `src/blocks/SocialProofBar.astro`

A horizontal scrolling bar of company wordmarks for social proof. Uses a pure CSS `animation: marquee` on a duplicated track — no JavaScript. Fades out at both edges. Respects `prefers-reduced-motion` by switching to a static wrap layout.

### Props

| Prop | Type | Default |
|---|---|---|
| `label` | `string` | `"Trusted by teams at"` |
| `speed` | `number` | `28` (seconds per full loop — lower = faster) |

### Usage

```astro
---
import SocialProofBar from '../blocks/SocialProofBar.astro';
---

<SocialProofBar label="Used by teams at" speed={22} />
```

### Notes
- Company names are hardcoded in the component as an array — edit the `companies` array in the frontmatter to change them
- The track is rendered twice in the HTML so the CSS loop is seamless; each half is 50% of the total width

---

## 3. MetricsBar

**File:** `src/blocks/MetricsBar.astro`

A horizontal row of large stat callouts. Each value animates with a count-up effect when the bar scrolls into view, using `IntersectionObserver`. Supports numeric prefixes (`$`), suffixes (`+`, `%`, `/mo`), and comma formatting.

### Props

| Prop | Type | Default |
|---|---|---|
| `stats` | `Array<{ value: string; label: string; description?: string }>` | 4 SaaS metrics (see component) |

### Usage

```astro
---
import MetricsBar from '../blocks/MetricsBar.astro';
---

<MetricsBar stats={[
  { value: '$1.2M+', label: 'ARR',            description: 'Across all customers' },
  { value: '8,400+', label: 'Active Users',   description: 'Growing 35% MoM' },
  { value: '99.95%', label: 'Uptime',         description: 'Last 12 months' },
  { value: '4.8',    label: 'App Store',      description: 'From 1,200 reviews' },
]} />
```

### Notes
- The count-up script parses the leading number from the value string and re-attaches the prefix/suffix after animating, so `$2M+` animates cleanly
- `IntersectionObserver` fires once and then disconnects — no performance overhead after the animation plays

---

## 4. FeatureShowcase

**File:** `src/blocks/FeatureShowcase.astro`

An alternating two-column layout for deep-dive feature sections. Each row alternates between image-left and text-right configurations. The "image" column is a styled placeholder panel with a subtle grid background and a centered SVG icon — no real images needed.

### Props

| Prop | Type | Default |
|---|---|---|
| `features` | `Array<{ eyebrow, heading, body, ctaText?, ctaHref?, icon, imageLeft }>` | 3 rows (Analytics, Collaboration, Deployment) |

Each feature object:

| Key | Type | Notes |
|---|---|---|
| `eyebrow` | `string` | Small caps label above the heading |
| `heading` | `string` | Section heading |
| `body` | `string` | Paragraph text |
| `ctaText` | `string?` | Optional CTA link label |
| `ctaHref` | `string?` | Optional CTA link URL |
| `icon` | `string` | Inline SVG string for the panel icon |
| `imageLeft` | `boolean` | `true` = panel on left; `false` = panel on right |

### Usage

```astro
---
import FeatureShowcase from '../blocks/FeatureShowcase.astro';
---

<FeatureShowcase features={[
  {
    eyebrow:   'Integrations',
    heading:   'Connect your existing tools.',
    body:      'Works with Slack, Notion, GitHub, and 40+ other tools your team already uses.',
    ctaText:   'See all integrations',
    ctaHref:   '/integrations',
    icon:      `<svg width="40" height="40" ...>...</svg>`,
    imageLeft: false,
  },
]} />
```

---

## 5. PricingToggle

**File:** `src/blocks/PricingToggle.astro`

A three-tier pricing section (Free / Pro / Enterprise) with a monthly/annual billing toggle. The toggle is a styled CSS checkbox. When switched, a `is-annual` class on the section flips which price is visible — no re-render required. Annual mode surfaces a "Save 20%" badge.

### Props

None required. All content is hardcoded in the component with clearly labelled variables at the top of the frontmatter — edit the `tiers` array to change plans, prices, and feature lists.

### Usage

```astro
---
import PricingToggle from '../blocks/PricingToggle.astro';
---

<PricingToggle />
```

### Notes
- Monthly and annual prices are both rendered in the HTML; CSS `display: none` swaps between them based on the `.is-annual` class
- The `cardGlow` animation on the featured card matches the one in the core `Pricing.astro` component
- Enterprise CTA href points to `mailto:hello@meridian-theme.com` — update this to your contact email

---

## 6. TestimonialCarousel

**File:** `src/blocks/TestimonialCarousel.astro`

An auto-advancing carousel that shows one testimonial at a time with a CSS fade transition. Pauses on hover. Includes prev/next arrow buttons, dot indicators, and full keyboard navigation (arrow keys). Pure vanilla JS.

### Props

| Prop | Type | Default |
|---|---|---|
| `testimonials` | `Array<{ quote, name, role, company, initials }>` | 5 placeholder testimonials |
| `interval` | `number` | `5000` (ms between auto-advance) |

### Usage

```astro
---
import TestimonialCarousel from '../blocks/TestimonialCarousel.astro';
---

<TestimonialCarousel
  interval={6000}
  testimonials={[
    {
      quote:    'Shipping this product was the best decision we made this year.',
      name:     'Dana Kim',
      role:     'CEO',
      company:  'Stackflow',
      initials: 'DK',
    },
  ]}
/>
```

### Notes
- Slides use `position: absolute` stacking with `opacity` transitions — the minimum height of `.tc-slides` is set in CSS to prevent layout collapse
- ARIA: each slide has `role="group"` and `aria-roledescription="slide"`; dots have `role="tab"` and `aria-selected`

---

## 7. FAQAccordion

**File:** `src/blocks/FAQAccordion.astro`

An enhanced FAQ section with category filter pills. Clicking a category pill shows only questions in that category using JS `classList` toggling — no page reload, no URL change. Each question uses native `<details>`/`<summary>` for accessible expand/collapse.

### Props

| Prop | Type | Default |
|---|---|---|
| `faqs` | `Array<{ question: string; answer: string; category: string }>` | 12 questions across 4 categories |

Categories are derived automatically from the unique `category` values in your `faqs` array — no separate categories prop needed.

### Usage

```astro
---
import FAQAccordion from '../blocks/FAQAccordion.astro';
---

<FAQAccordion faqs={[
  { question: 'How does billing work?',    answer: 'Monthly or annual...', category: 'Billing'   },
  { question: 'Can I cancel anytime?',     answer: 'Yes, cancel from...', category: 'Billing'   },
  { question: 'Is there an API?',          answer: 'Yes, REST and...', category: 'Technical' },
]} />
```

---

## 8. CTAWithVideo

**File:** `src/blocks/CTAWithVideo.astro`

A split CTA section with a styled video thumbnail on the right. Clicking the thumbnail opens a lightbox modal with a YouTube `<iframe>`. The video loads lazily — the `src` is only set when the modal opens, preventing autoplay on page load. Closes on Escape or clicking the overlay.

### Props

| Prop | Type | Default |
|---|---|---|
| `heading` | `string` | `"See Meridian in action."` |
| `subtext` | `string` | Demo description |
| `primaryCtaText` | `string` | `"Get Meridian"` |
| `primaryCtaHref` | `string` | `"#pricing"` |
| `secondaryCtaText` | `string` | `"View docs"` |
| `secondaryCtaHref` | `string` | `"#"` |
| `videoUrl` | `string` | `"https://www.youtube.com/embed/dQw4w9WgXcQ"` |
| `thumbnailLabel` | `string` | `"Play demo video"` |

### Usage

```astro
---
import CTAWithVideo from '../blocks/CTAWithVideo.astro';
---

<CTAWithVideo
  heading="Watch the 3-minute walkthrough."
  videoUrl="https://www.youtube.com/embed/YOUR_VIDEO_ID"
  primaryCtaText="Start free trial"
  primaryCtaHref="https://app.yourproduct.com/signup"
/>
```

### Notes
- Replace `videoUrl` with your actual YouTube embed URL: `https://www.youtube.com/embed/YOUR_VIDEO_ID`
- The modal appends `?autoplay=1&rel=0` to the embed URL automatically
- `role="dialog"` + `aria-modal="true"` on the modal, focus moves to the close button on open and returns to the trigger on close

---

## 9. NewsletterSection

**File:** `src/blocks/NewsletterSection.astro`

A split-layout newsletter signup. Validates email client-side before submitting. On success, the form is replaced by a CSS checkmark animation. On error, an inline message is shown. Sends a JSON POST to your `actionUrl`.

### Props

| Prop | Type | Default |
|---|---|---|
| `heading` | `string` | `"Stay in the loop."` |
| `subtext` | `string` | Announcement cadence copy |
| `actionUrl` | `string` | `"/api/subscribe"` |
| `buttonText` | `string` | `"Subscribe"` |

### Usage

```astro
---
import NewsletterSection from '../blocks/NewsletterSection.astro';
---

<NewsletterSection
  heading="Get the changelog."
  actionUrl="https://app.convertkit.com/forms/YOUR_FORM_ID/subscriptions"
  buttonText="Get updates"
/>
```

### Connecting to Mailchimp

Mailchimp's embedded form action URL works directly — find it in your audience's signup form embed code and paste it as `actionUrl`. The component sends `{ email }` as JSON; if your endpoint expects `application/x-www-form-urlencoded` instead, update the `Content-Type` header and body format in the inline script.

### Notes
- The checkmark animation is a CSS `stroke-dashoffset` draw-on effect — no JS needed for the success state animation
- The submit button shows a CSS spinner during loading by toggling `is-loading` class

---

## 10. StickyHeader

**File:** `src/blocks/StickyHeader.astro`

A full-featured sticky header with two distinct visual states (transparent at top → solid + blur after scrolling) and a fullscreen mobile overlay. Uses `IntersectionObserver` on a 1px sentinel `<div>` at the top of the page instead of a scroll event listener for better performance.

### Props

| Prop | Type | Default |
|---|---|---|
| `logoText` | `string` | `"Meridian"` |
| `navLinks` | `Array<{ label: string; href: string }>` | 4 nav items |
| `ctaText` | `string` | `"Get Started"` |
| `ctaHref` | `string` | `"#pricing"` |

### Usage

```astro
---
import StickyHeader from '../blocks/StickyHeader.astro';
---

<StickyHeader
  logoText="YourProduct"
  ctaText="Start free trial"
  ctaHref="https://app.yourproduct.com/signup"
  navLinks={[
    { label: 'Product',  href: '#product'  },
    { label: 'Pricing',  href: '#pricing'  },
    { label: 'Docs',     href: '/docs'     },
  ]}
/>
```

### Notes
- Use this block **instead of** `Navbar.astro`, not alongside it
- The sentinel `<div>` must remain at the top of the page body for the `IntersectionObserver` to work correctly
- Mobile fullscreen overlay includes scroll lock (`document.body.style.overflow = 'hidden'`) and Escape key dismissal

---

## 11. ComparisonTable

**File:** `src/blocks/ComparisonTable.astro`

A feature comparison table: your product vs two competitors. The second column (index 1) is always highlighted as "your product" with a gold border, tinted background, and a "★ Our pick" banner. Table header is sticky on scroll. Horizontally scrollable on mobile.

### Props

| Prop | Type | Default |
|---|---|---|
| `columns` | `string[]` | `['Feature', 'Meridian', 'Theme Forest', 'Tailwind UI']` |
| `rows` | `Array<{ feature: string; values: (boolean \| string)[] }>` | 15 feature rows |

Each value in `values` corresponds to one non-feature column:
- `true` → green checkmark
- `false` → muted X
- `"string"` → gold badge pill with the text

### Usage

```astro
---
import ComparisonTable from '../blocks/ComparisonTable.astro';
---

<ComparisonTable
  columns={['Feature', 'YourProduct', 'Competitor A', 'Competitor B']}
  rows={[
    { feature: 'Free plan',          values: [true,    true,   false] },
    { feature: 'API access',         values: [true,    false,  true ] },
    { feature: 'Custom domain',      values: ['Pro',   false,  true ] },
    { feature: 'Priority support',   values: ['Pro',   false,  false] },
  ]}
/>
```

---

## 12. BlogGrid

**File:** `src/blocks/BlogGrid.astro`

A 3-column blog post grid. Each card includes a category pill, title, excerpt (clamped to 3 lines), author avatar with initials, author name, publication date, and estimated read time. Hover lifts the card. An optional "View all posts" CTA appears below the grid.

Works with static placeholder data by default, or pass any CMS data via the `posts` prop.

### Props

| Prop | Type | Default |
|---|---|---|
| `posts` | `Array<{ category, title, excerpt, slug, authorName, authorInitials, date, readTime }>` | 6 placeholder posts |
| `showViewAll` | `boolean` | `true` |
| `viewAllHref` | `string` | `"/blog"` |

### Usage — static defaults

```astro
---
import BlogGrid from '../blocks/BlogGrid.astro';
---

<BlogGrid showViewAll={true} viewAllHref="/blog" />
```

### Usage — with CMS data

```astro
---
import BlogGrid from '../blocks/BlogGrid.astro';

// Example: data from any CMS, reshaped to match the prop interface
const posts = cmsPosts.map((p) => ({
  category:       p.category.name,
  title:          p.title,
  excerpt:        p.excerpt,
  slug:           p.slug,
  authorName:     p.author.name,
  authorInitials: p.author.name.split(' ').map((n) => n[0]).join('').slice(0, 2),
  date:           p.publishedAt,
  readTime:       `${Math.ceil(p.body.split(' ').length / 200)} min read`,
}));
---

<BlogGrid posts={posts} />
```

### Notes
- `date` is passed to `new Date()` so any ISO 8601 string works
- Excerpt is CSS-clamped to 3 lines regardless of length — no JS required

---

## Design rules applied to all blocks

- **Colors:** only CSS variables from `global.css` — never hardcoded hex values
- **Fonts:** `var(--font-display)` for headings, `var(--font-sans)` for body
- **Focus states:** every interactive element has `:focus-visible` styles using the gold accent outline
- **Animations:** CSS keyframes or vanilla JS `IntersectionObserver` only — no animation libraries
- **Responsive:** every block has `@media` breakpoints tested down to 375px
- **Reduced motion:** blocks with marquee or auto-play behaviour respect `prefers-reduced-motion: reduce`
- **Accessibility:** ARIA roles, `aria-label`, `aria-expanded`, `aria-hidden` applied throughout
