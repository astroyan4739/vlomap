# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

---

## Commands

```bash
npm run dev      # start dev server at localhost:3000
npm run build    # production build
npm run start    # serve production build
```

No test runner or linter is configured.

---

## Stack

| Layer | Version / Detail |
|-------|-----------------|
| Next.js | **16.2.3** — App Router, no Pages Router |
| React | 19.2.4 |
| TypeScript | Yes — files are `.tsx` / `.ts` |
| Tailwind | **v4** — uses `@import "tailwindcss"` in globals.css, not the v3 three-directive syntax |
| Styling | Tailwind v4 + CSS variables for theming |

---

## App Router conventions (Next.js 16)

**Route params are Promises.** Always `await params` in pages and route handlers:
```ts
// page
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
}

// route handler
export async function GET(request: NextRequest, { params }: { params: Promise<{ city: string }> }) {
  const { city } = await params
}
```

**Route handlers** live at `app/api/[name]/route.ts` and export named HTTP methods (`GET`, `POST`, etc.). They use standard Web `Request` / `Response` — not `req`/`res`. Read query params via `request.nextUrl.searchParams`.

**GET handlers are dynamic by default** (no automatic caching). Use `export const revalidate = N` or `fetch(..., { next: { revalidate: N } })` for ISR-style caching.

**Server Components are the default.** Add `'use client'` only for components that need browser APIs (localStorage, event handlers, hooks).

---

## Project architecture

VloMap is a travel discovery app: a Google Map + YouTube travel vlogs side by side. Three fixed cities: Taiwan, Japan, UK.

### Planned structure (in progress)
```
app/
  layout.tsx          # root layout — JetBrains Mono font, global styles
  page.tsx            # homepage — city selection cards
  taiwan/page.tsx     # city page
  japan/page.tsx
  uk/page.tsx
  bookmarks/page.tsx  # saved videos
  api/
    videos/route.ts   # GET /api/videos?city=taiwan — fetches + caches YouTube results
    channel/route.ts  # GET /api/channel?handle=... — fetches channel info + videos
components/
  MapEmbed.tsx        # Google Maps iframe, lazy-loaded
  VideoCard.tsx       # thumbnail, title, channel, views, date, bookmark icon
  VideoPanel.tsx      # fetches /api/videos, renders VideoCard list
  VideoModal.tsx      # YouTube embed modal, closes on Escape/backdrop
  FavoriteChannelsPanel.tsx
hooks/
  useBookmarks.ts     # localStorage key: vlomap_bookmarks
  useFavoriteChannels.ts  # localStorage key: vlomap_channels
```

### Data flow
- All YouTube API calls are **server-side only** (`app/api/` routes). The API key is never sent to the client.
- City video results are cached in-memory per city with a 2-hour TTL (module-level variable in the route file).
- Bookmarks and favorite channels are stored in `localStorage` — no backend, no auth.
- Content ranking: favorited-channel videos shown first, then general results sorted by view count descending.

### Environment variables
```
YOUTUBE_API_KEY=            # server-side only
NEXT_PUBLIC_GOOGLE_MAPS_KEY= # exposed to client (Maps embed)
```

Add to `.env.local` for local dev. Never commit this file.

### YouTube API quota
Default: 10,000 units/day. Target: stay under 8,000.
- `search.list` per city ≈ 100 units
- `channels.list` per handle lookup ≈ 1–3 units
- Cache per city for 2 hours to minimise calls.
