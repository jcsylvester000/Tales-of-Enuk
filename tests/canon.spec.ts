import { test, expect } from "./helpers";

// Batch 15: canon Malakor (nav walker, hero-page playground), game footage and soundtrack.

test("nav walker uses the canon Malakor sheet", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/");
  const sprites = page.locator("[data-sprite='malakor-cn-nav']");
  await expect(sprites.first()).toBeAttached();
  expect(await sprites.count()).toBeGreaterThanOrEqual(3); // walk right, idle, walk left
  expect(await sprites.first().getAttribute("style")).toContain("malakor-canon-nav");
  await expect(page.locator("[data-sprite='malakor-px-walk']")).toHaveCount(0);
});

test("Malakor walks, runs and jumps in the playground", async ({ page }) => {
  await page.goto("/heroes/malakor");
  const field = page.getByRole("group", { name: /Malakor on a patch of snow/ });
  await field.scrollIntoViewIfNeeded();
  await field.focus();
  const status = page.getByTestId("pg-status");
  await expect(status).toContainText("standing");
  await page.keyboard.down("ArrowLeft");
  await expect(status).toContainText("walking, facing left");
  await page.keyboard.down("Shift");
  await expect(status).toContainText("running");
  await page.keyboard.up("Shift");
  await page.keyboard.up("ArrowLeft");
  await expect(status).toContainText("standing, facing left");
  await page.keyboard.press("Space");
  await expect(status).toContainText("jumping");
  await expect(page.getByTestId("pg-run")).toHaveAttribute("aria-pressed", "false");
  await page.getByTestId("pg-run").click();
  await expect(page.getByTestId("pg-run")).toHaveAttribute("aria-pressed", "true");
});

test("only Malakor has the canon playground", async ({ page }) => {
  await page.goto("/heroes/lyra");
  await expect(page.getByTestId("motion")).toHaveCount(0);
});

test("game footage and soundtrack are served and load on demand", async ({ page, request }) => {
  await page.goto("/media/footage");
  await expect(page.locator("video")).toHaveCount(2);
  await expect(page.locator("audio")).toHaveCount(2);
  for (const m of await page.locator("video, audio").all()) {
    await expect(m).toHaveAttribute("preload", "none");
  }
  for (const u of [
    "/media/dev/battle-engine.mp4",
    "/media/dev/frostfell-towns.mp4",
    "/media/music/the-last-snow-light.mp3",
    "/media/music/enuk-battle.mp3",
  ]) {
    const r = await request.head(u);
    expect(r.status(), u).toBe(200);
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
});
