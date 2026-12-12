import type { ElementId } from "./elements";

/**
 * B-05 The Monster Manual: early-region foes only (Frostfell Rim, Chapter II).
 *
 * Source: the game's journal, data/lore/journal.json, category "Bestiary" (entries unlocked at the start
 * or in Chapter II). Names, family, habitat, element, weakness, level, rarity and abilities are copied
 * from each entry's facts ("Standard" marks the journal's standard enemy families, which have no rarity class) (levels come from Enuk_Mechanics_02_Bestiary.xlsx via the journal); `text` is the
 * first sentences of the entry. Constructs are non-elemental (armoured), shown as Physical.
 *
 * Batch 8.1: the Rusted Maintenance Droid (Chapter II side quest "The Forgotten Engine Core") is not in the journal yet;
 * its name, family, element and weakness come from data/actors/rusted_maintenance_droid.tres. Its level is
 * provisional in the game, so none is shown.
 *
 * Left out on purpose: foes tied to later story beats, the Iron Vault, later regions, and every boss after
 * the Glacial Fissure. Two early foes (Glacial Cinder, Rime Crawler) are also
 * left out because their art files in the game are nearly empty (reported in the session log).
 */
export interface Enemy {
  id: string; // asset id is `enemy-${id}`
  name: string;
  family: string;
  habitat: string;
  element: ElementId;
  elementLabel: string;
  weakness: string;
  rarity: string;
  level?: number;
  abilities?: string;
  text: string;
  boss?: boolean;
}

export const ENEMIES: Enemy[] = [
  {
    id: "frost-bite-crawler",
    name: "Frost-Bite Crawler",
    family: "Beast",
    habitat: "Frostfell Rim",
    element: "ice",
    elementLabel: "Ice",
    weakness: "Fire",
    rarity: "Standard",
    text: "The crawler every Frostfell child is warned about: a many-legged tundra hunter whose bite numbs flesh before it tears it. It keeps close to the snow and strikes from below the drifts.",
  },
  {
    id: "blizzard-sprite",
    name: "Blizzard Sprite",
    family: "Elemental",
    habitat: "Frostfell Post outskirts",
    element: "ice",
    elementLabel: "Ice",
    weakness: "Fire",
    rarity: "Common",
    level: 10,
    abilities: "Weather aura",
    text: "A whirling spirit of snow that haunts the fields beyond the Frostfell palisade. Where it goes a private blizzard follows, a weather aura that chills everyone caught in it and emboldens other creatures of the cold.",
  },
  {
    id: "hoar-broodling",
    name: "Hoar Broodling",
    family: "Beast",
    habitat: "Frostfell Post outskirts",
    element: "ice",
    elementLabel: "Ice",
    weakness: "Fire",
    rarity: "Legendary",
    level: 10,
    abilities: "Rending bite (Bleed) · Venom spit (Poison)",
    text: "The name makes it sound young and harmless. It is neither. The Hoar Broodling is a legendary predator of the fields outside Frostfell, frost-crusted and quick, with a rending bite and a venomous spit that poisons whoever it cannot reach.",
  },
  {
    id: "hoar-wisp",
    name: "Hoar Wisp",
    family: "Elemental",
    habitat: "Glacial Fissure (rare)",
    element: "ice",
    elementLabel: "Ice",
    weakness: "Fire",
    rarity: "Legendary",
    level: 12,
    abilities: "Overcharge (self ATK up) · Elemental burst (AoE)",
    text: "A legendary frost-spirit that appears only rarely in the deepest halls of the Glacial Fissure. It is larger and brighter than its common cousins, and far more dangerous.",
  },
  {
    id: "tundra-vanguard-construct",
    name: "Tundra Vanguard Construct",
    family: "Construct",
    habitat: "Frostfell Rim",
    element: "physical",
    elementLabel: "Non-elemental (armored)",
    weakness: "Shatter / Fire",
    rarity: "Standard",
    text: "An ancient war-machine that still walks its patrol across the tundra, heavily plated and indifferent to cold. No one on the Rim remembers who built it or what it was built to guard.",
  },
  {
    id: "aurora-wisp",
    name: "Aurora Wisp",
    family: "Elemental",
    habitat: "Vagris Citadel slopes",
    element: "ice",
    elementLabel: "Ice",
    weakness: "Fire",
    rarity: "Common",
    level: 1,
    abilities: "Absorbs Ice",
    text: "The smallest and commonest of the Citadel's frost-spirits: a drifting mote of green-white light that bobs along the switchback trails. Alone it is little threat.",
  },
  {
    id: "aurora-galeling",
    name: "Aurora Galeling",
    family: "Elemental",
    habitat: "Vagris Citadel slopes",
    element: "ice",
    elementLabel: "Ice",
    weakness: "Fire",
    rarity: "Rare",
    level: 4,
    abilities: "Elemental burst (AoE) · Weather aura",
    text: "A rare knot of wind and aurora-light that rides the updrafts on the slopes below the Citadel. It gathers the cold into itself and releases it in a single bursting gale that strikes a whole party at once.",
  },
  {
    id: "permafrost-squall",
    name: "Permafrost Squall",
    family: "Elemental",
    habitat: "Solitude Outpost",
    element: "ice",
    elementLabel: "Ice",
    weakness: "Fire",
    rarity: "Common",
    level: 3,
    abilities: "Weather aura",
    text: "A small, sullen storm-spirit found in the tunnels around Solitude Outpost. It drifts from chamber to chamber, spreading a bitter weather aura that chills everyone near it and hardens the frost-creatures it travels with.",
  },
  {
    id: "permafrost-galeling",
    name: "Permafrost Galeling",
    family: "Elemental",
    habitat: "Solitude Steam Shafts",
    element: "ice",
    elementLabel: "Ice",
    weakness: "Fire",
    rarity: "Common",
    level: 5,
    abilities: "Charge then discharge",
    text: "Where the steam of the Solitude shafts meets the permafrost, these spirits are born: coils of freezing vapor that hang in the pipes. A Galeling spends a turn gathering its charge, visibly brightening, then discharges it all at once.",
  },
  {
    id: "rime-gnasher",
    name: "Rime Gnasher",
    family: "Beast",
    habitat: "Solitude Outpost (rare)",
    element: "ice",
    elementLabel: "Ice",
    weakness: "Fire",
    rarity: "Rare",
    level: 2,
    abilities: "Pack tactics (+ATK per ally) · Elemental hide",
    text: "A rare, snapping pack-hunter of the tunnels near Solitude. Its hide is layered with ice so thick that frost attacks barely scratch it, and a gnasher with packmates at its side bites harder with every one.",
  },
  {
    id: "ice-behemoth",
    name: "Ice Behemoth",
    family: "Beast",
    habitat: "Vagris Citadel slopes",
    element: "ice",
    elementLabel: "Ice",
    weakness: "Fire",
    rarity: "Rare",
    level: 4,
    abilities: "Pounce (row attack) · Enrage below 50% HP",
    text: "A hulking, frost-armored grazer of the Vagris slopes that is peaceful until provoked, and terrible afterwards. It pounces on a whole rank of foes at once, and when wounded past half its strength it flies into a rage.",
  },
  {
    id: "blizzard-gorehound",
    name: "Blizzard Gorehound",
    family: "Beast",
    habitat: "Vagris Citadel slopes (rare)",
    element: "ice",
    elementLabel: "Ice",
    weakness: "Fire",
    rarity: "Legendary",
    level: 5,
    abilities: "Rending bite (Bleed) · Howl (party ATK down)",
    text: "A legendary hound of the high snows, rarely seen and never forgotten. Its white coat vanishes into the storm until it strikes.",
  },
  {
    id: "clockwork-scrapper",
    name: "Clockwork Scrapper",
    family: "Construct",
    habitat: "Vagris",
    element: "physical",
    elementLabel: "Non-elemental (armored)",
    weakness: "Shatter (armor-break)",
    rarity: "Standard",
    text: "A skittering machine of brass and iron that stalks the old workings around Vagris, stripping metal from ruins and from anyone foolish enough to linger. It answers to no living master.",
  },
  {
    id: "rusted-maintenance-droid",
    name: "Rusted Maintenance Droid",
    family: "Construct",
    habitat: "Solitude Outpost",
    element: "physical",
    elementLabel: "Non-elemental (armored)",
    weakness: "Shatter (armor-break)",
    rarity: "Common",
    text: "A child-sized repair machine of rusted brass, with a wrench for one hand and a cutting torch for the other. Its single cracked amber eye still flickers, and it still tries to fix things, whether or not they want fixing.",
  },
  {
    id: "frost-bitten-wendigo",
    name: "Frost-Bitten Wendigo",
    family: "Beast",
    habitat: "Glacial Fissure",
    element: "ice",
    elementLabel: "Ice",
    weakness: "Fire",
    rarity: "Boss",
    level: 12,
    text: "A towering, frost-covered beast waits at the bottom of the Glacial Fissure. Bring fire, and bring everyone.",
    boss: true,
  },
];

export const BESTIARY_STORAGE_KEY = "enuk.bestiary.v1";
