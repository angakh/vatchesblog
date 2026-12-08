# vatchechamlian.com

Personal blog on AI and emerging tech, built with [Astro](https://astro.build/) using the
[AstroPaper](https://github.com/satnaing/astro-paper) theme (MIT).

## Writing a post

Add a Markdown file to `src/content/posts/`. The file name becomes the URL (`my-post.md` is served at
`/my-post.html`). Front matter:

```yaml
---
title: "Post title"
pubDatetime: 2026-12-08
description: "One-sentence summary"
tags: ["Artificial Intelligence"]
heroImage: /assets/img/posts/20261208/banner.jpg
---
```

Put images in `public/assets/img/posts/<yyyymmdd>/`.

## Develop

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # type check + build + search index into dist/
```

Pushes to `main` deploy to GitHub Pages through `.github/workflows/pages.yml`.
