/**
 * Batch 15 "Straight from the game": captures and music taken from the game build in development.
 * Encodes live in public/media/dev (window chrome cropped; the battle clip's enemy health panel is blurred).
 * Tracks live in public/media/music, copied from the game's audio/music folder.
 */
import type { FilmId } from "@/lib/intro";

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

/** Intro films (src/lib/intro.ts): the anime opening plays on an idle cover, the 20-second film on every arrival. */
export const INTROS: (Clip & { film: FilmId; again: string })[] = [
  {
    id: "intro-anime",
    film: "anime",
    again: "Watch the anime opening full screen",
    title: "The anime opening",
    src: "/media/intro/enuk-anime.mp4",
    poster: "/media/intro/enuk-anime.jpg",
    width: 1280,
    height: 720,
    length: "0:17",
    caption:
      "New for Christmas: all seven heroes, one guitar, and their names written in Enukar letters. It opens the game now. Leave our cover alone for ten seconds and it plays there too.",
  },
  {
    id: "intro-20",
    film: "intro",
    again: "Watch it full screen, like when you arrive",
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
  fresh?: boolean; // new in this issue
  id: string;
  title: string;
  src: string;
  length: string;
  where: string;
}

/** Batch 20: six instrumentals from the game's audio/music folder (the studio's own track names). */
export const TRACKS: Track[] = [
  {
    id: "hearthlight-fading",
    fresh: true,
    title: "Hearthlight, Fading",
    src: "/media/music/hearthlight-fading.mp3",
    length: "2:49",
    where: "The title theme: the first music you hear at the main menu.",
  },
  {
    id: "anime-opening",
    fresh: true,
    title: "The anime opening, full length",
    src: "/media/music/anime-opening.mp3",
    length: "1:58",
    where: "The film uses seventeen seconds of it. Here is the whole song, guitars and all.",
  },
  {
    id: "the-legend",
    fresh: true,
    title: "The Legend",
    src: "/media/music/the-legend.mp3",
    length: "1:41",
    where: "Plays when you start a new game.",
  },
  {
    id: "the-tale-of-the-clock",
    fresh: true,
    title: "The Tale of the Clock",
    src: "/media/music/the-tale-of-the-clock.mp3",
    length: "1:49",
    where: "A story told by lantern light. That's all we're saying.",
  },
  {
    id: "the-heart-of-vagris",
    fresh: true,
    title: "The Heart of Vagris",
    src: "/media/music/the-heart-of-vagris.mp3",
    length: "2:55",
    where: "For the deep places of the mountain.",
  },
  {
    id: "the-glacial-hold",
    fresh: true,
    title: "The Glacial Hold",
    src: "/media/music/the-glacial-hold.mp3",
    length: "1:04",
    where: "Ice, and somebody standing their ground on it.",
  },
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
