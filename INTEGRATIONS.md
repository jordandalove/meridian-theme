# CMS & Data Source Integrations

Meridian is completely CMS-agnostic. Because it's built on Astro, it can pull content from any data source — a REST API, a headless CMS, local Markdown files, or a spreadsheet — either at build time (so your site stays fully static) or at runtime (for live data). Your choice of CMS has zero effect on the theme's design or components. The sections in `src/components/` are just HTML and CSS; you point them at whatever data you like.

This guide walks through the most common setups. Pick the one that fits how you work.

---

## Table of Contents

1. [WordPress (headless via REST API)](#1-wordpress-headless-via-rest-api)
2. [WordPress (static build-time data source)](#2-wordpress-static-build-time-data-source)
3. [Contentful](#3-contentful)
4. [Sanity](#4-sanity)
5. [Notion](#5-notion)
6. [Local Markdown and MDX (no CMS)](#6-local-markdown-and-mdx-no-cms)

---

## 1. WordPress (headless via REST API)

### What "headless WordPress" means

In a traditional WordPress setup, WordPress handles both the content management *and* the frontend — it renders PHP templates and serves HTML directly to visitors. In a headless setup, WordPress is demoted to a content backend only. It stores your posts, pages, and custom fields as before, but your Astro site is what visitors actually see. Astro fetches the content from WordPress over HTTP and renders it into fast, static HTML.

The benefit: you keep the WordPress admin that your team already knows, but you get Astro's performance and full control over the frontend.

### The WordPress REST API

The REST API is built into WordPress and on by default since WordPress 4.7. No plugin required. You can test it right now by visiting `https://yoursite.com/wp-json/wp/v2/posts` in a browser — if you see JSON, you're good to go.

### Fetching posts in an Astro component

In any Astro component or page, the frontmatter block (between the `---` fences) runs on the server at build time. You can use `fetch()` there just like you would in Node.js.

```astro
---
// src/pages/blog/index.astro

const response = await fetch(
  'https://yoursite.com/wp-json/wp/v2/posts?per_page=3&_fields=id,title,slug,excerpt,date'
);
const posts = await response.json();
---

<section>
  <h2>Latest Posts</h2>
  <div class="post-grid">
    {posts.map((post) => (
      <article>
        <h3>
          <a href={`/blog/${post.slug}`}>
            {/* WordPress title is returned as an object with a 'rendered' string */}
            <Fragment set:html={post.title.rendered} />
          </a>
        </h3>
        <Fragment set:html={post.excerpt.rendered} />
      </article>
    ))}
  </div>
</section>
```

The `_fields` query parameter tells WordPress to return only the fields you need, which keeps the response small and fast.

### Fetching a single page by slug

```astro
---
// src/pages/about.astro

const response = await fetch(
  'https://yoursite.com/wp-json/wp/v2/pages?slug=about&_fields=title,content'
);
const [page] = await response.json();
---

<main>
  <h1><Fragment set:html={page.title.rendered} /></h1>
  <div class="content">
    <Fragment set:html={page.content.rendered} />
  </div>
</main>
```

### Handling CORS

If your Astro site and your WordPress install are on different domains (which they usually are in a headless setup), you'll need WordPress to send the right CORS headers so the browser doesn't block the requests.

Add this to your theme's `functions.php`:

```php
add_action('rest_api_init', function () {
    remove_filter('rest_pre_serve_request', 'rest_send_cors_headers');

    add_filter('rest_pre_serve_request', function ($value) {
        header('Access-Control-Allow-Origin: *');
        header('Access-Control-Allow-Methods: GET, OPTIONS');
        header('Access-Control-Allow-Headers: Content-Type, Authorization');
        return $value;
    });
}, 15);
```

> **Note:** `Access-Control-Allow-Origin: *` is fine for public read-only content. If you're using authenticated REST routes, replace `*` with your specific Astro site's domain for security.

### WPGraphQL — the GraphQL alternative

If you prefer GraphQL over REST, install the free [WPGraphQL](https://www.wpgraphql.com/) plugin. It adds a `/graphql` endpoint to your WordPress site and lets you query exactly the data you need in a single request, which is useful once you have complex content relationships.

```astro
---
const query = `
  query LatestPosts {
    posts(first: 3) {
      nodes {
        title
        slug
        excerpt
        date
      }
    }
  }
`;

const response = await fetch('https://yoursite.com/graphql', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ query }),
});

const { data } = await response.json();
const posts = data.posts.nodes;
---
```

### Recommended plugins

| Plugin | What it's for |
|---|---|
| [WPGraphQL](https://wordpress.org/plugins/wp-graphql/) | GraphQL API for WordPress |
| [Advanced Custom Fields](https://wordpress.org/plugins/advanced-custom-fields/) | Adds custom field data to the REST API response |
| [JWT Authentication for WP REST API](https://wordpress.org/plugins/jwt-authentication-for-wp-rest-api/) | Protects REST routes behind token auth (for private content) |

---

## 2. WordPress (static build-time data source)

### The fully static approach

Here's something that surprises people new to Astro: your WordPress install doesn't have to be publicly accessible after you deploy. Astro fetches all the data it needs at **build time** — when you run `npm run build` — and bakes the content directly into the HTML files. Once the build is done, the site runs with zero live dependency on WordPress.

This means you can run WordPress on a private server, a local machine, or even a cheap shared host behind a firewall. Visitors never hit WordPress directly. Your Astro site on Vercel or Netlify serves everything from the CDN.

### How it works

The fetch calls in Astro frontmatter are identical to the REST API examples above. The difference is just deployment architecture:

```astro
---
// This runs once at build time. The live WordPress URL only needs to be
// reachable from your build environment (Vercel, Netlify, your local machine).
// After deploy, this URL is never called again.

const response = await fetch(
  `${import.meta.env.WP_API_URL}/wp-json/wp/v2/posts?per_page=100&_fields=id,title,slug,excerpt,date`
);
const posts = await response.json();
---
```

Store the WordPress URL in a `.env` file so you're not hardcoding it:

```
# .env (do not commit this file)
WP_API_URL=https://admin.yoursite.com
```

In Astro, variables without the `PUBLIC_` prefix are server-only and never exposed to the browser — which is exactly right for a private WordPress URL.

### Triggering a rebuild when content changes

Because the content is baked in at build time, your live site won't reflect WordPress changes until you redeploy. The clean solution is a **deploy webhook**: a URL that Vercel or Netlify gives you that triggers a new build when called.

In WordPress, you can fire this webhook automatically when a post is saved or published using a small plugin or the [WP Webhooks](https://wordpress.org/plugins/wp-webhooks/) plugin. That way, publishing a post in WordPress kicks off a new Astro build within a minute.

---

## 3. Contentful

[Contentful](https://www.contentful.com) is one of the most popular headless CMS platforms. It has a clean web interface, a generous free tier, and a well-maintained JavaScript SDK.

### 1. Get your API keys

1. Create a free account at [contentful.com](https://www.contentful.com) and create a new **Space**.
2. Go to **Settings → API Keys** and create a new API key.
3. You'll need two values: **Space ID** and **Content Delivery API access token**.

Add them to your `.env` file:

```
CONTENTFUL_SPACE_ID=your_space_id_here
CONTENTFUL_ACCESS_TOKEN=your_delivery_api_token_here
```

### 2. Install the SDK

```bash
npm install contentful
```

### 3. Fetch entries in Astro

```astro
---
// src/pages/blog/index.astro
import contentful from 'contentful';

const client = contentful.createClient({
  space: import.meta.env.CONTENTFUL_SPACE_ID,
  accessToken: import.meta.env.CONTENTFUL_ACCESS_TOKEN,
});

// 'blogPost' is the Content Type ID you set up in Contentful
const response = await client.getEntries({
  content_type: 'blogPost',
  order: ['-sys.createdAt'],
  limit: 10,
});

const posts = response.items;
---

<section>
  <h2>Blog</h2>
  <ul>
    {posts.map((post) => (
      <li>
        <a href={`/blog/${post.fields.slug}`}>
          {String(post.fields.title)}
        </a>
      </li>
    ))}
  </ul>
</section>
```

The `post.fields` object contains whatever fields you defined in your Contentful content model. Common ones are `title` (Short text), `slug` (Short text), `body` (Rich text), and `featuredImage` (Media).

### 4. Rendering Rich Text

Contentful's rich text field returns a structured object, not a plain HTML string. Install the renderer:

```bash
npm install @contentful/rich-text-html-renderer
```

```astro
---
import { documentToHtmlString } from '@contentful/rich-text-html-renderer';

// Inside your existing fetch...
const bodyHtml = documentToHtmlString(post.fields.body);
---

<div class="content">
  <Fragment set:html={bodyHtml} />
</div>
```

### Build-time vs runtime

By default, Astro fetches Contentful data at build time, so your deployed site is fully static. If you need content to update without a redeploy (e.g. for a high-frequency news feed), you can use Astro's server-side rendering mode — but for most landing pages and blogs, build-time fetching is the right call. Set up a Contentful webhook to trigger a Vercel/Netlify rebuild whenever you publish content.

---

## 4. Sanity

[Sanity](https://www.sanity.io) is a flexible headless CMS with a real-time collaborative editing interface (called Sanity Studio) that you can host yourself or on Sanity's cloud. It uses GROQ — a query language designed for JSON — which is expressive and easy to learn.

### 1. Create a Sanity project

```bash
npm create sanity@latest
```

Follow the prompts. This scaffolds a Sanity Studio project and creates a project in your Sanity account. Note your **Project ID** and **Dataset** name (usually `production`).

Add them to `.env`:

```
SANITY_PROJECT_ID=your_project_id
SANITY_DATASET=production
```

### 2. Install the Sanity client

In your Meridian project (not the Studio project):

```bash
npm install @sanity/client
```

### 3. Create a client helper

It's cleaner to define the client once and import it where needed. Create a small helper file:

```typescript
// src/lib/sanity.ts
import { createClient } from '@sanity/client';

export const sanityClient = createClient({
  projectId: import.meta.env.SANITY_PROJECT_ID,
  dataset: import.meta.env.SANITY_DATASET,
  useCdn: true,       // serve cached responses from Sanity's CDN
  apiVersion: '2024-01-01',  // use a stable API version date
});
```

### 4. Fetch data with GROQ in Astro

```astro
---
// src/pages/case-studies/index.astro
import { sanityClient } from '../../lib/sanity';

const caseStudies = await sanityClient.fetch(`
  *[_type == "caseStudy"] | order(_createdAt desc) {
    title,
    "slug": slug.current,
    summary,
    coverImage,
    client
  }
`);
---

<section>
  <h2>Case Studies</h2>
  <div class="grid">
    {caseStudies.map((study) => (
      <article>
        <h3><a href={`/case-studies/${study.slug}`}>{study.title}</a></h3>
        <p>{study.summary}</p>
      </article>
    ))}
  </div>
</section>
```

GROQ syntax: `*[_type == "caseStudy"]` means "all documents of this type". The `{ title, "slug": slug.current }` block is a projection — you get back only the fields you ask for.

### 5. Optimized images with the URL builder

Sanity stores images as references, not URLs. The `@sanity/image-url` package turns them into real URLs with on-the-fly resize and format options:

```bash
npm install @sanity/image-url
```

```astro
---
import imageUrlBuilder from '@sanity/image-url';
import { sanityClient } from '../../lib/sanity';

const builder = imageUrlBuilder(sanityClient);

// Inside your map:
const imageUrl = builder.image(study.coverImage).width(800).format('webp').url();
---

<img src={imageUrl} alt={study.title} width="800" loading="lazy" />
```

This avoids serving unoptimized full-resolution images and lets you generate srcsets if needed.

---

## 5. Notion

Notion works surprisingly well as a lightweight CMS for non-technical teams. Your editor writes in a familiar Notion interface, and Astro reads from the Notion API at build time. No login, no complex setup — just share a database with your integration token and you're done.

**Honest caveat first:** The Notion API is meaningfully slower than Contentful or Sanity (~200–500ms per request vs ~50ms). For a static Astro site this is fine — the slowness only affects build time, not the visitor's experience. But it's worth knowing if you're planning to run Notion as a runtime data source.

### 1. Create a Notion integration

1. Go to [notion.so/my-integrations](https://www.notion.so/my-integrations) and click **New integration**.
2. Give it a name (e.g. "Meridian Site"), select your workspace, and save.
3. Copy the **Internal Integration Token** — this is your `NOTION_TOKEN`.

### 2. Share a database with your integration

Open the Notion database you want to use (e.g. a table of team members). Click **Share** → **Invite** → search for your integration name → click **Invite**.

Copy the **database ID** from the URL. It's the long alphanumeric string between the last `/` and the `?`:

```
https://notion.so/yourworkspace/a1b2c3d4e5f6...?v=...
                                ^^^^^^^^^^^^^^^^ this part
```

Add both to `.env`:

```
NOTION_TOKEN=secret_xxxxxxxxxxxxxxxxxxxx
NOTION_DATABASE_ID=a1b2c3d4e5f6...
```

### 3. Install the Notion SDK

```bash
npm install @notionhq/client
```

### 4. Fetch data in Astro

```astro
---
// src/components/Team.astro
import { Client } from '@notionhq/client';

const notion = new Client({ auth: import.meta.env.NOTION_TOKEN });

const response = await notion.databases.query({
  database_id: import.meta.env.NOTION_DATABASE_ID,
  filter: {
    property: 'Published',
    checkbox: { equals: true },
  },
  sorts: [{ property: 'Name', direction: 'ascending' }],
});

// Notion property names match the column names in your database exactly
const members = response.results.map((page: any) => ({
  name:  page.properties.Name?.title[0]?.plain_text   ?? '',
  role:  page.properties.Role?.rich_text[0]?.plain_text ?? '',
  bio:   page.properties.Bio?.rich_text[0]?.plain_text  ?? '',
}));
---

<section>
  <h2>Team</h2>
  <div class="team-grid">
    {members.map((member) => (
      <div class="team-card">
        <strong>{member.name}</strong>
        <span>{member.role}</span>
        <p>{member.bio}</p>
      </div>
    ))}
  </div>
</section>
```

The shape of `page.properties` mirrors your Notion database columns exactly. If you rename a column in Notion, update the property key in your code to match.

### When Notion makes sense

Notion is a good fit when:
- Content editors are non-technical and already live in Notion
- You're building an internal tool or low-traffic marketing page
- Content changes infrequently and build-time fetching is fine

It's a poor fit for high-volume content, complex relational data, or anything that needs runtime fetching with low latency.

---

## 6. Local Markdown and MDX (no CMS)

If you're a solo founder writing your own content, you might not need a CMS at all. Astro has excellent built-in support for Markdown and MDX files through a feature called **Content Collections**. Your posts live as `.md` files in `src/content/`, and Astro gives you a typed, queryable API to read them at build time.

This is the zero-dependency option. No API keys, no external services, no monthly fees. Just files.

### 1. Define a collection schema

Create a config file that tells Astro what fields your Markdown frontmatter should have. Astro will validate every file against this schema at build time and give you TypeScript types for free.

```typescript
// src/content/config.ts
import { defineCollection, z } from 'astro:content';

const blog = defineCollection({
  type: 'content',
  schema: z.object({
    title:       z.string(),
    description: z.string(),
    pubDate:     z.date(),
    draft:       z.boolean().optional().default(false),
    tags:        z.array(z.string()).optional().default([]),
  }),
});

export const collections = { blog };
```

### 2. Write content in Markdown

```markdown
---
title: "How I built a SaaS landing page in an afternoon"
description: "A walkthrough of using Meridian to go from zero to deployed."
pubDate: 2025-06-01
draft: false
tags: ["astro", "saas", "tutorial"]
---

Here's the content of the post in regular Markdown...
```

Save this file at `src/content/blog/my-first-post.md`. The filename becomes the slug.

### 3. Build a blog index page

```astro
---
// src/pages/blog/index.astro
import { getCollection } from 'astro:content';

// getCollection filters out drafts automatically with the second argument
const posts = await getCollection('blog', ({ data }) => !data.draft);

// Sort newest first
posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
---

<section>
  <h1>Blog</h1>
  <ul>
    {posts.map((post) => (
      <li>
        <a href={`/blog/${post.slug}`}>
          <strong>{post.data.title}</strong>
        </a>
        <time datetime={post.data.pubDate.toISOString()}>
          {post.data.pubDate.toLocaleDateString('en-US', {
            year: 'numeric', month: 'long', day: 'numeric'
          })}
        </time>
        <p>{post.data.description}</p>
      </li>
    ))}
  </ul>
</section>
```

### 4. Build an individual post page

```astro
---
// src/pages/blog/[slug].astro
import { getCollection } from 'astro:content';

export async function getStaticPaths() {
  const posts = await getCollection('blog', ({ data }) => !data.draft);
  return posts.map((post) => ({
    params: { slug: post.slug },
    props:  { post },
  }));
}

const { post } = Astro.props;
const { Content } = await post.render();
---

<article>
  <h1>{post.data.title}</h1>
  <Content />
</article>
```

### MDX for interactive components

If you want to embed Astro or React components inside your posts, use `.mdx` files instead of `.md`. Install the MDX integration:

```bash
npx astro add mdx
```

That's the only change needed. MDX files work exactly like Markdown files with the Content Collections API, except you can `import` and use components inside them.

### When local Markdown is the right call

- You write all the content yourself
- Content lives in your git repo (version control, pull request reviews, rollback)
- You want zero external dependencies
- You're comfortable with a text editor

The downside: no visual editor, no non-technical contributors. If you ever need to bring on a content editor, you can migrate posts to any CMS later — the frontmatter schema maps cleanly to content model fields in Contentful, Sanity, or any other platform.

---

## Using blocks with your CMS

Three of the Meridian blocks — `BlogGrid`, `TestimonialCarousel`, and `FAQAccordion` — are designed to accept live data from any CMS via props. The default content in each block is static placeholder data, but swapping in real CMS data is a single step: fetch your data in the Astro frontmatter and pass it as the `posts`, `testimonials`, or `faqs` prop.

This means you get the full benefit of the block's design, animations, and responsive layout with zero re-work.

### Example: BlogGrid with Contentful

Suppose you have a `blogPost` content type in Contentful with fields: `title`, `slug`, `excerpt`, `category`, `author` (reference), and `publishedAt`.

```astro
---
// src/pages/index.astro (or wherever you use the block)
import contentful from 'contentful';
import BlogGrid from '../blocks/BlogGrid.astro';

const client = contentful.createClient({
  space:       import.meta.env.CONTENTFUL_SPACE_ID,
  accessToken: import.meta.env.CONTENTFUL_ACCESS_TOKEN,
});

const response = await client.getEntries({
  content_type: 'blogPost',
  order:        ['-fields.publishedAt'],
  limit:        6,
});

// Reshape Contentful's response to match BlogGrid's prop interface
const posts = response.items.map((item) => {
  const f          = item.fields as any;
  const authorName = f.author?.fields?.name ?? 'Unknown';
  const initials   = authorName
    .split(' ')
    .map((n: string) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return {
    category:       String(f.category ?? 'Article'),
    title:          String(f.title),
    excerpt:        String(f.excerpt),
    slug:           String(f.slug),
    authorName,
    authorInitials: initials,
    date:           String(f.publishedAt),
    readTime:       `${Math.ceil(String(f.body ?? '').split(' ').length / 200)} min read`,
  };
});
---

<BlogGrid posts={posts} viewAllHref="/blog" />
```

The same pattern applies to every other CMS. Fetch your data, reshape it to match the block's prop interface, pass it in. The block doesn't know or care where the data came from.

### Example: FAQAccordion with Sanity

```astro
---
import { sanityClient } from '../lib/sanity';
import FAQAccordion from '../blocks/FAQAccordion.astro';

const rawFaqs = await sanityClient.fetch(`
  *[_type == "faq"] | order(order asc) {
    question,
    answer,
    category
  }
`);
---

<FAQAccordion faqs={rawFaqs} />
```

Your Sanity schema just needs `question` (string), `answer` (string), and `category` (string) fields. The category filter pills generate automatically from the unique category values in your data.

### Example: TestimonialCarousel with Notion

```astro
---
import { Client } from '@notionhq/client';
import TestimonialCarousel from '../blocks/TestimonialCarousel.astro';

const notion = new Client({ auth: import.meta.env.NOTION_TOKEN });

const response = await notion.databases.query({
  database_id: import.meta.env.NOTION_DATABASE_ID,
  filter: { property: 'Published', checkbox: { equals: true } },
});

const testimonials = response.results.map((page: any) => {
  const name = page.properties.Name?.title[0]?.plain_text ?? '';
  return {
    quote:    page.properties.Quote?.rich_text[0]?.plain_text    ?? '',
    name,
    role:     page.properties.Role?.rich_text[0]?.plain_text     ?? '',
    company:  page.properties.Company?.rich_text[0]?.plain_text  ?? '',
    initials: name.split(' ').map((n: string) => n[0]).join('').slice(0, 2),
  };
});
---

<TestimonialCarousel testimonials={testimonials} interval={6000} />
```

The key principle in every case: Meridian blocks are just Astro components that accept a typed prop array. The data source is entirely up to you.

---

## Need help with your integration?

**Pro license holders** are welcome to email [jordandlove117@gmail.com](mailto:jordandlove117@gmail.com) with integration questions. Include a brief description of your stack (which CMS, what data you're trying to pull) and we'll point you in the right direction — usually within one business day.

Community support for Starter license holders is available via [GitHub Issues](https://github.com/jordandalove/meridian-theme/issues).
