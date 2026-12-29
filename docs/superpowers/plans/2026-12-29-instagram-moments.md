# Instagram Moments Implementation Plan

> Executed inline (the owner asked for the build straight away). Steps use checkbox syntax.

**Goal:** Show Altara's Instagram posts in a home page slider and on `/moments`, updating by themselves.

**Architecture:** A pure parser (`src/lib/instagram.ts`) reads Meta's media list. `src/lib/instagram-db.ts` copies
pictures to R2 and rows to D1, at most hourly, in the background of a page visit. Pages only read D1.

**Tech Stack:** Astro 7, Cloudflare Workers, D1, R2, `node --test`.

**Spec:** `docs/superpowers/specs/2026-12-29-instagram-moments-design.md`, plus: a slider of the same cards on the home page.

## Global Constraints
- Token only in the `INSTAGRAM_TOKEN` secret, sent in the `Authorization` header; never logged or rendered.
- No new third-party scripts; pages work without JavaScript. Prepared statements only.
- Existing pages keep their styling; new CSS goes in one commented block of `public/style.css`.
- No commit, deploy or push without the owner's yes.

## Review Focus
- Instagram down or token rejected: posts already stored stay; the admin shows the error.
- Empty or partial list from Meta: nothing is deleted.
- No posts yet: the home section is absent; `/moments` says photos are coming.
- A post with no caption; a video (cover picture); a picture link on an unexpected host (skipped).
- Two visits at once: only one sync runs.

## Tasks
- [ ] **1. Parser** — `tests/instagram.test.mjs` first, then `src/lib/instagram.ts`:
  `parseMedia(json: unknown): IgPost[]` (`{id, type, permalink, caption, imageSource, postedAt}`),
  `fetchAllMedia(token, fetcher = fetch): Promise<IgPost[]>` (follows `paging.next`, throws on any failed page).
  Run `node --test tests/`.
- [ ] **2. Storage** — `migrations/0006_instagram.sql`; `src/lib/instagram-db.ts`:
  `getVisibleMoments(limit)`, `listAdminMoments()`, `setMomentVisible(id, visible)`, `syncInstagram()`,
  `syncIfStale()`, `getSyncState()`.
- [ ] **3. Pages** — `src/components/MomentCard.astro`, `InstagramSlider.astro`, `src/pages/moments.astro`; home page,
  footer, sitemap, `script.js` slider line, `style.css` block.
- [ ] **4. Admin** — `/admin/instagram`: status, "Check now", hide/show; menu link.
- [ ] **5. Verify** — tests, `npm run check`, `npm run build`, local migration, look at `/` and `/moments`.
