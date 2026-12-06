# site — rainyroot.com

The public writeups website, built with [Astro](https://astro.build). It reads the published
writeups from [`../writeups/published`](../writeups/published) and renders them as a static site,
deployed to GitHub Pages by [`.github/workflows/deploy.yml`](../.github/workflows/deploy.yml) and
served at **[rainyroot.com](https://rainyroot.com)**.

## Local development
```bash
cd site
npm install
npm run dev       # http://localhost:4321/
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

## Custom domain (rainyroot.com) — configured
The domain is set up via [`public/CNAME`](public/CNAME) and `astro.config.mjs` (`site: https://rainyroot.com`, `base: /`).
DNS at Cloudflare points the apex to GitHub Pages:
- `A` → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
- `AAAA` → `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`
- `CNAME` `www` → `rainyroot.github.io`

These GitHub Pages records must be **DNS only** in Cloudflare (grey cloud) so GitHub can issue the HTTPS certificate.
