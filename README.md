# Enze Long — Personal Website & Blog

Minimal academic personal website and blog for **Enze Long**, built with Astro, TypeScript (strict), KaTeX, and self-hosted variable fonts.

## Stack

- **Framework**: Astro (`src/content.config.ts` Content Layer API, `@astrojs/mdx`, `@astrojs/rss`, `@astrojs/sitemap`)
- **Typography**: Source Serif 4 (prose & headings), Inter (UI metadata), JetBrains Mono (code), with Noto Serif SC / Songti SC fallback for Chinese prose
- **Math & Code**: `remark-math` + `rehype-katex` + Shiki dual themes (`github-light` / `github-dark`)
- **Quality Tooling**: TypeScript strict (`astro check`), ESLint (`eslint-plugin-astro`), Prettier (`prettier-plugin-astro`), Vitest

## Commands

| Command             | Description                                                                    |
| ------------------- | ------------------------------------------------------------------------------ |
| `npm run dev`       | Start local dev server (`draft: true` entries are visible)                     |
| `npm run build`     | Build production static site into `dist/` (`draft: true` entries are excluded) |
| `npm run preview`   | Preview the production build locally                                           |
| `npm run typecheck` | Run `astro check`                                                              |
| `npm run test`      | Run unit tests in `src/lib/` via Vitest                                        |
| `npm run lint`      | Run ESLint and Prettier check                                                  |
| `npm run format`    | Format files with Prettier                                                     |
| `npm run verify`    | Run `lint`, `typecheck`, `test`, and `build`                                   |

## Writing a Post

Create a `.md` or `.mdx` file under `src/content/writing/` (see `src/content/writing/_template.md` for all fields):

```yaml
---
title: Your Post Title
description: One-sentence summary for lists, RSS, and OpenGraph.
date: 2026-11-27
updated: 2026-12-01 # optional
topics:
  - math # valid: ai | systems | investing | math
lang: en # en (default) | zh
draft: false
status: proof-sketch # optional: exploration | proof-sketch | verified
tags:
  - optional-tag
---
```

- **Language**: UI chrome is English; posts can be written in English (`lang: en`) or Chinese (`lang: zh`, rendered with `lang="zh-CN"` and a `中文` badge).
- **Math**: Inline math uses `$...$` and display math uses `$$...$$`.
- **Rigor status badges** (shown primarily on math posts):
  - `exploration`: Heuristic notes or conjecture exploration; not claimed as a rigorous proof.
  - `proof-sketch`: Main proof structure outlined; edge cases still under verification.
  - `verified`: Argument checked step-by-step from stated assumptions.

## Publishing a Project

Project entries live in `src/content/projects/*.md`. New entries start with `draft: true` and `visibility: private`. Flip `draft: false` to publish a project card on `/projects` (and set `featured: true` to highlight it on the home page). Leave `repo` omitted for private or coursework repositories.

## View Counter (GoatCounter)

Per-article and site-wide view counters use [GoatCounter](https://www.goatcounter.com/) (free for personal sites, cookieless, no banner required). Tracking and public counters stay disabled until a site code is configured.

1. Create a free account at `https://www.goatcounter.com/signup` and choose a site code (for example `enzelong`).
2. In your GoatCounter dashboard under **Settings &rarr; Site**, enable **"Allow adding visitor counts on your website"**.
3. Set `goatcounterCode: '<your-code>'` in `src/site.config.ts` and push to `main`.

## Deployment (GitHub Pages)

The `main` branch deploys automatically via `.github/workflows/deploy.yml` to `https://lavidal.github.io/`. The legacy Hexo blog remains archived on the `source` and `master` branches.

## Switching to a Custom Domain (e.g. `enzelong.com`)

1. **Purchase the domain** (e.g. `enzelong.com` or `enzelong.dev`) at a registrar such as Cloudflare Registrar or Porkbun.
2. **Add `public/CNAME`** containing only the bare domain on a single line:
   ```text
   enzelong.com
   ```
3. **Update the site URL in three places**:
   - `astro.config.mjs` (`site: 'https://enzelong.com'`)
   - `src/site.config.ts` (`url: 'https://enzelong.com'`)
   - `public/robots.txt` (`Sitemap: https://enzelong.com/sitemap-index.xml`)
4. **Configure DNS records at your registrar**:
   - Apex domain (`@`) `A` records:
     - `185.199.108.153`
     - `185.199.109.153`
     - `185.199.110.153`
     - `185.199.111.153`
   - Apex domain (`@`) `AAAA` records:
     - `2606:50c0:8000::153`
     - `2606:50c0:8001::153`
     - `2606:50c0:8002::153`
     - `2606:50c0:8003::153`
   - `www` subdomain `CNAME` record pointing to `lavidal.github.io`
5. **Attach the domain to GitHub Pages and verify ownership**:
   - Run `gh api -X PUT repos/lavidal/lavidal.github.io/pages -f cname=enzelong.com` (or set it in Repository Settings &rarr; Pages).
   - Enable **Enforce HTTPS** once the certificate provisions.
   - Verify the domain in your GitHub account **Settings &rarr; Pages** to prevent subdomain takeover.
