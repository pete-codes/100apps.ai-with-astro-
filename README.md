# Journal — Astro Blog

A minimal, grid-style blog and directory site powered entirely by markdown files. No CMS, no database.

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:4321](http://localhost:4321).

---

## Adding Content

### Directory Posts → `/posts/`

Create a new `.md` file (the filename becomes the URL slug):

```markdown
---
title: "My New Post Title"
date: "2026-03-10"
author: "Your Name"
excerpt: "A short summary shown on the grid card."
tags: ["tag1", "tag2"]
coverImage: "https://..."
promoted: false
---

Your post content here.

New paragraphs separated by blank lines.

## A Heading

More content. **Bold text** works too.
```

The post will appear at `/posts/my-new-post`.

### Blog Articles → `/blog-posts/`

Same frontmatter schema as posts above. Articles appear at `/blog/`.

### Pages (About, Uses, etc.) → `/pages/`

```markdown
---
title: "About"
navLabel: "About"
showInNav: true
---

## Hello

Page content here.
```

Set `showInNav: true` to add the page to the header navigation. Pages appear at `/pages/about`.

---

## Content Formatting

Markdown files support the full CommonMark spec, including:

- Headings (`##`, `###`, etc.)
- **Bold**, *italic*, `inline code`
- Tables, fenced code blocks, nested lists
- Images (local paths from `/public/` or full URLs)

Syntax highlighting uses Shiki with `github-light`/`github-dark` themes.

---

## Customising

| File | What it controls |
|------|-----------------|
| `src/styles/global.css` | Colours, fonts, CSS variables |
| `src/config.js` | Site metadata and newsletter settings |
| `src/layouts/BaseLayout.astro` | Header, footer, nav |
| `src/pages/index.astro` | Grid layout and card design |
| `src/content.config.ts` | Content collection schemas |

---

## Deploy to Cloudflare Pages

### Option A — Git (recommended)

1. Push the project to a GitHub or GitLab repo
2. Go to [Cloudflare Dashboard](https://dash.cloudflare.com) → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**
3. Select your repo, then set:
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
4. Click **Save and Deploy** — done. Every `git push` auto-deploys.

### Option B — Direct upload (Wrangler CLI)

```bash
npm install -g wrangler
npm run build
wrangler pages deploy dist --project-name astro-blog
```

### Option C — Drag and drop

```bash
npm run build
```

Then drag the `dist/` folder into the Cloudflare Pages dashboard upload zone.

---

A `wrangler.toml` is included so the Wrangler CLI picks up the project name and output directory automatically.
