import type { ElementId } from "./elements";
import type { ParticleKind } from "@/components/fx/Particles";

/**
 * W-01 The World page's data: the three surface rings and the public places in each.
 *
 * Positions are copied from the game's canon map data, never eyeballed:
 *   - `p` (atlas pins): data/world/enuk_world.json, pixels of art/world/enuk_world_official.png (1254 px square)
 *   - GUIDE_MAP (strategy-guide spread): data/world/frostfell_map.json, pixels of
 *     art/world/frostfell/world_frostfell_master.png (1254 px square)
 *
 * Spoiler policy: only places a player reaches on the surface by Chapter IV are listed. No underground,
 * celestial or late-game sites, and the hooks say what a place looks like, never what happens there.
 * Hooks were checked in the copy pass (C-01): each one paraphrases a canon note (enuk_world.json `_canon`,
 * DEC-046, the town data) or is flavour that claims no mechanic.
 */

export const MAP_SIZE = 1254;

export type RingId = "frostfell" | "heartlands" | "meridian";

export interface Place {
  id: string;
  name: string;
  kind: "Town" | "Outpost" | "Fortress" | "Dungeon" | "Wilds";
  p: [number, number]; // pixel position on the world map
  hook: string;
  crest?: string; // asset id
  photo?: string; // asset id, used when there is no crest
}

/** A wanted poster pinned to a ring's bounty board (The Hunt side quest). No names: the art carries none. */
export interface Bounty {
  id: string; // asset id
  alt: string;
}

export interface Ring {
  id: RingId;
  numeral: string;
  name: string;
  tagline: string;
  chapter: string;
  element: ElementId;
  weather: ParticleKind[];
  heat?: boolean;
  /** Region panel scene: the game's own parallax plates, far → near. */
  scene: [string, string, string];
  intro: string;
  places: Place[];
  /** Optional bounty board under the places (Heartlands: The Hunt, Chapter III). */
  bounties?: Bounty[];
  /** Batch 8.2: a few townsfolk with one of their own lines (data/towns/luxor.json `npcs`). */
  locals?: Local[];
  /** Batch 11: townsfolk of the other towns in this ring (portraits + job; their lines await approval, Q-147). */
  townsfolk?: { town: string; people: Townsperson[] }[];
}

export interface Townsperson {
  id: string; // asset id
  name: string;
  title: string;
}

export interface Local {
  id: string; // asset id
  name: string;
  title: string;
  line: string;
}

export const RINGS: Ring[] = [
  {
    id: "frostfell",
    numeral: "I",
    name: "Frostfell Rim",
    tagline: "The Northern Tundra",
    chapter: "II",
    element: "ice",
    weather: ["snow"],
    scene: ["frostfell-bg", "frostfell-mid", "frostfell-fg"],
    intro:
      "The outer ring is pine, glacier and wind. Roads run between walled posts, rivers freeze hard enough to cross, and the cold has teeth.",
    places: [
      {
        id: "frostfell-post",
        name: "Frostfell Post",
        kind: "Town",
        p: [612, 155],
        crest: "frostfell-crest",
        hook: "A walled trading post on the tundra. Haldor works the forge; Marta keeps the stove lit.",
      },
      {
        id: "northern-wilds",
        name: "Northern Wilds",
        kind: "Wilds",
        p: [579, 121],
        crest: "northern-wilds-crest",
        hook: "Deep pine country between the Post and the Fissure. The elk used to come here.",
      },
      {
        id: "glacial-fissure",
        name: "Glacial Fissure",
        kind: "Dungeon",
        p: [428, 134],
        crest: "fissure-crest",
        hook: "A crack in the ice west of the Post, deep enough to swallow a road. Pack draughts.",
      },
      {
        id: "solitude-outpost",
        name: "Solitude Outpost",
        kind: "Outpost",
        p: [825, 95],
        crest: "solitude-crest",
        hook: "A hideout cut into the north-east cliffs. Few visitors, fewer questions.",
      },
      {
        id: "vagris-citadel",
        name: "Vagris Citadel",
        kind: "Fortress",
        p: [713, 227],
        crest: "vagris-crest",
        hook: "A fortress on the summit of Mount Vagris, the stone wall between the Rim and the Heartlands.",
      },
    ],
  },
  {
    id: "heartlands",
    numeral: "II",
    name: "Verdant Heartlands",
    tagline: "Forest, River and Quarry",
    chapter: "III",
    element: "earth",
    weather: ["leaves", "fireflies"],
    scene: ["kaeltora-far", "kaeltora-mid", "kaeltora-fg"],
    intro:
      "Past the mountain wall the world turns green. Old forest, waterfalls and farmland feed every ring, which is why everyone wants to hold it.",
    places: [
      {
        id: "ironwood-watch",
        name: "Ironwood Watch",
        kind: "Town",
        p: [585, 286],
        crest: "ironwood-crest",
        hook: "A watchtower town in the iron-barked forest. Its walls have been tested before.",
      },
      {
        id: "kael-tora",
        name: "Kael-Tora",
        kind: "Town",
        p: [362, 440],
        crest: "kaeltora-crest",
        hook: "The elven city in the branches of a giant canopy tree. Mind the bridges.",
      },
      {
        id: "stonehaven-basin",
        name: "Stonehaven Basin",
        kind: "Town",
        p: [1000, 760],
        crest: "stonehaven-crest",
        hook: "A quarry town in the eastern basin, built from the stone it cuts.",
      },
    ],
    bounties: [
      { id: "bounty-bog-hound", alt: "Wanted poster: a moss-matted hound snarling in a swamp." },
      { id: "bounty-canopy-maw", alt: "Wanted poster: a plant creature with a huge thorned jaw." },
      { id: "bounty-canopy-skitterling", alt: "Wanted poster: a many-legged thorny crawler in the undergrowth." },
      { id: "bounty-thorn-chittermite", alt: "Wanted poster: a spiked, beetle-backed mite with hooked legs." },
      { id: "bounty-thorn-clawstrider", alt: "Wanted poster: a grey, spined beast mid-roar." },
      { id: "bounty-timber-rendmaw", alt: "Wanted poster: a bark-skinned brute crouched among the trees." },
      { id: "bounty-verdant-drake", alt: "Wanted poster: a leaf-winged drake rearing over the forest." },
    ],
  },
  {
    id: "meridian",
    numeral: "III",
    name: "Sunken Meridian",
    tagline: "The Inner Desert",
    chapter: "IV",
    element: "fire",
    weather: ["sand"],
    heat: true,
    locals: [
      {
        id: "local-zahra",
        name: "Zahra",
        title: "Grand Bazaar Arms",
        line: "Sunforged steel — quenched in oasis water under a noon sky. The desert's finest.",
      },
      {
        id: "local-faisal",
        name: "Faisal the Magnificent",
        title: "Oasis Emporium",
        line: "For you? Fair price. For the arena crowd? Magnificent price.",
      },
      { id: "local-rashid", name: "Rashid", title: "Arcade Host", line: "Gold stays gold; tokens are for fun." },
      {
        id: "local-kip",
        name: "Kip",
        title: "Neo-Luxor local",
        line: "I won forty tokens on the dune racer! Then I lost forty-one.",
      },
      {
        id: "local-idris",
        name: "Nomad Idris",
        title: "Caravan Guide",
        line: "Drink before you're thirsty and never trust a mirage.",
      },
    ],
    townsfolk: [
      {
        town: "Aethel-Sol",
        people: [
          { id: "local-aethelsol-tamsin", name: "Tamsin", title: "Rust-Garage Mechanic" },
          { id: "local-aethelsol-kadir", name: "Kadir", title: "Buggy Rentals" },
          { id: "local-aethelsol-imani", name: "Imani", title: "Bounty Board" },
          { id: "local-aethelsol-selim", name: "Old Selim", title: "Water-seller" },
          { id: "local-aethelsol-nell", name: "Nell", title: "Cantina Keeper" },
        ],
      },
      {
        town: "Mirage Oasis",
        people: [
          { id: "local-mirage-amaru", name: "Amaru", title: "High Sun-Priestess" },
          { id: "local-mirage-zephra", name: "Zephra", title: "Master Alchemist" },
          { id: "local-mirage-hadi", name: "Hadi", title: "Glassblower" },
          { id: "local-mirage-lark", name: "Lark", title: "Turbo-kit Mechanic" },
          { id: "local-mirage-oona", name: "Oona", title: "Bathhouse Keeper" },
        ],
      },
      {
        town: "Scrap-Forge",
        people: [
          { id: "local-scrapforge-hesk", name: "Hesk", title: "Master Armorer" },
          { id: "local-scrapforge-ilse", name: "Ilse Varn", title: "Head Scholar" },
          { id: "local-scrapforge-pell", name: "Pell", title: "Buggy Gunsmith" },
          { id: "local-scrapforge-mags", name: "Mags", title: "Salvage Boss" },
          { id: "local-scrapforge-tobin", name: "Tobin", title: "Power-station Engineer" },
        ],
      },
    ],
    scene: ["luxor-far", "luxor-mid", "luxor-fg"],
    intro:
      "The innermost ring is sand melted into glass. Buggies outrun the storms, salvagers pick over fallen giants, and the lights of a domed city glow all night.",
    places: [
      {
        id: "aethel-sol",
        name: "Aethel-Sol",
        kind: "Town",
        p: [397, 680],
        photo: "aethel-sol-town",
        hook: "A cliffside oasis port carved into sandstone ruins. Every desert road starts here.",
      },
      {
        id: "mirage-oasis",
        name: "Mirage Oasis",
        kind: "Town",
        p: [700, 430],
        photo: "mirage-oasis-town",
        hook: "Hot springs to the north, across the glass-smelted dunes. Leave before the storm does.",
      },
      {
        id: "scrap-forge",
        name: "Scrap-Forge Outpost",
        kind: "Outpost",
        p: [822, 669],
        photo: "scrap-forge-town",
        hook: "Salvagers living in the shadow of a fallen colossus. Everything here used to be something bigger.",
      },
      {
        id: "neo-luxor",
        name: "Neo-Luxor",
        kind: "Town",
        p: [627, 822],
        crest: "luxor-crest",
        hook: "A neon-domed city in the heart of the desert. It never turns its lights off.",
      },
    ],
  },
];

export const ringById = (id: RingId): Ring => RINGS.find((r) => r.id === id) ?? RINGS[0];

/**
 * AN-19 Where the atlas zooms for each ring: the bounding box of the ring's pins plus a margin,
 * as fractions of the map. Derived, so it follows the data.
 */
export function ringFocus(ring: Ring): { cx: number; cy: number; scale: number } {
  const xs = ring.places.map((p) => p.p[0]);
  const ys = ring.places.map((p) => p.p[1]);
  const pad = 150;
  const x0 = Math.max(0, Math.min(...xs) - pad);
  const x1 = Math.min(MAP_SIZE, Math.max(...xs) + pad);
  const y0 = Math.max(0, Math.min(...ys) - pad);
  const y1 = Math.min(MAP_SIZE, Math.max(...ys) + pad);
  const scale = Math.min(2.2, Math.max(1, MAP_SIZE / Math.max(x1 - x0, y1 - y0)));
  return { cx: (x0 + x1) / 2 / MAP_SIZE, cy: (y0 + y1) / 2 / MAP_SIZE, scale };
}

/* ------------------------------------------------------------------ */
/* N-10 Strategy-guide map: Frostfell Rim section map                  */
/* ------------------------------------------------------------------ */

export const GUIDE_GRID = 8; // 8 × 8 squares, columns A–H, rows 1–8

export interface GuideCallout {
  n: string; // "1".."4" for places, "A".."D" for monster dens, "•" for features
  kind: "place" | "monster" | "feature";
  name: string;
  p: [number, number]; // pixels on the section map
  note: string;
}

/** Positions from data/world/frostfell_map.json: landmarks, zones (centres), bridges and fx_areas. */
export const GUIDE_CALLOUTS: GuideCallout[] = [
  { n: "1", kind: "place", name: "Frostfell Post", p: [590, 668], note: "Forge and trading post. Stock up here." },
  { n: "2", kind: "place", name: "Glacial Fissure", p: [205, 548], note: "Dungeon. Five chests inside." },
  { n: "3", kind: "place", name: "Solitude Outpost", p: [1035, 318], note: "Cave entrance in the north-east cliffs." },
  {
    n: "4",
    kind: "place",
    name: "Vagris Citadel",
    p: [800, 1088],
    note: "On the summit. The climb starts at the ring clearing.",
  },
  { n: "A", kind: "monster", name: "Frost-Bite Crawlers", p: [450, 560], note: "Packs of three in the river valley." },
  { n: "B", kind: "monster", name: "Aurora Wisps", p: [270, 500], note: "Drift near the Fissure mouth." },
  {
    n: "C",
    kind: "monster",
    name: "Blizzard Gorehounds",
    p: [880, 540],
    note: "Rare. Seen in the eastern foothills.",
  },
  { n: "D", kind: "monster", name: "Blizzard Sprite", p: [490, 820], note: "Guards the frozen lake." },
  { n: "•", kind: "feature", name: "River crossing", p: [583, 712], note: "The bridge south of the Post." },
  { n: "•", kind: "feature", name: "Frozen lake", p: [376, 870], note: "Frozen solid, ringed by pines." },
];

/** "D5"-style square for a pixel position on a 1254 px map. */
export function gridRef([x, y]: [number, number]): string {
  const step = MAP_SIZE / GUIDE_GRID;
  const col = Math.min(GUIDE_GRID - 1, Math.floor(x / step));
  const row = Math.min(GUIDE_GRID - 1, Math.floor(y / step));
  return `${String.fromCharCode(65 + col)}${row + 1}`;
}

export interface ChecklistItem {
  id: string;
  label: string;
  where: string; // grid ref or callout name
}

export interface ChecklistGroup {
  title: string;
  items: ChecklistItem[];
}

/**
 * Chest contents are from data/dungeons/glacial_fissure_iso.json and the shops from data/towns/frostfell.json
 * in the current build; the page footnote says they may change before release.
 */
export const GUIDE_CHECKLIST: ChecklistGroup[] = [
  {
    title: "Places",
    items: GUIDE_CALLOUTS.filter((c) => c.kind === "place").map((c) => ({
      id: `place-${c.n}`,
      label: `Reach ${c.name}`,
      where: gridRef(c.p),
    })),
  },
  {
    title: "Glacial Fissure chests",
    items: [
      { id: "gf-mouth", label: "Lesser Mending Draught ×2 + 120 G", where: "The mouth" },
      { id: "gf-corridor", label: "Ember Tonic", where: "The corridor" },
      { id: "gf-hollow", label: "Wayfarer's Salve + 80 G", where: "The hollow" },
      { id: "gf-gallery", label: "Mending Draught ×2 + 150 G", where: "The gallery" },
      { id: "gf-ledge", label: "Greater Mending Draught + 300 G", where: "High ledge" },
    ],
  },
  {
    title: "Monsters met",
    items: GUIDE_CALLOUTS.filter((c) => c.kind === "monster").map((c) => ({
      id: `foe-${c.n}`,
      label: c.name,
      where: gridRef(c.p),
    })),
  },
  {
    title: "Shops visited",
    items: [
      { id: "shop-forge", label: "Haldor's Frost-Forge", where: "Frostfell Post" },
      { id: "shop-general", label: "Marta's Trading Post", where: "Frostfell Post" },
    ],
  },
];

export const GUIDE_STORAGE_KEY = "enuk.guide.frostfell.v1";
