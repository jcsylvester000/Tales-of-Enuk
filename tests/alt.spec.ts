import { skipGate, test, expect } from "./helpers";
import { allPages } from "../src/content/site";

/**
 * C-02 Every image has an alt attribute. Empty alt is allowed only where the image is decorative because
 * the same thing is named in text right beside it; this list is that audit (session 2026-12-11-12).
 */
const DECORATIVE = [
  "mark.png", // nav logo mark beside the ENUK wordmark
  "crests%2F", // crests next to the town or shop name
  "parallax%2F", // depth layers; the base layer carries the alt
  "-portrait.webp", // faces next to printed hero names (select tiles, partners, turn ribbon, reviews)
  "lyra-bust.webp", // Lyra's face, cut from her painted art (same uses as the portraits above)
  "bestiary%2F", // silhouettes ("? ? ?") and ad art; revealed cards carry the name
  "vehicles%2F", // ad art beside the ad copy
  "title-bg", // title gate backdrop behind the logo
  "storyboard%2F", // thumbnails inside a button named after the panel, caption printed below (Batch 8.2)
  "garage%2Fparts%2F", // buggy parts with the part name printed underneath (Batch 8.2)
  "arcade%2Fsmash%2Fcard", // arcade cabinets, the game's name is on the marquee (Batch 18)
  "dev%2Fglass-dust-rally",
  "talen-circle",
  "quests%2Fprizes%2F", // prize décor with the prize name printed underneath (Batch 9)
  "quests%2Fpuzzle%2F", // vault props with their name printed underneath, and the puzzle's emitter and door
  "quests%2Fdata-slate", // the VIP slate, named underneath
  "%2Fsq-", // quest-board card art, the quest title is printed under it
  "quests%2Fjournal-scrap", // the Torn Journal Scraps card art, titled underneath
  "game-wilds-cave", // the same rack: the Northern Wilds postcard is a game capture (Batch 20)
  "places%2F", // destination postcards in the rack, the place name printed underneath (Batch 12)
  "workbench%2F", // turntable piece thumbnails, each named on its button (Batch 13)
];

const ROUTES = [...allPages().map((p) => p.href), "/heroes/cera", "/world/frostfell/frostfell-post"];

test("every image has alt text, and empty alt only on audited decorative images", async ({ page }) => {
  test.slow();
  await skipGate(page);
  for (const r of ROUTES) {
    await page.goto(r);
    const imgs = await page.evaluate(() =>
      [...document.querySelectorAll("img")].map((i) => ({
        alt: i.getAttribute("alt"),
        src: i.getAttribute("src") ?? "",
        hidden: !!i.closest("[aria-hidden='true'],[inert]"),
      })),
    );
    for (const i of imgs) {
      expect(i.alt, `${r}: ${i.src} has no alt attribute`).not.toBeNull();
      if (i.alt === "" && !i.hidden) {
        expect(
          DECORATIVE.some((d) => i.src.includes(d)),
          `${r}: ${i.src} has empty alt`,
        ).toBe(true);
      }
    }
  }
});
