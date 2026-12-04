# NURYS STUDIOS — handoff notes (for any developer or AI assistant)

Site: https://nurys-studios.vercel.app/ — repo: github.com/ProdbyUssef777/nurys-studios (branch `main`).
Every push to `main` auto-deploys on Vercel (about 1 minute). Check the deployment is "Ready".

## Stack
Next.js 14 (App Router) + TypeScript + Tailwind. Fonts: Syne (display), Inter (body), self-hosted via @fontsource.

## Where things live
- `data/releases.ts` — all releases. Add one object (newest first): slug, title, artist ("A ft. B"), year, type (single/ep/album/production), credits, optional `tracks`, cover (`/img/releases/<slug>.jpg`, square 1200px), `publishAt` (hidden until that date), `links.spotify`. `draft: true` hides it.
- `data/artists.ts` — the collective (photos in `public/img/artists/`).
- `data/visuals.ts`, `data/journal.ts`, `data/site.ts` (email, Instagram, nav).
- `app/` — pages. `components/` — UI. Colors are CSS variables in `app/globals.css`; dark and light themes.
- Home "latest drops" = the two newest visible releases.
- Forms (`/contact`, `/join`, newsletter) open the visitor's email app (mailto) — there is no backend.

## Rules the owner (Ussef777) cares about
- Keep the dark, minimal identity. No grayscale filter on photos. Do not remove content.
- Never invent credits, links or facts — ask the owner.
- Owner is not technical and writes Darija/French/English: give short, exact steps.
- Always run `npm run build` before pushing; keep the site working on phones (check 390px width).

## Typical update
1. Edit the data file and add images to `public/img/...`
2. `npm run build`
3. `git add . && git commit -m "message" && git push`
