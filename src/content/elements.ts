/** The Affinity Wheel's seven elements. Colours are brand law (Brand Guide, "The Element Colour System"). */
export type ElementId = "fire" | "ice" | "earth" | "light" | "shadow" | "aether" | "physical";

export const ELEMENTS: Record<ElementId, { name: string; colourVar: string }> = {
  fire: { name: "Fire", colourVar: "--el-fire" },
  ice: { name: "Ice", colourVar: "--el-ice" },
  earth: { name: "Earth", colourVar: "--el-earth" },
  light: { name: "Light", colourVar: "--el-light" },
  shadow: { name: "Shadow", colourVar: "--el-shadow" },
  aether: { name: "Aether", colourVar: "--el-aether" },
  physical: { name: "Physical", colourVar: "--el-physical" },
};
