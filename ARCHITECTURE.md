# AI Generating Hub — Site Architecture (EN + JA)

Built from the `ai-gallery.jp` research crawl (**IA / taxonomy only**).  
**Content on this site is original bilingual copy** — we do not republish crawled article bodies.

## Positioning

- **Product**: Generative AI tools directory + comparison hub
- **Locales**: `en` (default), `ja`
- **Domain**: `aigeneratinghub.com`
- **Repo**: `/Users/zhixiangdeng/aigeneratinghub.com`

## Information architecture

```
/{locale}                      Home
/{locale}/tools                Tool directory
/{locale}/tools/[slug]         Tool detail
/{locale}/categories           Category index
/{locale}/categories/[slug]    Category listing
/{locale}/use-cases            Jobs-to-be-done index
/{locale}/use-cases/[slug]     Use-case listing
/{locale}/compare              Compare index
/{locale}/compare/[a]-vs-[b]   Compare detail
/{locale}/articles             Editorial guides (pipeline next)
/{locale}/rankings             Rankings shell
/{locale}/submit               Submit a tool
/{locale}/about                About
```

Middleware redirects `/` → `/en`.  
Language switcher keeps the current path (`/en/tools/chatgpt` ↔ `/ja/tools/chatgpt`).

## Mapping from research crawl

| Competitor pattern | Our route | Status |
|--------------------|-----------|--------|
| `/tools` + detail | `/[locale]/tools/*` | Live (12 seed tools) |
| `/tools/categories/*` | `/[locale]/categories/*` | Live (25 categories) |
| `/tools/use/*` | `/[locale]/use-cases/*` | Live (12 use cases) |
| `/tools/tags|features` | data model ready | Listing later |
| `/compare/*` | `/[locale]/compare/*` | Live (3 pairs) |
| `/articles/*` | `/[locale]/articles` | Shell |
| `/ranking/*` | `/[locale]/rankings` | Shell |
| GPTs / mini-tools / vendor microsites | out of v1 | Later |

## Content model

```ts
Tool {
  slug, name, vendor, website, pricing
  categories[], useCases[], tags?, features?
  summary: { en, ja }
}

TaxonomyItem { slug, name: { en, ja } }
```

Data lives in `src/data/seed.json` for the architecture phase.  
`src/data/source-tools-index.json` holds 564 observed tool slugs for expansion.  
Research crawl (local only): `~/Downloads/ai-gallery-jp-crawl/`

## Stack

- Next.js 15 App Router + TypeScript + Tailwind CSS v4
- Lightweight i18n dictionaries in `src/lib/i18n.ts`
- Locale segment routing: `src/app/[locale]/...`
- SEO helpers: `src/lib/seo.ts` (hreflang / alternates)

## Page template map (tool detail)

1. Hero: name, vendor, pricing, CTA
2. Summary (localized EN/JA)
3. Categories / use cases chips
4. **Next**: pricing table, FAQ, alternatives, related articles, updates

## Roadmap

1. Expand seed tools from `source-tools-index.json` with original EN/JA research
2. Articles MDX pipeline
3. Ranking algorithms / editorial lists
4. Search + filters (pricing, tags, features)
5. CMS (Sanity/Contentful) or Supabase
6. Full sitemap + per-page hreflang coverage
