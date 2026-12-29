# ramongarciagomez.com

Minimal personal website built with [Astro](https://astro.build), Tailwind CSS, and MDX.

## Local development

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # production build to ./dist
```

## Adding a new post or project note

Create a `.mdx` (or `.md`) file in `src/content/posts/`:

```mdx
---
title: "What I built or learned"
date: 2026-12-28
description: "Optional short summary for SEO and RSS."
---

Write your note here...
```

It automatically appears on `/` under its year (`2026`) at `/2026/<slug>`.
