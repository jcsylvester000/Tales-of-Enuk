/**
 * M-01 The fold-out posters: only art whose spoiler label in scripts/asset-manifest.json is "None"
 * (Batch 8.1 adds three early side-quest cards: Chapter II–III, no story beats on the art)
 * (the import script refuses anything else). Titles come from the art set; alt text is written for the site.
 * Sources are 1672 × 941, so there is one full-size download per piece (no 4K or phone crops; see Batch 7 notes).
 */
export type PosterKind = "Wallpaper" | "Poster" | "Side Quest";

export interface GalleryItem {
  id: string; // asset id
  kind: PosterKind;
  alt: string;
}

export const GALLERY: GalleryItem[] = [
  {
    id: "xmas-cover",
    kind: "Wallpaper",
    alt: "Merry Christmas from Enuk: the seven heroes in scarves, Santa hats and holly under a lit tree in a snowy village.",
  },
  {
    id: "anime-all-seven",
    kind: "Wallpaper",
    alt: "Anime art: all seven heroes charge towards us through a splash of water in front of a huge orange sun.",
  },
  {
    id: "anime-great-moon",
    kind: "Wallpaper",
    alt: "Anime art: a giant full moon over snowy mountains, with a ruined tower and thin clouds.",
  },
  {
    id: "anime-burning-desert",
    kind: "Wallpaper",
    alt: "Anime art: a blood-red sunset over dunes, with giant broken gears half buried on the horizon.",
  },
  {
    id: "wp02-frostfell-first-snow",
    kind: "Wallpaper",
    alt: "Malakor walks out of Frostfell Post under the aurora as the first snow falls on the village.",
  },
  {
    id: "wp03-glacial-fissure",
    kind: "Wallpaper",
    alt: "Lyra raises her staff and Malakor leaps at a towering ice beast inside a glowing glacier cave.",
  },
  {
    id: "wp05-siege-of-ironwood-watch",
    kind: "Wallpaper",
    alt: "Bardock swings a stone fist and Cera fires a cannon from the walls of Ironwood Watch as dark roots attack.",
  },
  {
    id: "wp06-neo-luxor-at-dusk",
    kind: "Wallpaper",
    alt: "The seven heroes stand together on a neon-lit plaza in Neo-Luxor at sunset.",
  },
  {
    id: "wp01-sealing-of-the-clock",
    kind: "Wallpaper",
    alt: "Robed figures raise their hands before a vast golden sigil of light in a cavern of waterfalls.",
  },
  {
    id: "p11-stand-by-me",
    kind: "Poster",
    alt: "In a desert garage, Syd cuts through a sand serpent with a blazing sword while a mechanic dives for cover.",
  },
  {
    id: "p12-outrun-the-glass-storm",
    kind: "Poster",
    alt: "A dune buggy launches over a dune ahead of a purple-lightning sandstorm, Cera laughing on the gun mount.",
  },
  {
    id: "p14-harpoon-run",
    kind: "Poster",
    alt: "A buggy races beside a raider war rig while Vesper casts and a harpoon line stretches between them.",
  },
  {
    id: "p17-graveyard-of-titans",
    kind: "Poster",
    alt: "The party fights among the bones of a giant fallen machine half buried in desert sand.",
  },
  {
    id: "p22-airstrike-on-the-raider-column",
    kind: "Poster",
    alt: "Rotor airships bomb a column of desert raiders as Malakor directs the strike from a ridge.",
  },
  {
    id: "sq-forgotten-engine-core",
    kind: "Side Quest",
    alt: "Adventurers with lanterns wade through a flooded hall of old machinery as rusted little droids with amber eyes close in.",
  },
  {
    id: "sq-whispers-of-the-dark-ice",
    kind: "Side Quest",
    alt: "Two cloaked travellers push through a blizzard toward a glowing ice cave between standing stones.",
  },
  {
    id: "sq-the-hunt",
    kind: "Side Quest",
    alt: "A party studies a forest town's bounty board, pinned with sketches of the beasts they are paid to hunt.",
  },
];
