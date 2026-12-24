# ENUK – Tales of Luna · Official Website

The official site for **ENUK – Tales of Luna**, a single-player HD-2D fantasy RPG, presented as a 1990s game magazine: _Slyderverse Monthly, Issue #02, the Christmas Edition_.

Built with Next.js (App Router), React and TypeScript.

## Requirements

- Node.js 20.9 or newer
- The Godot studio folder (`Godot Games - Engine Creator`) only if you need to re-import art

## Getting started

```bash
npm install
npm run dev          # http://localhost:3000
```

Open `/dev/kit` to see every component and state: tokens, type, textures, buttons, the magazine kit, game UI, particles, parallax, pixel sprites and every imported image.

## Scripts

| Command                       | What it does                                                                                         |
| ----------------------------- | ---------------------------------------------------------------------------------------------------- |
| `npm run dev`                 | Development server                                                                                   |
| `npm run build` / `npm start` | Production build / serve it                                                                          |
| `npm run lint`                | ESLint                                                                                               |
| `npm run typecheck`           | TypeScript check                                                                                     |
| `npm run format`              | Prettier                                                                                             |
| `npm run assets`              | Re-import art from the game folder (see below)                                                       |
| `npm run test:e2e`            | Playwright smoke tests (run `npm run build` first)                                                   |
| `npm run print-pdfs`          | Re-render the printable cards and stickers to `public/print/` (needs `next start`; set `PRINT_BASE`) |

First time running tests: `npx playwright install chromium`.

## Art pipeline

Art lives in the game project, not here. `scripts/asset-manifest.json` lists every image the site may use, with its spoiler label; `npm run assets` copies the cleared ones into `public/assets/` as WebP (and full-size JPG downloads for the gallery), builds pixel idle sprites, and writes sizes to `src/content/assets.generated.json`.

- The script looks for the game folder at `../../../Godot Games - Engine Creator`. Set `ENUK_GAME_ROOT` to use another path.
- Only entries labelled `None` are imported. Anything else is skipped and reported.
- Never edit `public/assets/` by hand; change the manifest and re-run.

## Project layout

```
src/app/            routes (App Router); /dev/kit is the internal design kit
src/components/     chrome/ (nav, footer, folio, page turn, settings), magazine/, game/, fx/, ui/
src/content/        site content as typed data (heroes, regions, ...) + generated asset table
src/lib/            settings (motion, sound, CRT, 16-bit), asset lookup
src/styles/         tokens.css (brand palette and motion tokens), textures.css
src/fonts/          self-hosted fonts (OFL)
scripts/            asset manifest and import script
tests/              Playwright smoke tests
docs/               changelog, credits, motion register, QA record, deploy steps (docs/private/ is git-ignored)
NEWS.md             "News Update & Development" bulletins, one per push
```

## Rules for contributors

- Use the tokens in `src/styles/tokens.css`; no raw hex in components.
- Every animation needs a reduced-motion fallback (`:root[data-motion="reduced"]`).
- Pixel art only at integer scales, with `image-rendering: pixelated`.
- No story spoilers past the early chapters, no real magazine trademarks, no invented reviews or quotes.

© The Enuk studio. All game art and names are the property of their owners; see `docs/CREDITS.md`.

## Trailer and sign-up (waiting on decisions)

- **Trailer:** the encodes sit in the git-ignored `media-pending/` folder until the owner signs off the spoiler review (decision D6). To publish: move the four files into `public/media/` and set `TRAILER_APPROVED = true` in `src/content/media.ts`.
- **Sign-up:** no provider is wired yet (decision D5). Set `NEXT_PUBLIC_SIGNUP_ENDPOINT` to a URL that accepts a JSON POST `{ email, hero }`, and the tear-out card will use it. Until then it tells visitors that nothing was sent.
