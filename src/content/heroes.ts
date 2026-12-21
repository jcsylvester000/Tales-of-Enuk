import type { ElementId } from "./elements";
import type { Grade } from "@/components/game/StatBar";

/**
 * The seven heroes, as the magazine prints them. SPOILER RULE: only what a player knows by the
 * time each hero joins. No "Truth" arcs, no origins past recruitment, no late Arts, no Ultimates.
 *
 * Sources (studio repo, 2026-12-11):
 * - Name, title, race, role, quote, early Arts: 7 - Documentation/Enuk/Game Manual/Enuk_Codex_02_Heroes.docx
 * - Recruit chapter/place: Enuk_Mechanics_01_Levels_Abilities_Combos.xlsx, "Recruit & Join"
 * - Stat grades: same workbook, "Stat Anchors" at Lv 90 (the one level every hero has),
 *   graded against the best hero for that stat (see gradeFor below)
 * - Arts names/effects: same workbook, "Abilities" (first four to six, all unlocked by Lv 60)
 * - Double Techs: same workbook, "Combos"; Triple Techs are shown as ??? (unlocked by playing)
 * Bios are written for the site and stop at the moment each hero joins the party.
 */

export type HeroSlug = "malakor" | "lyra" | "vesper" | "kaelen" | "bardock" | "cera" | "syd";

export interface Art {
  name: string;
  effect: string;
}

export interface Hero {
  slug: HeroSlug;
  name: string;
  title: string;
  race: string;
  role: string;
  elements: ElementId[];
  /** Primary colour for rings and glows (one of the element tokens). */
  colourVar: string;
  joins: string;
  bio: string;
  quote: string;
  /** A Power Tip restating one Art's effect from the Abilities tab (no invented mechanics). */
  tip: string;
  arts: Art[];
  /** Raw Lv 90 anchors, kept for the record; the site prints grades only. */
  lv90: { hp: number; mp: number; patk: number; pdef: number; matk: number; mdef: number; spd: number };
}

export const HEROES: Hero[] = [
  {
    slug: "malakor",
    name: "Malakor",
    title: "The Biome Striker",
    race: "Human",
    role: "Speed Striker · Party Leader",
    elements: ["ice", "fire", "earth", "physical"],
    colourVar: "--el-ice",
    joins: "Chapter 2 · The Glacial Fissure",
    bio: "A scout of Frostfell Post who went down into the Glacial Fissure and came back with an ancient gauntlet fused to his arm. He has sworn to use it to keep the surface safe, and he is already the one the others follow.",
    quote: "The blade remembers every oath.",
    tip: "Aether Surge refills a Gauge bar for every ally. Fire it the turn before you want a Double Tech.",
    arts: [
      { name: "Vagris Slash", effect: "A heavy single strike." },
      { name: "Aether Surge", effect: "Restores a Gauge bar to every ally." },
      { name: "Sonic Blade", effect: "A four-hit rapid assault." },
      { name: "Biome Tempest", effect: "Hits every enemy with the active biome: freeze, burn or quake." },
      { name: "Celestial Aegis", effect: "The whole party is invincible for one turn." },
      { name: "Grand Horizon", effect: "A finishing blow that ignores armour." },
      { name: "Biome Overdrive", effect: "Three biome blasts on every enemy." },
      { name: "Gauntlet of Dawn", effect: "A light strike that leaves its target exposed." },
      { name: "Sovereign Horizon", effect: "His strongest strike, light that ignores armour." },
    ],
    lv90: { hp: 4205, mp: 1081, patk: 334, pdef: 249, matk: 211, mdef: 211, spd: 135 },
  },
  {
    slug: "lyra",
    name: "Lyra",
    title: "The Time Mage",
    race: "High Elf of Kael-Tora",
    role: "Support · Area Healer",
    elements: ["aether"],
    colourVar: "--el-aether",
    joins: "Chapter 2 · The Glacial Fissure",
    bio: "Born with a rare feel for time, Lyra followed strange ripples north alone, her heirloom staff in hand, until the ice brought her to a stranger with a glowing gauntlet.",
    quote: "Time remembers what we choose.",
    tip: "Chrono Rewind cleanses an ally and jumps them to the front of the turn order.",
    arts: [
      { name: "Temporal Prayer", effect: "Heals the party and grants Haste." },
      { name: "Starlight Barrier", effect: "Cancels the next magic hit on the party." },
      { name: "Chrono Rewind", effect: "Cleanses an ally and moves them to the front of the turn order." },
      { name: "Time Fracture", effect: "Heavy magic that makes the target lose its next turn." },
    ],
    lv90: { hp: 2947, mp: 2563, patk: 135, pdef: 159, matk: 395, mdef: 349, spd: 114 },
  },
  {
    slug: "vesper",
    name: "Vesper",
    title: "The Dark Summoner",
    race: "Hellbender",
    role: "Dark Summoner · Status Control",
    elements: ["shadow"],
    colourVar: "--el-shadow",
    joins: "Chapter 2 · Solitude Outpost",
    bio: "An outcast summoner from the caverns near Solitude Outpost. The living tattoos on her skin can call shadow-beasts to her side, and most people step aside when she walks past.",
    quote: "Even shadows seek the light.",
    tip: "Eclipse Unleashed hits every enemy but slows Vesper for two turns. Open with it and let the others follow.",
    arts: [
      { name: "Eclipse Unleashed", effect: "Dark damage to every enemy; she slows herself to cast it." },
      { name: "Abyssal Chain", effect: "Binds a target and lowers its attack." },
      { name: "Tattoo Eclipse", effect: "Summons two shadow entities to fight beside her." },
      { name: "Shadow Siphon", effect: "Dark damage that heals her for part of the hit." },
    ],
    lv90: { hp: 3322, mp: 2251, patk: 174, pdef: 198, matk: 433, mdef: 298, spd: 98 },
  },
  {
    slug: "kaelen",
    name: "Kaelen",
    title: "The Obelisk Tank",
    race: "Obelisk",
    role: "Main Physical Tank",
    elements: ["earth", "physical"],
    colourVar: "--el-earth",
    joins: "Chapter 2 · Mount Vagris",
    bio: "A stone-skinned guardian sworn to hold the gates of Mount Vagris. He once held the line alone against a Goliath automaton, and he would do it again.",
    quote: "Strength protects what matters.",
    tip: "Titan's Bastion redirects the hits meant for his allies to Kaelen and raises his defence.",
    arts: [
      { name: "Tectonic Impact", effect: "Shatters half of the target's armour." },
      { name: "Titan's Bastion", effect: "Takes the hits meant for his allies and raises his defence." },
      { name: "Obelisk Wallop", effect: "A crushing blow that stuns." },
      { name: "Ground Stomp", effect: "Slows every enemy." },
    ],
    lv90: { hp: 6114, mp: 603, patk: 499, pdef: 442, matk: 108, mdef: 130, spd: 65 },
  },
  {
    slug: "bardock",
    name: "Bardock",
    title: "The Bound Monolith",
    race: "Earthborn Golem",
    role: "Earth Vanguard",
    elements: ["earth"],
    colourVar: "--el-earth",
    joins: "Chapter 3 · The Ironwood Forests",
    bio: "An ancient golem who simply woke up one day under moss and trees, centuries after anyone remembers. He takes this as proof that he cannot be broken, and treats his wandering as a well-earned holiday.",
    quote: "The land endures. So do we.",
    tip: "Rock Throw hits every enemy in a line. Trebuchet launches Bardock himself and stuns the target.",
    arts: [
      { name: "Rock Throw", effect: "Earth damage down a whole line." },
      { name: "Trebuchet", effect: "Launches himself at a target and stuns it." },
      { name: "Rock Shot", effect: "Blinds and slows; a tiny chance to end the fight outright." },
      { name: "Monolith Buster", effect: "A huge blow that ignores half of the target's armour." },
    ],
    lv90: { hp: 6588, mp: 386, patk: 518, pdef: 454, matk: 95, mdef: 150, spd: 50 },
  },
  {
    slug: "cera",
    name: "Cera",
    title: "The Siege Maiden",
    race: "High Elf · Shatter-Wood Clan",
    role: "Ranged Heavy Artillery",
    elements: ["fire", "physical"],
    colourVar: "--el-fire",
    joins: "Chapter 3 · Ironwood Watch",
    bio: "Soft-spoken and very small, Cera carries her cannons like satchels: heavy ordnance weighs almost nothing to her, yet still hits with its full mass. She grew up hefting anvils and has no idea what normal strength is.",
    quote: "A wider world still awaits.",
    tip: "Denied! lays proximity mines that cancel the next enemy turn.",
    arts: [
      { name: "Buster Shell", effect: "An armour-piercing rocket." },
      { name: "Denied!", effect: "Proximity mines that cancel the next enemy turn." },
      { name: "Bombard!", effect: "A charged, wide artillery barrage that burns." },
      { name: "Napalm Ballista", effect: "Burning rounds on every enemy; raises the party's defence." },
    ],
    lv90: { hp: 3136, mp: 1296, patk: 426, pdef: 205, matk: 224, mdef: 205, spd: 98 },
  },
  {
    slug: "syd",
    name: "Syd",
    title: "The Guarded Vanguard",
    race: "Human · Pantheon Order",
    role: "Frontline Tank · Retaliation",
    elements: ["fire", "ice", "physical"],
    colourVar: "--el-fire",
    joins: "Chapter 4 · Aethel-Sol",
    bio: "A stoic broadsword master of the Pantheon Arts and guardian of the Meridian gates. Syd measures a vanguard not by the blows he lands but by the blows he takes for others.",
    quote: "I fight for a brighter tomorrow.",
    tip: "Stand By Me takes an ally's single-target hit for them, at 30 per cent less damage.",
    arts: [
      { name: "Stand By Me", effect: "Takes an ally's single-target damage for them, at reduced cost." },
      { name: "Sword Art", effect: "A three-hit strike across the front row." },
      { name: "Efreet's Flame", effect: "Fire damage that keeps burning." },
      { name: "Tsunami", effect: "A wave over every enemy; buffs the party's Water and Ice." },
    ],
    lv90: { hp: 4600, mp: 1024, patk: 354, pdef: 334, matk: 187, mdef: 279, spd: 108 },
  },
];

export const STAT_KEYS = [
  { key: "hp", label: "HP", colourVar: "--el-earth" },
  { key: "mp", label: "MP", colourVar: "--glow" },
  { key: "patk", label: "P.ATK", colourVar: "--el-fire" },
  { key: "pdef", label: "P.DEF", colourVar: "--el-physical" },
  { key: "matk", label: "M.ATK", colourVar: "--el-aether" },
  { key: "spd", label: "SPD", colourVar: "--gold" },
] as const;

/** Grade a stat against the best hero for that stat: S >= 92 %, A >= 78 %, B >= 62 %, C >= 47 %, D >= 32 %, else E. */
export function gradeFor(slug: HeroSlug, key: keyof Hero["lv90"]): Grade {
  const best = Math.max(...HEROES.map((h) => h.lv90[key]));
  const r = HEROES.find((h) => h.slug === slug)!.lv90[key] / best;
  return r >= 0.92 ? "S" : r >= 0.78 ? "A" : r >= 0.62 ? "B" : r >= 0.47 ? "C" : r >= 0.32 ? "D" : "E";
}

/** Double Techs (Combos tab). Triples stay hidden on the site: the player discovers them. */
export const DOUBLE_TECHS: { name: string; heroes: [HeroSlug, HeroSlug]; effect: string }[] = [
  { name: "Chrono Flash", heroes: ["malakor", "lyra"], effect: "Grants an immediate extra turn." },
  { name: "Seismic Impact", heroes: ["malakor", "kaelen"], effect: "Air-launch, then a ground slam." },
  { name: "Void Overload", heroes: ["malakor", "vesper"], effect: "Dark and biome magic fused on every enemy." },
  { name: "Temporal Anvil", heroes: ["lyra", "kaelen"], effect: "Stops the target, then a guaranteed critical." },
  { name: "Umbral Requiem", heroes: ["lyra", "vesper"], effect: "Slows every enemy and weakens their magic defence." },
  { name: "Siege Barrage", heroes: ["bardock", "cera"], effect: "An artillery storm that shatters armour." },
  { name: "Continental Slam", heroes: ["bardock", "kaelen"], effect: "One massive blow that stuns." },
  { name: "Umbral Bulwark", heroes: ["vesper", "syd"], effect: "A shadow barrier with a summoned guard." },
  { name: "Vanguard Rush", heroes: ["syd", "malakor"], effect: "A rush that sets the whole party to counter." },
  { name: "Tide & Ember", heroes: ["syd", "cera"], effect: "Fire and water together: burn and chill." },
];

/** How many Triple Techs each hero is part of (names hidden). */
export const TRIPLE_COUNTS: Record<HeroSlug, number> = {
  malakor: 1,
  lyra: 2,
  vesper: 2,
  kaelen: 2,
  bardock: 2,
  cera: 1,
  syd: 2,
};

export const heroBySlug = (slug: string) => HEROES.find((h) => h.slug === slug);
