import { skipGate, test, expect, noIntro } from "./helpers";

test.beforeEach(async ({ page }) => {
  await skipGate(page);
});

const KONAMI = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "b",
  "a",
];

test("Konami code turns on debug mode and leads to the fan page; never while typing", async ({ page, isMobile }) => {
  test.skip(isMobile, "keyboard egg");
  await page.goto("/subscribe");
  await page.getByLabel("Email address").focus();
  for (const k of KONAMI) await page.keyboard.press(k);
  await expect(page.getByTestId("konami-troop")).toHaveCount(0);
  await page.locator("body").click({ position: { x: 5, y: 300 } });
  for (const k of KONAMI) await page.keyboard.press(k);
  await expect(page.getByTestId("konami-troop")).toBeVisible();
  await page.getByRole("link", { name: "Visit the secret fan page" }).click();
  await expect(page).toHaveURL(/\/fan\/frostfell-shrine$/);
  await expect(page.getByText(/can't take real messages/)).toBeVisible();
  await expect(page.getByTestId("konami-troop")).toBeVisible(); // stays on for the visit
});

test("seven clicks on the cover barcode roll the credits, with the only link to the editor's desk", async ({
  page,
}) => {
  await page.goto("/");
  const code = page.getByTestId("barcode");
  await code.scrollIntoViewIfNeeded();
  await page.waitForTimeout(1500); // let the cover's load sequence settle
  for (let i = 0; i < 7; i++) await code.click();
  const credits = page.getByRole("dialog", { name: "Staff Credits" });
  await expect(credits).toBeVisible();
  await credits.getByRole("link", { name: "go and look" }).click();
  await expect(page).toHaveURL(/\/editors-desk$/);
  await expect(page.getByText(/in-world fiction/)).toBeVisible();
});

test("hidden pages are not indexed and not linked from the menus", async ({ page }) => {
  for (const url of ["/editors-desk", "/fan/frostfell-shrine"]) {
    await page.goto(url);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
  }
  await page.goto("/");
  // the only link is inside the (closed) credits dialog of the barcode egg
  const links = page.locator('a[href="/editors-desk"], a[href="/fan/frostfell-shrine"]');
  expect(await links.count()).toBe(1);
  expect(await links.evaluate((a) => !!a.closest("dialog"))).toBe(true);
});

test("attract mode never runs under reduced motion", async ({ browser }) => {
  const ctx = await browser.newContext({ reducedMotion: "reduce", viewport: { width: 1440, height: 900 } });
  await noIntro(ctx);
  await ctx.addInitScript(() => localStorage.setItem("enuk.settings.v1", JSON.stringify({ seenGate: true })));
  const page = await ctx.newPage();
  await page.clock.install();
  await page.goto("/", { waitUntil: "networkidle" });
  await page.clock.runFor(35_000);
  await expect(page.getByTestId("attract")).toHaveCount(0);
  await ctx.close();
});

test("attract mode starts after 30 s idle on the cover and any input stops it", async ({ browser, isMobile }) => {
  test.skip(isMobile, "desktop-only feature; covered by the desktop project");
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  await noIntro(ctx);
  await ctx.addInitScript(() => localStorage.setItem("enuk.settings.v1", JSON.stringify({ seenGate: true })));
  const page = await ctx.newPage();
  await page.clock.install();
  await page.goto("/", { waitUntil: "networkidle" }); // let the page hydrate before time jumps
  await page.clock.runFor(31_000);
  await expect(page.getByTestId("attract")).toBeVisible();
  await page.keyboard.press("Shift");
  await expect(page.getByTestId("attract")).toHaveCount(0);
  await ctx.close();
});

test("sound: Memory Card has an Ambience switch, and nothing plays while Sound is off", async ({ page }) => {
  await page.addInitScript(() => {
    (window as unknown as { __ctx: number }).__ctx = 0;
    const Orig = window.AudioContext;
    window.AudioContext = class extends Orig {
      constructor(...a: ConstructorParameters<typeof AudioContext>) {
        super(...a);
        (window as unknown as { __ctx: number }).__ctx++;
      }
    } as typeof AudioContext;
  });
  await page.goto("/world");
  await page
    .locator("section[aria-labelledby=atlas-h]")
    .getByRole("button", { name: /Frostfell Rim/ })
    .first()
    .click();
  await page.goto("/battle");
  expect(await page.evaluate(() => (window as unknown as { __ctx: number }).__ctx)).toBe(0);
  await page.getByRole("button", { name: "Memory Card settings" }).first().click();
  await expect(
    page.getByRole("dialog", { name: "Memory Card" }).getByRole("button", { name: /Ambience/ }),
  ).toBeVisible();
});
