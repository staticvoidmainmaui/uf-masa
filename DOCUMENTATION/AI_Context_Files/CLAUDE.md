# MASA UF - Mexican American Student Association at UF

Student organization website for MASA at the University of Florida. Static site
built with Astro, styled with Tailwind CSS, deployed to Cloudflare Workers.

Production URL: https://masauf.org

## Tech Stack

- **Astro 5** - Static site generator (`astro.config.mjs:11` sets `output: 'static'`)
- **TypeScript** - Strict mode via `astro/tsconfigs/strict`
- **Tailwind CSS 4** - Integrated as Vite plugin (`astro.config.mjs:15`)
- **Cloudflare Workers** - Deployment target (`wrangler.jsonc`)
- **Sitemap** - Auto-generated via `@astrojs/sitemap`

## Commands

```
npm run dev        # Dev server at localhost:4321
npm run build      # Production build to ./dist/
npm run preview    # Preview production build locally
```

No test framework is configured yet.

## Project Structure

```
src/
  components/
    about/         # About page components (BoardCard, Mission)
    contact/       # Contact form
    events/        # Event display (EventCard, EventList)
    home/          # Homepage sections (Hero, FeaturedEvents, QuickLinks)
    layout/        # Header, Nav, Footer - shared across pages
    ui/            # Reusable primitives (Button, Card, SectionHeading)
  content/         # Static data as JSON (events.json, board.json)
  layouts/         # BaseLayout.astro - wraps all pages with SEO metadata
  middleware/      # Request middleware (auth scaffold, passthrough for now)
  pages/           # File-based routing (maps 1:1 to URL paths)
    events/
      [slug].astro # Dynamic route - generates page per event at build time
  styles/          # global.css with Tailwind @theme for brand tokens
  types/           # TypeScript interfaces (Event, BoardMember)
  utils/           # Data access functions (content.ts) and date helpers (dates.ts)
public/            # Static assets (images, fonts, favicons)
```

## Key Files

| File | Purpose |
|------|---------|
| `src/utils/content.ts` | All data access - getAllEvents, getUpcomingEvents, getFeaturedEvents, getEventBySlug, getBoardMembers |
| `src/utils/dates.ts` | Date formatting and comparison helpers |
| `src/types/event.ts` | `Event` interface - the schema for events.json entries |
| `src/types/board.ts` | `BoardMember` interface - the schema for board.json entries |
| `src/layouts/BaseLayout.astro` | Page wrapper with SEO/OG meta tags |
| `src/styles/global.css` | Brand color tokens (`masa-blue`, `masa-gold`, `masa-gray-*`) |
| `src/middleware/index.ts` | Auth middleware scaffold (passthrough, see comments for future plan) |

## Content Updates

Event and board data live in JSON files:
- `src/content/events.json` - Event listings (schema: `src/types/event.ts:1`)
- `src/content/board.json` - Board members (schema: `src/types/board.ts:1`)

Add entries to these files; no database needed. A D1 migration is planned
(`wrangler.jsonc:17`).

## Brand Colors

Defined in `src/styles/global.css:3-23` via Tailwind `@theme`:
- `masa-blue` (#003087) - primary
- `masa-gold` (#f2a900) - accent/CTA
- `masa-gray-{50-900}` - text and backgrounds

## Additional Documentation

Check these files for deeper context on specific topics:

| Document | When to check |
|----------|---------------|
| `.claude/docs/architectural_patterns.md` | Adding new pages, components, or data sources |
| `.claude/docs/development_phases.md` | Planning next steps, prioritizing work, understanding the roadmap |
