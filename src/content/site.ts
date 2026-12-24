/**
 * The magazine's table of contents. Every route is a page of Slyderverse Monthly, Issue #02,
 * so the nav, the folio and the contents page all read from this one list.
 */
export interface Section {
  href: string;
  label: string; // nav tab text
  short?: string; // shorter tab text for narrow desktop widths (must be contained in label: it stays the link's name)
  title: string; // page title in the contents
  page: string; // folio page number as printed (the section's first page)
  blurb: string; // one line for the contents page
  /** Batch 10: a section split into pages. The first tab's href is the section's own href. */
  tabs?: Tab[];
}

/** One page inside a section, reached by the index tabs under the section title. */
export interface Tab {
  href: string;
  label: string; // text on the index tab
  title: string; // the page's own title (browser tab, share card)
  page: string; // folio page number
  blurb: string; // meta description
}

export const SECTIONS: Section[] = [
  { href: "/", label: "Cover", title: "Cover", page: "01", blurb: "Issue #01: World Premiere." },
  {
    href: "/world",
    label: "The World",
    short: "World",
    title: "The Three Rings of Enuk",
    page: "04",
    blurb: "Frostfell, the Heartlands and the Sunken Meridian, charted.",
    tabs: [
      {
        href: "/world",
        label: "Map",
        title: "The map of Enuk",
        page: "04",
        blurb:
          "The official map of Enuk: three rings of tundra, forest and desert around a crater. Pick a pin and see where it leads.",
      },
      {
        href: "/world/frostfell",
        label: "Frostfell Rim",
        title: "Ring I: Frostfell Rim",
        page: "06",
        blurb: "Ring I, the Northern Tundra: Frostfell Post, the Glacial Fissure, Solitude Outpost and Mount Vagris.",
      },
      {
        href: "/world/heartlands",
        label: "Verdant Heartlands",
        title: "Ring II: The Verdant Heartlands",
        page: "07",
        blurb: "Ring II, the Heartlands: Ironwood Watch, Kael-Tora, Stonehaven, and a bounty board for the Hunt.",
      },
      {
        href: "/world/meridian",
        label: "Sunken Meridian",
        title: "Ring III: The Sunken Meridian",
        page: "08",
        blurb: "Ring III, the desert: Aethel-Sol, Mirage Oasis, Scrap-Forge, Neo-Luxor and the people who live there.",
      },
      {
        href: "/world/destinations",
        label: "Destinations",
        title: "Destinations: the Enuk travel guide",
        page: "09",
        blurb:
          "Twelve places to visit in Enuk, from snowy Frostfell Post to neon Neo-Luxor. Pick a postcard and see what's waiting when you get there.",
      },
      {
        href: "/world/guide",
        label: "Strategy Guide",
        title: "Frostfell strategy guide",
        page: "10",
        blurb: "A strategy-guide map of Frostfell Rim and the Glacial Fissure, with a checklist you can tick off.",
      },
    ],
  },
  {
    href: "/heroes",
    label: "Heroes",
    title: "Meet the Seven",
    page: "12",
    blurb: "Seven strangers, one failing world, and the four who came before.",
    tabs: [
      {
        href: "/heroes",
        label: "Meet the Seven",
        title: "Meet the Seven",
        page: "12",
        blurb:
          "Seven strangers, one failing world. Pick a hero, read their file and see how they fight, walk and talk.",
      },
      {
        href: "/heroes/first-heroes",
        label: "The First Heroes",
        title: "The First Heroes",
        page: "13",
        blurb:
          "Rhogar, Sirocca, Maren and Thessaly: the four who went down into the mountain two hundred years before the game begins.",
      },
      {
        href: "/heroes/which-hero-are-you",
        label: "Which hero are you?",
        title: "Which hero are you?",
        page: "25",
        blurb:
          "Seven questions, no wrong answers. Take the Slyderverse quiz and find out which hero of Enuk you would be.",
      },
    ],
  },
  {
    href: "/battle",
    label: "Battle Guide",
    short: "Battle",
    title: "Battle Strategy Guide",
    page: "26",
    blurb: "Turn order, Techs, the seven affinities and the Monster Manual.",
    tabs: [
      {
        href: "/battle",
        label: "Affinity Wheel",
        title: "The Affinity Wheel",
        page: "26",
        blurb:
          "Five elements on the rim, Aether at the hub: what each one hunts and what hunts it, plus the full damage chart.",
      },
      {
        href: "/battle/turns",
        label: "Turn Clock",
        title: "Read the turn clock",
        page: "27",
        blurb:
          "Enuk fights on a clock, not in rounds. Change the weight of the heroes' moves and watch the turn queue reshuffle.",
      },
      {
        href: "/battle/techs",
        label: "Team-up Techs",
        title: "Techs: two heroes, one move",
        page: "28",
        blurb: "Double and Triple Techs: when two or three heroes strike as one. Replay the moves card by card.",
      },
      {
        href: "/battle/tips",
        label: "Power Tips",
        title: "Battle Power Tips",
        page: "29",
        blurb:
          "Power Tips for the battle system of ENUK – Tales of Luna, from elements to the Gauge, straight from the game's own rules.",
      },
      {
        href: "/battle/bestiary",
        label: "Monster Manual",
        title: "Monster Manual",
        page: "30",
        blurb: "Fifteen things that live in the snow of Frostfell Rim, each one a shadow until you turn its card over.",
      },
    ],
  },
  {
    href: "/quests",
    label: "Side Quests",
    short: "Quests",
    title: "Side Quests",
    page: "31",
    blurb: "Odd jobs, buried vaults, bounty hunts, sieges and a puzzle to try.",
    tabs: [
      {
        href: "/quests",
        label: "Quest Board",
        title: "The quest board",
        page: "31",
        blurb: "Side quests pinned up in town across Enuk: three early jobs that will not spoil a thing.",
      },
      {
        href: "/quests/vaults",
        label: "Ancient Vaults",
        title: "Ancient dungeons of the Meridian",
        page: "32",
        blurb:
          "Sealed vaults under the desert, three floors deep, locked with sunlight. Play the solar-prism puzzle here.",
      },
      {
        href: "/quests/hunt",
        label: "The Hunt",
        title: "The Hunt",
        page: "33",
        blurb: "Ten bounty posters, ten legendary beasts: track them, beat them, and trade their hides and cores.",
      },
      {
        href: "/quests/sieges",
        label: "Fortification Battles",
        title: "Fortification Battles",
        page: "34",
        blurb: "Plan the walls, place the turrets and traps, then hold the line, round after round.",
      },
    ],
  },
  {
    href: "/arcade",
    label: "Arcade",
    title: "The Arcade",
    page: "35",
    blurb: "Real games you can play right here, a stamp card, and a prize counter.",
    tabs: [
      {
        href: "/arcade",
        label: "Play & Prizes",
        title: "Play & Prizes",
        page: "35",
        blurb:
          "The cabinets, today's mystery creature, your stamp card and the prize counter: earn Arcade Tokens and spend them on your own shelf.",
      },
      {
        href: "/arcade/smash-and-clash",
        label: "Smash and Clash",
        title: "Smash and Clash",
        page: "36",
        blurb:
          "Play the arcade side-scroller in your browser: run, jump and slash across the Frostfell Front as Malakor and face the Ice Behemoth.",
      },
      {
        href: "/arcade/rally",
        label: "Glass-Dust Rally",
        title: "Glass-Dust Rally",
        page: "37",
        blurb:
          "Race the Scrap-Forge buggies round the Mirage Oasis in your browser, meet the three new rally buggies, and watch the real thing.",
      },
    ],
  },
  {
    href: "/gallery",
    label: "Gallery",
    title: "The Gallery",
    page: "38",
    blurb: "Full-size art, yours to download.",
    tabs: [
      {
        href: "/gallery",
        label: "Posters",
        title: "Fold-out posters",
        page: "38",
        blurb:
          "Seventeen pieces of key art, anime art and side-quest cards from ENUK – Tales of Luna. Unfold one and take it home as a wallpaper.",
      },
      {
        href: "/gallery/storyboards",
        label: "Storyboards",
        title: "Dev diary: from the storyboard",
        page: "39",
        blurb:
          "Storyboard panels from the studio wall, chapter by chapter. Concept art: the finished scenes will look different.",
      },
      {
        href: "/gallery/garage",
        label: "Scrap-Forge Garage",
        title: "The Scrap-Forge garage",
        page: "40",
        blurb:
          "A buyer's guide to the fortress buggies: three chassis, bolt-on parts and the other machines in the garage.",
      },
      {
        href: "/gallery/workbench",
        label: "Workbench",
        title: "The Workbench: building Frostfell in 3D",
        page: "41",
        blurb:
          "Spin Frostfell's buildings round from every side, take them apart, paint your own patch of ground and see how a battle stage is built.",
      },
    ],
  },
  {
    href: "/language",
    label: "Language",
    title: "The Language of Enuk",
    page: "42",
    blurb: "Say hello in Enukar, write your name in Talri, count like a clock.",
    tabs: [
      {
        href: "/language",
        label: "Speak Enukar",
        title: "Speak Enukar: your first words",
        page: "42",
        blurb:
          "Learn to say hello, thank you and goodbye in Enukar, the old tongue of Enuk, with a phrasebook, flip cards and a pop quiz.",
      },
      {
        href: "/language/talri",
        label: "Talri Alphabet",
        title: "The Talri alphabet",
        page: "43",
        blurb:
          "Twenty-four letters that hang from a line of light. Learn Talri, the alphabet of Enukar, and write your own name in it.",
      },
      {
        href: "/language/numbers",
        label: "Numbers & Days",
        title: "Count like a clock",
        page: "44",
        blurb:
          "Enukar counts in twelves and writes each digit as a little clock face. Convert any number, then learn the months and days.",
      },
      {
        href: "/language/sayings",
        label: "Sayings & Songs",
        title: "Proverbs, tongue-twisters and a lullaby",
        page: "45",
        blurb:
          "Sixteen proverbs of Enuk, four tongue-twisters to trip over and the lullaby every Frostfell child falls asleep to.",
      },
      {
        href: "/language/names",
        label: "Names",
        title: "What the names mean",
        page: "46",
        blurb:
          "What do Malakor, Lyra and Kael-Tora really mean? The heroes' and towns' names explained, plus a forge for your own Enukar name.",
      },
      {
        href: "/language/talen",
        label: "Talen Codex",
        title: "Decode the Talen",
        page: "47",
        blurb:
          "Talen is the far older glyph script of Enuk's builders, and it is not Enukar. Match eight of its glyphs to their meanings.",
      },
    ],
  },
  {
    href: "/media",
    label: "Media",
    title: "Trailer & Sound",
    page: "48",
    blurb: "Watch, listen, and keep the demo disc.",
    tabs: [
      {
        href: "/media",
        label: "Trailer",
        title: "The trailer",
        page: "48",
        blurb: "The ENUK – Tales of Luna trailer on a living-room CRT, VHS tracking lines and all.",
      },
      {
        href: "/media/demo-disc",
        label: "Demo Disc",
        title: "Free demo disc",
        page: "49",
        blurb:
          "Spin the demo disc that came taped to the cover of Slyderverse Monthly #02: the trailer and the sampler tape, one click each.",
      },
      {
        href: "/media/tape",
        label: "Sampler Tape",
        title: "Sampler tape",
        page: "50",
        blurb:
          "Three chiptunes written for this issue and played live by your browser, on a tape deck with turning reels.",
      },
      {
        href: "/media/footage",
        label: "From the Game",
        title: "Straight from the game",
        page: "51",
        blurb:
          "The intro film, real footage captured from the game in development (a battle and a walk through Frostfell) and two tracks from the soundtrack.",
      },
    ],
  },
];

/** Every page of the issue in reading order: a section's tabs, or the section itself if it has none. */
export function allPages(): Tab[] {
  return [...SECTIONS, BACK_PAGES, SUBSCRIBE].flatMap(
    (s) => s.tabs ?? [{ href: s.href, label: s.label, title: s.title, page: s.page, blurb: s.blurb }],
  );
}

/** The tab (page) for a path: exact match first, else its section's entry (e.g. /heroes/lyra → Heroes). */
export function pageFor(pathname: string): Tab | null {
  const exact = allPages().find((t) => t.href === pathname);
  if (exact) return exact;
  const parent = parentTab(pathname, allPages());
  if (parent) return parent;
  const s = sectionFor(pathname);
  return s ? { href: s.href, label: s.label, title: s.title, page: s.page, blurb: s.blurb } : null;
}

/**
 * Batch 12: the page a deeper route belongs to, e.g. /world/frostfell/frostfell-post → the Frostfell Rim tab
 * (the longest tab route that is a folder of the path; a section's root tab only counts when nothing longer does).
 */
export function parentTab(pathname: string, tabs: Tab[]): Tab | null {
  return (
    tabs
      .filter((t) => t.href !== "/" && pathname.startsWith(t.href + "/"))
      .sort((a, b) => b.href.length - a.href.length)[0] ?? null
  );
}

/** A tab by its exact route (for a sub-page's metadata). */
export function tabByHref(href: string): Tab {
  const t = allPages().find((x) => x.href === href);
  if (!t) throw new Error(`No page for ${href}`);
  return t;
}

/** Look a section up by its exact route, so pages never depend on their position in the list. */
export function sectionByHref(href: string): Section {
  const s = SECTIONS.find((x) => x.href === href);
  if (!s) throw new Error(`No section for ${href}`);
  return s;
}

/** The back of the issue: letters, hotline, reviews, contest and printables. Not in the desktop nav rail
 * (it is full); reached from the contents, the phone menu, the footer and the Media page. */
export const BACK_PAGES: Section = {
  href: "/back-pages",
  label: "Back Pages",
  title: "The Back Pages",
  page: "52",
  blurb: "Letters, the Gyver Hotline, reviews and a contest.",
  tabs: [
    {
      href: "/back-pages",
      label: "Letters",
      title: "The Mailbag",
      page: "52",
      blurb: "Letters from across the rings of Enuk, answered by the editor. All in-world fiction.",
    },
    {
      href: "/back-pages/hotline",
      label: "Gyver Hotline",
      title: "The Gyver Hotline",
      page: "53",
      blurb: "The hotline for stuck adventurers: tip of the month and answers to the questions everyone asks.",
    },
    {
      href: "/back-pages/reviews",
      label: "Reviews",
      title: "The heroes review",
      page: "54",
      blurb: "The seven heroes of ENUK – Tales of Luna rate the gear and gadgets of their own world, in character.",
    },
    {
      href: "/back-pages/contest",
      label: "Contest",
      title: "The joke contest",
      page: "55",
      blurb: "A joke contest from inside the world of Enuk, plus a word from Marta at Frostfell Post.",
    },
    {
      href: "/back-pages/printables",
      label: "Printables",
      title: "Cut-outs: cards and stickers",
      page: "56",
      blurb: "Seven hero trading cards and a sticker sheet to print at home, in A4 and US Letter.",
    },
  ],
};

export const SUBSCRIBE: Section = {
  href: "/subscribe",
  label: "Wishlist",
  title: "Subscribe & Wishlist",
  page: "58",
  blurb: "Get word the moment Enuk launches.",
};

export const ISSUE = {
  magazine: "Slyderverse Monthly",
  number: "#02",
  edition: "Christmas Edition",
  coverPrice: "$4.99 US / $6.50 CAN",
} as const;

/** The section a path belongs to, or null for pages outside the issue (e.g. /dev/kit). */
export function sectionFor(pathname: string): Section | null {
  if (pathname.startsWith(SUBSCRIBE.href)) return SUBSCRIBE;
  if (pathname.startsWith(BACK_PAGES.href)) return BACK_PAGES;
  // Longest matching prefix wins, so /heroes/lyra maps to Heroes.
  const match = [...SECTIONS]
    .filter((s) => (s.href === "/" ? pathname === "/" : pathname === s.href || pathname.startsWith(s.href + "/")))
    .sort((a, b) => b.href.length - a.href.length)[0];
  return match ?? null;
}
