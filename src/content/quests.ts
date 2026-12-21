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
  /** Batch 17: the siege bestiary groups the host into families (from the art's base type). */
  family: SiegeFamily;
}

export type SiegeFamily = "brutes" | "engines" | "colossi" | "behemoths" | "maws" | "wraiths" | "serpents" | "swarms";

export const SIEGE_FAMILIES: { id: SiegeFamily; label: string }[] = [
  { id: "brutes", label: "Rams & thralls" },
  { id: "engines", label: "Walking engines" },
  { id: "colossi", label: "Mortar colossi" },
  { id: "behemoths", label: "Behemoths" },
  { id: "maws", label: "Breach-Maws" },
  { id: "wraiths", label: "Siege-wraiths" },
  { id: "serpents", label: "Wall-serpents" },
  { id: "swarms", label: "Swarms & drones" },
];

export const SIEGE_FOES: SiegeFoe[] = [
  {
    id: "siege-battering-ram-golem",
    name: "Battering-Ram Golem",
    spot: "A mossy stone hulk with a whole tree-trunk ram on its shoulder and a door for a shield.",
    job: "Walks up to your gate and knocks. Hard.",
    tip: "Stop it before it reaches the gate. It does not knock politely twice.",
    threat: 3,
    alt: "A hulking stone golem covered in moss and spikes, a log battering ram on its shoulder and a wooden shield.",
    family: "brutes",
  },
  {
    id: "siege-onager-trebuchet-frame",
    name: "Onager Trebuchet-Frame",
    spot: "A catapult that walks, on four jointed brass legs, with a boulder in its sling.",
    job: "Throws rocks over your walls from far away.",
    tip: "When the arm cocks back, it's time to move.",
    threat: 3,
    alt: "A brass and stone siege engine on four mechanical legs, its throwing arm holding a netted boulder.",
    family: "engines",
  },
  {
    id: "siege-rampart-siege-wraith",
    name: "Rampart Siege-Wraith",
    spot: "Floating armour shaped like a castle tower, trailing ladders, grappling hooks and a smoking lantern.",
    job: "Brings its own ladders, so your walls are more of a suggestion.",
    tip: "Keep an eye on the battlements, not just the gate.",
    threat: 4,
    alt: "A floating armoured spirit built like a castle tower, with ladders, hooks, torn banners and a burning censer.",
    family: "wraiths",
  },
  {
    id: "siege-trench-breach-maw",
    name: "Trench Breach-Maw",
    spot: "A horned, mud-caked beast with a cannon strapped to its back.",
    job: "Digs in and pushes the front line closer, a trench at a time.",
    tip: "The longer you leave it, the closer the fight gets.",
    threat: 3,
    alt: "A shaggy horned beast with a gaping toothy maw, moss on its back and a cannon strapped on with rope.",
    family: "maws",
  },
  {
    id: "siege-wallbreaker-mortar-colossus",
    name: "Wallbreaker Mortar Colossus",
    spot: "A brass walker with a huge mortar on its back and a plough-blade for a nose.",
    job: "Shells your walls from range, then ploughs through what's left.",
    tip: "Armour like that wants breaking, not tickling.",
    threat: 5,
    alt: "A heavy armoured brass walker with a big mortar barrel, gears, a spiked halo and a plough-blade at the front.",
    family: "colossi",
  },
  {
    id: "siege-warhost-breach-maw",
    name: "Warhost Breach-Maw",
    spot: "The bigger, angrier Breach-Maw, flying war banners and a war-horn.",
    job: "Chews through gates and brings friends.",
    tip: "If you hear the horn, get ready for more.",
    threat: 4,
    alt: "A huge horned beast with a fanged skull-like head, war banners and a curved horn mounted on its back.",
    family: "maws",
  },
  // Batch 17 (2026-12-21): the rest of the studio's Bestiary – Fortress art.
  {
    id: "siege-battering-gate-thrall",
    name: "Battering Gate-Thrall",
    spot: "A hulking chained brute dragging a whole broken gate as its shield, a ram spike at the front.",
    job: "Carries off one gate and uses it to break the next.",
    tip: "The gate is its shield. Go round it, not through it.",
    threat: 3,
    alt: "A hunched violet-furred brute in chains, holding a wooden gate-door with an iron ram spike, a lantern hanging from it.",
    family: "brutes",
  },
  {
    id: "siege-onager-onager-construct",
    name: "Onager Construct",
    spot: "A boxy brass machine-man with a glowing green chest-core and a throwing arm on its back.",
    job: "Stands back and lobs a stone ball on a chain.",
    tip: "Close the distance. Up close, that arm is no use to it.",
    threat: 3,
    alt: "A stocky brass construct with a glowing green core, banners and an onager arm swinging a stone ball on a chain.",
    family: "engines",
  },
  {
    id: "siege-breach-mortar-colossus",
    name: "Breach Mortar Colossus",
    spot: "A shaggy violet giant with a mortar barrel on its back and powder kegs strapped to its sides.",
    job: "Blasts a hole in the wall, then walks through it.",
    tip: "Those kegs are on the outside. Just saying.",
    threat: 4,
    alt: "A huge violet-furred colossus with a long white beard, a mortar cannon, wooden kegs, lanterns and red banners on its back.",
    family: "colossi",
  },
  {
    id: "siege-rampart-mortar-colossus",
    name: "Rampart Mortar Colossus",
    spot: "A grey, spiny lump of a beast wearing a castle wall on its back, mortar and all.",
    job: "Brings its own battlement to shoot from.",
    tip: "Hit it before it settles in. Once it's dug in, it's a fort.",
    threat: 4,
    alt: "A spiky grey beast with crenellated stone armour on its back, a mortar barrel, a ladder and green-sigil banners.",
    family: "colossi",
  },
  {
    id: "siege-trench-mortar-colossus",
    name: "Trench Mortar Colossus",
    spot: "A tall violet walker hung with ladders and lanterns, a smoking cannon across its shoulders.",
    job: "Shells you from the trenches while the others dig.",
    tip: "Watch the barrel. When the smoke goes purple, move.",
    threat: 5,
    alt: "A tall violet stone colossus in wooden armour, ladders and spikes on its back, a big cannon trailing purple smoke.",
    family: "colossi",
  },
  {
    id: "siege-gatecrash-behemoth",
    name: "Gatecrash Behemoth",
    spot: "A violet, tusked mountain of fur with a sun-sigil shield hung on its flank.",
    job: "Runs at gates. That's the whole plan, and it works.",
    tip: "Get out of the way first, then hit it from the side.",
    threat: 5,
    alt: "A massive violet-furred behemoth with a curved tusk, armour plates, lanterns and a large sigil shield on its side.",
    family: "behemoths",
  },
  {
    id: "siege-vanguard-behemoth",
    name: "Vanguard Behemoth",
    spot: "A grey, tusked war-elephant of a beast in front-line armour, a cannon on its back.",
    job: "First through the breach, and first to soak up your arrows.",
    tip: "It's slow to turn. Make it turn.",
    threat: 4,
    alt: "A grey armoured beast like a war elephant with two long tusks, a spiked halo, a cannon and a gold chain.",
    family: "behemoths",
  },
  {
    id: "siege-wallbreaker-behemoth",
    name: "Wallbreaker Behemoth",
    spot: "A brown armoured behemoth with ram-plates on its head and a fire-pot hanging off its back.",
    job: "Turns walls into rubble, one headbutt at a time.",
    tip: "Those ram-plates are thick. The rest of it isn't.",
    threat: 5,
    alt: "A bulky brown armoured behemoth with reinforced ram-plates, tusks, gears, a glowing fire-pot and banners.",
    family: "behemoths",
  },
  {
    id: "siege-wallbreaker-breach-maw",
    name: "Wallbreaker Breach-Maw",
    spot: "A violet Breach-Maw with a spiked ram for a jaw and a war-horn on its back.",
    job: "Bites the gate, then the gatehouse, then whoever's standing behind it.",
    tip: "Keep your distance from the front end. Obviously.",
    threat: 5,
    alt: "A violet furred beast with a huge fanged maw, spiked ram plates, a siege ladder, a war-horn and red banners.",
    family: "maws",
  },
  {
    id: "siege-siege-wraith",
    name: "Siege-Wraith",
    spot: "A floating violet ghost in rags of siege armour, a lantern swinging from one hand.",
    job: "Drifts over the walls and lights the way for everything behind it.",
    tip: "Put out the lantern, and the others lose their way.",
    threat: 3,
    alt: "A floating violet wraith in tattered armour and banners, holding a glowing lantern and a horn.",
    family: "wraiths",
  },
  {
    id: "siege-bombard-siege-wraith",
    name: "Bombard Siege-Wraith",
    spot: "A pale wraith with a stubby bombard cannon on its arm and a cold star-crown over its head.",
    job: "Hovers out of reach and fires down at your walls.",
    tip: "It floats, so look up.",
    threat: 4,
    alt: "A pale floating wraith with long hair and violet smoke, a bombard cannon, a lantern and a glowing cyan star-crown.",
    family: "wraiths",
  },
  {
    id: "siege-warhost-siege-wraith",
    name: "Warhost Siege-Wraith",
    spot: "A wraith in gold-trimmed war armour with a big sun-sigil shield and a censer of fire.",
    job: "Leads the charge and shields the ones behind it.",
    tip: "Break the shield first; the rest comes apart.",
    threat: 5,
    alt: "An armoured wraith in gold and navy war gear with gears, a spiked halo, a large glowing sigil shield and a smoking censer.",
    family: "wraiths",
  },
  {
    id: "siege-trench-wall-serpent",
    name: "Trench Wall-Serpent",
    spot: "A huge mossy serpent coiled under a war banner, a horn on its back.",
    job: "Climbs straight up the wall while everyone else uses the gate.",
    tip: "Watch the walls, not just the gate.",
    threat: 4,
    alt: "A giant mossy green serpent with a scaled coiled body, a fanged head, a war-horn and a sigil banner.",
    family: "serpents",
  },
  {
    id: "siege-warhost-wall-serpent",
    name: "Warhost Wall-Serpent",
    spot: "A violet serpent wearing a ladder down its spine, with a war banner and a crackling cyan glow.",
    job: "Coils round a tower and brings the ladder with it.",
    tip: "If it's wrapped round a tower, that tower is its problem now. Clear it out.",
    threat: 5,
    alt: "A violet coiled serpent with a siege ladder on its back, banners, a lantern and cyan energy at its tail.",
    family: "serpents",
  },
  {
    id: "siege-rampart-sapper-swarm",
    name: "Rampart Sapper-Swarm",
    spot: "A pack of little violet brutes with lit powder kegs on their backs and a horn-blower in front.",
    job: "Runs up to your wall and lights the fuse.",
    tip: "Stop them before they reach the wall. Every second counts.",
    threat: 4,
    alt: "A group of violet hunched creatures in crenellated armour carrying lit powder kegs, one blowing a horn under a banner.",
    family: "swarms",
  },
  {
    id: "siege-trench-muster-drone",
    name: "Trench Muster-Drone",
    spot: "A ragged winged thing with a bell, a lantern and a horn, all caked in trench moss.",
    job: "Rings the bell and calls more of the host to the fight.",
    tip: "Ground it first, or the fight never ends.",
    threat: 3,
    alt: "A tattered winged drone covered in moss, with bells, a lantern, a horn, banners and a sigil shield.",
    family: "swarms",
  },
];
