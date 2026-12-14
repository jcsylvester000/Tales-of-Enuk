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
