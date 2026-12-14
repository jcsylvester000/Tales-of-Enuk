/**
 * Batch 8.2 Storyboard strip (Gallery). Panels come from the studio's storyboard pass
 * (7 - Documentation/Enuk/Storyboard/Enuk_Storyboard_Prompts_v1.1_2026-12-13.xlsx, art in
 * art/incoming/Story Board Art - 12-13-2026/Main Story). Every panel is CONCEPT art: the finished
 * scenes in the game will look different.
 *
 * Spoiler check (2026-12-14, plan §5): only scene-setting and recruitment panels. Left out: the
 * Prologue's Wardens and vault, anything about the Clock, the Iron Vault and what happens there, the
 * Herald, the interludes, the empty seat in Kael-Tora, the Stonehaven standoff, the Moving Boulder gag,
 * Captain Ilwen, the Dead Lift, and every boss after the Glacial Fissure.
 * Captions are written for the site and claim no story beat beyond the panel itself.
 */
export interface Panel {
  id: string; // asset id
  caption: string;
}

export interface StoryAct {
  id: string;
  label: string;
  title: string;
  panels: Panel[];
}

export const STORYBOARD: StoryAct[] = [
  {
    id: "prologue",
    label: "Prologue",
    title: "The top of the world",
    panels: [{ id: "sb-p-s05-c", caption: "Dawn over the rim of the world. The title card rises here." }],
  },
  {
    id: "ch2",
    label: "Chapter II",
    title: "The Northern Tundra",
    panels: [
      { id: "sb-c2-s01-a", caption: "Frostfell Post at dusk, the first snow of the season coming down." },
      { id: "sb-c2-s01-b", caption: "Marta has opinions about the town statue. Malakor listens politely." },
      { id: "sb-c2-s01-c", caption: "Free roam: the inn, the forge and the glowing save obelisk." },
      { id: "sb-c2-s02-b", caption: "Inside the Glacial Fissure, Lyra slows time while Malakor dives in." },
      { id: "sb-c2-s02-d", caption: '"Things that find you usually want something." Lyra joins the party.' },
      { id: "sb-c2-s03-a", caption: "Solitude Outpost: a whole market tucked inside a warm cavern." },
      { id: "sb-c2-s03-c", caption: "Vesper, the summoner nobody else would stand beside, joins up." },
      { id: "sb-c2-s04-a", caption: "The steam shafts: Vesper's summons hold the pressure plates down." },
      { id: "sb-c2-s06-a", caption: "The wind-battered stair to the summit of Mount Vagris." },
      { id: "sb-c2-s06-c", caption: "Kaelen joins the fight in the citadel courtyard." },
    ],
  },
  {
    id: "ch3",
    label: "Chapter III",
    title: "The Verdant Heartlands",
    panels: [
      { id: "sb-c3-s01-a", caption: "One step past the border, the snow gives way to warm forest mist." },
      { id: "sb-c3-s02-a", caption: "Ironwood Watch under attack, and one very small elf with a very big mortar." },
      { id: "sb-c3-s02-c", caption: "Cera, the Siege Maiden, signs on after the gate holds." },
      { id: "sb-c3-s02-d", caption: "Fortification Battle: plan the walls and turrets, then hold the line." },
      { id: "sb-c3-s06-a", caption: "Stonehaven Basin, a quarry town built from the stone it cuts." },
    ],
  },
  {
    id: "ch4",
    label: "Chapter IV",
    title: "The Desert Meridian",
    panels: [
      { id: "sb-c4-s02-a", caption: "Out of the pass into blinding noon: Aethel-Sol and its turquoise oasis." },
      { id: "sb-c4-s02-b", caption: "Sand-burrowers burst through the garage floor, and Syd steps in front." },
    ],
  },
];
