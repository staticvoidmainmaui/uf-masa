# MASA UF Website - Development Phases

## Current State

The site architecture is complete: 5 pages, 13 components, layouts, Tailwind
theming, file-based routing, SEO meta tags, and sitemap generation all work.
The main gaps are **content**, **assets**, **form backend**, and **deployment
automation**.

---

## Phase 1: Content & Assets (Foundation)

Get the site visually complete with real content before deploying.

- Replace placeholder board member data in `src/content/board.json`
- Add real member photos to `public/images/board/`
- Create OG default image (`public/images/og-default.jpg` — referenced in
  `BaseLayout.astro:15` but missing)
- Add event images (e.g. `cultural-night.jpg` referenced in `events.json:18`)
- Add MASA logo/branding assets to `public/images/`
- Review and finalize event descriptions in `src/content/events.json`

**Why first**: A site with placeholder names and no images isn't deployable.
This phase has zero technical risk.

---

## Phase 2: Initial Deployment & Hosting

Get the site live on Cloudflare with the real domain.

- Run `npm run build` and verify output
- Set up Cloudflare account and Workers project
- Run `wrangler deploy` for first deployment
- Configure DNS for masauf.org to point to Cloudflare
- Verify sitemap, OG tags, and favicon in production
- Set up GitHub repo (if not already) and connect for future CI/CD

**Why second**: Get something live early. The static site works as-is — no
backend needed yet.

---

## Phase 3: Contact Form Backend

Replace the `mailto:` form with a real submission handler.

- Choose approach: Cloudflare Workers function, Google Forms embed, or
  third-party service (Formspree, etc.)
- If Workers: switch `output` to `'server'` in `astro.config.mjs:11`, create
  an API route at `src/pages/api/contact.ts`
- Add form validation (client + server side)
- Add submission confirmation/error UI
- Set up email notifications for new submissions

**Current state**: `ContactForm.astro:5` uses `action="mailto:masa@ufl.edu"`
which opens the user's email client — doesn't work on most mobile browsers.

---

## Phase 4: CI/CD Pipeline

Automate deployments so content updates go live without manual steps.

- Create `.github/workflows/deploy.yml` for GitHub Actions
- Build on push to main, deploy via `wrangler`
- Add preview deployments for pull requests
- Consider branch protection rules

**Why here**: Once multiple people update content (board members, events), you
want pushes to main to auto-deploy.

---

## Phase 5: Photo Gallery / Media

Add visual content beyond event images.

- Create a gallery page (`src/pages/gallery.astro`)
- Decide on image hosting: local `public/images/` vs Cloudflare R2 vs
  external CDN
- Add image optimization (Astro's `<Image>` component or sharp)
- Organize photos by event/year

**Consideration**: If hosting many photos, Cloudflare R2 avoids bloating the
git repo.

---

## Phase 6: Calendar Integration

Let visitors see events in calendar format and export them.

- Option A: Embed Google Calendar (simplest — iframe + public calendar)
- Option B: Build a calendar view component with event data
- Add .ics download links to event detail pages
- Consider syncing `events.json` with Google Calendar API

**Depends on preference**: Embedding Google Calendar is fast; a custom
component looks better but requires more work.

---

## Phase 7: Documentation & Member Resources

Add downloadable documents and member-facing content.

- Constitution, bylaws PDFs in `public/docs/`
- Membership application info or link
- Meeting minutes or newsletter archive
- Link to GatorConnect or other UF systems

---

## Phase 8: Database Migration (D1)

Move from JSON files to Cloudflare D1 when content volume grows.

- Create D1 database via `wrangler d1 create masa-uf-db`
- Uncomment D1 config in `wrangler.jsonc:17-24`
- Create schema and seed from existing JSON data
- Update `src/utils/content.ts` to query D1 instead of importing JSON
- Switch `output` to `'server'` in `astro.config.mjs`

**When**: Only needed when JSON files become unwieldy or you want a CMS/admin
panel for non-developer board members to update content.

---

## Phase 9: Authentication & Admin Panel

Enable board members to manage content without editing code.

- Implement JWT auth in `src/middleware/index.ts` (scaffold exists)
- Set `JWT_SECRET` via `wrangler secret put`
- Build admin routes for CRUD on events and board members
- Protect admin routes via middleware

**When**: Only if non-technical board members need to update content directly.

---

## Optional / Lower Priority

- Newsletter signup (Mailchimp/Buttondown integration)
- Social media feed embeds (Instagram widget)
- Blog/news section
- Merchandise store link
- Testing framework setup (Vitest + Playwright)
- Internationalization (Spanish content)
