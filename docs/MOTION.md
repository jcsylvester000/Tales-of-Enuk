# Motion register

The 90s feel comes from **stepped** motion: sprites, menus and blinks move in visible jumps (8 to 12 frames per second) instead of smooth modern easing. Only camera-like moves (page turn, parallax, map tilt) stay smooth. Every animation has a reduced-motion fallback, keyed on `:root[data-motion="reduced"]`.

Rules:

- Animate only `transform`, `opacity`, `filter` (sparingly) and `background-position`.
- Blink no faster than 2 times a second (`--blink` token; WCAG 2.3.1 allows 3).
- Loops pause off-screen (IntersectionObserver) or are cheap enough not to matter.
- Timing tokens live in `src/styles/tokens.css`: `--steps-8fps`, `--steps-12fps`, `--blink`, durations and easings.

| ID    | Animation                                                     | Timing                                                                     | Where                               | Reduced motion                         |
| ----- | ------------------------------------------------------------- | -------------------------------------------------------------------------- | ----------------------------------- | -------------------------------------- |
| AN-01 | Nav vein light                                                | smooth (slow loop)                                                         | `NavRail.module.css`                | static line (duration 0)               |
| AN-02 | Nav tabs lift / press                                         | stepped (`steps(1)`)                                                       | `NavRail.module.css`                | colour change only                     |
| AN-03 | Nav walker                                                    | stepped (8 fps sprite, 2 px moves)                                         | `NavWalker`                         | hidden                                 |
| AN-04 | Press Start blink, logo breathe, TV power-off                 | stepped blink / smooth glow / stepped power-off                            | `TitleGate`                         | no blink, no glow pulse, instant close |
| AN-05 | Particles                                                     | smooth drift, stepped twinkle                                              | `Particles`                         | not rendered                           |
| AN-06 | Masthead drop-in + sheen                                      | pop easing (one-time), smooth sheen                                        | `Masthead`                          | letters shown, no sheen                |
| AN-07 | Cover-line flip-in + misprint                                 | smooth flip, stepped jitter                                                | `CoverLine`                         | shown at once                          |
| AN-08 | Starburst spin / pulse                                        | smooth (slow)                                                              | `Starburst`                         | static                                 |
| AN-09 | Button press + sparks                                         | stepped (`steps(1)`, sparks `steps(6)`)                                    | `Button`                            | press only                             |
| AN-10 | Page turn                                                     | smooth (desktop curl), stepped wipe (phones)                               | `PageTurn` + `transitions.css`      | instant swap                           |
| AN-11 | Hero select cursor bob, tile lift, element glow               | stepped bob, snap lift                                                     | `HeroSelect`                        | outline only                           |
| AN-12 | Hero swap: slide-in, light-sweep wipe, counter-rotating rings | smooth                                                                     | `HeroSelect`                        | instant swap, still rings              |
| AN-13 | Stat bars                                                     | stepped segments                                                           | `StatBar`                           | shown full                             |
| AN-14 | Typewriter bio                                                | stepped (60 chars/s)                                                       | `Typewriter`                        | full text at once                      |
| AN-15 | Hero card flip                                                | smooth 3D                                                                  | `HeroSelect`                        | instant                                |
| AN-16 | Arts reel                                                     | stepped 12 fps                                                             | `ArtsReel`                          | still frame; button steps frames       |
| AN-17 | Atlas tilt                                                    | smooth, per frame (pointer, rAF)                                           | `Atlas`                             | flat (photo tilt only)                 |
| AN-18 | Map pins drop / active pin bob                                | stepped (`steps(8)` drop, `steps(4)` bob)                                  | `Atlas`                             | pins shown, still                      |
| AN-19 | Ring zoom                                                     | smooth 700 ms (pins counter-scale)                                         | `Atlas`                             | instant                                |
| AN-20 | Weather swap + heat shimmer                                   | particles; shimmer seed stepped 6 fps from JS, desktop only                | `Atlas`, `RegionPanels`             | no particles, no shimmer               |
| AN-21 | Parallax                                                      | smooth                                                                     | `Parallax` (heroes, `RegionPanels`) | flat                                   |
| AN-22 | Affinity Wheel spin + arrows                                  | spin 650 ms overshoot; slice pop `steps(3)`; arrows draw `steps(10)`       | `AffinityWheel`                     | no spin, arrows shown, highlight only  |
| AN-23 | Turn ribbon                                                   | one beat per 1.4 s; slide `steps(5)`; clock bars `steps(6)`                | `TurnRibbon`                        | never auto-plays; "Next turn" button   |
| AN-24 | Holo foil                                                     | follows the pointer (CSS vars), fade `steps(3)`                            | `TechCards`                         | none                                   |
| AN-25 | Bestiary reveal                                               | flip `steps(8)` + white flash `steps(4)`                                   | `MonsterManual`                     | instant swap, no flash                 |
| AN-26 | Coverflow                                                     | per scroll event (Embla), no CSS transition                                | `Coverflow`                         | flat slider, no tilt                   |
| AN-27 | Poster unfold                                                 | 4 panels `steps(8)`, staggered 150 ms; creases fade in                     | `UnfoldLightbox`                    | fade in                                |
| AN-28 | Glyph lighting                                                | stroke draw `steps(8)` + glow; sparks `steps(7)`; wrong = shake `steps(6)` | `CodexGame`                         | drawn at once, no sparks or shake      |
| AN-29 | CRT power-on                                                  | squash `steps(6)` on first play; static `steps(4)`                         | `CrtPlayer`                         | no squash, still static                |
| AN-30 | Cassette reels                                                | `steps(8)` spin only while playing                                         | `CassetteDeck`                      | reels still                            |
| AN-31 | Cursor sparkle trail                                          | stepped (`steps(6)`)                                                       | `CursorTrail`                       | off                                    |
| AN-32 | Gear loader                                                   | stepped (24 steps per turn)                                                | `GearLoader`                        | still                                  |
| AN-33 | Tear-out card                                                 | tear and fly `steps(9)`; postmark stamp `steps(4)`                         | `TearOutCard`                       | card dims                              |
| AN-34 | Game Over 404                                                 | countdown 1 s ticks; heart blinks `steps(2)`                               | `GameOver`                          | no blink (countdown still stoppable)   |
| AN-35 | Sticker slap                                                  | pop easing (one-time)                                                      | `Sticker`                           | shown at once                          |
| AN-36 | Footer buggy                                                  | stepped (280 steps across)                                                 | `FooterBuggy`                       | hidden                                 |
| AN-37 | Konami egg                                                    | troop marches 12 s linear; one screen shake `steps(6)`                     | `Konami`                            | walkers stand still; no shake          |
| AN-38 | Spread corner curl                                            | smooth (hover)                                                             | `Spread`                            | small static curl                      |
| AN-39 | Marker circles                                                | stepped draw (`steps(12)`)                                                 | `MagShot`                           | drawn at once                          |
| AN-41 | Fall-out subscription card                                    | smooth flutter (one-time)                                                  | `FalloutCard`                       | appears in place                       |
| AN-42 | Demo disc                                                     | smooth spin, faster while loading; rainbow conic sheen                     | `DemoDisc`                          | still disc                             |
| AN-43 | Attract mode                                                  | hero pages flip `steps(8)` every 3.2 s; PRESS START blinks                 | `AttractMode`                       | never runs (also off on phones)        |
| AN-44 | Memory Card save bar                                          | stepped (`steps(10)`)                                                      | `MemoryCard`                        | instant save                           |
| AN-45 | VHS overlay                                                   | tracking band `steps(24)`, OSD fades `steps(2)`; switchable                | `CrtPlayer`                         | no rolling band                        |
| AN-46 | 16-bit mode                                                   | n/a (filter)                                                               | `Bit16Filter` + `globals.css`       | unaffected                             |
| AN-47 | NEW! tags / marquee                                           | stepped blink, smooth scroll                                               | `NewTag`, `Marquee`                 | static                                 |

All AN-xx rows from the plan are now in this table.
