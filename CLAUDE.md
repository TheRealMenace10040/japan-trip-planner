# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev       # vite dev server
npm run build     # tsc -b (type-check) && vite build — build fails on type errors
npm run preview   # serve the production build locally
npm run lint      # oxlint
```

There is no test suite. `npm run build` is the primary correctness check (type errors block it).

To regenerate the app icons after editing `scripts/icon-source.svg`:
```bash
node scripts/generate-icons.mjs
```

## Architecture

This is a single-page PWA (no router) for planning a hardcoded 19-day Japan trip (Sep 15 – Oct 3, 2026), meant to be installed to an iPhone home screen and used by two travelers simultaneously.

**Data flow — one hook drives three tables.** [src/hooks/useSyncedTable.ts](src/hooks/useSyncedTable.ts) is a single generic hook parameterized by Supabase table name (`itinerary_events`, `packing_list`, `expenses`) instead of three near-duplicate hooks. Each call:
1. Hydrates from `localStorage` (or bundled mock data in [src/data/mockData.ts](src/data/mockData.ts)) synchronously on mount, so the UI is never empty/loading.
2. If `src/lib/supabase.ts` exports a non-null client (i.e. `VITE_SUPABASE_URL`/`VITE_SUPABASE_ANON_KEY` are set), fetches the table once and subscribes to a `postgres_changes` realtime channel (`INSERT`/`UPDATE`/`DELETE`), merging changes into local state.
3. Writes (`addRow`/`updateRow`/`deleteRow`) apply to local state immediately (optimistic) and fire the Supabase call in the background; failures are only logged, never rolled back or surfaced.
4. Every state change is mirrored to `localStorage` via [src/lib/storage.ts](src/lib/storage.ts), which is what makes the app fully usable offline.

`supabase` is `null` whenever env vars are absent — this is the deliberate "offline/demo mode" switch, not an error state. Don't add code that assumes `supabase` is non-null; always branch on it (see any of the hooks/components for the pattern).

**No Database-generated types.** The Supabase client isn't parameterized with a generated schema type, so `useSyncedTable`'s generic `T` is asserted against the client rather than inferred from it (see the `as never` cast in `updateRow`). If you add a table, keep its shape in `src/types.ts` in sync with `supabase-schema.sql` by hand.

**Trip dates are hardcoded**, not derived from any config: [src/data/dates.ts](src/data/dates.ts) generates the 19-day array from a literal `new Date(2026, 8, 15)` start. Changing the trip dates means editing that one file.

**Component tree**: `App.tsx` holds the three `useSyncedTable` instances and the active bottom-nav tab, and passes rows + CRUD callbacks down as props — there's no context/store. `ItineraryTab` → `DaySelector` (day picker) + `EventCard`/`EventForm` (list + edit bottom-sheet). `PackingExpensesTab` is a local sub-tab switcher wrapping `PackingList` and `ExpenseTracker`. `MapView` reuses `DaySelector` and lists that day's event locations as Apple Maps deep links (`maps.apple.com/?q=...` — no maps API/key involved).

**Traveler names** (for the expense split) are a separate, purely local preference via [src/hooks/useTravelers.ts](src/hooks/useTravelers.ts) (own `localStorage` key, not a Supabase table, not realtime-synced across devices).

**Styling**: Tailwind v4, configured CSS-first via `@theme` in [src/index.css](src/index.css) (no `tailwind.config.js`). The matcha color scale is `matcha-50`...`matcha-900` plus a `cream` background color — use these tokens rather than ad hoc hex values. Category badge colors (Food/Transit/Sightseeing/Lodging) are centralized in [src/lib/categories.ts](src/lib/categories.ts).

**iOS PWA behavior is split across two places**: `index.html` carries the meta tags Safari actually honors (`apple-mobile-web-app-capable`, locked viewport for no pinch/double-tap zoom, `apple-touch-icon`), while `vite.config.ts`'s `VitePWA(...)` block handles the web manifest and service worker (Workbox `NetworkFirst` caching for `*.supabase.co` requests). `src/index.css` disables pull-to-refresh (`overscroll-behavior-y: none`) and forces 16px form-field font size (prevents iOS auto-zoom on input focus).

**Decorative art is local SVG, not hotlinked images** — see `public/photos/*.svg` and `scripts/icon-source.svg`. This was deliberate so the PWA's visuals work offline and don't depend on an external image host. If adding more illustrative "photos," follow that pattern rather than linking to a CDN.

## Supabase / deployment

- `supabase-schema.sql` is the source of truth for the three tables' shapes, RLS policies, and the `supabase_realtime` publication — run it in the Supabase SQL editor when setting up a new project.
- RLS policies grant the anon key full read/write (no auth layer) — this is intentional for a small private trip group, not an oversight.
- Deployment target is Firebase Hosting (`firebase.json` + `.firebaserc`), serving the Vite `dist/` output with SPA rewrites.
