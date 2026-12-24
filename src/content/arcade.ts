/** Batch 18 The arcade: cabinets you can play on the site, the stamp card, and prize prices. */
export type StampId =
  | "walk"
  | "shards"
  | "prism"
  | "codex"
  | "quiz"
  | "rally"
  | "podium"
  | "smash"
  | "smash-s"
  | "manual"
  | "trip"
  | "spin"
  | "daily"
  | "hero"
  | "reader"
  | "legend"
  | "secret";

export const STAMPS: { id: StampId; name: string; how: string; href?: string }[] = [
  { id: "smash", name: "Behemoth Beater", how: "Clear the stage in Smash and Clash.", href: "/arcade/smash-and-clash" },
  { id: "smash-s", name: "Untouchable", how: "Clear Smash and Clash with an S rank.", href: "/arcade/smash-and-clash" },
  { id: "rally", name: "Sand in the Gears", how: "Finish a Glass-Dust Rally race.", href: "/arcade/rally" },
  { id: "podium", name: "Dune Champion", how: "Win a Glass-Dust Rally race.", href: "/arcade/rally" },
  { id: "prism", name: "Let There Be Light", how: "Open the vault door with the sun beam.", href: "/quests/vaults" },
  { id: "codex", name: "Glyph Reader", how: "Match every glyph in the Talen Codex.", href: "/language/talen" },
  { id: "quiz", name: "Tongue-Tied No More", how: "Finish the Enukar pop quiz.", href: "/language" },
  { id: "walk", name: "Snow on Your Boots", how: "Take a hero for a walk.", href: "/heroes/lyra" },
  { id: "shards", name: "Moonlight Collector", how: "Find all six moon shards in the snow.", href: "/heroes/lyra" },
  { id: "manual", name: "Field Researcher", how: "Reveal a creature in the Monster Manual.", href: "/battle/bestiary" },
  { id: "trip", name: "Pack Your Bags", how: "Let us pick your destination.", href: "/world/destinations" },
  { id: "spin", name: "Kicking the Tyres", how: "Turn a rally buggy round.", href: "/gallery/garage" },
  { id: "daily", name: "Good Eye", how: "Name the creature of the day.", href: "/arcade#today" },
  {
    id: "hero",
    name: "Know Thyself",
    how: "Find out which hero you are.",
    href: "/heroes/which-hero-are-you",
  },
  { id: "legend", name: "By Lantern Light", how: "Hear the Legend to its end.", href: "/heroes/first-heroes" },
  { id: "reader", name: "Cover to Cover", how: "Open every page of this issue.", href: "/#contents" },
  { id: "secret", name: "Old Code, Old Friend", how: "A secret. Players of a certain age know it by heart." },
];

/** Prize counter prices in Arcade Tokens (asset ids from src/content/quests.ts PRIZES). */
export const PRICES: Record<string, number> = {
  "q-prize-mini-arcade-cabinet": 5,
  "q-prize-neon-sun-lantern": 8,
  "q-prize-sun-disc-clock": 10,
  "q-prize-oasis-statue": 12,
  "q-prize-golden-palm-fountain": 15,
  "q-prize-arena-champion-banner": 18,
  "q-prize-dune-racer-trophy": 20,
};

export interface Cabinet {
  href: string;
  name: string;
  line: string;
  controls: string;
  best?: string; // key in ArcadeSave.best
  asset?: string;
  img?: string;
  stamp: StampId;
}
export const CABINETS: Cabinet[] = [
  {
    href: "/arcade/smash-and-clash",
    name: "Smash and Clash",
    line: "Malakor, one sword, and an Ice Behemoth at the end of the level.",
    controls: "Side-scroller. Keyboard or touch.",
    best: "smash",
    img: "/assets/arcade/smash/card.webp",
    stamp: "smash",
  },
  {
    href: "/arcade/rally",
    name: "Glass-Dust Rally",
    line: "Three laps round the Mirage Oasis against five rivals.",
    controls: "Racing. Keyboard or touch.",
    best: "rally",
    img: "/media/dev/glass-dust-rally.jpg",
    stamp: "rally",
  },
  {
    href: "/quests/vaults",
    name: "Prism Vault",
    line: "Bend the sun beam into the sealed door.",
    controls: "Puzzle. Click or tap.",
    asset: "q-pz-relic-chest",
    stamp: "prism",
  },
  {
    href: "/language/talen",
    name: "Talen Codex",
    line: "Match the old glyphs to what they mean.",
    controls: "Matching. Click or tap.",
    asset: "lang-talen-circle",
    stamp: "codex",
  },
];
