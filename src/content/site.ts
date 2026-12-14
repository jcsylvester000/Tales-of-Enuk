/**
 * The magazine's table of contents. Every route is a page of Slyderverse Monthly, Issue #01,
 * so the nav, the folio and the contents page all read from this one list.
 */
export interface Section {
  href: string;
  label: string; // nav tab text
  short?: string; // shorter tab text for narrow desktop widths (must be contained in label: it stays the link's name)
  title: string; // page title in the contents
  page: string; // folio page number as printed
  blurb: string; // one line for the contents page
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
  },
  {
    href: "/heroes",
    label: "Heroes",
    title: "Meet the Seven",
    page: "12",
    blurb: "Seven strangers, one failing world.",
  },
  {
    href: "/battle",
    label: "Battle Guide",
    short: "Battle",
    title: "Battle Strategy Guide",
    page: "26",
    blurb: "Turn order, Techs and the seven affinities.",
  },
  {
    href: "/quests",
    label: "Side Quests",
    short: "Quests",
    title: "Side Quests & Mini-Games",
    page: "30",
    blurb: "Arcade tokens, buried vaults, bounty hunts and a puzzle to try.",
  },
  { href: "/bestiary", label: "Bestiary", title: "Monster Manual", page: "32", blurb: "What waits in the snow." },
  {
    href: "/gallery",
    label: "Gallery",
    title: "Fold-out Posters",
    page: "34",
    blurb: "Full-size art, yours to download.",
  },
  {
    href: "/codex",
    label: "Talen Codex",
    short: "Codex",
    title: "Decode the Talen",
    page: "36",
    blurb: "Can you read the old glyphs?",
  },
  {
    href: "/media",
    label: "Media",
    title: "Trailer & Sound",
    page: "38",
    blurb: "Watch, listen, and keep the demo disc.",
  },
];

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
  page: "40",
  blurb: "Letters, the Gyver Hotline, reviews and a contest.",
};

export const SUBSCRIBE: Section = {
  href: "/subscribe",
  label: "Wishlist",
  title: "Subscribe & Wishlist",
  page: "44",
  blurb: "Get word the moment Enuk launches.",
};

export const ISSUE = {
  magazine: "Slyderverse Monthly",
  number: "#01",
  edition: "World Premiere",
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
