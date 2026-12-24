/**
 * Batch 20 The prologue's four heroes (owner's request, 2026-12-25). Facts and quotes come from the prologue game
 * script and data/party/prologue_era.json; the legend's lines are the approved New Game opening. The backstories are
 * written from those. The page stops where the prologue's first questions begin: it asks them and never answers.
 */
export interface FirstHero {
  id: "rhogar" | "sirocca" | "maren" | "thessaly";
  name: string;
  title: string;
  way: "North" | "South" | "East" | "West";
  colourVar: string;
  quote: string;
  story: string[];
  carries: string;
  arts: { name: string; line: string }[];
  alt: string;
}

export const LEGEND: { line: string; alt: string }[] = [
  {
    line: "The world is three rings around a great wound. Snow at the rim. Forest within. Glass and sand at the heart.",
    alt: "By lantern light on a round table, the world as a carved bronze model: snowy rim, forest, desert, and a glowing pit in the middle.",
  },
  {
    line: "Beneath it turns a machine that no living hand has built. The priests call it the Gyver Clock. The Infinite Giver.",
    alt: "The bronze world lifts off the table to show great glowing gears beneath it, with three robed figures kneeling.",
  },
  {
    line: "It turns, and the seasons come. It turns, and the rivers rise. A gift from the gods, they say. Nobody remembers asking for it.",
    alt: "Little bronze farmers and children stand under a tree that wears all four seasons at once, beside a water wheel.",
  },
  {
    line: "Then, one winter, the wells of the north ran black.",
    alt: "In a small snowy village, families step back from a well that spills black water.",
  },
  {
    line: "And something under the world began to knock.",
    alt: "A huge iron lid jumps on the table, violet light in its cracks, and tiny houses tumble off it.",
  },
  {
    line: "Four were chosen to go down and lock the door.",
    alt: "Four bronze figures walk down a stair into a dark round shaft: a warrior, a spear-bearer, one with a wave staff and one with a book.",
  },
];

export const FIRST_HEROES: FirstHero[] = [
  {
    id: "rhogar",
    name: "Rhogar",
    title: "The North-Warden",
    way: "North",
    colourVar: "--el-ice",
    quote: "Every bridge has fallen.",
    story: [
      "Broad as a door, and about as chatty. Rhogar goes first on every bridge, tells everyone it won't hold, and has never once been wrong. His frost can stop a wheel the size of a house without hurting it. He talks to it first, the way you'd talk to a nervous horse.",
      "Ask what he'll do when the job is over and he'll tell you about a village up north. Terrible ale. A good fire. The others ask if it's his village. He says the fire is.",
      "Next time you're in the square at Frostfell Post, look up at the statue. Now you know who it is.",
    ],
    carries: "A gauntlet of blue light, and white-and-gold plate that has seen better bridges",
    arts: [
      { name: "Frost Hammer", line: "He hits the ground. Whatever stands there is included." },
      { name: "Glacier Line", line: "Glaciers are slow. This one is late for something." },
      { name: "Whiteout", line: "He calls it opening a window." },
      { name: "Frost Guard", line: "Somebody has to be the door." },
    ],
    alt: "Rhogar: a huge bearded warrior in white and gold armour and a fur cloak, his glowing blue gauntlet raised, breath smoking in the cold.",
  },
  {
    id: "sirocca",
    name: "Sirocca",
    title: "The Sun-Sworn",
    way: "South",
    colourVar: "--ember",
    quote: "Then we don't stop for anything.",
    story: [
      "A sun-priestess from the southern deserts who has said the same oath every morning since she was nine. She never waits, never whispers, and carries a spear made of daylight, which is handy, because the way down has three days of stairs and not one window.",
      "Where Sirocca walks, there's light to walk by. In the dark places that matters: some of the floor down there only looks like floor.",
      "When it was over she went south, where there's sun and no walls. She said she'd build a gate there and find someone to stand in front of it. People still do.",
    ],
    carries: "A spear of light and a crown of rays",
    arts: [
      { name: "Sunlance", line: "She does not throw it hard. She lets it go home." },
      { name: "Noonfall", line: "There is no shade at noon." },
      { name: "Daylight", line: "It smells of warm stone." },
      { name: "Morning Oath", line: "The same words, every morning, since she was nine." },
    ],
    alt: "Sirocca: a red-haired priestess in white, crimson and gold with a crown of golden rays and sun-shaped earrings.",
  },
  {
    id: "maren",
    name: "Maren",
    title: "The Tide-Caller",
    way: "East",
    colourVar: "--glow",
    quote: "You say that at every bridge.",
    story: [
      "A sea-sage from the eastern islands with salt-grey hair, a staff shaped like a wave, and the driest sense of humour in the party. Water comes when Maren calls it, even in places that have never seen any.",
      "The priests blessed the four at the top of the stairs and called it an honour. Maren was the one who noticed that none of them came down.",
      "She patches people up with sea water. It stings. She says that's how you know it's working. Afterwards she went east: she and the sea, she said, were never finished.",
    ],
    carries: "A wave staff of salt-white Methrill, shells and feathers",
    arts: [
      { name: "Tidecall", line: "The sea is far away. She called it anyway." },
      { name: "Undertow", line: "The third time is the deep one." },
      { name: "Mending Tide", line: "Salt stings. That is how you know it is working." },
      { name: "Salt Rain", line: "It never rains down here. It is raining." },
    ],
    alt: "Maren: a smiling sage with silver hair under a white and blue hood of feathers and shells, water curling round her golden wave staff.",
  },
  {
    id: "thessaly",
    name: "Thessaly",
    title: "The Star-Reader",
    way: "West",
    colourVar: "--el-aether",
    quote: "The vault is two hundred strides ahead.",
    story: [
      "A High Elf scholar who reads what others can't: stars, old writing, and the gap between two ticks of a clock. She can make one moment last as long as she needs it to. She has never held a sword, but she has read about them, and that turned out to be enough.",
      "She worked out how the door could be locked: one seal, eight strokes, four pairs of hands. If one of them stopped, she said, it wouldn't open a little. It would open.",
      "On the way down she found a slab of dark glass covered in lines of light. She read it to the end. She didn't say what it said.",
    ],
    carries: "A slate of light, star-charts, and a golden wheel in her hair",
    arts: [
      { name: "Starfall", line: "She apologises to the star." },
      { name: "Orbit of Blades", line: "She has never held a sword. She has read about them." },
      { name: "Falling Sky", line: "It will be back in its place by morning. She checked." },
      { name: "Held Moment", line: "From outside it takes no time at all." },
    ],
    alt: "Thessaly: a pale-haired elf in long violet and cream robes covered in star-charts, reading a glowing blue slate, a golden wheel in her hair.",
  },
];
