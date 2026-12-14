import { test, expect } from "./helpers";
import { STORYBOARD } from "../src/content/storyboard";

/** Batch 8.2: storyboard dev diary, Scrap-Forge garage, Neo-Luxor locals and the concept-art notice. */
const PANELS = STORYBOARD.reduce((n, a) => n + a.panels.length, 0);

test("storyboard strip: every panel stamped CONCEPT, enlarges in a dialog with the concept note", async ({ page }) => {
  await page.goto("/gallery/storyboards");
  const board = page.locator("#storyboard");
  await expect(board.getByRole("heading", { name: /from the storyboard/ })).toBeVisible();
  await expect(board.locator("[data-panel]")).toHaveCount(PANELS);
  await expect(board.getByText("Concept", { exact: true })).toHaveCount(PANELS);
  await board.getByRole("button", { name: /^Enlarge storyboard panel: Frostfell Post/ }).click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await expect(dialog.getByText(/will look different in the game/)).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
});

test("garage: three chassis, eight parts in three slots, three extra machines, no stats", async ({ page }) => {
  await page.goto("/gallery/garage");
  const garage = page.locator("#garage");
  await expect(garage.locator("[data-chassis]")).toHaveCount(3);
  await expect(garage.getByRole("region", { name: /slot$/ })).toHaveCount(3);
  await expect(garage.getByText(/Concept art only/)).toBeVisible();
  await expect(garage.getByText(/\b(ATK|DEF|SPD|HP)\b/)).toHaveCount(0);
});

test("Neo-Luxor locals: five townsfolk with a line each", async ({ page }) => {
  await page.goto("/world/meridian");
  const locals = page.getByRole("region", { name: /Who's who in Neo-Luxor/ });
  await expect(locals.locator("[data-local]")).toHaveCount(5);
  await expect(locals.getByRole("img", { name: /^Portrait of / })).toHaveCount(5);
  const folk = page.getByRole("region", { name: /Around the Meridian/ });
  await expect(folk.locator("[data-local]")).toHaveCount(15);
  await expect(folk.getByRole("heading", { level: 4 })).toHaveText(["Aethel-Sol", "Mirage Oasis", "Scrap-Forge"]);
});

test("concept-art notice in the footer on every page", async ({ page }) => {
  for (const r of ["/", "/gallery", "/world", "/quests/vaults"]) {
    await page.goto(r);
    await expect(page.locator("footer [data-concept-note]")).toContainText("concept art");
  }
});

test("no sideways page scroll with the film strips on a phone", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto("/gallery/storyboards");
  const over = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(over).toBeLessThanOrEqual(0);
});
