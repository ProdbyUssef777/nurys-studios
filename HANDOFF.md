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
