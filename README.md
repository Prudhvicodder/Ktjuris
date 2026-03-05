# KT Juris – Next.js SSR with Decoupled CMS

A refactored legal practice website built with **Next.js 14 (App Router)**, **React 18**, and a **flexible CMS structure** that decouples code, style, and content for easy maintenance and SEO.

## Architecture Overview

### 1. **Code** (Frontend & Backend)
- **Next.js App Router** – File-based routing with Server Components by default
- **Server-Side Rendering (SSR)** – All pages are pre-rendered for SEO
- **API routes** – Ready for `/api/contact` form handling (add your backend)
- **Components** – Reusable UI in `components/`, with `"use client"` only where needed (animations, state)

### 2. **Style** (Centralized)
- **Tailwind CSS** – Utility-first styling with custom theme in `tailwind.config.ts`
- **Design tokens** – `styles/theme/_tokens.scss` and `styles/globals.css`
- **Central tokens** – Primary (#B79E63), dark palette, fonts (Unbounded, Inter)
- **Derive new pages** – Use `.section-container`, `.font-heading`, `text-primary`, etc.

### 3. **Content** (Decoupled)
- **JSON-based CMS** – All content in `content/`:
  - `content/config/site.json` – Site meta, contact, social
  - `content/pages/*.json` – Page-specific content (home, etc.)
  - `content/services/*.json` – Practice area details
  - `content/blog/index.json` – Blog post metadata
  - `content/faq.json`, `content/testimonials.json` – Reusable content
- **Easy editing** – Change text, images, keywords without touching code
- **Extensible** – Swap `lib/cms/index.ts` for Sanity, Contentful, or Strapi

## SEO Features
- **Per-page metadata** – `generateMetadata` for unique titles, descriptions, keywords
- **Open Graph & Twitter cards** – Social sharing with correct images
- **Canonical URLs** – Each page declares its canonical URL
- **Structured data** – Ready for `generateStructuredData()` (Organization, Article) in `lib/seo.ts`

## Project Structure

```
ktjuris/
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Root layout, SEO defaults
│   ├── page.tsx           # Home (SSR)
│   ├── blog/
│   │   ├── page.tsx       # Blog listing
│   │   └── [slug]/page.tsx  # Blog post (SSG)
│   └── services/
│       ├── page.tsx       # Services listing
│       └── [slug]/page.tsx  # Service detail (SSG)
├── components/            # React components
├── content/               # CMS content (JSON)
│   ├── config/
│   ├── pages/
│   ├── services/
│   ├── blog/
│   ├── faq.json
│   └── testimonials.json
├── lib/
│   ├── cms/               # Content loading (swap for headless CMS)
│   └── seo.ts             # Metadata & structured data
├── styles/
│   ├── globals.css        # Tailwind + base styles
│   └── theme/             # Design tokens (SCSS)
└── tailwind.config.ts     # Theme colors, fonts
```

## Adding New Pages

1. **Create route** – Add `app/your-page/page.tsx`
2. **Add content** – Create `content/pages/your-page.json` (or use existing)
3. **Use central styles** – `section-container`, `font-heading`, `text-primary`, etc.
4. **Add SEO** – Call `generateSEOMetadata({ title, description, canonical })`

## Adding New Blog Posts

1. **Update** `content/blog/index.json` – Add `{ slug, title, author, date, image, excerpt, keywords }`
2. **Add content** – Create `content/blog/posts/[slug].json` (block-based) OR add to `BlogContentComponents.tsx` for complex layouts
3. **Re-build** – `npm run build` generates static pages

## Adding New Services

1. **Create** `content/services/your-service.json` – Follow the structure of existing service files
2. **Register** in `content/services/index.json` – Add `{ slug, source: "your-service.json" }`

## Running the Project

```bash
npm install
npm run dev    # Development (http://localhost:3000)
npm run build  # Production build
npm start      # Production server
```

## Environment Variables

- `NEXT_PUBLIC_SITE_URL` – Base URL for canonical links and OG (default: https://ktjuris.com)
