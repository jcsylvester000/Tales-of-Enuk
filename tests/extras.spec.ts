import { skipGate, test, expect } from "./helpers";

test.beforeEach(async ({ page }) => {
  await skipGate(page);
});

test("gallery: seventeen posters, filters, arrows and the fold-out viewer", async ({ page }) => {
  await page.goto("/gallery");
  const carousel = page.getByRole("region", { name: "Fold-out posters" });
  await expect(carousel.locator('[aria-roledescription="slide"]')).toHaveCount(17);
  await page.getByRole("button", { name: "Posters" }).click();
  await expect(carousel.locator('[aria-roledescription="slide"]')).toHaveCount(5);
  await page.getByRole("button", { name: "Side Quests" }).click();
  await expect(carousel.locator('[aria-roledescription="slide"]')).toHaveCount(3);
  await page.getByRole("button", { name: "Everything" }).click();
  await page.getByRole("button", { name: "Next poster" }).click();
  await expect(carousel.getByText("2 / 17")).toBeVisible();
  await page.getByRole("button", { name: "Unfold this poster" }).click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole("link", { name: /Download full size/ })).toHaveAttribute("href", /-download\.jpg$/);
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
});

test("codex: place glyphs by keyboard; right lights up, wrong bounces; progress kept", async ({ page }) => {
  await page.goto("/language/talen");
  await page.getByTestId("glyph-fire").focus();
  await page.keyboard.press("Enter");
  await page.getByTestId("slot-ice").focus();
  await page.keyboard.press("Enter");
  await expect(page.getByTestId("codex-status")).toContainText("Not Ice");
  await page.getByTestId("glyph-time").click();
  await page.getByTestId("slot-time").click();
  await expect(page.getByTestId("slot-time")).toHaveAttribute("data-ok", "y");
  await expect(page.getByText("1 / 8 decoded")).toBeVisible();
  await page.reload();
  await expect(page.getByTestId("slot-time")).toHaveAttribute("data-ok", "y");
  await page.getByRole("button", { name: "Start over" }).click();
  await expect(page.getByText("0 / 8 decoded")).toBeVisible();
});

test("media: no trailer until cleared; the tape deck plays and pauses", async ({ page }) => {
  await page.goto("/media");
  await expect(page.locator("main video")).toHaveCount(0);
  await expect(page.getByText("NO TAPE")).toBeVisible();
  await page.goto("/media/tape");
  const deck = page.getByRole("group", { name: "Tape deck" });
  await deck.getByRole("button", { name: /Play/ }).click();
  await expect(page.getByText(/Now playing: Side A · Frostfell Lullaby/)).toBeVisible();
  await expect(page.locator('[data-playing="y"]')).toHaveCount(1);
  await deck.getByRole("button", { name: /Pause/ }).click();
  await expect(page.getByText("Stopped.")).toBeVisible();
  await expect(page.locator('[data-playing="y"]')).toHaveCount(0);
});

test("subscribe: validates the email and says plainly that sign-ups are not open", async ({ page }) => {
  await page.goto("/subscribe");
  await page.getByLabel("Email address").fill("not-an-email");
  await page.getByRole("button", { name: /Tear off/ }).click();
  await expect(page.getByText(/doesn't look right/)).toBeVisible();
  await expect(page.getByLabel("Email address")).toHaveAttribute("aria-invalid", "true");
  await page.getByLabel("Email address").fill("reader@example.com");
  await page.getByRole("button", { name: /Tear off/ }).click();
  await expect(page.getByText(/nothing was sent/)).toBeVisible();
});

test("game over 404: real 404, stoppable countdown, Yes goes home", async ({ page }) => {
  const res = await page.goto("/no-such-page");
  expect(res?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: "Game Over" })).toBeVisible();
  await page.getByRole("button", { name: "Stay here" }).click();
  await expect(page.getByTestId("countdown")).toHaveText("–");
  await page.getByRole("link", { name: /Yes: back to the cover/ }).click();
  await expect(page).toHaveURL(/\/$/);
});

test("back pages: in-world labels, a fictional 555 number, printables exist", async ({ page, request }) => {
  await page.goto("/back-pages");
  await expect(page.getByText(/These letters are fiction/)).toBeVisible();
  await page.goto("/back-pages/hotline");
  await expect(page.getByText(/^555-01\d\d$/)).toBeVisible();
  await page.goto("/back-pages/contest");
  await expect(page.getByText(/no real prize/)).toBeVisible();
  for (const f of ["enuk-hero-cards-a4", "enuk-hero-cards-letter", "enuk-stickers-a4", "enuk-stickers-letter"]) {
    const r = await request.get(`/print/${f}.pdf`);
    expect(r.status(), f).toBe(200);
    expect(r.headers()["content-type"]).toContain("pdf");
  }
});

test("no sideways scroll on the Batch 7 pages", async ({ page }) => {
  for (const url of [
    "/gallery",
    "/language/talen",
    "/media",
    "/media/tape",
    "/subscribe",
    "/back-pages",
    "/back-pages/reviews",
  ]) {
    await page.goto(url);
    await page.waitForTimeout(300);
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth),
      url,
    ).toBeLessThanOrEqual(0);
  }
});
