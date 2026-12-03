---
title: "Building This Site: A Bilingual Academic Homepage"
description: "How this Astro site is built: static routes, typed content collections, a small design system, and a bilingual workflow that stays maintainable."
date: 2026-12-03
category: tutorials
tags: ["Astro", "TypeScript", "Design System", "Static Site", "i18n"]
translationKey: building-this-site
draft: false
math: false
---

This site began with a simple constraint: it should feel like a page from a journal, not a product landing page. That decision shaped almost everything else — the typography, the amount of JavaScript, and even the way content is stored.

## Start with the constraints

Most academic homepages carry too much. A visitor usually wants to know three things: who you are, what you work on, and where to read more. Everything else can live on its own route.

The site therefore keeps the homepage to a single banner, a short news list, and the footer. Publications, projects, writing, and experience are separate pages. This is not only a visual choice; it keeps each page small and gives every section a clear job.

### Static by default

The site is built with Astro and ships as static HTML. There is no React runtime, no client-side router, and no hydration. The only JavaScript is a handful of progressive enhancements: the theme switch, the mobile menu, filters, and search.

```bash
pnpm dev      # local development
pnpm build    # static output in dist/
pnpm verify   # content checks and internal links
```

A static build is a good fit here because nothing on the page depends on a user account or a live API. The browser downloads a document, some CSS, and two local fonts. That is enough.

## One route tree, two languages

English and Chinese are not two separate sites. They share a single `src/pages/[lang]/` route tree, a typed UI dictionary, and one set of components. Content collections hold the long-form material, with a `translationKey` connecting the two language versions.

This has a useful consequence: a layout change applies to both languages at once. It also means translation is a content task, not a second frontend.

## A small design system

The visual system is written in plain CSS. Colors, spacing, type sizes, and radii are custom properties. Dark mode swaps tokens rather than duplicating component styles. Serif display type is paired with a restrained sans-serif body face, and the only accent colors are a muted sage and a warm sand.

The publication list is a good example of keeping a component honest. It defaults to a text-only row. A cover is optional, and the abstract is hidden unless explicitly enabled. The layout does not invent a placeholder image just to fill a grid.

## Content lives in collections

Astro content collections give each content type a schema. Blog posts, projects, and publications are validated at build time, so a missing title or a mistyped status fails the build instead of becoming a broken page.

| Content | Location | Notes |
| --- | --- | --- |
| Blog | `src/content/blog/{en,zh}/` | Markdown, paired by `translationKey` |
| Projects | `src/content/projects/{en,zh}/` | Cards link directly to GitHub |
| Publications | `src/content/publications/` | One YAML file per paper |

The project cards now point straight to their repositories. There is no intermediate project detail page, which removes a route that would only repeat information already available on GitHub.

## What I would do differently

Two things are still worth watching. First, fonts are the largest part of the page weight; a subset or a more aggressive fallback strategy would be the next performance improvement. Second, the bilingual check is only as good as the content discipline behind it — a missing translation is a warning, not a hard failure.

> A small site is not a site with fewer features. It is a site where every feature has to justify the space it occupies.

The result is deliberately quiet: a static document, a small set of pages, and content that is easy to replace. That is the right foundation for an academic homepage that will keep changing.
