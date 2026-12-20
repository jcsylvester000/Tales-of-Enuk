/**
 * Batch 15 "Straight from the game": captures and music taken from the game build in development.
 * Encodes live in public/media/dev (window chrome cropped; the battle clip's enemy health panel is blurred).
 * Tracks live in public/media/music, copied from the game's audio/music folder.
 */
export interface Clip {
  id: string;
  title: string;
  src: string;
  poster: string;
  width: number;
  height: number;
  length: string;
  caption: string;
}

/** Batch 16: intro films. The first one also plays full screen on every arrival (src/lib/intro.ts). */
export const INTROS: Clip[] = [
  {
    id: "intro-20",
    title: "ENUK – Tales of Luna: the intro",
    src: "/media/intro/enuk-intro.mp4",
    poster: "/media/intro/enuk-intro.jpg",
    width: 1280,
    height: 720,
    length: "0:20",
    caption:
      "The film that opens the site: Frostfell at nightfall, Malakor's first swing, a few friends, and something big in the snow.",
  },
];

export const CLIPS: Clip[] = [
  {
    id: "battle-engine",
    title: "The new battle engine",
    src: "/media/dev/battle-engine.mp4",
    poster: "/media/dev/battle-engine.jpg",
    width: 1278,
    height: 456,
    length: "0:21",
    caption:
      "Malakor takes on three frost beasts at the Frostfell Rim: his basic attack, then the full Vagris Slash with its charge, leap and cleave.",
  },
  {
    id: "frostfell-towns",
    title: "A walk through Frostfell",
    src: "/media/dev/frostfell-towns.mp4",
    poster: "/media/dev/frostfell-towns.jpg",
    width: 960,
    height: 542,
    length: "1:19",
    caption:
      "The new town sprites in Frostfell, from day into night: a chat with the locals and a look round Marta's shop.",
  },
];

export interface Track {
  id: string;
  title: string;
  src: string;
  length: string;
  where: string;
}

export const TRACKS: Track[] = [
  {
    id: "last-snow-light",
    title: "The Last Snow Light",
    src: "/media/music/the-last-snow-light.mp3",
    length: "1:01",
    where: "Plays on the World Map and in the towns of Frostfell.",
  },
  {
    id: "battle",
    title: "Battle theme",
    src: "/media/music/enuk-battle.mp3",
    length: "1:11",
    where: "Plays when a fight breaks out on the snowfields.",
  },
];
