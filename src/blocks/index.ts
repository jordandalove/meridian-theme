/**
 * Meridian Blocks — Component Index
 * ----------------------------------
 * Copy the import line for any block you want to use.
 * All blocks work as drop-in additions to src/pages/index.astro.
 *
 * Usage example:
 *   import AnnouncementBar from '../blocks/AnnouncementBar.astro';
 *   // Then in your template: <AnnouncementBar message="..." ctaHref="..." />
 */

// Slim dismissible bar that sits above the Navbar with a message + CTA link
export { default as AnnouncementBar }    from './AnnouncementBar.astro';

// Infinite CSS marquee of company name wordmarks for social proof
export { default as SocialProofBar }     from './SocialProofBar.astro';

// Horizontal row of 4 large stat callouts with count-up animation on scroll
export { default as MetricsBar }         from './MetricsBar.astro';

// Alternating two-column feature rows with illustrated panels and editorial text
export { default as FeatureShowcase }    from './FeatureShowcase.astro';

// Three-tier pricing section with monthly/annual toggle and Save 20% badge
export { default as PricingToggle }      from './PricingToggle.astro';

// Auto-advancing testimonial carousel with fade transitions and dot indicators
export { default as TestimonialCarousel } from './TestimonialCarousel.astro';

// FAQ accordion with category filter pills — no page reload, pure JS
export { default as FAQAccordion }       from './FAQAccordion.astro';

// Split CTA section with video thumbnail that opens a YouTube lightbox modal
export { default as CTAWithVideo }       from './CTAWithVideo.astro';

// Newsletter signup with inline validation, success animation, and fetch POST
export { default as NewsletterSection }  from './NewsletterSection.astro';

// Enhanced sticky header using IntersectionObserver + fullscreen mobile overlay
export { default as StickyHeader }       from './StickyHeader.astro';

// Product-vs-competitor feature comparison table with sticky header row
export { default as ComparisonTable }    from './ComparisonTable.astro';

// 3-column blog post grid with category pills, author info, and CMS-ready props
export { default as BlogGrid }           from './BlogGrid.astro';
