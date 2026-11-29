# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev            # Start development server (localhost:5173)
npm run build          # TypeScript check (tsc -b) + Vite production build
npm run lint           # Run ESLint
npm run lint:fix       # Auto-fix ESLint issues
npm run format         # Format with Prettier
npm run format:check   # Check formatting without writing
npm run setup          # Interactive setup script for new installations
npm run index-content  # Push all markdown content into Meilisearch
```

There is no test suite. `npm run build` is the type check.

The Husky pre-commit hook runs `lint-staged` (ESLint + Prettier on staged files).

## Architecture

React 19 + TypeScript + Vite site template for Philippine Local Government Units (LGUs). It uses React Router, Tailwind CSS v4 with the `@bettergov/kapwa` design system (imported in `src/index.css`), i18next, nuqs (URL query state), react-helmet-async (SEO), and a YAML + Markdown content system.

### Routing

`src/App.tsx` defines these routes:

- `/`: Home
- `/services`, `/services/:category`: service category listings
- `/government`, `/government/:category`: government category listings
- `/services/:category/:documentSlug`, `/government/:category/:documentSlug`: document viewer (`Document` with `categoryType`)
- `/search`: registered only when `VITE_MEILISEARCH_HOST` is set
- `/:documentSlug`, `/:lang/:documentSlug`: also render `Document`, but without `categoryType` or `category`, so they show "No document specified"

### Content System

Content lives under `content/`, in two parallel trees: `content/services/` and `content/government/`. Each tree works the same way:

1. **`src/data/services.yaml`** or **`src/data/government.yaml`** lists the top-level categories (`category`, `slug`, `icon`, `description`). `icon` must be a valid Lucide React icon name.
2. **`content/{services|government}/{category}/index.yaml`** lists the category's pages (`pages:` with `name`, `slug`, `description`). It can also set `title`, `description` and `layout: grid | list` (default `list`).
3. **`content/{services|government}/{category}/{page}.md`** holds the page content.

When you add a category, you must:

- Add an entry to `services.yaml` or `government.yaml`
- Create its `index.yaml`

`categoryIndexMap` in `src/data/yamlLoader.ts` is built automatically from every `content/**/index.yaml` and keyed by folder name. One map serves both services and government, so folder names must be unique across both trees. A duplicate logs a warning and is ignored.

**Nested categories:** if a page slug is also a key in `categoryIndexMap` (for example `legislative`, at `content/government/departments/legislative/index.yaml`), `Document` renders that index as a sub-listing instead of loading markdown.

**Markdown loading** (`src/lib/markdownLoader.ts`): files are loaded with a dynamic `import()` from `content/{dir}/{category}/{slug}.md?raw`. The title comes from the leading `# Heading`. The description (lede) is the first paragraph after it. A `---` rule right after the lede is stripped, and the rest becomes `body`.

**Companion JSON:** a page can have a JSON file with the same slug (for example `executive.md` + `executive.json`). `interpolate()` replaces `{UPPER_CASE}` tokens in the markdown. Resolution order: JSON value, then the `VITE_<KEY>` env var, then the token unchanged.

Markdown is rendered with react-markdown + remark-gfm. Custom element renderers are in `src/lib/markdownComponents.tsx`, and they are themed by `src/lib/typographyThemes.ts`.

### Search (optional)

Meilisearch is enabled by setting `VITE_MEILISEARCH_HOST` and `VITE_MEILISEARCH_SEARCH_KEY` (`src/lib/meilisearch.ts`, index name `content`). `scripts/index-content.mjs` builds the index and needs `MEILISEARCH_HOST` and `MEILISEARCH_ADMIN_KEY`, which are not `VITE_`-prefixed. It shares title, description and placeholder parsing with the site through `src/lib/markdownParse.ts`, which Node runs by stripping types (Node 22.18+). Keep that file free of Vite-only APIs and non-erasable TypeScript syntax. Re-run it after content changes. See `docs/meilisearch.md`.

### Internationalization

- i18next with `HttpBackend` loads `public/locales/{lang}/common.json`. Only `en` exists there.
- Detection order: `localStorage`, `navigator`, `htmlTag`. Fallback: `en`.
- `LanguageType` in `src/types/index.ts` lists the supported language codes.

### Environment Variables

See `env.example` (copy it to `.env.local`). `npm run setup` writes these values. `VITE_GOVERNMENT_NAME` is used for branding, and any `VITE_*` var can fill markdown placeholders.

### UI Components

Reusable primitives are in `src/components/ui/` (`Section`, `Container`, `Heading`, `Text`, `LinkCard`, `Badge`, `Notice`, `Breadcrumbs`, `SectionHeader`, `OnThisPage`, and others). Use them instead of raw HTML elements. `cn()` in `src/lib/utils.ts` merges Tailwind classes.

### Code Style

- Single quotes, 2-space indentation, trailing commas (ES5), semicolons, 80-char line width (enforced by Prettier)
- Arrow functions omit parens for single arguments

### Further Docs

`CONTENT-GUIDE.md` and `CONTENT-MANAGEMENT.md` cover content authoring. `DEPLOYMENT-GUIDE.md` covers deployment (Vercel; see also `vercel.json` and `terraform/`). `STARTER-KIT-README.md` covers setup and customization.
