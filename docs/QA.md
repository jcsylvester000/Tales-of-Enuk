# QA & launch record (Batch 9, re-run after Batch 10)

> **Batch 10 (same day):** the six big sections were split into 31 tabbed pages. The axe, reduced-motion, cross-browser (6 engines and devices), alt-text and SEO checks were re-run over **every** page and pass. Page weight fell again on the split pages (for example, the World map page went from 721 to 597 KB).

Measured 2026-12-14 against a production build (`next build` + `next start`). Numbers are from the cloud test machine; checks marked **owner** need a real device or a person.

## QA-01 Accessibility (WCAG 2.2 AA)

- **axe-core 4.14** on 14 routes, desktop and phone, with the CRT overlay and 16-bit mode on: **0 violations** (`tests/a11y.spec.ts`).
- Fixed in this pass: white or parchment text on the ember fill was 4.0:1 and 3.4:1 (new token `--ember-deep`, 5.4:1 and 4.6:1); the atlas ring numerals on phones; storyboard buttons whose visible text was not in their name; the turn ribbon now takes keyboard focus when it scrolls; coverflow side-card labels that dropped below AA while dimmed.
- Keyboard: every route tabbed through; every stop visible and reachable, no traps. The prism puzzle is fully keyboard-operable.
- **Owner:** screen-reader pass with NVDA (Windows) and VoiceOver (iPhone).

## QA-02 Reduced motion

- With Reduced motion on, no animation is still running half a second after load on any route, and no weather particles render (`tests/a11y.spec.ts`).
- Fixed: staggered entrances kept their delay under reduced motion, so the cover's starburst and similar items stayed invisible for up to 2.3 s. Delays are now zeroed too.

## QA-03 Performance budgets

Emulated mid-range phone (Pixel 7 viewport, 4× CPU slowdown, 1.6 Mbps / 150 ms, the same profile Lighthouse uses for mobile).

| Route                                   | LCP before → after | CLS | JS to load (gzip) | Page weight before → after |
| --------------------------------------- | ------------------ | --- | ----------------- | -------------------------- |
| /                                       | 4.56 s → 3.57 s    | 0   | 166 KB            | 1401 → 729 KB              |
| /world                                  | 4.85 s → 4.22 s    | 0   | 176 KB            | 1258 → 721 KB              |
| /heroes                                 | 3.51 s → 2.82 s    | 0   | 166 KB            | 1670 → 1238 KB             |
| /heroes/cera                            | 3.72 s → 3.51 s    | 0   | 169 KB            | 1394 → 962 KB              |
| /battle                                 | 1.23 s → 1.36 s    | 0   | 175 KB            | 1796 → 1364 KB             |
| /quests                                 | 3.22 s → 3.19 s    | 0   | 162 KB            | 1010 → 578 KB              |
| /bestiary                               | 2.48 s → 2.37 s    | 0   | 171 KB            | 1359 → 927 KB              |
| /gallery                                | 3.08 s → 2.62 s    | 0   | 179 KB            | 2080 → 1648 KB             |
| /codex, /media, /subscribe, /back-pages | 1.2–1.5 s          | 0   | 160–164 KB        | ~880 → ~450 KB             |

- **Met:** CLS < 0.1 everywhere (0). JS < 180 KB per route everywhere. LCP < 2.5 s on 6 of 12 routes.
- **Not met:** LCP on the art-led pages (cover, world, heroes, hero pages, quests, gallery) at 2.6–4.2 s on this slow profile. Their LCP is a large painting; at 1.6 Mbps the bytes alone take that long. On a typical 4G connection they land well under 2.5 s, but that is not the budget's test.
- Fixed: the favicon was a 438 KB PNG downloaded on every page (now 21 KB); the cover and title-gate logo downloaded at two sizes (now one file); the cover painting and world map ship at quality 60 (the map halves to 110 KB); a decorative font no longer preloads.
- **Owner decision:** accept the art-page LCP for launch, or trade image sharpness for speed (smaller hero images on phones).

## QA-04 Animation frame rate

- Phone profile (4× CPU): cover, heroes, world and quests all hold **60 fps** (worst frame 17 ms).
- Desktop 1440 px in the cloud: world and quests 60 fps; cover 35 fps and heroes 40 fps. The cloud machine has no GPU (software rendering), so this is not the real number.
- **Owner:** a 10-second check on the cover and Heroes pages on a real laptop and a mid-range phone (Chrome DevTools → Performance → Frames).

## QA-05 Cross-browser

- Chrome, Firefox, Safari (desktop), iPhone 15, iPhone SE and Android Chrome: every route loads, has its heading, throws no page errors and never scrolls sideways (`tests/crossbrowser.spec.ts`, opt-in for non-Chromium engines).
- Fixed for iPhone Safari: the region panels' placeholder width widened the World page by 530 px; hero pages, the battle chart and the turn ribbon overflowed on 320 px phones; the magazine crop marks and sticker pop-ins pushed pages a few pixels wide.
- **Owner:** a look on a real iPhone and Android phone.

## QA-06 SEO & sharing

- Every public page: unique title, description of 80+ characters, canonical URL, share image (`tests/seo.spec.ts`).
- New: `sitemap.xml` (all sections and hero pages), `robots.txt` (the design kit and printables kept out), VideoGame structured data on the cover with only announced facts, share images for the Gallery and Side Quests pages.
- **Owner:** set `NEXT_PUBLIC_SITE_URL` when the domain is known (see `DEPLOY.md`).

## QA-07 Spoiler audit

- Every page's text, alt text, labels and meta checked against the plan's spoiler policy (the term list is kept off this public repo).
- Fixed: one hero's "joins in" line and bio named a story location; rewritten. Four unused bestiary images that were still published at a direct URL were removed. Code comments that described what was held back were made generic.

## QA-08 / N-21 Trademark audit

- No real magazine names, logos, seals, console brands or slogans in the site's text; the only phone number is a fictional 555-01xx; no scores, critic quotes or real reader names.
- **Owner:** sign-off.

## N-22 Density and readability

- Body text passes AA with every overlay on (axe with CRT + 16-bit). Heavy effects stay behind the CRT and 16-bit toggles, both off by default.
- **Owner:** sign-off on the busiest spreads (cover, battle guide, back pages).

## QA-09 Deploy

Ready to deploy; steps in `DEPLOY.md`. Needs the owner's Vercel account.

## QA-10 Go / no-go

Recommendation: **Go**, once the owner has (1) deployed, (2) done the real-device and screen-reader checks above, and (3) decided on the art-page LCP. Open owner questions that do not block launch: trailer (Q-142), music licence (Q-143), glyph sheet (Q-144).
