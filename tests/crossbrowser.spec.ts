import { test, expect } from "./helpers";

/**
 * QA-05 cross-browser smoke: every route loads with a heading, throws no page errors and never scrolls
 * sideways. Runs on Chromium by default; Firefox, Safari and iPhones with PW_ALL_BROWSERS=1.
 */
const ROUTES = [
  "/",
  "/world",
  "/heroes",
  "/heroes/cera",
  "/heroes/malakor",
  "/battle",
  "/quests",
  "/bestiary",
  "/gallery",
  "/codex",
  "/media",
  "/subscribe",
  "/back-pages",
];

test("every route renders, no page errors, no sideways scroll", async ({ page }) => {
  test.slow();
  const errors: string[] = [];
  page.on("pageerror", (e) => {
    // WebKit reports the router's in-flight link prefetches (?_rsc=) as errors when page.goto cancels them.
    // That is the test navigating away mid-prefetch, not a fault a visitor would ever see.
    if (/_rsc=.*access control checks/.test(e.message)) return;
    errors.push(e.message);
  });
  for (const r of ROUTES) {
    await page.goto(r);
    await expect(page.locator("h1").first(), r).toBeVisible();
    const sideways = await page.evaluate(() => {
      window.scrollTo(800, 0);
      const x = window.scrollX;
      window.scrollTo(0, 0);
      return x;
    });
    expect(sideways, `${r} scrolls sideways`).toBe(0);
  }
  expect(errors).toEqual([]);
});
