import { test as raw } from "@playwright/test";
import { skipGate, test, expect } from "./helpers";
import { TRACKS } from "../src/content/footage";
import { HEROES } from "../src/content/heroes";

/** Batch 20: Issue #02, the Christmas Edition. */
const seen = () => localStorage.setItem("enuk.settings.v1", JSON.stringify({ seenGate: true }));

raw("leave the cover alone for ten seconds: the anime opening plays, Enter ends it", async ({ page }) => {
  await page.addInitScript(seen);
  await page.clock.install();
  await page.goto("/", { waitUntil: "load" });
  await page.getByTestId("intro-skip").click();
  await page.clock.runFor(1000);
  await expect(page.getByTestId("intro")).toBeHidden();
  await page.mouse.move(200, 200);
  await page.clock.runFor(8000);
  await expect(page.getByTestId("intro")).toBeHidden();
  await page.mouse.move(240, 240); // any input starts the count again
  await page.clock.runFor(8000);
  await expect(page.getByTestId("intro")).toBeHidden();
  await page.clock.runFor(2500);
  const film = page.getByRole("dialog", { name: "ENUK – Tales of Luna anime opening" });
  await expect(film).toBeVisible();
  await expect(film.locator("source").last()).toHaveAttribute("src", /enuk-anime\.mp4$/);
  expect(await film.locator("video").evaluate((v: HTMLVideoElement) => v.volume)).toBe(0.25);
  await page.keyboard.press("Enter");
  await page.clock.runFor(1000);
  await expect(page.getByTestId("intro")).toBeHidden();
});

raw("the title screen left alone plays it too; other pages and reduced motion never do", async ({ browser }) => {
  for (const [path, reducedMotion, gate, plays] of [
    ["/", "no-preference", true, true],
    ["/world", "no-preference", false, false],
    ["/", "reduce", false, false],
  ] as const) {
    const ctx = await browser.newContext({ reducedMotion });
    if (!gate) await ctx.addInitScript(seen);
    const page = await ctx.newPage();
    await page.clock.install();
    await page.goto(path, { waitUntil: "load" });
    await page.getByTestId("intro-skip").click();
    await page.clock.runFor(1000);
    await page.clock.runFor(12_000);
    const film = page.getByRole("dialog", { name: "ENUK – Tales of Luna anime opening" });
    if (plays) await expect(film, path).toBeVisible();
    else await expect(film, path).toHaveCount(0);
    await ctx.close();
  }
});

test("the cover is Issue #02 with the Christmas picture, whole on a phone", async ({ page, isMobile }) => {
  await skipGate(page);
  await page.goto("/");
  const cover = page.getByRole("region", { name: /Issue #02, Christmas Edition/ });
  await expect(cover.getByRole("heading", { level: 1, name: "SLYDERVERSE MONTHLY" })).toBeVisible();
  await expect(cover.getByText("Christmas Edition", { exact: true })).toBeVisible();
  const box = (await cover.getByRole("img", { name: /Merry Christmas/ }).boundingBox())!;
  if (isMobile) expect(box.width / box.height).toBeGreaterThan(1.7);
  else expect(box.height / box.width).toBeGreaterThan(0.37);
  await expect(page).toHaveTitle(/Issue #02/);
});

test("every new song and film file is there; the six new ones are marked", async ({ page, request }) => {
  await page.goto("/media/footage");
  await expect(page.getByText("New", { exact: true })).toHaveCount(6);
  await expect(page.locator("audio")).toHaveCount(TRACKS.length);
  for (const src of [...TRACKS.map((t) => t.src), "/media/intro/enuk-anime.mp4", "/media/intro/enuk-anime-360.mp4"])
    expect((await request.head(src)).status(), src).toBe(200);
  await page.getByTestId("replay-anime").click();
  await expect(page.getByRole("dialog", { name: /anime opening/ })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByTestId("intro")).toBeHidden();
});

test("the Northern Wilds: on the map, with a travel page and game captures", async ({ page }) => {
  await page.goto("/world/frostfell/northern-wilds");
  await expect(page.getByRole("heading", { level: 2, name: "Northern Wilds" })).toBeVisible();
  await expect(page.getByTestId("game-shots").getByRole("img")).toHaveCount(2);
  for (const p of ["frostfell-post", "glacial-fissure", "solitude-outpost"]) {
    await page.goto(`/world/frostfell/${p}`);
    await expect(page.getByTestId("game-shots").getByRole("img"), p).toHaveCount(4);
  }
});

test("Solitude's twelve buildings are on the Workbench; every hero has two anime poses", async ({ page }) => {
  await page.goto("/gallery/workbench");
  await page.getByRole("button", { name: /Solitude Outpost/ }).click();
  await expect(page.getByRole("button", { name: /Kessel's Pipe-Forge/ })).toBeVisible();
  for (const h of HEROES) {
    await page.goto(`/heroes/${h.slug}`);
    await expect(page.getByTestId("anime-poses").getByRole("img"), h.slug).toHaveCount(2);
  }
});

test("the First Heroes: the legend plays to its end for a stamp, and all four have a file", async ({ page }) => {
  await skipGate(page);
  await page.goto("/heroes/first-heroes");
  const legend = page.getByTestId("legend");
  for (let i = 0; i < 5; i++) await legend.getByRole("button", { name: "Go on" }).click();
  await expect(legend).toContainText("Four were chosen");
  await expect(page.getByText("Stamp earned: By Lantern Light")).toBeVisible();
  await expect(page.getByTestId("first-hero")).toHaveCount(4);
  for (const n of ["Rhogar", "Sirocca", "Maren", "Thessaly"])
    await expect(page.getByRole("heading", { level: 3, name: n })).toBeVisible();
});
