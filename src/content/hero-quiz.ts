import type { HeroSlug } from "./heroes";

/**
 * Batch 19 "Which hero are you?", the magazine personality quiz. Every answer leans on what the hero files on this
 * site already say (heroes.ts bios, roles, quotes); nothing here is new lore. Each answer gives 2 points to the first
 * hero and 1 to the second. Each hero is first in four answers and second in four.
 */
export interface QuizAnswer {
  text: string;
  to: [HeroSlug, HeroSlug];
}
export interface QuizQuestion {
  q: string;
  answers: QuizAnswer[];
}

export const HERO_QUIZ: QuizQuestion[] = [
  {
    q: "A sealed door blocks the tunnel. What do you do?",
    answers: [
      { text: "Cut a way through, and go first.", to: ["malakor", "kaelen"] },
      { text: "Ask the shadows what's on the other side.", to: ["vesper", "lyra"] },
      { text: "Lean on it. Doors give up eventually.", to: ["bardock", "kaelen"] },
      { text: "Ask everyone to stand back, politely, and light a fuse.", to: ["cera", "malakor"] },
    ],
  },
  {
    q: "It's your turn to look after the camp. What does everyone remember?",
    answers: [
      { text: "Stew for all, and you ate last.", to: ["lyra", "syd"] },
      { text: "You stood at the edge of the firelight all night.", to: ["kaelen", "syd"] },
      { text: "You carried the pot, the table and the firewood in one trip.", to: ["cera", "bardock"] },
      { text: "Supper at midnight. Nobody asked what was in it.", to: ["vesper", "lyra"] },
    ],
  },
  {
    q: "Something with a lot of teeth jumps at your friend.",
    answers: [
      { text: "You step in and take the hit. Then you hit back.", to: ["syd", "kaelen"] },
      { text: "You got there before it landed.", to: ["malakor", "cera"] },
      { text: "Your friend is patched up before they know they're hurt.", to: ["lyra", "syd"] },
      { text: "It hits you instead. You were standing there already.", to: ["kaelen", "bardock"] },
    ],
  },
  {
    q: "A free afternoon in Neo-Luxor!",
    answers: [
      { text: "A long sit in the sun. A very long sit.", to: ["bardock", "vesper"] },
      { text: "The dune races. Obviously.", to: ["malakor", "cera"] },
      { text: "The shooting gallery, until they ask you to stop winning.", to: ["cera", "malakor"] },
      { text: "Somewhere quiet, with old things in glass cases.", to: ["lyra", "vesper"] },
    ],
  },
  {
    q: "What do people get wrong about you?",
    answers: [
      { text: "They step out of my way. They don't have to.", to: ["vesper", "malakor"] },
      { text: "They offer to carry my bag. They can't.", to: ["cera", "lyra"] },
      { text: "They think I'm slow. I'm on holiday.", to: ["bardock", "malakor"] },
      { text: "They think I don't care. I just don't say it.", to: ["syd", "vesper"] },
    ],
  },
  {
    q: "Pick a promise to keep.",
    answers: [
      { text: "I'll go down there, so nobody else has to.", to: ["malakor", "cera"] },
      { text: "Nobody gets past this gate.", to: ["kaelen", "syd"] },
      { text: "The next blow is mine, not yours.", to: ["syd", "kaelen"] },
      { text: "I'll be there when the lights go out.", to: ["vesper", "bardock"] },
    ],
  },
  {
    q: "Read us the last line in your diary.",
    answers: [
      { text: "I had a feeling this would happen.", to: ["lyra", "vesper"] },
      { text: "Found a nice hill. Will stay a while.", to: ["bardock", "lyra"] },
      { text: "Held the line. Again.", to: ["kaelen", "bardock"] },
      { text: "Forty hits today, all of them on me. Good day.", to: ["syd", "cera"] },
    ],
  },
];

export const HERO_RESULT: Record<HeroSlug, string> = {
  malakor:
    "You're through the door while everyone else is still reading the sign. People follow you, mostly because you've already gone.",
  lyra: "You notice things early and you look after everyone quietly. If nobody got hurt today, it's probably your doing.",
  vesper:
    "People make up their minds about you from across the street. The few who come closer find out how loyal you are.",
  kaelen: "You don't start fights and you don't move. Whatever is behind you is the safest place in Enuk.",
  bardock: "Nothing hurries you and nothing breaks you. You treat every bad day as part of a good long holiday.",
  cera: "Softly spoken, and by far the loudest one here. You really don't know your own strength, so please put the anvil down.",
  syd: "You count your day by the trouble you kept away from other people. You'd never mention it, so we just did.",
};

/** Points for a list of picked answers (one index per question). Ties go to the hero picked first most recently. */
export function scoreQuiz(picks: number[]): { hero: HeroSlug; runnerUp: HeroSlug } {
  const pts = new Map<HeroSlug, number>();
  const last = new Map<HeroSlug, number>();
  picks.forEach((p, i) => {
    const [a, b] = HERO_QUIZ[i].answers[p].to;
    pts.set(a, (pts.get(a) ?? 0) + 2);
    pts.set(b, (pts.get(b) ?? 0) + 1);
    last.set(a, i);
  });
  const order = [...pts.keys()].sort((x, y) => pts.get(y)! - pts.get(x)! || (last.get(y) ?? -1) - (last.get(x) ?? -1));
  return { hero: order[0], runnerUp: order[1] };
}
