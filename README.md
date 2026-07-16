# Japan Trip Planner 🍵

A matcha-themed, iOS-optimized PWA for a 19-day Japan trip (Sept 15 – Oct 3, 2026). Itinerary board, shared packing list, and Yen expense splitter — synced in real time across devices via Supabase, with full offline support via localStorage.

## Stack

- React 19 + TypeScript + Vite
- Tailwind CSS v4 (matcha color theme in [src/index.css](src/index.css))
- `@supabase/supabase-js` for realtime Postgres sync
- `vite-plugin-pwa` for the installable, offline-capable PWA
- Firebase Hosting for deployment

## Local development

```bash
npm install
npm run dev
```

The app works immediately with no setup — it falls back to bundled mock data and `localStorage` if Supabase isn't configured (see `src/lib/supabase.ts`).

## Connect Supabase (real-time multi-device sync)

1. Create a project at [supabase.com](https://supabase.com).
2. Open **SQL Editor** and run [supabase-schema.sql](supabase-schema.sql) — creates `itinerary_events`, `packing_list`, `expenses`, enables Row Level Security with open anon-key access, and adds the tables to the `supabase_realtime` publication.
3. Copy `.env.example` to `.env` and fill in your project's URL + anon key (Project Settings → API):
   ```bash
   cp .env.example .env
   ```
4. Restart `npm run dev`. The "Synced" badge on the Itinerary tab confirms the connection.

The anon key is meant to be public/client-side, but the RLS policies in the schema grant full read/write to anyone who has your URL + key — treat that pair like a shareable link for your travel group, not a secret to publish publicly.

## Deploy to Firebase Hosting

```bash
npm install -g firebase-tools   # if you don't have it
firebase login
firebase use --add              # pick/create a project, sets .firebaserc
npm run build
firebase deploy --only hosting
```

`firebase.json` is already configured: serves `dist/`, rewrites all routes to `index.html` (SPA), and disables caching on the service worker/manifest so PWA updates roll out immediately.

If you're building on CI or want the client env vars baked into the deployed build, set `VITE_SUPABASE_URL` / `VITE_SUPABASE_ANON_KEY` before `npm run build` (they're read at build time, same as local dev).

## Regenerating app icons

`scripts/icon-source.svg` is the master icon (matcha torii gate + cherry blossom). To regenerate the PNGs in `public/icons/`:

```bash
node scripts/generate-icons.mjs
```

## Add to Home Screen on iPhone

Open the deployed URL in Safari → Share → **Add to Home Screen**. The app launches full-screen with no browser chrome, a matcha status bar, pull-to-refresh disabled, and double-tap-to-zoom disabled — see the meta tags in [index.html](index.html) and the touch-action rules in [src/index.css](src/index.css).
