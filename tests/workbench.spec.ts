import { test, expect } from "./helpers";
import { SHELVES, STAGES, SWATCHES } from "../src/content/workbench";

/** The Workbench (Batch 13): Frostfell's 3D reference art in the Gallery. */
test("every piece on the workbench has its pictures", () => {
  for (const s of SHELVES)
    for (const p of s.pieces) {
      expect(p.views["3d"] ?? p.views.front, p.code).toBeTruthy();
      expect(Object.keys(p.views).length, p.code).toBeGreaterThanOrEqual(5);
    }
  for (const s of SWATCHES) expect(s.tile.src, s.code).toMatch(/^\/assets\/workbench\//);
  for (const s of STAGES) expect(s.floor && s.layout, s.code).toBeTruthy();
});

test("turntable: pick a piece, turn it, take it apart, change shelf", async ({ page }) => {
  await page.goto("/gallery/workbench");
  const tt = page.getByTestId("turntable");
  const pic = page.getByTestId("turntable-pic");
  await tt.getByRole("button", { name: "Haldor's Frost-Forge" }).click();
  await expect(pic).toHaveAttribute("alt", "Haldor's Frost-Forge, 3D view");
  await tt.getByRole("button", { name: "Back", exact: true }).click();
  await expect(pic).toHaveAttribute("alt", "Haldor's Frost-Forge, back side");
  await tt.getByTestId("apart").click();
  await expect(pic).toHaveAttribute("alt", /taken apart/);
  await tt.getByRole("button", { name: "Glacial Fissure", exact: true }).click();
  await expect(tt.getByTestId("pieces").getByRole("button")).toHaveCount(
    SHELVES.find((s) => s.id === "fissure")!.pieces.length,
  );
});

test("spin turns the piece round on its own", async ({ page }) => {
  await page.goto("/gallery/workbench");
  const pic = page.getByTestId("turntable-pic");
  await page.getByTestId("spin").click();
  await expect(pic).toHaveAttribute("alt", /right side/, { timeout: 3000 });
  await page.getByTestId("spin").click();
  await expect(page.getByTestId("spin")).toHaveAttribute("aria-pressed", "false");
});

test("tile painter paints a square and fills the patch", async ({ page }) => {
  await page.goto("/gallery/workbench");
  const painter = page.getByTestId("painter");
  await painter.getByRole("button", { name: "Rune plate" }).click();
  const cell = painter.getByRole("button", { name: /^Row 1, square 1:/ });
  await cell.click();
  await expect(cell).toHaveAttribute("data-tile", "FG13");
  await painter.getByRole("button", { name: /^Fill with/ }).click();
  await expect(painter.locator('[data-tile="FG13"]')).toHaveCount(40);
});

test("battle stages wipe from floor to finished set", async ({ page }) => {
  await page.goto("/gallery/workbench");
  await expect(page.getByTestId("stages").locator("figure")).toHaveCount(STAGES.length);
  const s = page.getByTestId("wipe-FD01");
  await s.focus();
  await page.keyboard.press("End");
  await expect(s).toHaveValue("100");
  await expect(page.getByTestId("cutaways").locator("img")).toHaveCount(4);
});

test("Frostfell Post's travel page links to the workbench", async ({ page }) => {
  await page.goto("/world/frostfell/frostfell-post");
  await page.getByRole("link", { name: /on the Workbench/ }).click();
  await expect(page).toHaveURL(/\/gallery\/workbench$/);
});
