# shipfit-marketing

SEO + GEO marketing site for [ShipFit](https://app.shipfit.ai) — served at `shipfit.ai` via Cloudflare Pages.

**Scope:** landing pages at `/vs/*`, `/alternatives/*`, `/frameworks/*`, `/for/*`, `/glossary/*`, `/guides/*`. Everything else on `shipfit.ai` 301s to the existing app at `app.shipfit.ai` via `public/_redirects`.

**The product app itself (Vite SPA + FastAPI) lives in separate repos and is not touched by this project.**

See [blueprintAI-backend issue #89](https://github.com/xaviersapionic/blueprintAI-backend/issues/89) for the full plan.

## Stack

- [Astro](https://astro.build) 5 (SSG, zero JS by default)
- MDX content collections
- Tailwind CSS
- `@astrojs/sitemap` for `sitemap.xml`
- `astro-seo` + custom `Schema.astro` for meta + JSON-LD
- Deployed on [Cloudflare Pages](https://pages.cloudflare.com)

## Local dev

```bash
nvm use
npm install
npm run dev       # http://localhost:4321
npm run build     # outputs dist/
npm run preview   # serve dist/
npm run check     # typecheck + content schema validation
```

## Adding a page

Every page type = one MDX file in its collection:

| Page type | Location | URL |
|---|---|---|
| Comparison (ShipFit vs X) | `src/content/comparison/[slug].mdx` | `/vs/[slug]` |
| Alternatives | `src/content/comparison/[slug].mdx` (with `kind: alternatives`) | `/alternatives/[slug]` |
| Framework | `src/content/framework/[slug].mdx` | `/frameworks/[slug]` |
| Vertical / audience | `src/content/vertical/[slug].mdx` | `/for/[slug]` |
| Glossary | `src/content/glossary/[slug].mdx` | `/glossary/[slug]` |
| Guide | `src/content/guide/[slug].mdx` | `/guides/[slug]` |

Frontmatter schema is defined in `src/content/config.ts`. `npm run check` validates it.

## Routing at the edge

`public/_redirects` controls what Cloudflare Pages serves vs. 301s to `app.shipfit.ai`. See the file for the full routing table.

## Brand voice

Every page follows the ShipFit brand voice: veteran operator, brutally honest, framework-backed, decision-forcing. See `Docs/blueprint-brand-positioning.md` in the frontend repo.
