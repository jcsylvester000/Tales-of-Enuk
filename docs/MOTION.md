# Motion register

The 90s feel comes from **stepped** motion: sprites, menus and blinks move in visible jumps (8 to 12 frames per second) instead of smooth modern easing. Only camera-like moves (page turn, parallax, map tilt) stay smooth. Every animation has a reduced-motion fallback, keyed on `:root[data-motion="reduced"]`.

Rules:

- Animate only `transform`, `opacity`, `filter` (sparingly) and `background-position`.
- Blink no faster than 2 times a second (`--blink` token; WCAG 2.3.1 allows 3).
- Loops pause off-screen (IntersectionObserver) or are cheap enough not to matter.
- Timing tokens live in `src/styles/tokens.css`: `--steps-8fps`, `--steps-12fps`, `--blink`, durations and easings.

| ID    | Animation                     | Timing                                       | Where                          | Reduced motion           |
| ----- | ----------------------------- | -------------------------------------------- | ------------------------------ | ------------------------ |
| AN-01 | Nav vein light                | smooth (slow loop)                           | `NavRail.module.css`           | static line (duration 0) |
| AN-02 | Nav tabs lift / press         | stepped (`steps(1)`)                         | `NavRail.module.css`           | colour change only       |
| AN-03 | Nav walker                    | stepped (8 fps sprite, 2 px moves)           | `NavWalker`                    | hidden                   |
| AN-04 | Press Start blink             | stepped                                      | Batch 3                        | no blink                 |
| AN-05 | Particles                     | smooth drift, stepped twinkle                | `Particles`                    | not rendered             |
| AN-06 | Masthead drop-in + sheen      | pop easing (one-time), smooth sheen          | `Masthead`                     | letters shown, no sheen  |
| AN-07 | Cover-line flip-in + misprint | smooth flip, stepped jitter                  | `CoverLine`                    | shown at once            |
| AN-08 | Starburst spin / pulse        | smooth (slow)                                | `Starburst`                    | static                   |
| AN-09 | Button press + sparks         | stepped (`steps(1)`, sparks `steps(6)`)      | `Button`                       | press only               |
| AN-10 | Page turn                     | smooth (desktop curl), stepped wipe (phones) | `PageTurn` + `transitions.css` | instant swap             |
| AN-13 | Stat bars                     | stepped segments                             | `StatBar`                      | shown full               |
| AN-21 | Parallax                      | smooth                                       | `Parallax`                     | flat                     |
| AN-31 | Cursor sparkle trail          | stepped (`steps(6)`)                         | `CursorTrail`                  | off                      |
| AN-32 | Gear loader                   | stepped (24 steps per turn)                  | `GearLoader`                   | still                    |
| AN-35 | Sticker slap                  | pop easing (one-time)                        | `Sticker`                      | shown at once            |
| AN-36 | Footer buggy                  | stepped (280 steps across)                   | `FooterBuggy`                  | hidden                   |
| AN-41 | Fall-out subscription card    | smooth flutter (one-time)                    | `FalloutCard`                  | appears in place         |
| AN-38 | Spread corner curl            | smooth (hover)                               | `Spread`                       | small static curl        |
| AN-39 | Marker circles                | stepped draw (`steps(12)`)                   | `MagShot`                      | drawn at once            |
| AN-44 | Memory Card save bar          | stepped (`steps(10)`)                        | `MemoryCard`                   | instant save             |
| AN-46 | 16-bit mode                   | n/a (filter)                                 | `Bit16Filter` + `globals.css`  | unaffected               |
| AN-47 | NEW! tags / marquee           | stepped blink, smooth scroll                 | `NewTag`, `Marquee`            | static                   |

Later batches add AN-04, AN-11 to AN-30, AN-33, AN-34, AN-37, AN-40 to AN-43 and AN-45 to this table as they are built.
