# NURYS STUDIOS — handoff notes (for any developer or AI assistant)

Site: https://nurys-studios.vercel.app/ — repo: github.com/ProdbyUssef777/nurys-studios (branch `main`).
Every push to `main` auto-deploys on Vercel (about 1 minute). Check the deployment is "Ready".

## Stack
Next.js 16 (App Router) + React 19 + TypeScript + Tailwind. Fonts: Syne (display), Inter (body), self-hosted via @fontsource.

## Where things live
- `/admin` — Supabase-backed CMS for public content, drafts and scheduling; the data files remain the baseline.
- `data/releases.ts` — baseline releases. Add one object (newest first): slug, title, artist ("A ft. B"), year, type (single/ep/album/production), credits, optional `tracks`, cover (`/img/releases/<slug>.jpg`, square 1200px), `publishAt` (hidden until that date), `links.spotify`. `draft: true` hides it.
- `data/artists.ts` — the collective (photos in `public/img/artists/`).
- `data/visuals.ts`, `data/journal.ts`, `data/site.ts` (email, Instagram, nav).
- `app/` — pages. `components/` — UI. Colors are CSS variables in `app/globals.css`; dark and light themes.
- Home "latest drops" = the two newest visible releases.
- Contact and demo forms retain mailto fallback; newsletter can use a webhook. Public demo inbox remains disabled unless explicitly configured. CMS uses Supabase with admin authorization and public visibility policies.

## Rules the owner (Ussef777) cares about
- Keep the dark, minimal identity. No grayscale filter on photos. Do not remove content.
- Never invent credits, links or facts — ask the owner.
- Owner is not technical and writes Darija/French/English: give short, exact steps.
- Always run `npm run build` before pushing; keep the site working on phones (check 390px width).

## Typical update
1. Edit the data file and add images to `public/img/...`
2. `npm run build`
3. `git add . && git commit -m "message" && git push`

## V3 phase 1
Public typography: Unbounded (large headlines), Space Grotesk (body), IBM Plex Mono (system labels). Existing admin fonts remain. Public-only search, browser-local favorites, mobile dock, app manifest. No service worker, offline cache or push notifications. Generate icons with `node scripts/nurys-pwa-icons.cjs` after npm install. Keep upcoming project dates private until approved. Test 390px, login and public pages before any push.

## V3 phase 2
TV draws from published Visuals (video/film with HTTPS URL) and released music YouTube links. Only recognized YouTube IDs can embed; click-to-load, no autoplay. Mag is the editorial view of Journal. Vault is public-only behind-the-scenes Journal content, not a private members area. Lyrics are optional approved release text in the existing CMS JSON, with no schema migration; publish through Admin > Music & releases. Search indexes lyrics by title and artist, not the full text. No invented lyrics, no private drafts, no new database tables. Keep the original Journal and Visuals routes. Test mobile at 390px and login before pushing.

## V3 phase 3
The /chaos microsite is a locally scoped dark project experience. It uses published release records and explicit releasedSlugs in data/chaos.ts. Only add confirmed public singles, announced date and pre-save URL; no fabricated release dates or tracklist. Video is click-to-load, only from the published SWAG UP YouTube link. Future transmissions placeholder reveals no count or titles. No new database tables or dependencies. Run production build and 390px tests before pushing.

## Media hotfix
Direct browser-to-Supabase signed uploads, maximum 20 MiB per image (configure global Storage and nurys-media bucket limits accordingly). Existing public bucket and admin policies retained. Inline artist, cover, gallery, journal, visuals and merch uploaders populate URLs automatically. No service key or admin session exposed; signed URLs scoped to a random object. Public images are accessible before publishing content. Standard upload, not resumable; large files need stable connections. Test original-quality upload, draft save, 390px and unauthorized signing before deployment.

## V3 phase 4 / website settings
Admin /admin/settings controls public accent and typography presets, homepage headline/subtitle/featured release/announcement, officially announced CHAOS singles/date/pre-save, events, Radio, desktop cursor and homepage video. Run nurys-v3-settings.sql in Supabase first (new isolated tables, admin-only draft/history and write RPC, public live row only). No existing content changes. Public settings cached up to 60 seconds and revalidated on publish. Draft preview is an illustrative hero sample, not a full-site preview. History records published versions and restore loads a draft only. The full EP remains upcoming; do not mark it released until owner confirms. Localhost/preview uses real DB; do not publish test settings. Existing Media Upload and Lyrics retained. Verify RLS and 390px/build before pushing.


## V3 phase 5 / Fan Pass
Run supabase/nurys-v3-fan.sql, then supabase/nurys-v3-fan-checks.sql (temporary test rows rolled back). Invitation-only: /admin/community issues random bearer codes shown once, stores only SHA-256 hashes and aliases, and revokes access. /fan-pass validates membership server-side on each request and reads only published text posts via scoped RPC; direct tables are admin-only via RLS. No public Supabase Auth signup changes, private media hosting, email delivery or push notifications. Optional in-app unread indicators only. Existing public Vault is unchanged. Do not share codes, screenshot them or place them in URLs. Posts saved as draft are hidden; editing a published post as draft unpublishes it. Latest 50 member posts / latest 100 admin records shown. Test two separate sessions, invalid and revoked codes, drafts, alerts and mobile at 390px before any deployment. Local and preview share production DB; use non-sensitive test data and revoke the test pass after testing.
