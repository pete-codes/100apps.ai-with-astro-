# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start dev server at http://localhost:4321
npm run build    # Build for production (output: dist/)
npm run preview  # Preview the production build
```

No test or lint commands are configured.

## Architecture

Astro static site with three content sections, all powered by markdown files via Astro Content Collections (`src/content.config.ts`).

**Content directories (all under `src/content/`):**
- `src/content/posts/` — grid-style directory cards (home page)
- `src/content/blog-posts/` — list-style blog articles (`/blog/`)
- `src/content/pages/` — static pages like About, Now, Uses (`/pages/[slug]`)

**Content loading:** Uses Astro's built-in `glob` loader and Content Collections API. Collections are defined in `src/content.config.ts`. Markdown is rendered by Astro's standard remark/rehype pipeline, which supports all standard markdown including tables, fenced code blocks, nested lists, and images.

**Frontmatter schema for posts and blog-posts:**
```
---
title: "Post Title"
date: "2026-03-01"
author: "Author Name"
excerpt: "Short description"
tags: ["tag1", "tag2"]
coverImage: "https://..."
promoted: true
---
Body content here...
```

**Frontmatter schema for pages:**
```
---
title: "About"
navLabel: "About"
showInNav: true
---
Body content...
```

**Key files:**
- `src/config.js` — site metadata (`SITE`) and newsletter integration (`NEWSLETTER`)
- `src/layouts/BaseLayout.astro` — shared header/nav/footer; nav is driven by pages with `showInNav: true`
- `src/styles/global.css` — all CSS variables (colors, fonts, spacing)

**Markdown notes:** Full standard markdown is supported including tables, fenced code blocks, nested lists, and images. Syntax highlighting uses Shiki with `github-light`/`github-dark` themes (configured in `astro.config.mjs`). `coverImage` accepts either a full URL or a local path from `/public/` (e.g. `/images/cover.jpg`). Markdown images render as plain `<img>` tags — they work but don't go through Astro's image optimisation pipeline.

## Deployment

Configured for Cloudflare Pages. Build command: `npm run build`, output: `dist/`. A `wrangler.toml` is included for Wrangler CLI deploys.
