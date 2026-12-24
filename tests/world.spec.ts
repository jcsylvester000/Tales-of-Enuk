import { skipGate, test, expect, noIntro } from "./helpers";

test.beforeEach(async ({ page }) => {
  await skipGate(page);
});

test("atlas: twelve pins at canon positions, ring buttons zoom and dim the rest", async ({ page, isMobile }) => {
  await page.goto("/world");
  await expect(page.getByRole("heading", { level: 1, name: "The Three Rings of Enuk" })).toBeVisible();
  const atlas = page.locator("section[aria-labelledby=atlas-h]");
  const pins = atlas.locator("button[aria-label*=', ']");
  await expect(pins).toHaveCount(12);
  // Frostfell Post is at (612, 155) on the 1254 px official map (data/world/enuk_world.json)
  const post = atlas.getByRole("button", { name: "Frostfell Post, Frostfell Rim" });
  await expect(post).toHaveAttribute("style", /left:\s?48\.80\d*%/);
  await expect(post).toHaveAttribute("style", /top:\s?12\.36\d*%/);

  const meridian = atlas.getByRole("button", { name: /Sunken Meridian/ }).first();
  await meridian.click();
  await expect(meridian).toHaveAttribute("aria-pressed", "true");
  // AN-20 Meridian weather: heat shimmer on desktop (it replaces the sand there), blowing sand on phones
  if (isMobile) await expect(atlas.locator('[data-fx="particles"]')).toHaveCount(1);
  else await expect(atlas.locator('[data-heat="y"]')).toHaveCount(1);
  // and the Frostfell snow is on, so the reduced-motion test below is not vacuous
  await atlas
    .getByRole("button", { name: /Frostfell Rim/ })
    .first()
    .click();
  await expect(atlas.locator('[data-fx="particles"]')).toHaveCount(1);
  await meridian.click();
  await expect(post).toHaveAttribute("data-dim", "y");
  await expect(atlas.getByRole("button", { name: "Neo-Luxor, Sunken Meridian" })).toHaveAttribute("data-dim", "n");
  // choosing a ring moves the readout into that ring
  await expect(atlas.getByText("Aethel-Sol").first()).toBeVisible();
  await atlas.getByRole("button", { name: "Whole world" }).click();
  await expect(post).toHaveAttribute("data-dim", "n");
});

test("atlas: a pin updates the readout and links to the entry", async ({ page }) => {
  await page.goto("/world");
  const atlas = page.locator("section[aria-labelledby=atlas-h]");
  const pin = atlas.getByRole("button", { name: "Kael-Tora, Verdant Heartlands" });
  await pin.evaluate((e) => e.scrollIntoView({ block: "center" })); // keep it clear of the fixed nav bar
  await pin.click();
  await expect(
    atlas.getByText("The elven city in the branches of a giant canopy tree.", { exact: false }),
  ).toBeVisible();
  await atlas.getByRole("link", { name: "Read the entry" }).click();
  await expect(page).toHaveURL(/#kael-tora$/);
  await expect(page.locator("#kael-tora")).toBeInViewport();
});

test("ring buttons work from the keyboard", async ({ page, isMobile }) => {
  test.skip(isMobile, "keyboard test");
  await page.goto("/world");
  const frost = page.locator("section[aria-labelledby=atlas-h]").getByRole("button", { name: /^Frostfell Rim Ring I/ });
  await frost.focus();
  await page.keyboard.press("Enter");
  await expect(frost).toHaveAttribute("aria-pressed", "true");
  await page.keyboard.press("Space");
  await expect(frost).toHaveAttribute("aria-pressed", "false");
});

test("three ring pages, ten towns and the dungeon, nothing past Chapter IV", async ({ page }) => {
  const ids: string[] = [];
  for (const [slug, name] of [
    ["frostfell", "Frostfell Rim"],
    ["heartlands", "Verdant Heartlands"],
    ["meridian", "Sunken Meridian"],
  ]) {
    await page.goto(`/world/${slug}`);
    await expect(page.locator("section[id^=ring-]")).toHaveCount(1);
    await expect(page.locator("[id^=ring-]").getByRole("heading", { level: 2, name })).toHaveCount(1);
    ids.push(...(await page.locator("[id^=ring-] li[id]").evaluateAll((els) => els.map((e) => e.id))));
  }
  ids.sort();
  expect(ids).toHaveLength(12);
  // Only the approved surface places (the spoiler list itself stays out of this public repo)
  expect(ids).toEqual([
    "aethel-sol",
    "frostfell-post",
    "glacial-fissure",
    "ironwood-watch",
    "kael-tora",
    "mirage-oasis",
    "neo-luxor",
    "northern-wilds",
    "scrap-forge",
    "solitude-outpost",
    "stonehaven-basin",
    "vagris-citadel",
  ]);
});

test("strategy-guide checklist ticks persist across a reload", async ({ page }) => {
  await page.goto("/world#guide");
  const box = page.getByTestId("guide-gf-ledge").filter({ visible: true });
  await expect(box).toBeEnabled();
  await box.check({ force: true });
  await expect(page.getByText(/^1\/15$/)).toBeVisible();
  await page.reload();
  await expect(page.getByTestId("guide-gf-ledge").filter({ visible: true })).toBeChecked();
  await page.getByRole("button", { name: "Clear" }).click();
  await expect(page.getByTestId("guide-gf-ledge").filter({ visible: true })).not.toBeChecked();
  await page.reload();
  await expect(page.getByTestId("guide-gf-ledge").filter({ visible: true })).not.toBeChecked();
});

test("guide callouts carry grid references that match the map", async ({ page }) => {
  await page.goto("/world#guide");
  const key = page.locator("#guide ol");
  // Frostfell Post (590, 668) on the 1254 px section map → column D, row 5
  await expect(key.getByText("Frostfell Post")).toContainText("D5");
  await expect(key.getByText("Glacial Fissure")).toContainText("B4");
});

test("reduced motion: flat map, no weather", async ({ browser }) => {
  const ctx = await browser.newContext({ reducedMotion: "reduce", viewport: { width: 1440, height: 900 } });
  await noIntro(ctx);
  const page = await ctx.newPage();
  await skipGate(page);
  await page.goto("/world");
  await page
    .locator("section[aria-labelledby=atlas-h]")
    .getByRole("button", { name: /Frostfell Rim/ })
    .first()
    .click();
  await page.waitForTimeout(300);
  expect(await page.locator('[data-fx="particles"]').count()).toBe(0);
  const t = await page.locator("[data-tilt]").evaluate((e) => getComputedStyle(e).transform);
  // rotate(-1.2deg) only: a 2D matrix, no 3D tilt
  expect(t.startsWith("matrix(")).toBe(true);
  await ctx.close();
});

test("no sideways scroll on the world page", async ({ page }) => {
  await page.goto("/world");
  await page.waitForTimeout(500);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
});

test("Heartlands bounty board: seven wanted posters, unnamed, with alt text", async ({ page }) => {
  await page.goto("/world/heartlands");
  const board = page.getByRole("region", { name: /Bounty board/ });
  await expect(board.getByRole("img", { name: /^Wanted poster:/ })).toHaveCount(7);
  await page.goto("/world/meridian");
  await expect(page.locator("#ring-meridian li[id] img").first()).toHaveAttribute("src", /aethel-sol/);
});
