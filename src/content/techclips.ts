/**
 * Batch 17 Malakor's Single Techs, filmed in the game's battle sandbox (the owner's capture, 2026-12-21) and cut
 * one clip per Tech. Gauge costs and effects come from the game's data/battle/hero_moves.json.
 * The capture's enemy health panel is blurred (it names a foe the site keeps secret).
 */
export interface TechClip {
  slug: string;
  name: string;
  gauge: 1 | 2 | 3;
  what: string;
}

export const MALAKOR_TECHS: TechClip[] = [
  {
    slug: "aether-surge",
    name: "Aether Surge",
    gauge: 1,
    what: "Draws the aether in and gives every ally a Gauge bar back.",
  },
  {
    slug: "sonic-blade",
    name: "Sonic Blade",
    gauge: 1,
    what: "Four crescent shock-waves off the blade, at every foe.",
  },
  {
    slug: "biome-tempest",
    name: "Biome Tempest",
    gauge: 1,
    what: "Calls the land's own weather down on every foe: freeze, burn or quake.",
  },
  {
    slug: "celestial-aegis",
    name: "Celestial Aegis",
    gauge: 1,
    what: "A dome of light: the whole party shrugs off a turn.",
  },
  {
    slug: "grand-horizon",
    name: "Grand Horizon",
    gauge: 1,
    what: "One long, straight cut that goes clean through armour.",
  },
  {
    slug: "biome-overdrive",
    name: "Biome Overdrive",
    gauge: 2,
    what: "The gauntlet runs hot and the biome hits everything at once, three times.",
  },
  {
    slug: "gauntlet-of-dawn",
    name: "Gauntlet of Dawn",
    gauge: 2,
    what: "A punch of sunrise that leaves the target open.",
  },
  {
    slug: "sovereign-horizon",
    name: "Sovereign Horizon",
    gauge: 3,
    what: "His strongest: a leap into the light and a strike that ignores armour.",
  },
];

export const techClipSrc = (hero: string, slug: string) => `/media/techs/${hero}/${slug}.mp4`;
export const techClipPoster = (hero: string, slug: string) => `/media/techs/${hero}/${slug}.jpg`;
