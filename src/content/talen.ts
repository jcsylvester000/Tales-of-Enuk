/**
 * A-09 Talen glyphs for the Codex page. Talen is Enuk's written language of geometric light-glyphs
 * (7 - Documentation/Enuk/Design/Enuk_Endgame_and_Language.md §1). Each glyph is one concept.
 *
 * - SEAL, LIGHT, TIME, ANCHOR and GIVER are from the canon seed set. Only the concept is shown: the
 *   readings and in-world uses in the design doc are left out, because some of them give the story away.
 * - FIRE, ICE and EARTH are new for the site (allowed by the plan: "3 new non-spoiler"). They are DRAFTS
 *   until the owner approves the glyph sheet (A-09).
 * - The shapes themselves are drawn for the site (100 × 100 grid, strokes only). If the game later fixes
 *   official glyph art, replace the paths here.
 */
export interface Glyph {
  id: string;
  meaning: string;
  canon: boolean; // true = concept from the seed set; false = new draft concept
  hint: string; // what the shape is built from, shown after a correct match
  d: string[]; // SVG path data, stroked
}

export const GLYPHS: Glyph[] = [
  {
    id: "seal",
    meaning: "Seal",
    canon: true,
    hint: "A ring barred shut, top to bottom.",
    d: ["M50 8 V92", "M22 50 A28 28 0 1 0 78 50 A28 28 0 1 0 22 50", "M36 36 H64", "M36 64 H64"],
  },
  {
    id: "light",
    meaning: "Light",
    canon: true,
    hint: "A small sun with eight rays.",
    d: [
      "M42 50 A8 8 0 1 0 58 50 A8 8 0 1 0 42 50",
      "M50 14 V28",
      "M50 72 V86",
      "M14 50 H28",
      "M72 50 H86",
      "M25 25 L35 35",
      "M65 65 L75 75",
      "M75 25 L65 35",
      "M35 65 L25 75",
    ],
  },
  {
    id: "time",
    meaning: "Time",
    canon: true,
    hint: "Two triangles meeting at a single point: an hourglass.",
    d: ["M24 14 H76 L24 86 H76 Z", "M50 50 V58"],
  },
  {
    id: "anchor",
    meaning: "Anchor",
    canon: true,
    hint: "A shaft, a crossbar and a curved fluke.",
    d: ["M44 18 A6 6 0 1 0 56 18 A6 6 0 1 0 44 18", "M50 24 V84", "M32 36 H68", "M22 62 Q50 100 78 62"],
  },
  {
    id: "giver",
    meaning: "Giver",
    canon: true,
    hint: "Open hands below, a gift rising above them.",
    d: ["M14 66 Q50 98 86 66", "M50 16 L72 52 H28 Z", "M50 52 V72"],
  },
  {
    id: "fire",
    meaning: "Fire",
    canon: false,
    hint: "A diamond with a flame cut into its heart.",
    d: ["M50 10 L80 50 L50 90 L20 50 Z", "M50 34 L60 56 L50 70 L40 56 Z"],
  },
  {
    id: "ice",
    meaning: "Ice",
    canon: false,
    hint: "Six spokes, like a snowflake.",
    d: ["M50 12 V88", "M17 31 L83 69", "M83 31 L17 69", "M42 18 L50 26 L58 18", "M42 82 L50 74 L58 82"],
  },
  {
    id: "earth",
    meaning: "Earth",
    canon: false,
    hint: "A block of stone, split into layers.",
    d: ["M18 18 H82 V82 H18 Z", "M18 44 H82", "M18 64 H82", "M50 18 V44", "M34 64 V82", "M66 64 V82"],
  },
];

export const CODEX_STORAGE_KEY = "enuk.codex.v1";
