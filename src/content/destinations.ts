/**
 * Batch 12 — Destinations: one travel page per place on the world map (/world/<ring>/<place>), built from the
 * canon Locations and Levels storyboard art (art/incoming/Story Board Art - 12-13-2026/Locations and Levels).
 * Only spoiler-checked panels are used; facts come from the game's town data and the World pages.
 * Captions describe what is in the picture; the jokes are ours.
 */
import { RINGS, type Place, type Ring, type RingId } from "./regions";

export type ShotKind = "Town" | "By night" | "Save point" | "Dungeon" | "Battle arena" | "On the road";

export interface Shot {
  id: string; // asset id
  kind: ShotKind;
  title: string;
  caption: string;
  alt: string;
}

/** A capture from the game in development. */
export interface GameShot {
  id: string;
  caption: string;
  alt: string;
}

export interface Destination {
  place: string; // Place id in regions.ts
  ring: RingId;
  /** The postcard on the front: the first look when you arrive. */
  postcard: string; // asset id
  postcardAlt: string;
  /** A second postcard for the same view after dark (day/night switch). */
  night?: { id: string; alt: string };
  welcome: string;
  expect: string[];
  danger: 1 | 2 | 3 | 4 | 5;
  pack: string;
  shots: Shot[];
  /** Batch 20: captures from the game as it runs today. */
  game?: GameShot[];
  /** Batch 13: a link to more about this place elsewhere in the issue. */
  more?: { href: string; label: string };
}

export const DESTINATIONS: Destination[] = [
  {
    place: "frostfell-post",
    ring: "frostfell",
    postcard: "lv-towns-01",
    postcardAlt:
      "Frostfell Post by day: snowy timber houses inside a log palisade on a floating shelf of ice, with a statue and a glowing obelisk in the square.",
    night: {
      id: "lv-towns-02",
      alt: "Frostfell Post at night: warm windows, lanterns and a glowing blue obelisk under a full moon.",
    },
    welcome:
      "A walled trading post on a shelf of ice, with waterfalls spilling off the edge. Every chimney smokes, the square has a statue big enough to shelter under, and nobody here has ever owned enough socks.",
    expect: [
      "Haldor's Frost-Forge, Marta's Trading Post and Bram's Hearthlight inn",
      "A glowing obelisk where you save your game",
      "Townsfolk with a lot to say about the weather",
      "Your first real fights, just outside the gate",
    ],
    danger: 1,
    pack: "A thick cloak. Everything else you can buy in the square.",
    more: { href: "/gallery/workbench", label: "Turn the town's buildings round on the Workbench" },
    game: [
      {
        id: "game-post-gate",
        caption: "Through the gate. The buildings are solid now, so the camera can swing all the way round the town.",
        alt: "Frostfell Post in the game: a curved log palisade, two gate towers with violet banners and snowy houses behind.",
      },
      {
        id: "game-post-square",
        caption: "The square, with the statue right in the middle where it belongs.",
        alt: "Two heroes stand before a tall stone statue on a snowy cobbled square with townsfolk around them.",
      },
      {
        id: "game-post-night",
        caption: "Lamps lit, gate shut, lights in the sky.",
        alt: "Frostfell's gate from inside at night, with green lights in a dark blue sky.",
      },
      {
        id: "game-map-night",
        caption: "The bridge south of town, on the world map after dark.",
        alt: "The world map at night: a stone bridge over a frozen river, leading to a glowing walled town.",
      },
    ],
    shots: [
      {
        id: "lv-towns-21",
        kind: "Save point",
        title: "The Chrono-Obelisk",
        caption: "Every town has one. Touch it to save your game. It hums when you're near.",
        alt: "A hero touches a tall stone obelisk wrapped in glowing blue rings while three friends wait behind him.",
      },
      {
        id: "lv-battle-01",
        kind: "Battle arena",
        title: "The field outside the gate",
        caption:
          "Wolves and worse don't respect a palisade. Fights near the Post happen here, with the town at your back.",
        alt: "An empty snowy field in front of Frostfell's houses, banners and statue: a battle arena.",
      },
    ],
  },
  {
    place: "northern-wilds",
    ring: "frostfell",
    postcard: "game-wilds-cave",
    postcardAlt:
      "The Northern Wilds in the game: a hero stands in a snowy clearing before a cave mouth hung with blue icicles, ringed by pines.",
    night: {
      id: "game-wilds-camp",
      alt: "The hunting camp at night: a small fire and tents on a snowy shelf among dark blue pines.",
    },
    welcome:
      "Pine forest, deep snow and one road north. There's a warm camp near the start, a scouts' lookout further up, and a ring of blank standing stones on the ridge that nobody will explain. Bring a friend, and count your friends now and then.",
    expect: [
      "A hunting camp with the fire still lit",
      "Glowing waystones that point the way",
      "Three treasure chests, one of them in a broken wagon",
      "Frost-Bite Crawlers, which do not mind the cold",
    ],
    danger: 2,
    pack: "Snowshoes, a lantern, and something to leave a trail with.",
    more: { href: "/gallery/workbench", label: "See the camp and the waystones on the Workbench" },
    game: [
      {
        id: "game-wilds-road",
        caption: "The road north. The elk go round.",
        alt: "A hero on a wide snowy trail between a hunting camp and a broken wagon, with pines on both sides.",
      },
      {
        id: "game-wilds-ring",
        caption: "The ring on the ridge. Every stone is perfectly smooth.",
        alt: "A hero stands in a glowing circle in the snow, ringed by tall blank stones, before a wall of blue ice.",
      },
    ],
    shots: [],
  },
  {
    place: "glacial-fissure",
    ring: "frostfell",
    postcard: "lv-dungeons-01",
    postcardAlt:
      "The entrance to the Glacial Fissure: four heroes step into an ice cave of stone pillars, frozen waterfalls and glowing crystals.",
    welcome:
      "A crack in the ice so deep the light turns blue. Old stone pillars, frozen waterfalls and crystals that glow on their own. Lovely, if you can stop your teeth chattering long enough to look.",
    expect: [
      "A dungeon in three parts, each one colder",
      "An ancient altar glowing deep inside",
      "Five treasure chests (we counted)",
      "Something very big in the deepest cavern",
    ],
    danger: 3,
    pack: "Something warm to drink, and a healthy fear of icicles.",
    more: { href: "/gallery/workbench", label: "See the Fissure being built on the Workbench" },
    game: [
      {
        id: "game-fissure-mouth",
        caption: "The way in. Your breath freezes about here.",
        alt: "A small hero stands in a blue ice hall with a round cave mouth glowing behind.",
      },
      {
        id: "game-fissure-altar",
        caption: "Echo Hollow, and the altar at the top of its steps.",
        alt: "A hero looks up at a glowing altar on wide steps, ringed by pillars and blue crystals.",
      },
      {
        id: "game-fissure-stairs",
        caption: "Three levels, joined by stairs. Down is the easy direction.",
        alt: "A long blue staircase runs down between dark ice walls to a frozen lake.",
      },
      {
        id: "game-fissure-cavern",
        caption: "The deepest cavern. We told you to look up.",
        alt: "On a frozen lake, a huge antlered beast hangs still inside a bubble of light while a hero faces it.",
      },
    ],
    shots: [
      {
        id: "lv-dungeons-02",
        kind: "Dungeon",
        title: "Echo Hollow and the altar",
        caption: "Halfway down, the cave opens around an old altar ringed with light. Say hello. It says it back.",
        alt: "A glowing crystal on a stepped stone altar inside golden rings, in a cave of ice falls.",
      },
      {
        id: "lv-dungeons-03",
        kind: "Dungeon",
        title: "The Deep Cavern",
        caption: "The bottom of the Fissure. Look up before you walk in. Then look up again.",
        alt: "A vast ice cavern with huge icicles hanging over an open floor cracked with violet light.",
      },
      {
        id: "lv-battle-02",
        kind: "Battle arena",
        title: "Fighting on the ice",
        caption: "Battles in the Fissure happen on a floor of solid ice. Good footing is a matter of opinion.",
        alt: "A frozen battle floor under ice arches and waterfalls, with blue crystals at the edges.",
      },
    ],
  },
  {
    place: "solitude-outpost",
    ring: "frostfell",
    postcard: "lv-towns-04",
    postcardAlt:
      "Solitude Outpost: a timber market town in a cavern bowl, with steam pipes, a mine wheel and rivers of glowing lava below.",
    welcome:
      "A market town built into a cavern, warmed from below by rivers of lava. It's the one place on the Rim where you'll take your cloak off. The pipes hiss, the stalls are open late, and nobody asks where you're from.",
    expect: [
      "Kessel's Pipe-Forge, Nix's Nook and a big steam valve in the square",
      "The Steam Shafts underneath the town",
      "Pipes. So many pipes.",
    ],
    danger: 2,
    pack: "Thin gloves for the hot railings.",
    game: [
      {
        id: "game-solitude",
        caption: "Down the walkway and into town. Lava on the right; do stay on the walkway.",
        alt: "Solitude Outpost in the game: brass pipe houses and rails around a long iron walkway in a dark cavern.",
      },
      {
        id: "game-solitude-lift",
        caption: "The lift tower. It's the only way up, so be nice to the people who run it.",
        alt: "A tall brass lift tower between a striped market stall and stone houses.",
      },
      {
        id: "game-solitude-kessel",
        caption: "Brunhild Kessel sells the best edge under the tundra, and she'll tell you so.",
        alt: "A red-haired smith holding a glowing blade speaks in a dialogue box, in front of her pipe-shaped forge.",
      },
      {
        id: "game-solitude-night",
        caption: "Night in the deep: the lamps carry the town.",
        alt: "Solitude at night, lit only by orange windows, lamps and a teal crystal glow.",
      },
    ],
    shots: [
      {
        id: "lv-dungeons-04",
        kind: "Dungeon",
        title: "The Steam Shafts",
        caption: "Catwalks, boilers and valves going down into the dark. Mind the steam vents; they mind you back.",
        alt: "Four heroes on brass catwalks between boilers, pipes and red lanterns in a deep shaft.",
      },
      {
        id: "lv-battle-05",
        kind: "Battle arena",
        title: "The steam line",
        caption: "A battle floor of iron grates and gauges. Every so often, something whistles.",
        alt: "A riveted metal floor with grates between steam pipes, red lamps and a round iron door.",
      },
    ],
  },
  {
    place: "vagris-citadel",
    ring: "frostfell",
    postcard: "lv-battle-04",
    postcardAlt:
      "The courtyard of Vagris Citadel: snowy flagstones between stone arches and stairs under a violet sky.",
    welcome:
      "The stone wall between the Rim and the Heartlands, on the summit of Mount Vagris. The view is incredible. The welcome is mostly swords.",
    expect: [
      "A mountain fortress and its old courtyard",
      "Battles on the snowy flagstones",
      "The gates Kaelen swore to hold",
    ],
    danger: 3,
    pack: "A good pair of boots for the climb.",
    shots: [],
  },
  {
    place: "ironwood-watch",
    ring: "heartlands",
    postcard: "lv-battle-07",
    postcardAlt:
      "The gate of Ironwood Watch: a stone gatehouse and log palisade among giant trees, with banners and torches.",
    welcome:
      "The Heartlands' border stronghold, a palisade and stone gate standing among trees as wide as houses. Sunbeams, mushrooms, birdsong. Don't let it fool you: this is a fort for a reason.",
    expect: ["The stronghold's gate", "Forest battles in the clearings", "Tree houses linked by rope bridges"],
    danger: 3,
    pack: "Something for the bugs.",
    shots: [
      {
        id: "lv-battle-08",
        kind: "Battle arena",
        title: "The forest clearing",
        caption:
          "Field battles in the Ironwood happen in clearings like this one, beside a little shrine and a stream.",
        alt: "A sunny forest clearing with giant tree roots, a small stone shrine and a stream: a battle arena.",
      },
    ],
  },
  {
    place: "kael-tora",
    ring: "heartlands",
    postcard: "lv-towns-09",
    postcardAlt:
      "Kael-Tora by day: stone terraces, bridges and towers built into giant trees, with waterfalls and a glass dome.",
    night: {
      id: "lv-towns-10",
      alt: "Kael-Tora at night: strings of lights along the bridges, lit windows and a glowing tower under the moon.",
    },
    welcome:
      "A city stacked up the trunks of giant trees: terraces, rope bridges, a glass-domed hall and waterfalls everywhere you look. At night the bridges light up like a festival that never ends.",
    expect: [
      "Terraces and markets climbing the trees",
      "Heartwood Arms and the Aether Atelier",
      "The best night view in Enuk (our opinion)",
    ],
    danger: 1,
    pack: "A head for heights.",
    shots: [],
  },
  {
    place: "stonehaven-basin",
    ring: "heartlands",
    postcard: "lv-towns-11",
    postcardAlt:
      "Stonehaven Basin: a quarry town with cranes, market tents and a tall carved stone glowing with a blue sign.",
    welcome:
      "The quarry town of the Heartlands. Cranes swing blocks of stone over the market, steam rises off the pools, and a huge carved monolith glows over everything. Bring earplugs: the hammers start early.",
    expect: [
      "Orrik's Methrill Forge and the Quarry Supply",
      "Cranes, carts and a lot of rock",
      "Battles in the quarry pits",
    ],
    danger: 2,
    pack: "A hard hat.",
    shots: [
      {
        id: "lv-battle-09",
        kind: "Battle arena",
        title: "The quarry floor",
        caption: "Fights in the basin happen down among the cut stones. Don't stand under the crane.",
        alt: "A dusty quarry floor with cut blocks, a pickaxe and a crane lifting a stone: a battle arena.",
      },
    ],
  },
  {
    place: "aethel-sol",
    ring: "meridian",
    postcard: "lv-towns-13",
    postcardAlt:
      "Aethel-Sol: a sandstone port on a cliff with palm trees, a buggy garage, a waterfall and sailboats on a turquoise bay.",
    welcome:
      "A cliffside port of sandstone, palms and turquoise water, and the start of every desert road. Rent a buggy, fill your canteen and try not to look at the dunes too long.",
    expect: ["A buggy garage and rentals", "A harbour and a cantina", "Your first look at the open desert"],
    danger: 2,
    pack: "Water. More than that.",
    shots: [
      {
        id: "lv-fortress-08",
        kind: "On the road",
        title: "Out on the dunes",
        caption: "This is how you cross the Meridian: in a buggy, fast, ahead of the glass-dust storm.",
        alt: "Heroes race a brass dune buggy across the sand, ahead of a huge storm, past a small oasis.",
      },
    ],
  },
  {
    place: "mirage-oasis",
    ring: "meridian",
    postcard: "lv-battle-14",
    postcardAlt:
      "The dunes at night: a buggy parked beside a tent, with glowing violet crystals and ruins under the moon.",
    welcome:
      "Hot springs and glass bazaars across the dunes. The town postcard is still being painted, so here's the road there, by moonlight. Leave before the storm does.",
    expect: ["Hot springs and a glass bazaar", "A long buggy ride to get there", "Battles out on the night dunes"],
    danger: 3,
    pack: "A scarf for the dust.",
    shots: [],
  },
  {
    place: "scrap-forge",
    ring: "meridian",
    postcard: "lv-towns-15",
    postcardAlt:
      "Scrap-Forge Outpost: market stalls and workshops built inside the ribs and stone face of a giant fallen machine.",
    welcome:
      "A whole town living inside a fallen giant. Salvagers pick over its ribs, the market sits under its chin, and somewhere in the middle a power station waits for someone brave enough to switch it on.",
    expect: [
      "Armourers, gunsmiths and a salvage yard",
      "A power station deep inside the giant",
      "Battles in the garages and the giants' graveyard",
    ],
    danger: 3,
    pack: "A spanner. You'll be asked to hold one.",
    shots: [
      {
        id: "lv-dungeons-10",
        kind: "Dungeon",
        title: "The power station",
        caption: "Coils, catwalks and a lot of loose electricity. Touch nothing that crackles.",
        alt: "Four heroes on catwalks inside a machine hall with crackling blue coils and banners.",
      },
      {
        id: "lv-battle-11",
        kind: "Battle arena",
        title: "The rust garage",
        caption: "A workshop floor with the doors open to the desert. The buggy in the back is not for sale.",
        alt: "A sunlit garage with workbenches, tools and a dune buggy, opening onto the desert: a battle arena.",
      },
      {
        id: "lv-battle-13",
        kind: "Battle arena",
        title: "The giants' graveyard",
        caption: "Out past the town, half-buried giants lie in the sand. It's quieter than it should be.",
        alt: "A sandy floor among the half-buried head and ribs of huge fallen machines, under storm clouds.",
      },
    ],
  },
  {
    place: "neo-luxor",
    ring: "meridian",
    postcard: "lv-battle-15",
    postcardAlt:
      "The Grand Arena of Neo-Luxor: a stone colosseum full of crowds, banners and statues under a glowing ring.",
    welcome:
      "The neon-domed city that never turns its lights off: towers, a casino, an arcade and the Grand Arena, where the crowd decides whether you were any good.",
    expect: ["The Grand Arena", "The arcade (play it on page 31)", "A city that is very loud at 3 a.m."],
    danger: 2,
    pack: "Arcade tokens. Gold stays gold.",
    shots: [],
  },
];

export const destinationFor = (placeId: string) => DESTINATIONS.find((d) => d.place === placeId);

export function placeOf(d: Destination): { ring: Ring; place: Place } {
  const ring = RINGS.find((r) => r.id === d.ring)!;
  return { ring, place: ring.places.find((p) => p.id === d.place)! };
}

export const destinationHref = (d: Pick<Destination, "ring" | "place">) => `/world/${d.ring}/${d.place}`;

/** The ring maps used as banners on the Destinations page. */
export const RING_MAPS: Record<RingId, { id: string; alt: string }> = {
  frostfell: {
    id: "lv-world-02",
    alt: "Map of Ring I: snowy mountains, ice cliffs and frozen waterfalls, with a fortress, a mine and a ring of standing stones.",
  },
  heartlands: {
    id: "lv-world-03",
    alt: "Map of Ring II: green forest and river country with a giant tree, terraced towns, a quarry and castles.",
  },
  meridian: {
    id: "lv-world-04",
    alt: "Map of Ring III: golden desert with an oasis town, a domed city, a machine town and a glowing crater.",
  },
};
