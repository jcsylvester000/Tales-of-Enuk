# Changelog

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
