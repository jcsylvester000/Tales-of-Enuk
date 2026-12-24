# Changelog

## Batch 20 — Issue #02, the Christmas Edition (2026-12-25)

- **Cover:** the Christmas picture, with nothing printed over it. Masthead in one line above, buttons at its foot, six cover lines on a gift-wrap band below. On phones the whole picture shows. Fairy lights along the nav bar. Issue number, edition, barcode, page titles and share card updated (`ISSUE` in `site.ts`, `cover.ts`, `og/issue02.jpg`).
- **Idle film:** `IdleFilm.tsx` replaces the hero-page attract mode. After 10 seconds with no input on the cover or title screen the anime opening plays full screen at 25 % volume; Enter, Esc, tap or Skip ends it. Not on other pages (people are reading), not under reduced motion or Data Saver, and not twice without input in between. The arrival film is unchanged. `FILMS` and `playFilm()` in `src/lib/intro.ts`.
- **The First Heroes** (`/heroes/first-heroes`, page 13): the four prologue heroes with backstories, Arts and idle sprites, and the Legend as a six-picture lantern show (`src/content/first-heroes.ts`, `src/components/legend/`). New stamp: By Lantern Light (17 in all).
- **From the Game:** the anime opening and six new tracks.
- **Frostfell:** new place, the Northern Wilds (12 destinations); "in the game, right now" captures on four travel pages; new crests; Solitude Outpost shelf on the Workbench (12 pieces); the new battle screen on the Turn Clock page. Map labels now sit under their pins.
- **Gallery:** four new downloads (17 pieces). **Hero pages:** two anime poses each.
- Pictures come from `scripts/issue02-assets.py` (sizes in `src/content/issue02.generated.json`); the Solitude sheets from `scripts/workbench-cut.py`.
- Tests: new `tests/christmas.spec.ts`; the attract-mode tests are gone with it.

## Batch 19 — The Arcade, the Index, today's page and the hero quiz (2026-12-23)

- **Sections reorganised.** The **Arcade** is a section of its own (`/arcade` page 35, `/arcade/smash-and-clash` 36, `/arcade/rally` 37); Side Quests keeps the quest board, vaults, Hunt and sieges (31–34). The **Monster Manual** is the fifth page of the Battle Guide (`/battle/bestiary`, page 30). The nav still has nine tabs. Old addresses (`/quests/arcade`, `/quests/rally`, `/quests/smash-and-clash`, `/bestiary`) redirect permanently (`next.config.ts`).
- **The Index** (`src/components/index/`): magnifier button in the nav bar, or Ctrl+K / Cmd+K. 76 entries: pages, heroes, places, monsters and Techs, printed like a back-of-the-magazine index with page numbers. Type to narrow, arrow keys to walk, Enter to go, and "Open me at a random page". Downloaded only when opened.
- **Today's page** (`src/components/daily/`, on the cover and in the Arcade): a creature in silhouette with one guess a day, and an Enukar phrase. Both change at the visitor's own midnight. 3 tokens for a right guess, 1 for trying; days in a row are counted.
- **Which hero are you?** (`/heroes/which-hero-are-you`, page 25; `src/content/hero-quiz.ts`): seven questions, a result card, a runner-up, share or copy. Every hero is first in four answers and second in four; a test plays all 16,384 papers to check that anyone can win.
- **The contents keep your place:** pages read in each section and in the whole issue, a folded corner on finished sections, and a link back to the page you were last on. The contents grid is now two full rows of five.
- **Three new stamps** (16 in all): Good Eye, Know Thyself, Cover to Cover.
- The reading place, daily guess and quiz result live in the same browser-only save as the arcade (`enuk.arcade.v1`), so "Erase my arcade save" clears them too. Nothing is sent anywhere.
- The subscribe card that falls out of the cover steps aside while today's page is on screen.
- Tests: new `tests/engage.spec.ts`.

## Batch 18 — Smash and Clash, the arcade, and Lyra on her feet (2026-12-23)

- **New page: Side Quests → Smash and Clash** (`/quests/smash-and-clash`, page 36; the Monster Manual moves to 37). Stage 1 of the game's arcade side-scroller (DEC-170) on a 2D canvas: the game's own level grid, movement numbers, damage table, four power-ups and the Ice Behemoth. Run, double jump, wall kick, dash, three-hit combo with Sonic Blades, spin, guard, Aether Burst, checkpoints, five lives, S to C ranks. Keyboard and touch. Left out: stages 2 and 3, wall dash, drop-through ledges.
  - `src/components/arcade/`: `smash-engine.ts` (rules only, fixed 60 steps a second, no page code), `smash-draw.ts` (canvas), `SmashClash.tsx` (screens, input, sound). Art and data from `scripts/smash-clash-assets.py`. Three foes are swapped for creatures already in the Monster Manual.
  - Art loads on Start (about 0.75 MB). It pauses when it loses focus, scrolls away or the tab is hidden. Reduced motion: no shake, flash or snow, still backdrop.
- **The arcade is now a hub** (`/quests/arcade`): four playable cabinets with your best scores, a **stamp card** (13 things to do round the site), a working **prize counter** and your own shelf. The save lives in the browser only (`src/lib/arcade.ts`, key `enuk.arcade.v1`) and shows in **Memory Card slot 2**, which used to say NO DATA. The stamps are earned on the existing toys (prism puzzle, codex, pop quiz, travel desk, Monster Manual, buggies, playground, rally, a secret).
- **Lyra's new field sprites**: idle, walk, run and jump in eight directions, cut by `scripts/lyra-sheets.py`. "Take Lyra for a walk" on her page; the other hero now tags along and there are six moon shards to find. In the nav bar she walks beside Malakor. Known gap: the source walk sheet for down-right is a copy of the one for down.
- **Glass-Dust Rally**: best time per cup, tokens for each finish, countdown, turbo and finish sounds, a sound button.
- **Review fixes:**
  - The cover's second button said "Watch the trailer" and led to a trailer that is not out. It is now **Play free games**, and a cover line points at Smash and Clash.
  - Five Monster Manual pictures had grey transparency squares showing through; cleaned with `scripts/clean-checker.py` (run it again after re-importing them).
  - The walk-about box redrew itself sixty times a second even when off screen; it now sleeps.
  - Section ambience no longer plays under the two games.
- Tests: new `tests/arcade.spec.ts` (a bot finishes the stage, guard and power-up rules, start / pause / touch, stamps to prizes to Slot 2, a damaged save, Lyra).

## Batch 17 — Single Techs, the rally garage, the siege bestiary and a race you can play (2026-12-21)

- **Malakor's Single Techs, in the game:** a new section on `/heroes/malakor` with all eight Single Techs (Aether Surge, Sonic Blade, Biome Tempest, Celestial Aegis, Grand Horizon, Biome Overdrive, Gauntlet of Dawn, Sovereign Horizon), each a clip cut from the owner's battle-sandbox capture (crop to the game view, enemy health panel blurred, 960 × 342, ~1 MB each; `public/media/techs/malakor/`). Gauge costs from the game's `hero_moves.json`. `src/content/techclips.ts`, `src/components/heroes/TechClips.tsx`. His arts list gains the last three Techs.
- **The rally buggies in 3D:** the game's three sprite-stack buggies (Light Interceptor, Standard Vanguard, Heavy Crawler; DEC-161), baked at 32 angles, on turntables you can drag or turn with the arrow keys, with the game's stat bars (`src/components/rally/BuggyTurntable.tsx`; sheets `public/assets/vehicles/*.webp`). On `/gallery/garage` ("Now in 3D") and the new rally page.
- **New page: Side Quests → Glass-Dust Rally** (`/quests/rally`, page 35):
  - **A web race** (`src/components/rally/RallyGame.tsx`, canvas 2D): the game's Glass-Dust Dunes track, 6 racers, 3 laps, the buggies' own handling numbers, boost pads and drift turbos, 3 cups, mini map, keyboard and touch controls. Left out for speed: items, humps, the ramp, wheel spin, dust, shadows, sound. The ground is painted once to an offscreen canvas; the loop pauses when the race is off screen or the tab is hidden. ~58 fps in the cloud's software renderer.
  - The garage turntables, and the owner's full race capture (2:06, 15 MB, cropped to the game view).
  - Data `src/content/rally.generated.json` (copied from the game's `rally.json`, `track_glass_dunes.json`, `data/vehicles/*.json`).
- **Siege bestiary:** "Know your siege foes" on `/quests/sieges` grows from 6 to 22 cards (the rest of the Bestiary – Fortress art), with family filter chips (`src/components/quests/SiegeFilter.tsx`). Still no faction names; the siege-master sheets stay held back.
- Tests: `tests/canon.spec.ts` (siege filter, Tech clips, turntable keys, rally start and drive); `tests/destinations.spec.ts` now expects 22 foes.

## Batch 16 — The intro film (2026-12-20)

- **Intro film on every arrival:** the 20-second ENUK – Tales of Luna intro plays full screen before anything else (before the title screen on the cover), every time someone arrives at the site, on any page. Moving between pages inside the site does not replay it. Print pages and the dev kit never show it.
  - Plays at 25 % volume. Browsers usually refuse sound before the first click; then it plays muted with a **Sound on** button.
  - **Skip intro** button; **Enter** (always), Esc, or a click on the film skips. While it plays, no key reaches the page, so the title screen behind it is not dismissed too.
  - Reduced motion: the film does not start by itself; Play intro and Skip wait on the poster.
  - New `src/lib/intro.ts` (boot decision before first paint: `<html data-intro>`), `src/components/chrome/IntroFilm.tsx`. The cover's load sequence waits while it plays.
  - Files `public/media/intro/` (1280 × 720, 7.1 MB; phones get a 640 × 360 copy, 2.7 MB).
- **Media → From the Game** now opens with **Intro videos**, with a button to watch it full screen again.
- **Fix:** the settings boot script (motion, CRT, 16-bit, title gate before first paint) was imported into the root layout from a client module, so the inlined script was broken and never ran; pages relied on React to apply the settings after load. It now lives in `src/lib/settings-boot.ts`.
- Tests: the test fixture turns the intro off (`window.__ENUK_NO_INTRO__`); new intro tests in `tests/canon.spec.ts`.

## Batch 15 — The new Malakor, and the game itself (2026-12-20)

- **Canon Malakor sprite** (DEC-156 sheets, "Character Sheets – In progress / Character Sprite Animation Sheet / 01 Malakor", processed by the game's importer): the nav-bar walker now patrols with the canon field sprite (walk right, stand, walk left), replacing the old 4 × 4 pixel sheet (`malakor-walk.png` and `malakor-side.png` removed). The Konami toast and the dev kit use it too.
- New import kind `sheet` in `scripts/import-assets.ts`: stacks a hero's 8-direction field strips into one grid (`malakor-cn-idle|walk|run|jump`, cells 172 × 182; `malakor-cn-nav`, cells 69 × 73).
- **Malakor's page** (`/heroes/malakor`): his Signature Art reel is now the canon **Vagris Slash** (102 frames at 24 fps), and a new **Take Malakor for a walk** card: WASD / arrows in 8 directions, Shift to run, Space or J to jump, an on-screen pad with Run and Jump for touch, a live status line; plus his canon basic attack. New `src/components/heroes/Playground.tsx`. `ArtsReel` now takes the reel's own fps when it has one.
- New `scripts/canon-moves.py` (Python 3 + Pillow): composites the game's canon battle layers (character + effects, the game's own placement offsets) into `public/assets/heroes/canon/malakor-*.webp` and `src/content/canon-moves.generated.json`.
- **New page: Media → From the Game** (`/media/footage`, page 51): two clips captured from the game in development (the new battle engine, 0:21, 8 MB; a walk through Frostfell, 1:19, 16 MB) and two soundtrack tracks (The Last Snow Light; the battle theme). Nothing loads until pressed; starting one pauses the others. Clips: window frame cropped, one on-screen panel blurred (H.264, CRF 26–27, veryfast, faststart).
- Tests: new `tests/canon.spec.ts`; `tests/heroes.spec.ts` allows two reels on a page; a11y, tabs, SEO and cross-browser pass.

## Batch 14 — Know your siege foes (2026-12-20)

- **Side Quests → Fortification Battles** (`/quests/sieges`): new "Know your siege foes" spotter's cards for six siege units from the studio's Bestiary – Fortress art (Battering-Ram Golem, Onager Trebuchet-Frame, Rampart Siege-Wraith, Trench Breach-Maw, Wallbreaker Mortar Colossus, Warhost Breach-Maw). Each card: spot it, what it does, our tip, threat 1–5. The jobs, tips and threat levels are the magazine's own, not game stats. Data: `SIEGE_FOES` in `src/content/quests.ts`.
- `DangerMeter` takes an optional `label` (the cards say "Threat").
- One piece of the same set stays off the site for now.
- Tests: `tests/destinations.spec.ts` checks the six cards; a11y, alt and SEO checks pass.

## Batch 13 — The Workbench: Frostfell in 3D (2026-12-18)

- **New page: Gallery → Workbench** (`/gallery/workbench`, page 41), from the studio's Frostfell Region – Chapter 2 3D reference sheets.
  - **Turntable:** 37 pieces on five shelves (Frostfell Post, walls and edges, the Northern Wilds, the Glacial Fissure, world-map pieces). Front, right, back, left, top and 3D views; **Spin** (off with reduced motion); **Take it apart** shows the exploded parts sheet for the 10 town buildings.
  - **Tile painter:** 12 ground tiles from the Terrain Kit on an 8 × 5 grid; fill and start again.
  - **Battle stages:** four stages with a range-slider wipe from floor plate to finished set.
  - **Cutaways:** four elevation sheets, plus the chest and ice-spike sheets.
- Frostfell Post and Glacial Fissure travel pages link to the Workbench (`Destination.more`).
- New `scripts/workbench-cut.py` (Python 3 + Pillow, numpy, scipy): keys out the magenta, finds each view on a sheet and writes `public/assets/workbench/*.webp` (238 pictures, 14 MB) and `src/content/workbench.generated.json`. Content and names in `src/content/workbench.ts`; components in `src/components/workbench/`.
- Some sheets stay off the site for spoilers; some pieces carry the site's own names.
- Tests: new `tests/workbench.spec.ts`; full run 272 (262 pass, 10 skipped by design); cross-browser 6/6.

## Batch 12 — Destinations: what to expect when you get there (2026-12-16)

- **New page: Destinations** (`/world/destinations`, page 09 of The World): the Enuk travel guide. The whole world from above, one ring map per ring, a postcard rack of all 11 places with their kind and a danger meter, and a **Surprise trip!** button that picks one.
- **A travel page for every place on the map** (`/world/<ring>/<place>`, 11 pages): a postcard of the place ("Greetings from…", stamp, postmark; day/night switch for Frostfell Post and Kael-Tora), a short welcome, _What to expect when you get here_, danger 1–5, what to pack, and the sights (dungeon areas, the save point, battle arenas, the road). Breadcrumbs and previous/next destination links. Content: `src/content/destinations.ts`; shop and building names come from the game's town data.
- Ring pages: every place entry links to its travel page ("What to expect"). The map's readout has a **Travel guide** link next to "Read the entry".
- **Side Quests → Fortification Battles:** four frontier forts (Timberline Keep, Mistveil Bastion, Sunken Watch, Canopy Citadel). **Ancient Vaults:** "Getting in", the buggy breach and the ruin inside. **Gallery → Garage:** the mobile base convoy and the Mekka bay.
- Art: 38 panels from the studio's Locations and Levels storyboard (now canon art for places), spoiler-checked; the rest stay off the site.
- Under the hood: `pageFor()` and the index tabs treat a deeper route as part of its parent tab (`parentTab()`; the ring tab stays lit with `aria-current="true"`); the proxy gives a real 404 for an unknown or mismatched `/world/<ring>/<place>`.
- Tests: new `tests/destinations.spec.ts`; the axe and alt-text checks cover the new pages.

## Batch 11 — The Language of Enuk, and the heroes' official look (2026-12-15)

- **New section: The Language of Enuk** (`/language`, pages 42–47; it replaces the Talen Codex tab in the menu). Content comes from the studio's Enukar Language Bible v1.0, with the self-hosted Talri font.
  - **Speak Enukar:** three ways to write in Enuk, six flip cards of first words, a pronunciation guide, a phrasebook of 85 phrases in six topics (word-by-word line and Talri for each), and a six-question pop quiz with ranks.
  - **Talri Alphabet:** all 24 letters with their names, meanings, sounds and families, how the letters are built, and "Write your name in Talri" (spelled by sound, saved as a picture, nothing leaves the browser).
  - **Numbers & Days:** the twelve clock-face digits, a twelve-count converter (0–1,728), the twelve months and the six-day week.
  - **Sayings & Songs:** 16 proverbs, 4 tongue-twisters and the Rim lullaby "Numash, helli".
  - **Names:** what the seven heroes' names and four places mean, plus a name forge.
  - **Talen Codex:** the existing glyph game moved here, with storyboard art of Talen glyphs. `/codex` now redirects to `/language/talen`.
  - The sacred texts, the history of the language and anything about what the old words can do stay in the book.
- **The heroes' official look (owner, 2026-12-15: the Character Sheets are canon).** Every hero's main art (hero select, hero pages, attract mode, print cards) is now the painted figure from their character sheet. Their busts (tiles, turn ribbon, Tech cards, reviews, stickers) are cut from that same art, and their pixel sprite is the sheet's front view.
  - New **model sheet** on every hero page: front, side, back and walk.
  - New share cards for all seven heroes.
  - Lyra's bust is cut from her painted art on the site (the game's bust file is framed off-centre), so her face sits in the frame on the hero tiles, turn ribbon, cards and stickers.
  - Still on the older art until the new animation sets exist: the walking Malakor in the nav bar, the Arts reels and the gallery posters.
- **Side Quests:** each quest on the board now carries its storyboard still.
- **Gallery → Garage:** a "Road test" storyboard of a buggy chase.
- **World → Sunken Meridian:** "Around the Meridian", 15 townsfolk of Aethel-Sol, Mirage Oasis and Scrap-Forge (portrait, name and job).
- **Page numbers:** Language 42–47, Media 48–50, Back Pages 52–56, Subscribe 58.
- **Tests:** 240 checks: 230 pass, 10 skipped by design. New `tests/language.spec.ts`; the axe, cross-browser, alt-text and SEO checks cover the six new pages.

## Batch 10 — Every topic gets its own page (2026-12-14)

Owner request: the big sections felt like everything was pushed onto one page. Plan `Enuk_Website_Sub-Pages_Plan_v1.0_2026-12-14` (approved: full map, magazine index tabs, each section opens on its first topic).

- **Index tabs.** Six sections are now chapters of pages, 13 → 31 pages in all. Die-cut magazine tabs sit under each section title; every tab is a real page with its own address, title, description, share image and page number. The title and tabs stay put while the page underneath turns.
  - **The World:** Map · Frostfell Rim · Verdant Heartlands (bounty board) · Sunken Meridian (Neo-Luxor locals) · Strategy Guide.
  - **Battle Guide:** Affinity Wheel · Turn Clock · Team-up Techs · Power Tips.
  - **Side Quests:** Quest Board · Neo-Luxor Arcade · Ancient Vaults (prism puzzle) · The Hunt · Fortification Battles.
  - **Gallery:** Posters · Storyboards · Scrap-Forge Garage.
  - **Media:** Trailer · Demo Disc · Sampler Tape. The disc's buttons turn to the TV or tape page and start it there.
  - **Back Pages:** Letters · Gyver Hotline · Reviews · Contest · Printables.
  - Heroes, Bestiary, Talen Codex, Cover and Subscribe are unchanged.
- **Turn the page:** previous/next links at the foot of every section page walk the whole issue in order.
- **Page numbers** follow the new pages (World 04–10, Battle 26–29, Side Quests 30–34, Bestiary 36, Gallery 38–40, Codex 42, Media 44–46, Back Pages 48–52, Subscribe 54). The folio shows each page's own number.
- **Old links keep working:** saved links like `/world#ring-heartlands`, `/world#neo-luxor`, `/gallery#garage` or `/quests#arcade` forward to the new page. The map's "Read the entry" goes to the place on its ring's page. Unknown ring pages are real 404s (`src/proxy.ts`).
- **Under the hood:**
  - `Section.tabs` in `src/content/site.ts` drives the tabs, the pager, the folio and the sitemap;
  - new helpers `allPages()`, `pageFor()` and `tabByHref()`;
  - new components `SectionTabs`, `IssuePager` and `HashForward`;
  - one `layout.tsx` per split section;
  - `RegionPanels only`;
  - the Media room is split into `TrailerRoom`, `DiscRoom` and `TapeRoom`;
  - the Gallery section is now titled "The Gallery".
- **Lighter pages:** each page now loads only its own topic. The World map page dropped from 721 KB to 597 KB, and Frostfell's largest paint lands in 1.8 s on the slow-phone profile.
- **Tests:** 214 checks: 204 pass, 10 skipped by design (desktop-only or phone-only checks). New `tests/tabs.spec.ts`; the axe, cross-browser, alt-text and SEO checks now cover every page.

## Batch 9 — QA & launch prep, plus Side Quests & Mini-Games (2026-12-14)

Checklist tasks QA-01 to QA-10, N-21 and N-22. The full record, with before/after numbers, is in `docs/QA.md`; deploy steps are in `docs/DEPLOY.md`.

- **New page, Side Quests & Mini-Games** (`/quests`, page 30, in the nav as "Side Quests"):
  - a quest board with three spoiler-free side quests;
  - the Neo-Luxor arcade: Arcade Tokens, a prize counter of seven décor prizes and a VIP data slate;
  - the ancient dungeons of the Meridian: three floors, the puzzle pieces you meet, and a playable **solar-prism puzzle** (turn the prisms to route the sun beam into the vault door; mouse, touch and keyboard);
  - the Hunt (hides and cores, and what they trade for) and Fortification Battles.

  Art is the newest Side Quests set (12-12/12-13) and the Neo-Luxor pixel arcade hall. The older painted arcade building and the September concept sheets are not used. The arcade line-up is marked as still in the works.

- **Nav:** nine tabs now. Between 1181 and 1439 px the rail uses short labels (World, Battle, Quests, Codex); the link names stay the full titles. Pages look their section up by route (`sectionByHref`), not by position.
- **Accessibility (QA-01, N-22):** axe-core finds 0 WCAG 2.2 AA violations on 14 routes, with CRT and 16-bit on (`tests/a11y.spec.ts`). New token `--ember-deep` for ember fills behind text.
- **Reduced motion (QA-02):** animation delays are zeroed as well as durations.
- **Performance (QA-03):** favicon 438 KB → 21 KB; one logo download instead of two; cover art and world map at quality 60; Cinzel no longer preloads. Page weight down by about 400 KB on every page.
- **Cross-browser (QA-05):** fixed sideways scrolling on iPhone Safari (World, hero pages, Battle Guide on 320 px phones). `<main>` now clips horizontal overflow. New opt-in Firefox/Safari/iPhone smoke test (`PW_ALL_BROWSERS=1`).
- **SEO (QA-06):** `sitemap.xml`, `robots.txt`, canonicals, VideoGame structured data, share images for Gallery and Side Quests, longer descriptions. `src/lib/site-url.ts` reads `NEXT_PUBLIC_SITE_URL`, then Vercel's production domain.
- **Spoiler audit (QA-07):** one hero line rewritten; four unused bestiary images removed from `public/`; code comments made generic.
- **Pipeline:** `keyMagenta` option for the game's magenta-keyed pixel props.
- **Tests:** 152 checks (143 pass, 9 skipped by design). New: `a11y`, `crossbrowser`, `seo` and `quests` specs. Run `npm install` once: `@axe-core/playwright` is a new dev dependency.

## Batch 8.2 — Dev diary: storyboards, the Scrap-Forge garage, Neo-Luxor locals (2026-12-14)

New art from two incoming folders (Enuk Image Assets 12-8-2026 and the Main Story storyboards of 12-13-2026). Spoiler policy unchanged: every new manifest entry is labelled "None", nothing past the Chapter IV arrival, no late bosses. All of it is labelled concept art on the page.

- **Gallery, "Dev diary: from the storyboard":** 18 storyboard panels as film strips, one strip per act (Prologue title card, Chapter II Northern Tundra, Chapter III Verdant Heartlands, Chapter IV Desert Meridian arrival). Each frame is stamped CONCEPT, scrolls inside its own strip on phones, and enlarges in a native dialog that repeats the concept note. Captions are our own and only describe the panel.
- **Gallery, "The Scrap-Forge garage":** a buyer's guide to the fortress buggies: three chassis (Light Interceptor, Standard Vanguard, Heavy Crawler), eight bolt-on parts by slot (front, roof turret, rear) and three more machines (Mekka Suit, Township Supply Truck, Aerial Support Craft). No stats: none are final. Placing the laser, flamethrower and tremor cannon in the roof turret is our reading of the art.
- **World, Sunken Meridian:** "Who's who in Neo-Luxor", five townsfolk portraits with one of their own lines each (`data/towns/luxor.json`). `Ring.locals` is optional.
- **Site-wide:** a footer line on every page says most of the art is concept art and the finished game will look different.
- **NEWS.md:** a new "News Update & Development" bulletin at the repo root. Every push from now on adds an entry and uses the same bulletin style for the commit message.
- **Pipeline:** `ENUK_ONLY=prefix,…` imports only matching manifest entries and keeps the rest of `assets.generated.json`, for when only part of the game folder is to hand.
- **Left out on purpose:** every panel that carries a story beat, everything after the Chapter IV arrival, the boss and siege-enemy sheets, the lore murals, and two Neo-Luxor locals whose lines touch the plot. The list of held-back pieces is in the studio's private log, not here.
- **Tests:** new `devdiary.spec.ts` (panel count and stamps, dialog, garage counts and no stats, five locals, footer notice, no sideways scroll); the alt audit lists the storyboard thumbnails and part icons as named beside the image. Result: 98 passed, 8 skipped by design (desktop + phone).

## Batch 8.1 — New game art: Meridian towns, side quests, bounty board (2026-12-13)

New art from the game (DEC-124: the Meridian pixel towns and the side-quest set). Spoiler policy unchanged: every new entry is labelled "None" in the manifest, nothing past Chapter IV.

- **World, Sunken Meridian:** Aethel-Sol, Mirage Oasis and Scrap-Forge Outpost now show their own town (the game's far + mid backdrop plates, flattened and cropped to 16:9) instead of borrowing a poster. Used on the atlas card and the ring panel. The posters stay in the gallery.
- **World, Verdant Heartlands:** a bounty board of seven wanted posters from The Hunt (Chapter III), under the places. The posters carry no names, and the alt text doesn't name the targets either (names still to be approved). `Ring.bounties` is optional, so the other rings are unchanged.
- **Gallery:** three side-quest cards, The Forgotten Engine Core, Whispers of the Dark Ice and The Hunt, as a new "Side Quest" kind with its own filter. Each has a full-size download. That makes 13 pieces.
- **Bestiary:** the Rusted Maintenance Droid (Construct, Chapter II side quest), making 15 entries. The game's stats are provisional, so it shows no level.
- **Pipeline:** `import-assets.ts` has a new `layered` kind. It draws same-size plates over `src`, then crops and scales. Its first use is the town snapshots.
- **Left out on purpose:**
  - the Stone That Remembers and Moving Boulder cards;
  - the Overseer Droid (a quest boss);
  - the lore murals;
  - wallpapers 04 and 07–10, and posters 13, 19, 20 and 23–25.

  The reason is spoiler risk, under the same rule as before.

- **Tests:**
  - updated: gallery count and Side Quests filter, bestiary count 15, and place lists scoped to `li[id]`;
  - new: the bounty board test.

  Result: 88 passed, 8 skipped by design (desktop + phone).

## Batch 8 — Sound, copy and polish (2026-12-11)

Checklist tasks: A-08, C-01, C-02, P-01, P-02, P-03, N-19, N-20 (P-04 is the walkthrough with the owner).

- **Sound** (A-08, P-01): the game's music and sound effects have no licence entries, so none ship (owner question Q-143). Every sound on the site is made in the browser:
  - cursor, confirm, cancel and a page-turn swish on every route change;
  - quiet section ambience (`src/lib/ambient.ts`, `SoundDirector`): wind for the World and Bestiary, a slow drum pulse for the Battle Guide, a soft "hearth" chord elsewhere, and none on Media.

  Ambience is a new Memory Card setting (`ambience`, default on). It only ever plays while Sound is on, fades in and out, stops when the tab is hidden, and waits for the visitor's first click or key before the browser lets audio start.

- **Copy pass** (C-01): `docs/COPY.md` records where every claim on the site comes from, and the voice rules. The unused "Still at the printer!" component is gone, and the "draft" notes in the content files are resolved.
- **Alt text** (C-02): every image has an alt attribute. The cover key art was the one meaningful image with empty alt; it now has a description. Empty alt remains only on images named in text right beside them, and `tests/alt.spec.ts` checks every page against that audited list.
- **Konami code** (P-02, AN-37): ↑ ↑ ↓ ↓ ← → ← → B A, ignored while typing. It sends a troop of pixel Malakors marching along every page for the visit, shakes the screen once (not under reduced motion), and shows a toast linking to the secret fan page. Entering it again turns it off.
- **Barcode egg** (P-02): seven clicks on the cover's barcode roll the staff credits, which hold the only link to the Editor's Desk.
- **The Editor's Desk** (P-03, `/editors-desk`): letters that "didn't make the issue", with sticky notes. In-world fiction, labelled; not indexed.
- **Attract mode** (N-19, AN-43): after 30 s with no input on the cover, hero pages flip past under a blinking PRESS START. Any input stops it at once. Desktop only, never under reduced motion or while the title gate is up, and hidden from screen readers.
- **Pell's Frostfell Fan Shrine** (N-20, `/fan/frostfell-shrine`): a late-90s home page with a fixed visitor counter, a guestbook written by Enuk characters, an Under Construction sign, a marquee and 88×31 badges. It is in-world per D10: no backend, nothing stored, and it says so. Not indexed.
- **Tests:** 86 pass, 8 skipped by design. New `tests/eggs.spec.ts` covers:
  - Konami, including that it is ignored in a text field;
  - the barcode credits and the Editor's Desk link;
  - noindex on the hidden pages, which are linked only from the eggs;
  - attract mode on idle and stopped by input, never under reduced motion;
  - no AudioContext while Sound is off, and the Ambience switch.

  New `tests/alt.spec.ts` covers alt text. Test reliability: React reveals streamed content a frame after "load" under View Transitions, so for a moment a hidden copy of a section exists; `tests/helpers.ts` now gives every test a `page.goto` that waits for those copies to go (the cause of the rare double-match failures since Batch 6).

### Measurements (headless Chrome, no GPU)

| Page / action                 | Setup          | FPS  |
| ----------------------------- | -------------- | ---- |
| Cover, attract mode running   | 1440×900       | ~60  |
| /world with the Konami troop  | 1440×900       | ~60  |
| Fan shrine (marquee, blinker) | 1440×900       | ~60  |
| Fan shrine                    | 412 px, CPU ×4 | 60.7 |

## Batch 7 — Gallery, Codex, Media, Subscribe, 404 and the back pages (2026-12-11)

Checklist tasks: M-01 to M-07, M-09, A-07, N-11 to N-18; A-06 and A-09 are done on our side and wait for the owner's sign-off. M-10 is the owner's review.

- **Gallery** (`/gallery`, M-01 to M-03): `content/gallery.ts` lists the ten "None"-labelled pieces with written alt text. `Coverflow` is an Embla carousel whose slides tilt in 3D as it scrolls (AN-26). You can drag, swipe, use the arrows, the dots or the arrow keys, and filter to Wallpapers or Posters; it uses carousel and slide roles. `UnfoldLightbox` is a native `<dialog>` (focus stays inside, Esc closes) where the poster unfolds along four creases (AN-27), with a full-size download. **Change from the plan:** the plan asked for 4K and phone-size downloads, but the source art is 1672 × 941, so there is one full-size download and no upscaling.
- **Talen Codex** (`/codex`, M-04, A-09): eight glyphs drawn as SVG strokes. SEAL, LIGHT, TIME, ANCHOR and GIVER come from the canon seed set (concepts only; the readings and uses in the design doc are left out because some give the story away). FIRE, ICE and EARTH are new drafts. In "Decode the Talen" you drag a glyph to its meaning, or pick a glyph and then a word (keyboard, tap). A right answer draws the glyph in light with sparks (AN-28); a wrong one shakes. Progress is saved (`enuk.codex.v1`). The glyph sheet for the owner's approval is in the studio docs.
- **Media** (`/media`, M-05, M-06, N-12, N-18):
  - The trailer sits in a CRT television with a switchable VHS overlay: tracking band, "PLAY ▶" display and tape counter (AN-29, AN-45). It has captions on by default and never autoplays.
  - The trailer stays **off the site** until the owner decides on the spoiler review (A-06/D6); until then the set shows "NO TAPE". Encodes are ready but git-ignored in `media-pending/` (MP4 14.3 MB, WebM 14.5 MB, poster, captions).
  - The free demo disc spins with a rainbow sheen and "loads" the trailer or the tape (AN-42).
  - The sampler cassette plays three original chiptunes made in the browser (`src/lib/chiptune.ts`); its reels turn only while playing (AN-30). The game's soundtrack is not used because it has no licence entry.
- **Subscribe** (`/subscribe`, M-07): a tear-out postcard with email validation and clear success and error messages. It tears off and flies away on success (AN-33). No provider is chosen yet (D5): with `NEXT_PUBLIC_SIGNUP_ENDPOINT` set it POSTs there; without it, it tells the visitor nothing was sent. There is also a "Wishlist: coming soon" note (D4).
- **Game Over 404** (`app/not-found.tsx`, M-09, AN-34): "Continue?" counts down from 9 to the cover. "Yes" goes at once, and "Stay here" stops the timer. Real 404 status.
- **The Back Pages** (`/back-pages`, page 40; in the contents, footer and phone menu, not in the full desktop rail):
  - The Mailbag (N-13): four in-world letters, labelled as fiction.
  - The Gyver Hotline (N-14): the fictional number 555-0142 and five tips from the game's journal and dungeon data.
  - Hero reviews (N-15): Bardock, Cera and Syd rate in-world things in the voices from the Character Sheets, with no scores for the game.
  - An in-world joke contest (N-17, D9).
  - Printable trading cards and a sticker sheet (N-16): PDFs in A4 and US Letter rendered by `npm run print-pdfs`. Card backs are mirrored for double-sided printing.
- **In-world ads** (N-11): Haldor's Frost-Forge, Marta's Trading Post, Scrap-Forge Turbo Kits, Ironwood Watch and the Neo-Luxor Arena. Each is marked as an in-world ad, not a real product, and they are spread over the gallery, media and back pages.
- **Shared:** `PageHead` (feature opener) and `app/pages.module.css`. Printing any page drops the site chrome.
- **Fixes to earlier batches:**
  - UI sounds played even with sound off on the World, Battle and Bestiary pages; components called `playBlip()` without checking the setting. The sound gate now lives inside `src/lib/sound.ts` and SettingsProvider keeps it in step, so no component can forget.
  - The turn ribbon had Bardock with Kaelen's SPD (65; Bardock's is 50, and he joins in Chapter III). The party is now the four Chapter II heroes, with SPD read from `heroes.ts` instead of typed in.
- **Performance fix:** the fold-out viewer first ran at 23 fps on desktop. Removing the backdrop blur and the brightness animation on the panels brought it to 60.
- Tests: 74 pass, 6 skipped by design (new `tests/extras.spec.ts`: gallery filters, arrows, dialog and download; codex keyboard placement, wrong answer and persistence; media with no trailer and the tape deck playing and pausing; subscribe validation and its honest "not open" message; 404 status, stoppable countdown and Yes link; back-page labels, the 555 number and the PDFs; no sideways scroll).

### Measurements (headless Chrome, no GPU)

| Page / action               | Setup          | FPS       | Worst frame |
| --------------------------- | -------------- | --------- | ----------- |
| /gallery coverflow, 5 moves | 1440×900       | 60.3      | 17 ms       |
| /gallery unfold (after fix) | 1440×900       | 59.8–60.0 | 33 ms       |
| /media TV + disc + tape     | 1440×900       | 60.0      | 33 ms       |
| /gallery coverflow, 5 moves | 412 px, CPU ×4 | 59.3      | 50 ms       |
| /gallery unfold             | 412 px, CPU ×4 | 59.5      | 67 ms       |
| /media TV + disc + tape     | 412 px, CPU ×4 | 60.3      | 17 ms       |

## Batch 6 — Battle Guide and Bestiary (2026-12-11)

Checklist tasks: B-01 to B-07 (B-08 is the owner's review).

- **Rules as data** (`src/content/battle.ts`): `multiplier()` is a line-for-line port of the game's `Elements.multiplier()` (`core/systems/elements.gd`, DEC-007): Fire ▶ Ice ▶ Earth ▶ Fire at 2× (½× the other way), Light ⇄ Shadow 2×, Aether and Physical 1×. The turn rules (`TURN_COST` 1000; recoil 0 / 200 / 500 / 900; `nextActor`, `predictOrder`) are ported from `core/systems/battle_rules.gd`.
- **Affinity Wheel** (`AffinityWheel`, B-01, AN-22): five slices around an Aether hub. Choosing an element pops its slice, spins it to the top, and draws its arrows (gold = it deals 2×, red = it takes 2×). A readout states the four relationships, and a 7 × 7 damage chart is generated from the same function. The test checks all 49 cells against a table written separately from `elements.gd`.
- **Turn ribbon** (`TurnRibbon`, B-02, AN-23): a live CTB demo with the four Chapter II heroes, Malakor, Lyra, Vesper and Kaelen (their Lv 90 SPD; corrected in Batch 7 from Bardock, whose SPD had been copied wrong) against an Ice Behemoth. The foe's SPD is set for the demo, and the page says so. It shows the acting unit, the next 8 turns and a clock bar per unit. Visitors pick the heroes' move weight (Quick / Standard / Heavy / Ultimate) and watch the queue reshuffle. It runs only while on screen and never plays by itself under reduced motion (Next turn button). **Change from the plan:** the plan's "Stun" button was replaced by the move weights, because the battle rules have no stun or delay; recoil is the real mechanic.
- **Tech cards** (`TechCards`, B-03, AN-24): Chrono Flash (Malakor + Lyra) and Siege Barrage (Bardock + Cera) play their real Tech animations. The import script's `move-reel` kind now also composites a Tech from `data/battle/move_packages.json` `techs` (both heroes, offset by their stage position, plus the effects layer). A holo foil follows the pointer. A locked Triple card shows "? ? ?".
- **Power Tips** (B-04): five tips, each with a source note in `battle.ts` naming the code or data it restates.
- **Monster Manual** (`/bestiary`, `src/content/enemies.ts`, B-05, B-06, AN-25): 13 Frostfell foes plus the Glacial Fissure boss (Chapter II), taken from the game's journal (`data/lore/journal.json`, Bestiary entries unlocked at the start or in Chapter II): name, family, habitat, element, weakness, level, rarity, abilities and the opening lines of each entry. Cards start as silhouettes ("? ? ?") and flip with a flash to the art and entry. They work by keyboard and tap, reveals are remembered in this browser (`enuk.bestiary.v1`), and there are Reveal all and Hide all buttons. Left out: foes tied to later story beats, later regions and later bosses. Glacial Cinder and Rime Crawler are left out because their art files in the game are almost empty (1.9 % and 0.7 % opaque pixels).
- **Phones** (B-07): the wheel and the ribbon re-stack, the ribbon scrolls sideways inside its box, and bestiary cards are 2-up with entry text clamped to five lines. No page-level sideways scroll at 412 px.
- **Unknown hero pages now return a real 404** (`src/proxy.ts`). With Cache Components the prerendered shell starts a 200 before the page's `notFound()` runs, so under load `/heroes/<wrong>` came back as a soft 404; that was the flaky test from Batch 4. 40 concurrent requests: 40 × 404.
- Content fix: the Frostfell guide said Blizzard Gorehounds "hunt in pairs"; the journal says no one has seen two together. It now reads "Rare. Seen in the eastern foothills."
- Tests: 60 pass, 6 skipped by design (new `tests/battle.spec.ts`: damage chart, wheel readout, ribbon step and reshuffle, reduced-motion ribbon, tech pairings, bestiary keyboard reveal and persistence, no sideways scroll). The guide-checklist test now picks the visible checkbox: once, a hidden copy of the page (kept by the router) also matched.

### Measurements (headless Chrome, no GPU)

| Page / action          | Setup          | FPS  | Worst frame |
| ---------------------- | -------------- | ---- | ----------- |
| /battle ribbon playing | 1440×900       | 60.3 | 17 ms       |
| /battle wheel, 5 spins | 1440×900       | 60.3 | 17 ms       |
| /bestiary, 6 flips     | 1440×900       | 60.3 | 17 ms       |
| /battle ribbon playing | 412 px, CPU ×4 | 60.5 | 17 ms       |
| /battle wheel, 5 spins | 412 px, CPU ×4 | 60.3 | 17 ms       |
| /bestiary, 6 flips     | 412 px, CPU ×4 | 60.0 | 33 ms       |

## Batch 5 — The World (2026-12-11)

Checklist tasks: W-01 to W-07, N-10 (W-08 is the owner's review).

- **Region data** (`src/content/regions.ts`, W-01): the three surface rings and eleven public places (ten towns plus the Glacial Fissure), each with a crest or a snapshot, a kind, a one-line hook (draft copy for C-01) and the ring's element. No underground, celestial or post-Chapter IV places.
- **Pins at canon positions** (W-02): copied from `data/world/enuk_world.json` (pixels of the 1254 px official map), never eyeballed. Checked by eye at zoom: the Meridian pins land on the oasis ruins, the hot-spring lake, the fallen colossus and the golden city. Owner to confirm.
- **Atlas** (`Atlas`, W-03 to W-05): the official map pasted on the page like a photo, with tape and gold corners. It tilts toward the mouse (AN-17); pins drop in on first view and the chosen one bobs (AN-18); ring cards zoom the map to that ring's pins with the pins counter-scaling (AN-19); each ring swaps the weather (AN-20): snow, leaves and fireflies, or blowing sand with a heat shimmer. A readout shows the chosen place and links to its entry below. Keyboard and touch work; reduced motion is flat and still.
- **Region panels** (`RegionPanels`, W-06): one per ring, using the game's own three-plate parallax scenes (Frostfell, Kael-Tora, Luxor) with the ring's weather, a drop-cap intro, chips and an entry card per place. Images are lazy and the panels use `content-visibility: auto`.
- **Strategy-guide spread** (`GuideSpread`, N-10): the Frostfell Rim section map (`world_frostfell_master.png`, added to the manifest as `frostfell-section-map`) with an A–H / 1–8 grid and callouts at the positions in `data/world/frostfell_map.json`: four places, four monster dens, the river crossing and the frozen lake. Map key with grid references, and a 15-item checklist (places, the Fissure's five chests from `data/dungeons/glacial_fissure_iso.json`, monsters, the two shops in `data/towns/frostfell.json`) saved in this browser (`enuk.guide.frostfell.v1`) with a progress bar, Clear and a "100% complete!" starburst.
- **Phones** (W-07): ring cards become a row of tabs; readout under the map; panels and the spread stack; the jump links hide under 560 px. No sideways scroll (tested at 412 px).
- **Heat shimmer, measured twice:** an SVG `<animate>` on the turbulence seed made Chrome redraw the filter every frame (60 → 29 fps), so the seed is now stepped from JS at 6 fps. Blowing sand animating over the filtered map still forced a redraw each frame (27 fps), so on desktop the shimmer replaces the sand on the atlas; phones (no shimmer) keep the sand, and so does the Meridian panel.
- **Test fix:** the reduced-motion particle checks matched a CSS-module class name, which production builds rename, so they could never fail. Particles now carry `data-fx="particles"`, and the world test first proves particles are on in full motion.
- Tests: 46 pass, 6 skipped by design. One run had a single failure in the cover's subscription-card test; the rerun passed.

### Measurements (headless Chrome, no GPU)

| Page / action                         | Setup          | FPS       | Worst frame |
| ------------------------------------- | -------------- | --------- | ----------- |
| /world atlas idle, Frostfell (snow)   | 1440×900       | 48–60     | 50 ms       |
| /world atlas idle, Meridian (shimmer) | 1440×900       | 48–51     | 50 ms       |
| /world ring zooms ×3                  | 1440×900       | 45.3      | 50 ms       |
| /world scrolling the panels           | 1440×900       | 57–58     | 50 ms       |
| /world ring zooms ×3                  | 412 px, CPU ×4 | 58.3–59.0 | 50 ms       |
| /world scrolling the panels           | 412 px, CPU ×4 | 59–60     | 50 ms       |

Desktop numbers carry the same software-painting caveat as Batch 3; re-measure in QA-04. If a real GPU still drops on Meridian, turn the shimmer off first (one CSS rule).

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
