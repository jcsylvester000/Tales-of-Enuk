/**
 * Batch 8.2 The Scrap-Forge garage (Gallery). Names come from the game's gallery data
 * (data/ui/gallery.json, Vehicles); the chassis notes and the hardpoint slots from the canon line in
 * art/FORTRESS_BUGGY_PROMPTS.md: "chassis tiers Light Interceptor / Standard Vanguard / Heavy Crawler;
 * hardpoints: front ram/harpoon/plow, roof turret, rear fuel/cargo/beacon; Ignition-Spark solar fuel".
 * Which weapon sits in the roof turret is our reading of the art (laser, flamethrower, tremor cannon).
 * No stats are shown: none are final. All of it is concept art.
 */
export interface Chassis {
  id: string; // asset id
  name: string;
  note: string;
}

export const CHASSIS: Chassis[] = [
  { id: "garage-interceptor", name: "Light Interceptor", note: "Low, light and quick. Thin tyres, almost no armour." },
  { id: "garage-vanguard", name: "Standard Vanguard", note: "The all-rounder: armoured frame, big knobby tyres." },
  { id: "garage-crawler", name: "Heavy Crawler", note: "Six wheels, thick plating, and room to deploy a mobile base." },
];

export interface Part {
  id: string;
  name: string;
}

export const HARDPOINTS: { slot: string; parts: Part[] }[] = [
  {
    slot: "Front",
    parts: [
      { id: "part-kinetic-ram", name: "Kinetic Ram" },
      { id: "part-harpoon-cable", name: "Harpoon Cable" },
      { id: "part-sand-plow", name: "Sand Plow" },
    ],
  },
  {
    slot: "Roof turret",
    parts: [
      { id: "part-aether-laser", name: "Aether Laser" },
      { id: "part-flamethrower", name: "Flamethrower" },
      { id: "part-tremor-cannon", name: "Tremor Cannon" },
    ],
  },
  {
    slot: "Rear",
    parts: [
      { id: "part-cargo-crates", name: "Cargo Crates" },
      { id: "part-telemetry-beacon", name: "Telemetry Beacon" },
    ],
  },
];

export const ALSO_IN_THE_GARAGE: Chassis[] = [
  { id: "garage-mekka", name: "Mekka Suit", note: "Walking brass armour, built in the fortress garage." },
  { id: "garage-convoy", name: "Township Supply Truck", note: "Keeps the outposts fed, shield dome and all." },
  { id: "garage-aerial", name: "Aerial Support Craft", note: "Rotor wings for when the road runs out." },
];
