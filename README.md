# AI Generating Hub (`aigeneratinghub.com`)

Bilingual **English / Japanese** directory for generative AI tools.

## Quick start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) → redirects to `/en`.

| Locale | URL |
|--------|-----|
| English | `/en` |
| Japanese | `/ja` |

## What’s live (architecture phase)

- Locale routing + middleware (`/` → `/en`)
- Home, tools, categories, use cases, compare, articles/rankings shells, about, submit
- 12 seed tools with EN/JA summaries
- Taxonomy from research crawl (categories / use cases / tags / features)
- Language switcher keeps the current path

## Docs

See [ARCHITECTURE.md](./ARCHITECTURE.md) for IA, content model, competitor mapping, and roadmap.

## Data

- `src/data/seed.json` — bilingual taxonomy + featured tools
- `src/data/source-tools-index.json` — 564 tool slugs observed in research crawl (for expansion)

Research crawl (local, not shipped): `~/Downloads/ai-gallery-jp-crawl/`
