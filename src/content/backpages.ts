/**
 * The back of the magazine (N-13 letters, N-14 hotline, N-15 hero reviews, N-17 contest).
 * Everything here is in-world fiction and labelled as such on the page: the letters are written by
 * (invented) folk of Enuk, never presented as real readers; the hotline number is a 555-01xx fiction
 * number; the contest is a joke inside the world (decision D9) with no prize and nothing to enter.
 * Facts the jokes lean on carry a source note.
 */

export interface Letter {
  from: string;
  place: string;
  text: string;
  reply: string;
  source?: string;
}

export const LETTERS: Letter[] = [
  {
    from: "Pell, forge apprentice",
    place: "Frostfell Post",
    text: "Dear Slyderverse, Master Haldor says a real smith doesn't need gloves. My eyebrows disagree. Is there a potion for that?",
    reply:
      "Pell, Marta's Trading Post sells Rekindle Embers, Mending Draughts and Wayfarer's Salve, but nothing for eyebrows. Try standing one step further back.",
    source: "data/towns/frostfell.json (Haldor's forge; Marta's stock)",
  },
  {
    from: "A worried mother",
    place: "Frostfell Post outskirts",
    text: "Every time it snows, my children shout 'the sprites are coming home!' and run to the window. Should I be worried?",
    reply:
      "The Post's own watch treats a sprite sighting as a warning that the weather is about to turn. So: no panic, but bring the washing in.",
    source: "data/lore/journal.json, Blizzard Sprite",
  },
  {
    from: "Tam, miner",
    place: "Solitude Outpost",
    text: "Your readers keep asking why we paint rings on certain pipes. Tell them to stop asking, and to stop touching the pipes.",
    reply: "We asked. A painted ring marks a pipe where permafrost galelings nest. Tam's advice stands: hands off.",
    source: "data/lore/journal.json, Permafrost Galeling",
  },
  {
    from: "Lucky Doss",
    place: "Neo-Luxor",
    text: "I bet my buggy on a fight at the Arena and lost. How do I win it back?",
    reply: "Doss, the Arena runs wave after wave of challengers. You can always sign up yourself. We'll send flowers.",
    source: "data/lore/journal.json, Neo-Luxor Arena (combat-challenge waves)",
  },
];

export const HOTLINE = {
  number: "555-0142",
  tipOfTheMonth: {
    title: "Tip of the month: Sweep the Fissure",
    text: "The Glacial Fissure hides five chests with 650 G between them, and the biggest haul sits on the high ledge. Don't leave early.",
    source: "data/dungeons/glacial_fissure_iso.json chests",
  },
  tips: [
    {
      q: "A galeling keeps flashing brighter and then wipes my party!",
      a: "It spends a turn gathering its charge before it lets go. Hit it with fire while it gathers and the blast never comes.",
      source: "data/lore/journal.json, Permafrost Galeling",
    },
    {
      q: "The Ice Behemoth went berserk halfway through the fight.",
      a: "It flies into a rage once it drops below half its strength. Save your big hits and finish it in one push.",
      source: "data/lore/journal.json, Ice Behemoth",
    },
    {
      q: "My ice spells do nothing to Aurora Wisps.",
      a: "They drink the cold, so ice only feeds them. One torch, or any fire art, does the job.",
      source: "data/lore/journal.json, Aurora Wisp",
    },
    {
      q: "Rime Gnashers shrug off everything I throw.",
      a: "Their hide is layered with ice, so frost barely scratches it, and they bite harder in packs. Use fire, and thin the pack first.",
      source: "data/lore/journal.json, Rime Gnasher",
    },
  ],
};

export interface Review {
  hero: "bardock" | "cera" | "syd";
  item: string;
  rating: string; // in-world scale, never a score for the game
  text: string;
}

/** Voices follow 7 - Documentation/Enuk/Design/Enuk_Character_Sheets.md (heroes 5, 6, 7). */
export const REVIEWS: Review[] = [
  {
    hero: "bardock",
    item: "Standard Vanguard buggy",
    rating: "5 boulders out of 5",
    text: "Roomy. Bouncy. Best of all, nobody ever looks under a buggy during hide-and-seek. I was under one for two days. I won.",
  },
  {
    hero: "cera",
    item: "Haldor's iron hand-cannon",
    rating: "4 craters out of 5",
    text: "It's very light! Haldor said it would be heavy, but I think he was teasing. The kick is lovely. Bugga!",
  },
  {
    hero: "syd",
    item: "The Neo-Luxor Arena",
    rating: "3 shields out of 5",
    text: "Loud, bright, and the crowd only cheers for the blows that land. A true vanguard is measured by the blows he intercepts. Nobody cheers for those.",
  },
];

export const CONTEST = {
  title: "WIN! A year's supply of Rekindle Embers!",
  question: "What does a Frost-Bite Crawler hate most? (Hint: ask Marta.)",
  rules:
    "This is a joke contest inside the world of Enuk, from an in-world magazine. There is no real prize, no entry and nothing to send. Entries close when the snow melts on Frostfell Rim, which is to say: never.",
  answer: "A warm surprise: fire.",
};

/* ------------------------------------------------------------------ */
/* P-03 The editor's desk (hidden; linked only from the barcode egg)    */
/* ------------------------------------------------------------------ */

export const DESK = {
  note: "Letters that didn't make the issue. Do NOT print. — Ed.",
  letters: [
    {
      from: "A Frostfell gate guard",
      text: "Please stop drawing the crawler on page 32 so big. Children now refuse to walk past the north gate, and I am the north gate.",
      sticky: "Too real. Hold for issue #02.",
    },
    {
      from: "Haldor, Frost-Forge",
      text: "Your ad says I grunt warmly. I do not grunt. Also the ad was free and I want it back.",
      sticky: "He grunted while handing this over.",
    },
    {
      from: "Anonymous, Neo-Luxor",
      text: "I have a system for the Arena. Send 20 G and I will mail you the system. The system is: don't go to the Arena.",
      sticky: "Honestly? Good advice.",
    },
  ],
};

/* ------------------------------------------------------------------ */
/* N-20 The hidden fan page (in-world, decision D10)                   */
/* ------------------------------------------------------------------ */

export const FAN_PAGE = {
  owner: "Pell, forge apprentice, Frostfell Post",
  counter: "000451",
  guestbook: [
    {
      name: "Marta",
      place: "the Trading Post",
      text: "Lovely page, dear. Now come and help me carry the salve crates.",
    },
    { name: "Haldor", place: "the Frost-Forge", text: "Get back to work." },
    {
      name: "A gate guard",
      place: "the north gate",
      text: "Is the crawler picture on here too? Asking for the children.",
    },
    { name: "Tam", place: "Solitude Outpost", text: "Nice pipes. Don't touch them." },
    { name: "Lucky Doss", place: "Neo-Luxor", text: "Want to buy a buggy? Slightly lost." },
  ],
  badges: ["Made by lamplight", "Frostfell Webring", "Best viewed by the stove", "Talen spoken here (badly)"],
};
