/**
 * The Side Quests & Mini-Games page (/quests). Facts come from the game's design docs:
 * - 7 - Documentation/Enuk/Design/Enuk_Exploration.md (H2 ancient dungeons, H3 Neo-Luxor, H4 the Hunt, H5 prisms)
 * - Enuk_Economy_and_Gear.md (Arcade Tokens are a separate loop: not convertible to gold)
 * - Enuk_Fortress_and_Strategy.md §1 (sieges: escalating rounds, build/repair between them)
 * - the storyboard workbook's Side Quests sheet (Q-01, Q-02, Q-10 titles and set-ups)
 * Art: the 12-8-2026 "Side Quests - Completed" set (newest batch, 12-12/12-13) and the Neo-Luxor pixel arcade hall.
 * The older painted arcade building (art/town/luxor, October) and the September concept sheets are not used.
 * Spoiler rule: nothing past Chapter IV, no lore relics or murals, no names for Hunt targets
 * (not approved, Q-147), no casino copy. The arcade suite is "optional depth" in the design, so the page says
 * the line-up is still being decided.
 */

export interface SideQuest {
  id: string; // asset id
  title: string;
  where: string;
  hook: string;
  /** Batch 11: the quest's storyboard still (12-13 Side Quests set, completed; set-up shots only). */
  still: string;
  stillAlt: string;
}

export const SIDE_QUESTS: SideQuest[] = [
  {
    id: "sq-forgotten-engine-core",
    title: "The Forgotten Engine Core",
    where: "Chapter II · under Solitude Outpost",
    hook: "Something old is still humming in the flooded sub-level. Wade in, mind the sparking wires, and find out what.",
    still: "sbq-q01-a",
    stillAlt: "Storyboard: the party wades through a flooded control room full of brass machines and sparking cables.",
  },
  {
    id: "sq-whispers-of-the-dark-ice",
    title: "Whispers in the Dark Ice",
    where: "Chapter II · Frostfell Rim",
    hook: "Two scouts never came back. Their trail ends at a ring of blank standing stones out on the ice.",
    still: "sbq-q02-a",
    stillAlt: "Storyboard: Lyra and Malakor follow a lantern-lit trail towards a ring of standing stones in the snow.",
  },
  {
    id: "q-journal-scrap",
    title: "Torn Journal Scraps",
    where: "Chapter IV · Scrap-Forge garages",
    hook: "A mechanic's diary, torn up and scattered across the rust garages. Collect every page.",
    still: "sbq-q10-a",
    stillAlt: "Storyboard: Syd crouches in a sunlit desert garage while Cera climbs a crane after a loose page.",
  },
];

export interface Prize {
  id: string;
  name: string;
  note: string;
}

/** The prize counter. Décor ships to your fortresses (the export loop); no token prices are set yet. */
export const PRIZES: Prize[] = [
  { id: "q-prize-dune-racer-trophy", name: "Dune Racer Trophy", note: "For the fastest buggy on the sand." },
  { id: "q-prize-mini-arcade-cabinet", name: "Mini Arcade Cabinet", note: "An arcade to take home. Very meta." },
  { id: "q-prize-arena-champion-banner", name: "Arena Champion Banner", note: "Hang it where the neighbours can see." },
  { id: "q-prize-neon-sun-lantern", name: "Neon Sun Lantern", note: "Neo-Luxor's glow, bottled." },
  { id: "q-prize-golden-palm-fountain", name: "Golden Palm Fountain", note: "Every fortress courtyard needs one." },
  { id: "q-prize-oasis-statue", name: "Oasis Statue", note: "Pours water forever. Nobody asks how." },
  { id: "q-prize-sun-disc-clock", name: "Sun-Disc Clock", note: "Keeps desert time, give or take a mirage." },
];

export const DUNGEON_TIERS = [
  { id: "q-tier-antechamber", name: "Glass-Dome Antechamber", note: "Light puzzles and supply caches." },
  { id: "q-tier-aqueducts", name: "Sunken Aqueducts", note: "Flooded halls and dangerous currents." },
  { id: "q-tier-vault-core", name: "Primordial Vault Core", note: "The guardian, and the relic it guards." },
];

/** Things you meet in a vault (the game's pixel puzzle props). */
export const VAULT_PIECES = [
  { id: "q-pz-glass-dome", name: "Glass dome", note: "The way in, half-buried in the dunes." },
  { id: "q-pz-brass-prism", name: "Brass prism", note: "Turn it to bend the light." },
  { id: "q-pz-laser-gate", name: "Laser gate", note: "Cut the beam to get past." },
  { id: "q-pz-relic-chest", name: "Relic chest", note: "Worth the trip." },
];

/**
 * Batch 14 Siege foes for the Fortification Battles page: the studio's Bestiary – Fortress art
 * (art/incoming/Enuk Image Assets - 12-8-2026/Bestiary – Fortress). Names come from the art files; the
 * "spot it" lines describe the pictures; jobs and tips are the magazine's own advice, not game stats.
 * Threat is editorial (1–5). Who sends them stays a secret.
 */
export interface SiegeFoe {
  id: string; // asset id
  name: string;
  spot: string;
  job: string;
  tip: string;
  threat: 1 | 2 | 3 | 4 | 5;
  alt: string;
}

export const SIEGE_FOES: SiegeFoe[] = [
  {
    id: "siege-battering-ram-golem",
    name: "Battering-Ram Golem",
    spot: "A mossy stone hulk with a whole tree-trunk ram on its shoulder and a door for a shield.",
    job: "Walks up to your gate and knocks. Hard.",
    tip: "Stop it before it reaches the gate. It does not knock politely twice.",
    threat: 3,
    alt: "A hulking stone golem covered in moss and spikes, a log battering ram on its shoulder and a wooden shield.",
  },
  {
    id: "siege-onager-trebuchet-frame",
    name: "Onager Trebuchet-Frame",
    spot: "A catapult that walks, on four jointed brass legs, with a boulder in its sling.",
    job: "Throws rocks over your walls from far away.",
    tip: "When the arm cocks back, it's time to move.",
    threat: 3,
    alt: "A brass and stone siege engine on four mechanical legs, its throwing arm holding a netted boulder.",
  },
  {
    id: "siege-rampart-siege-wraith",
    name: "Rampart Siege-Wraith",
    spot: "Floating armour shaped like a castle tower, trailing ladders, grappling hooks and a smoking lantern.",
    job: "Brings its own ladders, so your walls are more of a suggestion.",
    tip: "Keep an eye on the battlements, not just the gate.",
    threat: 4,
    alt: "A floating armoured spirit built like a castle tower, with ladders, hooks, torn banners and a burning censer.",
  },
  {
    id: "siege-trench-breach-maw",
    name: "Trench Breach-Maw",
    spot: "A horned, mud-caked beast with a cannon strapped to its back.",
    job: "Digs in and pushes the front line closer, a trench at a time.",
    tip: "The longer you leave it, the closer the fight gets.",
    threat: 3,
    alt: "A shaggy horned beast with a gaping toothy maw, moss on its back and a cannon strapped on with rope.",
  },
  {
    id: "siege-wallbreaker-mortar-colossus",
    name: "Wallbreaker Mortar Colossus",
    spot: "A brass walker with a huge mortar on its back and a plough-blade for a nose.",
    job: "Shells your walls from range, then ploughs through what's left.",
    tip: "Armour like that wants breaking, not tickling.",
    threat: 5,
    alt: "A heavy armoured brass walker with a big mortar barrel, gears, a spiked halo and a plough-blade at the front.",
  },
  {
    id: "siege-warhost-breach-maw",
    name: "Warhost Breach-Maw",
    spot: "The bigger, angrier Breach-Maw, flying war banners and a war-horn.",
    job: "Chews through gates and brings friends.",
    tip: "If you hear the horn, get ready for more.",
    threat: 4,
    alt: "A huge horned beast with a fanged skull-like head, war banners and a curved horn mounted on its back.",
  },
];
