/**
 * Batch 13 — The Workbench (Gallery, page 41): Frostfell's 3D reference sheets from the studio's Workbench folder
 * (art/incoming/Story Board Art - 12-13-2026/Work Bench 3D Asset/Locations and Levels/Frostfell Region - Chapter 2).
 * Pictures are cut by scripts/workbench-cut.py into public/assets/workbench and listed in workbench.generated.json.
 * Only spoiler-checked pieces are listed; names are the site's own where the sheet name points at hidden story.
 */
import raw from "./workbench.generated.json";

export type Pic = { src: string; width: number; height: number };
export type View = "front" | "right" | "back" | "left" | "top" | "3d";
type Raw = Record<
  string,
  { views?: Partial<Record<View, Pic>>; parts?: Pic; sheet?: Pic; tile?: Pic; layout?: Pic; floor?: Pic }
>;
const DATA = raw as Raw;

export const VIEW_LABEL: Record<View, string> = {
  front: "Front",
  right: "Right",
  back: "Back",
  left: "Left",
  top: "Top",
  "3d": "3D",
};
/** The order the Spin button turns through. */
export const SPIN: View[] = ["front", "right", "back", "left"];

export interface Piece {
  code: string;
  name: string;
  note: string;
  views: Partial<Record<View, Pic>>;
  parts?: Pic;
}

export interface Shelf {
  id: "town" | "solitude" | "walls" | "wilds" | "fissure" | "map";
  label: string;
  pieces: Piece[];
}

const piece = (code: string, name: string, note: string): Piece => ({
  code,
  name,
  note,
  views: DATA[code]?.views ?? {},
  parts: DATA[code]?.parts,
});

export const SHELVES: Shelf[] = [
  {
    id: "town",
    label: "Frostfell Post",
    pieces: [
      piece("FB02", "Bram's Hearthlight", "The inn. Warm lamps, a hanging sign and stairs up the side."),
      piece("FB03", "Haldor's Frost-Forge", "The smithy, chimney going full blast."),
      piece("FB04", "Marta's Trading Post", "Striped awning out front, furs drying at the side."),
      piece("FB05", "Edda's Cottage and Bakery", "Round bread oven, round window, a wreath on the door."),
      piece("FB06", "Family cottage", "A family home with a woodpile under the eaves."),
      piece("FB01", "Hall of the Northern Watch", "The town's big hall, with violet sun banners by the door."),
      piece("FB07", "The old shrine", "Stone, gold and a glowing crystal at the heart of it."),
      piece("FB08", "Gatehouse", "Two towers and the town gate between them."),
      piece("FB09", "Watchtower", "A ladder, a lantern and a long way down."),
      piece("FB11", "Chrono-Obelisk", "The save point. Touch it and the rings spin."),
    ],
  },
  {
    id: "solitude",
    label: "Solitude Outpost",
    pieces: [
      piece("SB01", "Kessel's Pipe-Forge", "A smithy inside a giant pipe. The fire never goes out."),
      piece("SB02", "Boilerhouse bunks", "Somebody turned a boiler on its side and moved in."),
      piece("SB03", "Steam condenser", "Makes drinking water out of steam. Mind the tap."),
      piece("SB04", "Lift tower and cage", "The way in and out of town. Hold the rail."),
      piece("SB05", "Pipe house", "A round house for a round pipe. Washing line included."),
      piece("SB06", "Pipe house with a balcony", "The deluxe model, with a window you can see the lava from."),
      piece("SB07", "Market scaffold", "Two floors of shopping. The ladder is part of the fun."),
      piece("SB08", "Market stalls", "Three awnings, one long bargain."),
      piece("SB09", "Talen temple", "Carved into the cavern wall, lit from inside."),
      piece("SB10", "Stilt house", "Up on the top tier, away from the heat."),
      piece("SB11", "Timber market house", "Slate roof, striped awning, fresh fruit somehow."),
      piece("SM01", "Guard post at the lift", "Sandbags, spears and a gong. Say hello before you walk past."),
    ],
  },
  {
    id: "walls",
    label: "Walls & edges",
    pieces: [
      piece("FW01", "Palisade wall", "Logs, iron bands and snow on every point."),
      piece("FW02", "Palisade corner", "The curved piece that turns the wall round."),
      piece("FW03", "End post with lantern", "Where the wall stops, a light."),
      piece("FW04", "Violet sun banner", "Frostfell's colours on a pole."),
      piece("FW05", "Island edge with waterfall", "The town floats. This is the edge of it."),
    ],
  },
  {
    id: "wilds",
    label: "The Northern Wilds",
    pieces: [
      piece("FX01", "Forest-road waystone", "A glowing marker on the road north."),
      piece("FX02", "Hunter's camp", "Tents, a cook-fire and somewhere to sit."),
      piece("FX03", "Scout lookout", "A platform built round a pine."),
      piece("FX04", "Rope bridge", "Over a crevasse. Don't look down."),
      piece("FX09", "Broken wagon", "Someone's journey ended here. Check the back."),
      piece("FX10", "Elk-skull marker", "Hunters' sign: you're a long way from town."),
      piece("FX06", "Glacial Fissure entrance", "The mouth of the dungeon. Bring a coat."),
    ],
  },
  {
    id: "fissure",
    label: "Glacial Fissure",
    pieces: [
      piece("FG12", "The altar", "The glowing heart of Echo Hollow."),
      piece("FG07", "Ruined arch", "Old stone with gold trim, still standing."),
      piece("FG05", "Gold-trimmed pillar", "Somebody built down here, long ago."),
      piece("FG06", "Broken pillar", "And some of it didn't last."),
      piece("FG08", "Ruined wall", "Good cover. Bad architecture."),
      piece("FG10", "Frozen waterfall ledge", "A waterfall that stopped mid-fall."),
      piece("FG11", "Ice bridge", "Crossable. Probably."),
      piece("FG16", "Ice lantern", "Lights the way down."),
      piece("FG18", "Crystal ledge", "Hangs from the ceiling. Walk quickly."),
    ],
  },
  {
    id: "map",
    label: "World-map pieces",
    pieces: [
      piece("FM01", "Frostfell Post", "The whole town, small enough for the world map."),
      piece("FM02", "Glacial Fissure", "The dungeon as a map piece."),
      piece("FM04", "Pine forest", "A clump of trees to scatter across the Rim."),
      piece("FM05", "Snow mountain", "Mountains, by the tile."),
      piece("FM06", "Frozen river", "A river piece that joins up with the next one."),
      piece("FM07", "Road and waystone", "The road north, one tile at a time."),
    ],
  },
];

export interface Swatch {
  code: string;
  name: string;
  tile: Pic;
}
const swatch = (code: string, name: string): Swatch => ({ code, name, tile: DATA[code].tile! });

/** Ground tiles for the tile painter. */
export const SWATCHES: Swatch[] = [
  swatch("FT01", "Snow"),
  swatch("FT02", "Dirt path"),
  swatch("FT03", "Cobblestones"),
  swatch("FT04", "Rocky ground"),
  swatch("FT05", "Island rock"),
  swatch("FT06", "Stone stairs"),
  swatch("FT07", "Boardwalk"),
  swatch("FT08", "Pond ice"),
  swatch("FX05", "Crevasse ice"),
  swatch("FG01", "Cave floor"),
  swatch("FG09", "Icy stairs"),
  swatch("FG13", "Rune plate"),
];

export interface Stage {
  code: string;
  name: string;
  note: string;
  floor: Pic;
  layout: Pic;
}
const stage = (code: string, name: string, note: string): Stage => ({
  code,
  name,
  note,
  floor: DATA[code].floor!,
  layout: DATA[code].layout!,
});

/** Battle stages: the bare floor plate and the finished set. */
export const STAGES: Stage[] = [
  stage("FD01", "The field outside the gate", "Frostfell's first battle stage, with the town as the backdrop."),
  stage("FD02", "Northern Wilds clearing", "Pines, boulders and a frozen pond on the road north."),
  stage("FD03", "Glacial Fissure tunnel", "Ruins, stairs and crystals around a tiled ice floor."),
  stage("FD04", "The Deep Cavern", "The big one at the bottom of the Fissure."),
];

export interface Cutaway {
  code: string;
  name: string;
  note: string;
  pic: Pic;
  alt: string;
}
const cut = (code: string, name: string, note: string, alt: string): Cutaway => ({
  code,
  name,
  note,
  alt,
  pic: DATA[code].sheet!,
});

/** Elevation sheets: how high everything sits. */
export const CUTAWAYS: Cutaway[] = [
  cut(
    "FE01",
    "Frostfell Post, sliced",
    "The town island from the south, from the east and from above.",
    "Two side sections of Frostfell's floating island with its houses and statue, and a plan from above.",
  ),
  cut(
    "FE10",
    "Inside the buildings",
    "Cut-throughs of the hall, the inn, the gatehouse and a watchtower, floor by floor.",
    "Four Frostfell buildings cut open to show their rooms, stairs and upper floors.",
  ),
  cut(
    "FE04",
    "The road north",
    "Up hills, over the river and into the ice: the route from town to the Fissure, side-on and from above.",
    "A long side profile and a map of the snowy road from Frostfell through forest to the ice caves.",
  ),
  cut(
    "FE06",
    "The Glacial Fissure, floor by floor",
    "Entrance, Echo Hollow, the Deep Cavern and the map of the whole thing.",
    "Three side sections of ice caves with pillars and an altar, and a plan of the dungeon from above.",
  ),
];

export const extraSheets = {
  stalactites: DATA.FG03.sheet!,
  crystals: DATA.FG04.sheet!,
  chest: DATA.FG14.sheet!,
};
