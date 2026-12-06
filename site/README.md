# site — rainyroot.dev

The public writeups website, built with [Astro](https://astro.build). It reads the published
writeups from [`../writeups/published`](../writeups/published) and renders them as a static site,
deployed to GitHub Pages by [`.github/workflows/deploy.yml`](../.github/workflows/deploy.yml).

## Local development
```bash
cd site
npm install
npm run dev       # http://localhost:4321/offsec-vault/
npm run build     # output in dist/
npm run preview   # preview the production build
```

## Adding a writeup
Just add a Markdown file to `../writeups/published/` with frontmatter:
```yaml
---
title: BoxName
platform: HackTheBox
os: Linux
difficulty: Easy        # Easy | Medium | Hard | Insane
status: published
tags: [htb, linux]
summary: One-line description shown on the home page.
---
```
Push to `main` and the site rebuilds and deploys automatically.

## Connecting the custom domain (rainyroot.dev)
When you own the domain:
1. In `astro.config.mjs` set `site: 'https://rainyroot.dev'` and `base: '/'`.
2. Add `site/public/CNAME` containing a single line: `rainyroot.dev`.
3. At your DNS registrar, point the apex to GitHub Pages:
   - `A` records → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - or a `CNAME` for `www` → `rainyroot.github.io`
4. In the repo: Settings → Pages → Custom domain → `rainyroot.dev` → enable "Enforce HTTPS".
