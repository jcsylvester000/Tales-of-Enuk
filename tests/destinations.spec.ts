import { test, expect } from "./helpers";
import { DESTINATIONS, destinationHref } from "../src/content/destinations";
import { RINGS } from "../src/content/regions";

/** Destinations (Batch 12): the travel guide and one page per place on the map. */
test("every place on the map has a destination page, and only those", () => {
  const places = RINGS.flatMap((r) => r.places.map((p) => `${r.id}/${p.id}`)).sort();
  expect(DESTINATIONS.map((d) => `${d.ring}/${d.place}`).sort()).toEqual(places);
  for (const d of DESTINATIONS) expect(d.expect.length).toBeGreaterThanOrEqual(3);
});

test("the travel guide lists every destination by ring, and Surprise trip picks one", async ({ page }) => {
  await page.goto("/world/destinations");
  for (const r of RINGS) {
    await expect(page.getByTestId(`rack-${r.id}`).getByRole("link")).toHaveCount(r.places.length);
  }
  await page.getByTestId("surprise").click();
  const pick = page.getByTestId("surprise-result").getByRole("link");
  await expect(pick).toHaveAttribute("href", /^\/world\/(frostfell|heartlands|meridian)\/[a-z-]+$/);
  await expect(page.locator("[data-picked]")).toHaveCount(1);
});

test("a destination page: postcard, what to expect, sights, day and night, and its ring's tab stays lit", async ({
  page,
}) => {
  await page.goto("/world/frostfell/frostfell-post");
  await expect(page.getByRole("heading", { level: 2, name: "Frostfell Post" })).toBeVisible();
  await expect(page.getByTestId("expect").locator("li")).toHaveCount(4);
  await expect(page.getByTestId("shots").locator("figure")).toHaveCount(2);
  await expect(page.getByRole("img", { name: "Danger: 1 of 5" })).toBeVisible();
  const toggle = page.getByTestId("day-night");
  await expect(toggle).toHaveAttribute("aria-pressed", "false");
  await toggle.click();
  await expect(toggle).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByTestId("postcard")).toHaveAttribute("data-dark", "true");
  const tabs = page.getByRole("navigation", { name: /The Three Rings of Enuk: pages/ });
  await expect(tabs.getByRole("link", { name: /Frostfell Rim/ })).toHaveAttribute("aria-current", "true");
  await page
    .getByRole("link", { name: /Glacial Fissure/ })
    .last()
    .click();
  await expect(page).toHaveURL(/\/world\/frostfell\/glacial-fissure$/);
});

test("a ring page links each place to its travel page", async ({ page }) => {
  await page.goto("/world/meridian");
  await page.getByRole("link", { name: "What to expect at Scrap-Forge Outpost" }).click();
  await expect(page).toHaveURL(/\/world\/meridian\/scrap-forge$/);
  await expect(page.getByTestId("shots").locator("figure")).toHaveCount(3);
});

test("unknown or mismatched destinations are real 404s", async ({ page }) => {
  for (const u of ["/world/frostfell/neo-luxor", "/world/meridian/atlantis"]) {
    const res = await page.goto(u);
    expect(res?.status(), u).toBe(404);
  }
  const ok = await page.goto(destinationHref(DESTINATIONS[0]));
  expect(ok?.status()).toBe(200);
});

test("the forts, vault dig and motor pool storyboards are on their pages", async ({ page }) => {
  await page.goto("/quests/sieges");
  await expect(page.getByTestId("forts").locator("figure")).toHaveCount(4);
  // Batch 14 / 17: every siege foe has a threat meter (22 since Batch 17)
  const foes = page.getByTestId("siege-foes");
  await expect(foes.locator("li")).toHaveCount(22);
  await expect(foes.getByRole("img", { name: /^Threat: [1-5] of 5$/ })).toHaveCount(22);
  await page.goto("/quests/vaults");
  await expect(page.getByRole("list", { name: "Getting in" }).locator("img")).toHaveCount(2);
  await page.goto("/gallery/garage");
  await expect(page.getByRole("list", { name: "More from the motor pool" }).locator("img")).toHaveCount(2);
});
