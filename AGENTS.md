<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Agatha Web — Project Quick Reference

Website for Agatha Retnosari, Bendahara DPC PDI Perjuangan Kota Surabaya.
All content in Bahasa Indonesia (locale: `id_ID`).

## Stack

- **Next.js 16.2.10** (App Router), **React 19.2.4**, **TypeScript 5** (strict)
- **Tailwind CSS v4** via `@tailwindcss/postcss` (NOT the classic `@tailwind` directives)
- **Framer Motion 12** for animations, **GSAP 3** available but barely used
- **ESLint 9** (`eslint.config.mjs`), no Prettier
- No tests, no CI/CD

## Commands

Run all from repo root:

```bash
npm run dev      # next dev (port 3000)
npm run build    # next build
npm run lint     # eslint
```

There is no `typecheck` script — TypeScript errors only surface in the editor / LSP or at build time.

## Architecture: Static JSON, No Database

**There is no database or API at runtime.** All content is pre-built static JSON:

```
sql/*.sql  →  scripts/extract-content.js  →  src/data/{posts,pages,categories,media}.json
```

- `scripts/extract-content.js` parses WordPress SQL dumps (wp_posts, wp_postmeta, wp_terms, etc.)
- Rewrites image URLs from `agatharetnosari.com/wp-content/uploads/` → `/images/`
- Outputs structured JSON to `src/data/`
- Run manually when source SQL changes — not part of the build pipeline

## Data Fetching Pattern

**Every page is `"use client"` with a direct JSON import.** There is zero server-side data fetching:

```tsx
import posts from "@/data/posts.json";
```

- No `fetch()`, no `getStaticProps`, no `generateStaticParams`
- No React Server Components — every page/file has `"use client"`
- The dynamic route `berita/[slug]/page.tsx` uses React 19 `use()` to unwrap `params` (it's a Promise in Next.js 16)
- Post slugs are matched client-side; missing slugs trigger `notFound()`

**Implication**: `npm run build` does NOT statically generate `/berita/[slug]` pages individually. The JSON is bundled client-side and routing happens in-browser.

## Tailwind CSS v4 Quirks

`globals.css` uses v4 syntax:

```css
@import "tailwindcss";
@theme inline { ... }
```

Not the old `@tailwind base/components/utilities` directives. Custom colors, fonts, and utilities are defined inside `@theme inline` in `globals.css`. The old `tailwind.config.ts` does not exist.

## Brand Design Tokens

```css
--color-brand-red:      #C62828   /* primary CTA */
--color-brand-dark-red: #8B0000   /* hover */
--color-brand-navy:     #1B1B2F   /* footer, mobile menu */
--color-brand-cream:    #FAF7F2   /* page background */
--color-brand-gold:     #D4A853   /* accent */
--color-brand-charcoal: #2D2D2D   /* body text */
```

Fonts: `Plus Jakarta Sans` (headings, `--font-heading`) + `Inter` (body, `--font-body`), loaded via `next/font/google`.

Pre-built CSS component classes: `.btn-primary`, `.btn-outline`, `.section-padding`, `.container-site`, `.card`, `.hero-gradient`, `.navy-gradient`. Reuse these — they encode the design system.

## Component Patterns

- **`AnimateIn`** (from `@/components/AnimateIn`) — scroll-triggered entrance wrapper using `whileInView`. Export also includes `AnimateStagger` and `AnimateItem` for staggered lists. Always `"use client"`.
- Direct `motion.div` from framer-motion for immediate (non-scroll) animations.
- All section components (`HeroSection`, `NewsGrid`, `Pillars`, `Timeline`, `CTASection`, `MediaTeaser`) are `"use client"` and self-contained.
- `layout.tsx` wraps all routes with `<Navbar />` and `<Footer />` — they appear on every page automatically.

## Route Map

| Path | File | Notes |
|------|------|-------|
| `/` | `page.tsx` | Homepage — composes 6 section components |
| `/tentang` | `tentang/page.tsx` | About page — static content |
| `/berita` | `berita/page.tsx` | News listing with category filter (client-side) |
| `/berita/[slug]` | `berita/[slug]/page.tsx` | Post detail — `use(params)` pattern |
| `/galeri` | `galeri/page.tsx` | Gallery |
| `/media-hub` | `media-hub/page.tsx` | Media hub |
| `/kontak` | `kontak/page.tsx` | Contact |

## Image Conventions

- Profile/main images: `public/images/profile-hero.jpeg`, `public/images/profile-about.jpeg`
- Post featured images: `public/images/{YEAR}/{MONTH}/{filename}.jpg`
- Pattern backgrounds: `public/images/pattern-bg.svg`
- Image references in JSON data use absolute paths starting with `/images/`

## What NOT to Do

- Don't add server-side data fetching — the project is intentionally client-side with static JSON
- Don't add `generateStaticParams` — it's not needed with the current `use(params)` pattern
- Don't migrate to Tailwind v3 syntax — the project is on v4
- Don't add a database — content comes from the SQL → JSON pipeline
- Don't use `next/image` for dynamic post images — the image paths come from JSON and aren't known at build time
