# Credits and licences

## Game art and names

All characters, art, names, logos and world content of **ENUK – Tales of Luna** belong to the Enuk studio. They are copied from the game project by `scripts/import-assets.ts` and may not be reused outside this site without permission.

## Music and sound

The sampler-tape tunes (Frostfell Lullaby, Turn Clock Shuffle, Neon Dome Nights) and every UI cue are original, written for this site and synthesised in the browser (`src/lib/chiptune.ts`, `src/lib/sound.ts`). Since Batch 15 the site also carries two tracks from the game's own soundtrack, on the From the Game page (`/media/footage`): The Last Snow Light (`public/media/music/the-last-snow-light.mp3`, the World Map and town theme) and the battle theme (`public/media/music/enuk-battle.mp3`). They are copied unchanged from the game's `audio/music/` folder at the studio's request and belong to the Enuk studio. The game's ASSETS_AND_CREDITS.md does not yet record their licence; the studio is to add it.

## Game footage

Batch 18: the art and level data of Smash and Clash (`public/assets/arcade/smash/`) and Lyra's sprite sheets (`public/assets/pixel/lyra-canon-*.webp`) come from the game and belong to the Enuk studio. The games' sound effects are made in the browser; Smash and Clash plays the battle theme listed above when sound is on.

Batch 17 adds the owner's captures of Malakor's Single Techs (cut into one clip per Tech, `public/media/techs/malakor/`) and of the Glass-Dust Rally (`public/media/dev/glass-dust-rally.mp4`), cropped to the game view. The rally buggies (`public/assets/vehicles/`) are the game's baked sprite stacks, and the web race uses the game's track and handling data.

The intro film (`public/media/intro/`) was made by the studio for the game and the site; the site only re-encodes it for the web.

The two clips on the From the Game page (`public/media/dev/`) were captured from the game in development by the studio. The site crops the debug window frame and blurs one on-screen panel.

## Fonts

All fonts are self-hosted from the `@fontsource` packages and are licensed under the **SIL Open Font License 1.1** (https://openfontlicense.org). Each licence is in `src/fonts/licenses/`.

| Font               | Designer                       | Used for                |
| ------------------ | ------------------------------ | ----------------------- |
| Bungee             | David Jonathan Ross            | Magazine display type   |
| Cinzel             | Natanael Gama                  | Hero names and places   |
| Cormorant Garamond | Christian Thalmann (Catharsis) | Lore and story text     |
| Nunito Sans        | Jacques Le Bailly              | Interface and body text |
| Press Start 2P     | CodeMan38                      | Pixel HUD text          |

**Talri** (`src/fonts/talri-400-normal.woff2`) is the studio's own font for the Enukar alphabet, made for ENUK – Tales of Luna (DEC-137; source `7 - Documentation/Enuk/Lore/Enukar/Talri.ttf`). It is part of the game's art, not an open-licence font. Used on the Language pages.

## Software

Next.js, React, Tailwind CSS, Motion, Embla Carousel, Howler.js, sharp and Playwright, each under its own open-source licence (see `node_modules/<package>/LICENSE`).

Batch 20 (Issue #02): the Christmas cover, the anime opening (`public/media/intro/enuk-anime*`), its artwork, the prologue art and the six new tracks in `public/media/music/` were made by the studio for the game. The site re-encodes them for the web.
