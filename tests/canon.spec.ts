import { test as raw } from "@playwright/test";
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

test("only heroes with field sheets have the playground", async ({ page }) => {
  await page.goto("/heroes/vesper");
  await expect(page.getByTestId("motion")).toHaveCount(0);
});

test("game footage and soundtrack are served and load on demand", async ({ page, request }) => {
  await page.goto("/media/footage");
  await expect(page.locator("main video")).toHaveCount(3);
  await expect(page.locator("audio")).toHaveCount(2);
  for (const m of await page.locator("main video, main audio").all()) {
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

// Batch 16: the intro film. These tests use Playwright's own page, without the helpers' no-intro flag.

raw("the intro film covers the page on every arrival, and Skip reveals the site", async ({ page }) => {
  for (const url of ["/", "/heroes/malakor"]) {
    await page.goto(url);
    expect(await page.evaluate(() => document.documentElement.dataset.intro)).toBe("show");
    const intro = page.getByRole("dialog", { name: "ENUK – Tales of Luna intro film" });
    await expect(intro).toBeVisible();
    await expect(page.getByTestId("intro-skip")).toBeFocused();
    await page.getByTestId("intro-skip").click();
    await expect(intro).toBeHidden();
    expect(await page.evaluate(() => document.documentElement.dataset.intro)).toBe("done");
  }
});

raw("Enter skips the intro without also dismissing the title screen behind it", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByTestId("intro")).toBeVisible();
  expect(await page.locator("[data-testid=intro] video").evaluate((v: HTMLVideoElement) => v.volume)).toBe(0.25);
  await page.keyboard.press("Enter");
  await expect(page.getByTestId("intro")).toBeHidden();
  await expect(page.getByRole("dialog", { name: "ENUK – Tales of Luna title screen" })).toBeVisible();
  await expect(page.locator("[data-gate-start]")).toBeFocused();
});

raw("moving between pages does not replay the intro; the print pages never show it", async ({ page, isMobile }) => {
  raw.skip(isMobile, "uses the desktop nav bar; the arrival behaviour is the same on phones");
  await page.goto("/heroes");
  await page.getByTestId("intro-skip").click();
  await expect(page.getByTestId("intro")).toBeHidden();
  await page
    .locator("header")
    .getByRole("link", { name: /Battle/ })
    .first()
    .click();
  await page.waitForURL("**/battle**");
  await expect(page.getByTestId("intro")).toBeHidden();
  expect(await page.evaluate(() => document.documentElement.dataset.intro)).toBe("done");
  await page.goto("/print/cards");
  expect(await page.evaluate(() => document.documentElement.dataset.intro)).toBe("off");
});

test("the From the Game page lists the intro and can replay it full screen", async ({ page }) => {
  await page.goto("/media/footage");
  await expect(page.getByRole("heading", { name: "Intro videos" })).toBeVisible();
  await expect(page.getByTestId("clip-intro-20").locator("video")).toHaveAttribute("preload", "none");
  await page.getByTestId("intro-replay").click();
  await expect(page.getByTestId("intro")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByTestId("intro")).toBeHidden();
  for (const u of ["/media/intro/enuk-intro.mp4", "/media/intro/enuk-intro-360.mp4"]) {
    expect((await page.request.head(u)).status(), u).toBe(200);
  }
});

// Batch 17: siege bestiary, Single Tech clips, rally garage and the web race.
test("the siege bestiary filters by family", async ({ page }) => {
  await page.goto("/quests/sieges");
  const cards = page.getByTestId("siege-foes").locator("li");
  await expect(cards).toHaveCount(22);
  await page.getByRole("button", { name: "Wall-serpents" }).click();
  await expect(page.getByTestId("siege-count")).toHaveText("Showing 2 of 22");
  await expect(page.getByTestId("siege-foes").locator("li:visible")).toHaveCount(2);
  await page.getByRole("button", { name: "All", exact: true }).click();
  await expect(page.getByTestId("siege-foes").locator("li:visible")).toHaveCount(22);
});

test("Malakor's page has his eight Single Tech clips, loaded on demand", async ({ page }) => {
  await page.goto("/heroes/malakor");
  const clips = page.getByTestId("tech-clips").locator("video");
  await expect(clips).toHaveCount(8);
  for (const v of await clips.all()) await expect(v).toHaveAttribute("preload", "none");
  expect((await page.request.head("/media/techs/malakor/sovereign-horizon.mp4")).status()).toBe(200);
});

test("the rally buggies turn with the arrow keys", async ({ page }) => {
  await page.goto("/gallery/garage");
  const stage = page.getByRole("slider", { name: /Standard Vanguard/ });
  await stage.focus();
  const before = await stage.getAttribute("aria-valuenow");
  await page.keyboard.press("ArrowLeft");
  await expect(stage).not.toHaveAttribute("aria-valuenow", before!);
});

test("the web rally starts, counts down and drives", async ({ page, isMobile }) => {
  test.skip(isMobile, "keyboard driving; the touch pad is covered by the a11y run");
  await page.goto("/arcade/rally");
  await page.getByTestId("rally-start").click();
  await expect(page.getByTestId("rally-status")).toContainText("Go!", { timeout: 8000 });
  await page.getByRole("application", { name: /Glass-Dust Rally/ }).focus();
  await page.keyboard.down("ArrowUp");
  await page.waitForTimeout(1500);
  await page.keyboard.up("ArrowUp");
  await expect(page.getByTestId("rally")).toHaveAttribute("data-phase", "race");
  expect((await page.request.head("/media/dev/glass-dust-rally.mp4")).status()).toBe(200);
});
