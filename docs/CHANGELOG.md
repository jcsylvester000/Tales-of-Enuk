# Changelog

## Batch 4 — Heroes (2026-12-11)

Checklist tasks: H-01 to H-07, A-05 (H-08 is the owner's review). Also: the Next.js dev badge is hidden (`devIndicators: false`, owner request).

- **Hero data** (`src/content/heroes.ts`): all seven heroes, spoiler-free (nothing past the moment each joins). Name, title, race and quote come from Codex II. Recruit chapter, Arts, Double Techs and Lv 90 stat anchors come from `Enuk_Mechanics_01_Levels_Abilities_Combos.xlsx`. Stats print as letter grades against the best hero (S >= 92 %, A >= 78 %, B >= 62 %, C >= 47 %, D >= 32 %). Late Arts and Ultimates are left out; Triple Techs show as "? ? ?".
- **Move reels** (A-05): a new `move-reel` kind in the import script combines each Art's character layer and effects layer from the game's Hero Moves packages (`data/battle/move_packages.json`), keeps every second frame (24 to 12 fps), scales to 220 px and packs an 8-column grid. One per hero: Sonic Blade, Temporal Prayer, Eclipse Unleashed, Obelisk Wallop, Trebuchet, Buster Shell, Stand By Me (2.7 MB total). The game's own `anim/special.png` sheets were not used: they are placeholders.
- **Character select** (`/heroes`, `HeroSelect`): seven portrait tiles (listbox, roving focus: arrows, Home/End, Enter opens the file, B flips, double-click opens), stacked and preloaded full-body art with a light-sweep wipe (AN-12) inside counter-rotating rings tinted with the hero's element, the pixel idle sprite, a hero file with chips, stepped stat bars (AN-13) and a typewriter bio (AN-14), a card flip to Signature Arts (AN-15), the selection mirrored to `#slug`, swipe to change hero on touch. Phones get a sideways-scrolling tile strip.
- **Hero pages** (`/heroes/[slug]`, 7 static pages, unknown slugs 404): splash with element-coloured ring and particles, status grades, quote sticker; a spread with the bio (drop cap), the pixel sprite, a Power Tip that restates an Art's real effect, the move reel (AN-16: plays once in view, then on click) and the Arts list; "Teams up with" Double Tech cards linking to partners plus locked Triples; previous/next hero. Each page has its own Open Graph image.
- `Typewriter` and `ArtsReel` components; `body { overflow-x: clip }` so decorations (crop marks) never cause sideways scrolling; spreads leave room in the trim for their crop marks.
- Tests: 31 pass, 5 skipped by design (keyboard select, hash links, all seven hero pages, 404, OG image). The 404 test failed once under the full parallel run and passed on two reruns; watch it.

### Measurements (headless Chrome, no GPU)

| Page              | Setup          | FPS  | Worst frame |
| ----------------- | -------------- | ---- | ----------- |
| /heroes idle      | 1440×900       | 55.5 | 33 ms       |
| /heroes hero swap | 1440×900       | 48.8 | 50 ms       |
| /heroes           | 390 px, CPU ×4 | 60.2 | 17 ms       |
| /heroes/vesper    | 390 px, CPU ×4 | 60.3 | 17 ms       |

## Batch 3 — Title gate and cover (2026-12-11)

Checklist tasks: G-01 to G-07, N-08, N-09 (G-08 is the owner's review).

- **Magazine renamed "Slyderverse Monthly"** (owner request, 05:27). Masthead, folio, page titles, Memory Card label and README updated; the masthead size was reduced slightly so the 11-letter name fits beside the issue box.
- **Title gate** (`TitleGate`, AN-04): first visit only, decided before first paint (`<html data-gate>`), so returning visitors never see it flash. Logo-free title art (`title_bg.png`, added to the manifest), breathing Methrill glow on the logo, three layers of snow, blinking "Press Start". Any key, click or tap continues; the screen powers off like an old TV. The page behind is inert while it is up.
- **Sound opt-in:** the gate's "Sound: OFF/ON" switch; nothing plays until the visitor turns it on. The start chime is synthesised in the browser (`src/lib/sound.ts`), because the game's SFX have no licence entry in ASSETS_AND_CREDITS.md yet.
- **Cover** (`Cover`): Neo-Luxor key art, masthead, issue box with cover price, "display until" date and barcode (N-08), scrimmed logo, tagline, Wishlist and trailer buttons, six cover lines that link to their sections, two starbursts, Methrill sparkles, and a hot-news marquee. One load sequence (art, masthead letters, logo flare, cover lines, buttons, starbursts) that waits while the gate is up.
- **Contents strip** (`ContentsStrip`): "In this issue" on parchment, with page numbers.
- **Fall-out subscription card** (`FalloutCard`, N-09, AN-41): drops from above on the first scroll of a visit and lands tilted bottom-right; closable; desktop only.
- Phones: the cover re-stacks (masthead, logo, buttons, cover lines, issue box); the folio badge is hidden under 560 px because it covered body text.
- Tests: 22 pass, 4 skipped by design (gate on first visit, key to continue, return visit skips it; sound asked first; cover and contents links; subscription card). Tests that are not about the gate mark it as seen (`tests/helpers.ts`).

### Measurements (headless Chrome, no GPU)

| Page                | Setup                 | FPS   | Worst frame |
| ------------------- | --------------------- | ----- | ----------- |
| Title gate          | 390 px, CPU ×4 slower | 60.1  | 33.3 ms     |
| Cover load sequence | 390 px, CPU ×4 slower | 60.3  | 16.8 ms     |
| Title gate          | 1440×900, normal CPU  | 43–47 | 50 ms       |
| Cover load sequence | 1440×900, normal CPU  | 42.5  | 50 ms       |

The desktop figures are well below target. In this environment every frame is painted in software, and turning off single effects (CRT, snow, background drift, logo glow) changed the result only within run-to-run noise, so the cost looks like full-screen fill rather than one effect. **Re-measure on real hardware in QA-04**; if desktop GPUs also miss 60, cut the snow to two layers and stop the background drift first.

## Batch 2 — Chrome and components (2026-12-11)

Checklist tasks: K-01 to K-19, N-01 to N-07.

- **Site chrome:** sticky brass nav rail with pixel tabs, a gold "cartridge" active tab and the Methrill vein light (AN-01, AN-02); pixel Malakor patrols the rail (AN-03); a contents sheet for phones (native `<dialog>`: focus trap, Esc, backdrop click); the folio page number (flips on change); the back-cover footer with a dune buggy driving across (AN-36).
- **Page turn** (AN-10): React `<ViewTransition>` + `Link transitionTypes` ("page-forward" / "page-back"). Desktop curls the old page away around its left edge; phones get a stepped wipe; reduced motion swaps instantly. The header and folio stay still.
- **Settings:** quick sound/CRT switches and the Memory Card screen (N-06, AN-44): edit Slot 1, Save fills a stepped bar ("Do not remove the Memory Card"), Cancel/Esc discards.
- **Game UI:** `DialogFrame`, `StatBar` (letter grades, stepped fill, `role="meter"`), `ElementChip` (name always printed, AA on every element colour).
- **Magazine kit:** `Masthead` (letter drop-in + chrome sheen), `CoverLine` (flip-in + CMYK misprint hover), `Starburst`, `Sticker` (slap-on), `PowerTip`, `MagShot` (tilted screenshot with marker circles and arrows that draw on), `NewTag`, `Marquee` (pauses on hover/focus), `Spread` (paper stock, spine shadow, staples, crop marks, colour bar, corner curl).
- **Effects:** `Particles` (snow, embers, leaves, fireflies, sand, sparkles; caps 60/36/24/0), `Parallax` (pointer + scroll, rAF, paused off-screen), `CrtOverlay` (CSS-only, `data-crt`), pixel gauntlet cursor + `CursorTrail` (12 pooled nodes, mouse only), `GearLoader` (`app/loading.tsx`, hidden for 300 ms), `Bit16Filter` (16-bit mode: Bayer dithering + 5-level palette via an SVG filter).
- **Print textures:** `.tex-paper`, `.ink-bleed`, `.color-bar`.
- **Motion register:** `docs/MOTION.md` (which animations are stepped vs smooth, and their reduced-motion fallbacks).
- Placeholder pages ("Still at the printer!") for every section so the nav and page turns work end to end.
- `/dev/kit` now shows every component and state.
- Tests: 15 Playwright checks pass (nav, phone menu, Memory Card save/cancel, reduced motion, settings persistence, skip link).

### Measurements (headless Chrome, no GPU)

| Page                          | Setup                 | FPS  | Worst frame | Long tasks |
| ----------------------------- | --------------------- | ---- | ----------- | ---------- |
| Home                          | desktop, normal CPU   | 60.1 | 16.8 ms     | 0          |
| Home                          | 390 px, CPU ×4 slower | 60.3 | 16.8 ms     | 0          |
| /dev/kit particles + parallax | desktop, normal CPU   | 52.9 | 50 ms       | 0          |
| /dev/kit particles + parallax | 390 px, CPU ×4 slower | 60.3 | 16.8 ms     | 0          |
| 16-bit mode on                | 390 px, CPU ×4 slower | 60.3 | 16.8 ms     | 0          |

The desktop kit figure runs six particle demos plus a parallax scene at once (more than any real page) under software rendering; re-check on real hardware in QA (QA-04).

## Batch 1 — Foundations (2026-12-11)

Checklist tasks: S-01 to S-08, A-01 to A-04, A-10, A-11.

- Scaffolded with `create-next-app@16.5.1` (App Router, TypeScript strict, Tailwind CSS 4, ESLint, `src/`). Cache Components and Partial Prefetching are on, as the 16.5 defaults set them.
- Exact versions pinned: next 16.5.1, react / react-dom 19.3.1, typescript 5.9.3, tailwindcss 4.3.3, motion 15.0.2, embla-carousel-react 8.6.0, howler 2.2.4, sharp 0.35.6, @playwright/test 1.65.2, eslint 10.16.0, prettier 3.10.2, tsx 4.23.15.
- Design tokens (`src/styles/tokens.css`) from the Brand Guide: core palette, 7 element colours, spacing, hard "sticker" shadows, layers, motion durations and stepped-timing tokens. Mapped into Tailwind as `bg-night`, `text-gold`, `font-pixel` and so on.
- Fonts self-hosted with `next/font/local`: Bungee, Cinzel, Cormorant Garamond, Nunito Sans, Press Start 2P.
- Visitor settings (`src/lib/settings.tsx`): motion, sound (off by default), CRT, 16-bit, gate-seen. Saved in localStorage with safe fallbacks; a tiny inline script applies them before first paint so reduced motion never flashes.
- Textures (`src/styles/textures.css`): halftone, paper grain, parchment, scanlines, tape, starburst clip-path, printer's crop marks.
- Asset pipeline: `scripts/asset-manifest.json` (95 entries, spoiler-labelled) and `scripts/import-assets.ts` (`npm run assets`). Output: 26 MB in `public/assets/`.
  - Logo mark cut from `title_logo_clean.png` with a faded bottom edge (the gear's lower teeth overlap the wordmark); favicon and Apple icon from it.
  - Pixel idles for all 7 heroes made from their 8-frame battle idle sheets (shrunk to 20 %, hard alpha, 40-colour palette). Malakor's 4×4 walk sheet and Lyra's sprite copied as-is.
  - Open Graph images (1200×630) from the Facebook set.
- `PixelSprite` component (CSS `steps()`, integer scales, still under reduced motion).
- `/dev/kit` design-kit page (not indexed) and a temporary home page.
- Playwright smoke tests: no console errors, reduced-motion boot, settings persistence, skip link.

### Notes and changes from the plan

- Images: one high-quality WebP master per image; `next/image` makes the responsive AVIF/WebP sizes. Same result as "3 widths at build time", less to maintain.
- Gallery downloads are at the source size (1672×941). True 4K files need upscaled masters first.
- `art/ui/icons/ui/moon_logo.png` is not used (a checkerboard is painted into its pixels).
- `title_screen.png` already has the logo painted in; the title gate (Batch 3) will need a logo-free background.
- Moved to the batch that uses them: A-05 Arts/Tech sheets (Heroes), A-06/A-07 trailer review and encode (Media), A-08 audio (Sound), A-09 Talen glyphs (Codex).
