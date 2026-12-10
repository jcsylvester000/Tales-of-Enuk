/**
 * N-11 In-world advertisements. Every product and shop is an Enuk thing; no real brands.
 * Haldor's and Marta's shops, their greetings and their stock come from data/towns/frostfell.json;
 * the Neo-Luxor Arena (combat-challenge waves) from data/lore/journal.json. The turbo kits and the
 * Ironwood Watch recruiting drive are site fiction, in keeping with the places they name.
 */
export interface Ad {
  id: string;
  shop: string;
  headline: string;
  body: string;
  img: string; // asset id
  imgFit: "contain" | "cover";
  coupon?: string;
  where: string;
  tone: "gold" | "ember" | "ice" | "earth";
}

export const ADS: Ad[] = [
  {
    id: "haldor",
    shop: "Haldor's Frost-Forge",
    headline: "Iron's what the Rim runs on.",
    body: "Iron blades, iron plate, iron nerves. Blades, staves, mauls and hand-cannons, all hammered out in Frostfell's own forge-fire.",
    img: "frostfell-crest",
    imgFit: "contain",
    coupon: "Bring this page: Haldor will grunt at you, warmly.",
    where: "Frostfell Post · by the north gate",
    tone: "ice",
  },
  {
    id: "marta",
    shop: "Marta's Trading Post",
    headline: "Warm hands, warm goods.",
    body: "Mending Draughts, Aether Vials, Rekindle Embers and Wayfarer's Salve. Everything a tundra walker forgets to pack, and a stove to stand by while you browse.",
    img: "enemy-frost-bite-crawler",
    imgFit: "contain",
    coupon: "Ask about the crawler special: two Firebombs, no questions.",
    where: "Frostfell Post · market square",
    tone: "gold",
  },
  {
    id: "turbo",
    shop: "Scrap-Forge Turbo Kits",
    headline: "Outrun the glass storm!",
    body: "Bolt-on boosters salvaged from things a lot bigger than your buggy. Fits Vanguard, Interceptor and Crawler frames. Results not guaranteed. Sand is.",
    img: "buggy-light-interceptor",
    imgFit: "contain",
    coupon: "Free fitting with any colossus-grade part",
    where: "Scrap-Forge Outpost · ask for the yard boss",
    tone: "ember",
  },
  {
    id: "ironwood",
    shop: "Ironwood Watch",
    headline: "The Watch wants YOU!",
    body: "Strong arms, sharp eyes, steady nerves. Walk the wall, guard the gate and keep the forest roads open. Hot stew, a dry bunk and a cloak with the tree on it.",
    img: "ironwood-crest",
    imgFit: "contain",
    where: "Report to the gatehouse, Ironwood Watch",
    tone: "earth",
  },
  {
    id: "arena",
    shop: "Neo-Luxor Arena",
    headline: "Think you're tough?",
    body: "Wave after wave of challengers under the neon dome. Fight for coin, fight for glory, fight because someone dared you. Spectators welcome; refunds are not.",
    img: "luxor-crest",
    imgFit: "contain",
    coupon: "Front-row seats for the brave. Back-row seats for the smart.",
    where: "Neo-Luxor · beneath the great dome",
    tone: "gold",
  },
];

export const adById = (id: string) => ADS.find((a) => a.id === id)!;
