# Dong He — Bilingual Academic Homepage

A warm, minimal academic homepage for **Dong He / 何栋**, built with Astro 7, TypeScript, content collections, and hand-written CSS. The site is fully bilingual (English / Simplified Chinese), statically generated, and designed for GitHub Pages.

> **Preview build.** All names, papers, projects, and contact details currently in the repository are sample data. See [CONTENT_TODO.md](CONTENT_TODO.md) before publishing. The site sets `noindex` and `robots.txt` disallow while `site.isSample` is `true`.

---

## Stack

| Layer | Technology |
|---|---|
| Framework | Astro 7 (static output) |
| Language | TypeScript 6, strict |
| Styling | CSS custom properties + scoped Astro styles |
| Content | Astro Content Collections (Markdown + YAML) |
| Math | `unified()` + `remark-math` + `rehype-katex` |
| Code highlighting | Shiki (dual light/dark themes) |
| Fonts | Fontsource variable Inter + Newsreader; system Chinese stack |
| Deployment | GitHub Actions → GitHub Pages |

No client framework, no Tailwind, no backend, no database, no runtime API calls.

## Requirements

- Node.js **>= 22.23.4** (Node 24 recommended; see `.nvmrc`)
- pnpm **10**
- Google Chrome/Chromium only if you want to regenerate the sample OG images

## Quick start

```bash
pnpm install
pnpm dev          # http://localhost:4321
```

Production checks:

```bash
pnpm check        # astro check: types + content schemas
pnpm check:content # translation parity, placeholders, metadata consistency
pnpm build        # static build into dist/
pnpm verify       # content checks + internal link/asset audit of dist/
pnpm preview      # serve dist/ locally
```

## Scripts

| Script | Purpose |
|---|---|
| `pnpm dev` | Development server |
| `pnpm build` | `astro check` + production build |
| `pnpm check` | Type and content-schema diagnostics |
| `pnpm check:content` | Cross-language parity and placeholder audit |
| `pnpm verify` | Content audit + internal link/asset verification of `dist/` |
| `pnpm preview` | Preview the production build |
| `pnpm assets` | Regenerate OG images (requires Chrome) |
| `pnpm format` | Prettier formatting |

## Homepage

The homepage is intentionally a single banner rather than a full biography. It contains:

- a signature mark in the top-left corner; the navigation and language/theme controls sit in the top-right corner;
- a portrait on the left, with the name, role, biography, Email, GitHub, Google Scholar, and ORCID on the right;
- three recent news rows inside the banner, with a link to the full News page.

Selected publications, projects, writing, and education live on their own routes. The Research page and research-interest lists are intentionally not part of this version.

## Project structure

```text
src/
├── components/
│   ├── content/      # Banner, news, publication/project/blog cards
│   ├── nav/          # Header, footer, language switch, theme toggle
│   ├── blog/         # Table of contents
│   └── ui/           # Section, heading, breadcrumb, empty state, icons…
├── content/
│   ├── blog/{en,zh}/        # Markdown posts, linked by translationKey
│   ├── projects/{en,zh}/    # Markdown project entries (cards link to GitHub)
│   └── publications/        # One YAML record per paper (optional bilingual summary)
├── data/             # Profile, news, education
├── i18n/ui.ts        # Typed EN/ZH UI dictionary
├── layouts/          # Base, page, article layouts
├── lib/              # i18n, base-path, date, reading time, content helpers
├── pages/[lang]/     # One route tree for both languages
├── scripts/          # Theme, menu, TOC, filters
└── styles/           # Tokens, base, prose, utilities, filters
scripts/
├── generate-assets.mjs
├── check-content.mjs
└── verify-dist.mjs
```

## Editing content

### Profile, news, education

Edit the TypeScript files in `src/data/`:

- `profile.ts` — name, role, affiliation, bio, links
- `news.ts` — news items shown in the homepage banner and on the News page
- `education.ts` — education timeline data

All prose fields use the `{ en, zh }` shape. Write the Chinese version independently; do not machine-translate the English text.

### Publications

Add one YAML file per paper in `src/content/publications/`. The schema is validated at build time.

```yaml
title: "Paper title"
authors:
  - name: Dong He
    me: true
  - name: Coauthor
venue: "arXiv preprint"
year: 2026
type: preprint          # conference | journal | preprint
status: preprint        # published | accepted | under-review | preprint
summary:
  en: "English summary."
  zh: "中文摘要。"
keywords: [retrieval, embeddings]
showSummary: false     # set true to show the summary
# cover: "/images/publications/my-paper.svg"  # optional left thumbnail
# coverAlt: "Short description of the thumbnail."
links:
  paper: "https://doi.org/..."
  code: "https://github.com/..."
```

Every publication is text-only by default: title, authors, venue/year/status, Paper/Code links, and keywords. Set `cover` / `coverAlt` to add a 200×150 thumbnail on the left. Summaries are hidden by default; set `showSummary: true` to display one. The publications page has no intro paragraph. Use `me: true` to highlight the owner in the author list. Local links are prefixed with the deployment base path automatically.

### Projects

Add matching files in `src/content/projects/en/` and `src/content/projects/zh/` with the same `translationKey`.

```yaml
---
title: "Project title"
description: "One or two sentences."
category: research      # research | open-source | course | competition
tags: ["PyTorch", "CLIP"]
translationKey: my-project
featured: true
order: 1
date: 2026-10-01
url: "https://project.example.com/..."  # optional primary project page
github: "https://github.com/..."        # optional repository link
---
```

“Project details” points to `url`, then `demo`, then `github`. The GitHub icon appears only when `github` is set, so projects hosted elsewhere can still use the same card without a repository link. There is no project detail route. A Markdown body is optional and is not rendered.

### Blog posts

Add `src/content/blog/en/<slug>.md` and `src/content/blog/zh/<slug>.md` with the same `translationKey`.

```yaml
---
title: "Post title"
description: "Short excerpt, 1–2 sentences."
date: 2026-11-20
category: research-notes   # paper-reading | research-notes | tutorials | experiments | thoughts
tags: ["retrieval", "embeddings"]
translationKey: my-post
draft: false
math: true                 # set true if the post uses $...$ or $$...$$
---
```

If a translation is missing, the language switch goes to that language's blog listing and the article shows a small “available in English only” notice. Full frontmatter and Markdown syntax reference: [BLOG_GUIDE.md](BLOG_GUIDE.md).

### UI strings

All interface text lives in `src/i18n/ui.ts`. The dictionary is typed so that the Chinese object must contain every English key. Add a key to both objects; `astro check` fails if a translation is missing.

### Images and files

- Avatar: `public/portrait.jpg` (used in the banner; a square source is cropped to 4:5 on desktop and 1:1 on mobile).
- Inline blog images: place them under `public/images/blog/` and reference them as `/images/blog/...`.
- OG images: `public/og/default-en.png`, `public/og/default-zh.png`.
- Favicon: `public/favicon.svg`.

## Bilingual behavior

- `/` uses the saved `localStorage.lang` if present; otherwise it redirects to `/en/`. English is the default.
- Language switch preserves the current page when a translation exists. It stores the choice in `localStorage`.
- Static pages share one implementation under `src/pages/[lang]/`; there are no duplicated `en/` and `zh/` page folders.
- `hreflang` alternates are emitted only when a counterpart exists; `x-default` points to English.
- Paper titles, venue names, and technical terms stay in their original form where appropriate.

## Deployment

### GitHub Pages (user site, recommended)

1. Create a repository named `justeHe.github.io`.
2. Push this project to the `main` branch.
3. In **Settings → Pages**, set **Source** to **GitHub Actions**.
4. The workflow at `.github/workflows/deploy.yml` builds and deploys on every push to `main`.

With the user-site repository, the defaults in `astro.config.mjs` are correct: `site = https://justehe.github.io`, `base = /`.

### Project repository (sub-path)

If the site lives at `https://<user>.github.io/<repo>/`, build with:

```bash
SITE_URL=https://justehe.github.io BASE_PATH=/<repo>/ pnpm build
```

The config, all links, Markdown links, RSS, and sitemap respect the base path. `pnpm verify` can be run with `BASE_PATH=/<repo>/` after a sub-path build.

### Custom domain

Add the domain in GitHub Pages settings. Keep `base = /`. A `CNAME` file is not committed until the domain is final.

### Environment variables

| Variable | Default | Meaning |
|---|---|---|
| `SITE_URL` | `https://justehe.github.io` | Public origin, no trailing slash |
| `BASE_PATH` | `/` | Deployment sub-path, with trailing slash |

## Launch checklist

- [ ] Replace every sample field listed in [CONTENT_TODO.md](CONTENT_TODO.md).
- [ ] Replace the sample OG images (or keep the provided layout with real text).
- [ ] Set `isSample: false` in `src/data/site.ts` to remove `noindex` and the robots disallow.
- [ ] There is no visible sample banner; preview protection is handled by `noindex` and `robots.txt` until `isSample` is false.
- [ ] Run `pnpm check`, `pnpm build`, and `pnpm verify`.
- [ ] Check every page in English and Chinese, light and dark, at 375px / 768px / 1440px.
- [ ] Confirm paper links resolve, and external links point to the correct profiles.
- [ ] Confirm the GitHub Pages URL and (optional) custom domain.

## Regenerating sample assets

`pnpm assets` uses headless Chrome to render the OG SVGs. Set `CHROME_PATH` if Chrome is not in the default location:

```bash
CHROME_PATH="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" pnpm assets
```

The generated files are committed under `public/`. **This command overwrites the current OG images.** Do not run it after replacing them with your own images.

## Design notes

The visual system and component behavior are documented in [DESIGN_SPEC.md](DESIGN_SPEC.md). Notable choices:

- The homepage is a single banner with integrated news; the long-form sections are separate routes.
- The footer is a horizontal link band with Contact and Explore only; the brand block and copyright/colophon footnote have been removed.
- The secondary text token was darkened from `#77766F` to `#6B6A63` to meet WCAG AA at 12–13px.
- Chinese text uses the system font stack instead of a large webfont, keeping the first load fast.
- Dark mode only swaps design tokens; components do not carry duplicate styles.
- Filtering and search are progressive enhancements over server-rendered lists.

## License

Site content © Dong He. Code license to be chosen before publication.
