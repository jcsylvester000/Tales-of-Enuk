import data from "@/content/rally.generated.json";

/** Batch 17 Typed view of the rally data (from the game's rally.json, track and baked sprite stacks). */
export interface Buggy {
  id: string;
  name: string;
  element: string;
  blurb: string;
  stats: { accel: number; handling: number; offroad: number; speed: number; weight: number };
  physics: { top: number; accel: number; steer: number; grip: number; mass: number; offroad: number; radius: number };
  sheet: string;
  cell: [number, number];
  cols: number;
  angles: number;
  pivot: [number, number];
}

export const RALLY = data as unknown as {
  name: string;
  subtitle: string;
  points: [number, number][];
  width: number;
  start_at: [number, number];
  laps: number;
  boost_pads: { at: number; lane: number }[];
  scenery: { kind: string; p: [number, number]; r?: number; s?: number; h?: number; hue?: string }[];
  vehicles: Record<string, Buggy>;
  order: string[];
  rivals: { name: string; vehicle: string; color: string }[];
  cups: { name: string; note: string; ai: number; rubber: number }[];
  driver: string;
  handling: {
    boost_mult: number;
    pad_boost: number;
    drift_min_speed: number;
    drift_tiers: number[];
    drift_boost: number[];
  };
};

export const BUGGIES: Buggy[] = RALLY.order.map((id) => ({ ...RALLY.vehicles[id], id }));

/** The game's vehicle numbers are in screen px at 48 px per metre. */
export const PX_PER_M = 48;

export const STAT_LABELS: [keyof Buggy["stats"], string][] = [
  ["speed", "Top speed"],
  ["accel", "Pick-up"],
  ["handling", "Handling"],
  ["offroad", "Off-road"],
  ["weight", "Weight"],
];

/** Baked angle k faces k * 360 / angles degrees counter-clockwise on screen, 0 = facing right. */
export function angleIndex(b: Buggy, heading: number): number {
  const ccw = Math.atan2(-Math.sin(heading), Math.cos(heading));
  const k = Math.round(ccw / ((Math.PI * 2) / b.angles));
  return ((k % b.angles) + b.angles) % b.angles;
}

export function cellOf(b: Buggy, k: number): [number, number] {
  return [(k % b.cols) * b.cell[0], Math.floor(k / b.cols) * b.cell[1]];
}
