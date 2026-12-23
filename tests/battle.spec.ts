import { skipGate, test, expect, noIntro } from "./helpers";

test.beforeEach(async ({ page }) => {
  await skipGate(page);
});

const EL = ["fire", "ice", "earth", "light", "shadow", "aether", "physical"];
// Written out by hand from core/systems/elements.gd (DEC-007), independently of src/content/battle.ts.
const DOUBLE = new Set(["fire>ice", "ice>earth", "earth>fire", "light>shadow", "shadow>light"]);
const HALF = new Set(["ice>fire", "earth>ice", "fire>earth"]);

test("damage chart matches the game's Elements.multiplier for all 49 pairs", async ({ page }) => {
  await page.goto("/battle");
  for (const a of EL) {
    for (const d of EL) {
      const key = `${a}>${d}`;
      const want = DOUBLE.has(key) ? "2" : HALF.has(key) ? "0.5" : "1";
      await expect(page.getByTestId(`m-${a}-${d}`), key).toHaveAttribute("data-m", want);
    }
  }
});

test("affinity wheel: choosing an element updates the readout", async ({ page }) => {
  await page.goto("/battle");
  const picker = page.getByRole("group", { name: "Choose an element" });
  await picker.getByRole("button", { name: "Ice" }).click();
  await expect(picker.getByRole("button", { name: "Ice" })).toHaveAttribute("aria-pressed", "true");
  const out = page.getByTestId("affinity-readout");
  await expect(out).toContainText("Deals 2× to Earth");
  await expect(out).toContainText("Takes 2× from Fire");
  await picker.getByRole("button", { name: "Aether" }).click();
  await expect(out).toContainText("Deals 2× to nothing");
  await expect(out).toContainText("Takes 2× from nothing");
});

test("turn ribbon: next turn steps the clock and move weight reshuffles the queue", async ({ page }) => {
  await page.goto("/battle/turns");
  const box = page.getByRole("region", { name: "Read the turn clock" });
  await box.evaluate((e) => e.scrollIntoView());
  const pause = box.getByRole("button", { name: "Pause" });
  if (await pause.isVisible()) await pause.click();
  const ribbon = page.getByTestId("ribbon");
  await box.getByRole("button", { name: "Next turn" }).click();
  await expect(box.getByText(/−1200 CT/)).toBeVisible(); // Standard: 1000 + 200
  const before = await ribbon.innerText();
  await box.getByRole("button", { name: /Ultimate/ }).click();
  await expect.poll(() => ribbon.innerText()).not.toBe(before);
});

test("reduced motion: the ribbon never plays by itself", async ({ browser }) => {
  const ctx = await browser.newContext({ reducedMotion: "reduce", viewport: { width: 1440, height: 900 } });
  await noIntro(ctx);
  const page = await ctx.newPage();
  await skipGate(page);
  await page.goto("/battle/turns");
  const box = page.getByRole("region", { name: "Read the turn clock" });
  await box.evaluate((e) => e.scrollIntoView());
  await page.waitForTimeout(3200);
  await expect(box.getByText("Ready…")).toBeVisible();
  await expect(box.getByRole("button", { name: "Pause" })).toHaveCount(0);
  await ctx.close();
});

test("tech cards: Chrono Flash and Siege Barrage with the right pairs, Triple hidden", async ({ page }) => {
  await page.goto("/battle/techs");
  const techs = page.getByRole("region", { name: "Techs: two heroes, one move" });
  const chrono = techs.locator("article", { hasText: "Chrono Flash" });
  await expect(chrono.getByRole("link")).toHaveText(["Malakor", "Lyra"]);
  const siege = techs.locator("article", { hasText: "Siege Barrage" });
  await expect(siege.getByRole("link")).toHaveText(["Bardock", "Cera"]);
  await expect(techs.getByRole("heading", { name: "? ? ?" })).toBeVisible();
});

test("monster manual: 15 silhouettes; reveal by keyboard, remembered after reload", async ({ page }) => {
  await page.goto("/battle/bestiary");
  const reveal = page.getByRole("button", { name: /^Reveal entry/ });
  await expect(reveal).toHaveCount(15);
  await reveal.first().focus();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("heading", { level: 3, name: "Frost-Bite Crawler" })).toBeVisible();
  await expect(page.getByText(/Entries found: 1\/15/)).toBeVisible();
  await page.reload();
  await expect(page.getByRole("heading", { level: 3, name: "Frost-Bite Crawler" })).toBeVisible();
  await page.getByRole("button", { name: "Hide all" }).click();
  await expect(page.getByText(/Entries found: 0\/15/)).toBeVisible();
});

test("no sideways scroll on the battle and bestiary pages", async ({ page }) => {
  for (const url of ["/battle", "/battle/bestiary"]) {
    await page.goto(url);
    await page.waitForTimeout(400);
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth),
      url,
    ).toBeLessThanOrEqual(0);
  }
});
