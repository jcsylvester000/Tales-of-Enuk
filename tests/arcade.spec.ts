import { test, expect } from "./helpers";
import { SMASH, Smash, T, type Btn } from "../src/components/arcade/smash-engine";
import { PRICES, STAMPS } from "../src/content/arcade";
import { PRIZES } from "../src/content/quests";

// Batch 18: Smash and Clash, the arcade save (stamps, tokens, prizes, Slot 2), Lyra's field sprites.

/** A simple player: hold right, jump at walls and gaps, swing at what is near, ride the lift, fight the boss. */
function play(seed: number) {
  const g = new Smash(seed);
  for (let n = 1; n < 60 * 260 && g.phase === "play"; n++) {
    const h = g.hero;
    h.hp = 100; // this checks the level can be finished, not that the bot is good
    g.held.clear();
    const want = new Set<Btn>();
    if (g.inArena) {
      const d = g.boss.x - h.x;
      if (Math.abs(d) > 230) want.add(d > 0 ? "right" : "left");
      if (n % 14 === 0) want.add("attack");
      if (g.shots.some((s) => s.kind === "wave" && Math.abs(s.x - h.x) < 120)) want.add("jump");
    } else {
      want.add("right");
      const wall = [24, 48].some((d) => g.solid(h.x + d, h.y - 10));
      const under = g.char(h.x + 40, h.y + 6);
      if (wall || !h.ground || (!g.solid(h.x + 40, h.y + 6) && under !== "=")) want.add("jump");
      if (h.st === "wall" || n % 40 === 0) want.delete("jump");
      if (n % 9 === 0) want.add("attack");
      const l = g.lifts[0];
      const col = h.x / T;
      if (h.y > l.y0 - 10 * T && col >= 178 && col < 189) {
        const mid = l.x + 48;
        want.clear();
        if (Math.abs(h.x - mid) > 10) want.add(h.x < mid ? "right" : "left");
        if (h.ground && h.y > l.y + 10 && Math.abs(h.x - mid) < 40 && l.y > l.y0 - 60) want.add("jump");
        if (h.ground && Math.abs(h.y - l.y) < 6 && l.y < l.y0 - 6.2 * T) {
          want.clear();
          want.add("right").add("jump");
        }
      }
    }
    want.forEach((b) => g.press(b));
    g.step();
  }
  return g;
}

test("Smash and Clash: the stage can be finished from start to boss", ({ isMobile }) => {
  test.skip(isMobile, "engine only: once is enough");
  const runs = [1, 3, 4].map(play);
  expect(runs.filter((g) => g.phase === "clear").length).toBeGreaterThanOrEqual(2);
  expect(runs[0].score).toBeGreaterThan(SMASH.boss.score);
});

test("Smash and Clash: guard stops a hit from the front, not from behind; a hit costs the power-up", ({ isMobile }) => {
  test.skip(isMobile, "engine only: once is enough");
  const g = new Smash(1);
  g.foes = [];
  for (let i = 0; i < 20; i++) g.step();
  g.press("guard");
  for (let i = 0; i < 20; i++) g.step();
  g.hero.power = "boots";
  expect(g.hurt(10, g.hero.x + 50)).toBe(false);
  g.hero.inv = 0;
  expect(g.hurt(10, g.hero.x - 50)).toBe(true);
  expect(g.hero.hp).toBe(90);
  expect(g.hero.power).toBe("");
});

test("Smash and Clash starts, takes the keyboard, pauses and resumes", async ({ page, isMobile }) => {
  await page.goto("/quests/smash-and-clash");
  await page.getByTestId("smash-start").click();
  const box = page.getByTestId("smash");
  await expect(box).toHaveAttribute("data-phase", "play", { timeout: 15000 });
  const x = () => page.evaluate(() => (window as unknown as { __smash: { hero: { x: number } } }).__smash.hero.x);
  const x0 = await x();
  if (isMobile) {
    const r = (await page.getByRole("button", { name: "Run right" }).boundingBox())!;
    await page.mouse.move(r.x + 20, r.y + 20);
    await page.mouse.down();
    await expect.poll(x).toBeGreaterThan(x0 + 40);
    await page.mouse.up();
    await expect(box).toHaveAttribute("data-phase", "play");
    return;
  }
  await expect(page.getByRole("application", { name: /Smash and Clash/ })).toBeFocused();
  await page.keyboard.down("ArrowRight");
  await expect.poll(x).toBeGreaterThan(x0 + 40);
  await page.keyboard.up("ArrowRight");
  await page.keyboard.press("p");
  await expect(page.getByTestId("smash-paused")).toBeVisible();
  await page.getByRole("button", { name: "Carry on" }).click();
  await expect(box).toHaveAttribute("data-phase", "play");
});

test("a stamp pays tokens, tokens buy a prize, and Slot 2 remembers", async ({ page }) => {
  await page.goto("/world/destinations");
  await page.getByTestId("surprise").click();
  await expect(page.getByTestId("arcade-toast")).toContainText("Pack Your Bags");
  await page.goto("/quests/arcade");
  await expect(page.getByTestId("tokens")).toHaveText("5");
  await expect(page.getByTestId("stamp-card")).toContainText(`1 of ${STAMPS.length} stamps`);
  await page.getByRole("button", { name: /Dune Racer Trophy/ }).click({ force: true }); // aria-disabled, still explains itself
  await expect(page.getByTestId("prize-counter")).toContainText("You need 15 more tokens");
  await page.getByRole("button", { name: /Mini Arcade Cabinet/ }).click();
  await expect(page.getByTestId("tokens")).toHaveText("0");
  await page.reload();
  await expect(page.getByTestId("shelf").getByRole("img", { name: "Mini Arcade Cabinet" })).toBeVisible();
  await page
    .getByRole("button", { name: /memory card/i })
    .first()
    .click();
  await expect(page.getByTestId("slot-2").first()).toContainText(`1 / ${STAMPS.length}`);
});

test("a damaged arcade save is ignored, not fatal", async ({ page }) => {
  await page.addInitScript(() =>
    localStorage.setItem("enuk.arcade.v1", '{"tokens":"lots","stamps":7,"best":null,"prizes":{}}'),
  );
  await page.goto("/quests/arcade");
  await expect(page.getByTestId("tokens")).toHaveText("0");
});

test("every prize has a price and every stamp is its own", () => {
  for (const p of PRIZES) expect(PRICES[p.id], p.id).toBeGreaterThan(0);
  expect(new Set(STAMPS.map((s) => s.id)).size).toBe(STAMPS.length);
});

test("Lyra walks on her own page with Malakor behind her", async ({ page }) => {
  await page.goto("/heroes/lyra");
  const field = page.getByRole("group", { name: /Lyra on a patch of snow/ });
  await field.scrollIntoViewIfNeeded();
  await field.focus();
  await page.keyboard.down("ArrowRight");
  await expect(page.getByTestId("pg-status")).toContainText("Lyra is walking, facing right");
  await page.keyboard.up("ArrowRight");
  await expect(page.getByTestId("pg-friend")).toHaveAttribute("style", /malakor-canon/);
  expect((await page.request.head("/assets/pixel/lyra-canon-run.webp")).status()).toBe(200);
});
