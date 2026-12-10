import type { ElementId } from "./elements";
import { heroBySlug, type HeroSlug } from "./heroes";

/* ------------------------------------------------------------------ */
/* B-01 The Affinity Wheel                                             */
/* ------------------------------------------------------------------ */

/**
 * A line-for-line port of the game's damage multiplier: core/systems/elements.gd, Elements.multiplier()
 * (canon DEC-007). Biome triangle Fire ▶ Ice ▶ Earth ▶ Fire is 2× one way and ½× the other way;
 * Light and Shadow deal 2× to each other; Aether and Physical are always 1×.
 * tests/battle.spec.ts checks every pair against this table.
 */
const BEATS: Partial<Record<ElementId, ElementId>> = { fire: "ice", ice: "earth", earth: "fire" };

export function multiplier(atk: ElementId, def: ElementId): number {
  if ((atk === "light" && def === "shadow") || (atk === "shadow" && def === "light")) return 2;
  if (BEATS[atk] === def) return 2;
  if (BEATS[def] === atk) return 0.5;
  return 1;
}

/** The five slices of the wheel, clockwise from the top; Aether is the hub, Physical sits outside it. */
export const WHEEL: ElementId[] = ["fire", "ice", "earth", "light", "shadow"];
export const ALL_ELEMENTS: ElementId[] = [...WHEEL, "aether", "physical"];

export const ELEMENT_NOTES: Record<ElementId, string> = {
  fire: "Melts Ice. Earth smothers it.",
  ice: "Freezes Earth solid. Fire melts it.",
  earth: "Buries Fire. Ice cracks it.",
  light: "Light and Shadow wound each other.",
  shadow: "Shadow and Light wound each other.",
  aether: "Pure energy: nothing resists it, and it has no weakness.",
  physical: "Steel and fists. No element, so armour decides how much gets through.",
};

/* ------------------------------------------------------------------ */
/* B-02 The turn ribbon (CTB)                                          */
/* ------------------------------------------------------------------ */

/**
 * The game's rules, core/systems/battle_rules.gd: every unit's clock (CT) rises by its SPD each tick;
 * the first to reach 1000 acts (ties: the higher CT), then pays 1000 plus the move's recoil.
 */
export const TURN_COST = 1000;
export const RECOIL = { LOW: 0, STANDARD: 200, HIGH: 500, EXTREME: 900 } as const;
export type Weight = keyof typeof RECOIL;
export const WEIGHT_LABEL: Record<Weight, string> = {
  LOW: "Quick",
  STANDARD: "Standard",
  HIGH: "Heavy",
  EXTREME: "Ultimate",
};

export interface RibbonUnit {
  id: string;
  name: string;
  spd: number;
  img: string; // asset id
  foe?: boolean;
}

/**
 * Hero SPD is read from each hero's Lv 90 anchor in heroes.ts (never copied by hand: an earlier version had
 * Bardock at Kaelen's 65). The party is the four heroes who join in Chapter II. The foe's SPD is set for the demo.
 */
const ribbonHero = (slug: HeroSlug): RibbonUnit => {
  const h = heroBySlug(slug)!;
  return { id: slug, name: h.name, spd: h.lv90.spd, img: `${slug}-portrait` };
};
export const RIBBON_UNITS: RibbonUnit[] = [
  ...(["malakor", "lyra", "vesper", "kaelen"] as HeroSlug[]).map(ribbonHero),
  { id: "behemoth", name: "Ice Behemoth", spd: 90, img: "enemy-ice-behemoth", foe: true },
];

/** BattleRules.next_actor: advance every clock until someone is ready; the readiest acts. */
export function nextActor(ct: Record<string, number>, units: RibbonUnit[]): RibbonUnit {
  for (let guard = 0; guard < 100000; guard++) {
    const ready = units.filter((u) => ct[u.id] >= TURN_COST).sort((a, b) => ct[b.id] - ct[a.id]);
    if (ready.length) return ready[0];
    for (const u of units) ct[u.id] += u.spd;
  }
  return units[0];
}

/** BattleRules.predict_order, with one twist for the demo: a hero's next move can be given a weight. */
export function predictOrder(
  ct: Record<string, number>,
  units: RibbonUnit[],
  n: number,
  weightFor: (u: RibbonUnit) => Weight,
): RibbonUnit[] {
  const sim = { ...ct };
  const order: RibbonUnit[] = [];
  const used = new Set<string>();
  while (order.length < n) {
    const u = nextActor(sim, units);
    order.push(u);
    // only the first upcoming turn of each unit uses the chosen weight; later ones are Standard, as in the game
    sim[u.id] -= TURN_COST + RECOIL[used.has(u.id) ? "STANDARD" : weightFor(u)];
    used.add(u.id);
  }
  return order;
}

/* ------------------------------------------------------------------ */
/* B-03 Tech cards                                                     */
/* ------------------------------------------------------------------ */

export interface TechCard {
  name: string;
  heroes: [HeroSlug, HeroSlug];
  effect: string;
  reel: string; // asset id (move-reel composited from data/battle/move_packages.json "techs")
}

/** Names, pairings and effects match DOUBLE_TECHS in heroes.ts (from Enuk_Mechanics_01 → Combos). */
export const TECH_CARDS: TechCard[] = [
  {
    name: "Chrono Flash",
    heroes: ["malakor", "lyra"],
    effect: "Grants an immediate extra turn.",
    reel: "tech-chrono-flash",
  },
  {
    name: "Siege Barrage",
    heroes: ["bardock", "cera"],
    effect: "An artillery storm that shatters armour.",
    reel: "tech-siege-barrage",
  },
];

/* ------------------------------------------------------------------ */
/* B-04 Power Tips — each one restates a rule in the game's code or data */
/* ------------------------------------------------------------------ */

export const BATTLE_TIPS: { tip: string; source: string }[] = [
  {
    tip: "Pack fire for the north. Almost everything on Frostfell Rim is Ice, and Fire hits Ice for double damage.",
    source:
      "core/systems/elements.gd (FIRE beats ICE, 2×); data/lore/journal.json Bestiary (Frostfell foes: Ice, weak to Fire)",
  },
  {
    tip: "Every element has a hunter: Fire beats Ice, Ice beats Earth, Earth beats Fire. Hit the wrong way round and you do half damage.",
    source: "core/systems/elements.gd (_BEATS; multiplier returns 2.0 / 0.5)",
  },
  {
    tip: "Heavy moves cost time. After acting, your clock drops by 1000 plus recoil: Quick 0, Standard 200, Heavy 500, Ultimate 900.",
    source: "core/systems/battle_rules.gd (TURN_COST, RECOIL)",
  },
  {
    tip: "Defend halves the damage you take until your next turn. A Ward cuts it to about a third.",
    source: "core/systems/battle_rules.gd resolve_damage (defending ×0.5, ward ×0.35)",
  },
  {
    tip: "Armoured constructs shrug off elements. Shatter the plating first, then everything gets through.",
    source: "data/lore/journal.json Bestiary (Tundra Vanguard Construct, Clockwork Scrapper: weakness Shatter)",
  },
];
