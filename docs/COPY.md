# Copy register (C-01)

Every claim on the site about how the game works, and every in-world fact the copy leans on, comes from the game's own files. This register says where. Voice: a 90s game-magazine writer (short, punchy, second person, a joke where it fits) for headlines and decks; the Cormorant lore voice for world text; plain sentences for anything a visitor must act on (forms, errors, settings).

| Page                                  | Copy                                                          | Source of the claims                                                                                                                                                |
| ------------------------------------- | ------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Cover                                 | Cover lines, news ticker, issue box                           | Each line points at a page that backs it; price and dates are part of the fiction (no sales)                                                                        |
| The World                             | Ring intros, 11 place hooks                                   | `data/world/enuk_world.json` (`_canon` notes), DEC-046, `data/towns/*.json`; hooks claim no mechanics                                                               |
| The World, guide spread               | Callout notes, checklist, Power Tip                           | `data/world/frostfell_map.json`, `data/dungeons/glacial_fissure_iso.json` (chests, 650 G), `data/towns/frostfell.json` (shops), `data/lore/journal.json` (monsters) |
| Heroes                                | Names, titles, races, quotes, bios, joins, Arts, tips, grades | Codex II; `Enuk_Mechanics_01_Levels_Abilities_Combos.xlsx` (Recruit & Join, Abilities, Combos, Lv 90 anchors); each tip restates one Art's effect (see `heroes.ts`) |
| Battle Guide                          | Affinity Wheel, damage chart, turn clock, Power Tips          | `core/systems/elements.gd`, `core/systems/battle_rules.gd`; each tip has a `source` field in `battle.ts`                                                            |
| Bestiary                              | 15 entries                                                    | `data/lore/journal.json` Bestiary (unlock start/ch2), `data/actors/frost_bitten_wendigo.tres`, `data/actors/rusted_maintenance_droid.tres` (no level: provisional)  |
| Gallery                               | Titles, alt text                                              | Art-set titles; alt text describes the picture only                                                                                                                 |
| The World, bounty board               | Heading, 7 poster alt texts                                   | Side quest "The Hunt" (Ch. III); the posters carry no names, so neither does the alt text (target names are not approved yet)                                       |
| Gallery, storyboard dev diary         | Act titles, 18 captions, concept notes                        | `Enuk_Storyboard_Prompts_v1.1_2026-12-13.xlsx` (Main Story: scene titles, on-screen text); captions describe only what the panel shows                              |
| Gallery, Scrap-Forge garage           | Chassis notes, part names, slot names, extra machines         | `art/FORTRESS_BUGGY_PROMPTS.md` (tiers, hardpoints, Ignition-Spark), `data/ui/gallery.json` (names); turret placement is our inference; no stats                    |
| The World, Neo-Luxor locals           | 5 names, titles, lines                                        | `data/towns/luxor.json` `npcs` (lines quoted as written; Kip's title "Child" printed as "Neo-Luxor local")                                                          |
| Footer, NEWS.md                       | Concept-art notice, news bulletins                            | Owner request 2026-12-14: say plainly that most art is concept art and will look different in the final game                                                        |
| Talen Codex                           | Glyph meanings, intro                                         | `7 - Documentation/Enuk/Design/Enuk_Endgame_and_Language.md` §1 (seed set; concepts only); FIRE/ICE/EARTH are new drafts (Q-144)                                    |
| Media                                 | Trailer captions, notes                                       | Narration from `enuk-intro-remotion/src/EnukIntro.tsx` (held until Q-142)                                                                                           |
| Back Pages, Editor's Desk, Fan Shrine | Letters, hotline, reviews, contest, ads, guestbook            | Each fact has a `source` note in `backpages.ts` / `ads.ts`; hero voices follow `Enuk_Character_Sheets.md`; everything is labelled in-world fiction on the page      |

Rules kept in the pass:

- No placeholder copy (the "Still at the printer!" page was removed once every section was built).
- No review scores, critic quotes or real reader names; letters and guestbook entries are labelled fiction.
- Fictional phone numbers use 555-01xx only.
- No real brands, magazines or browser names (the fan page's badges are in-world).
- Spoiler policy from the plan §5 applies to every line, alt text included.
