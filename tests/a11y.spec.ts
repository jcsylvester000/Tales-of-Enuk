import { AxeBuilder } from "@axe-core/playwright";
import { skipGate, test, expect } from "./helpers";
import { allPages } from "../src/content/site";

/**
 * QA-01 / N-22: automated WCAG 2.2 AA check (axe-core) on every route, with the CRT overlay and 16-bit mode
 * switched on, because the busy spreads must stay readable with every effect on. Manual screen-reader passes
 * (NVDA, VoiceOver) are still owner tasks; this catches regressions between them.
 */
const ROUTES = [
  ...allPages().map((p) => p.href),
  "/heroes/cera",
  "/editors-desk",
  "/fan/frostfell-shrine",
  "/world/frostfell/frostfell-post",
  "/world/meridian/scrap-forge",
];

for (const r of ROUTES) {
  test(`axe: no WCAG A/AA violations on ${r}`, async ({ page }) => {
    await skipGate(page);
    await page.addInitScript(() => {
      const k = "enuk.settings.v1";
      const s = JSON.parse(localStorage.getItem(k) ?? "{}");
      localStorage.setItem(k, JSON.stringify({ ...s, crt: true, bit16: true, motion: "reduced" }));
    });
    await page.goto(r);
    const res = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    const found = res.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`);
    expect(found).toEqual([]);
  });
}

/** QA-02: with Reduced motion on, nothing is still animating a moment after load, and nothing waits hidden. */
test("reduced motion: no running animations and no hidden staggered content", async ({ page }) => {
  test.slow();
  await skipGate(page);
  await page.addInitScript(() => {
    const k = "enuk.settings.v1";
    const s = JSON.parse(localStorage.getItem(k) ?? "{}");
    localStorage.setItem(k, JSON.stringify({ ...s, motion: "reduced" }));
  });
  for (const r of ROUTES) {
    await page.goto(r);
    await page.waitForTimeout(500);
    const state = await page.evaluate(() => ({
      running: document.getAnimations().filter((a) => a.playState === "running").length,
      particles: document.querySelectorAll('[data-fx="particles"] *').length,
    }));
    expect(state, r).toEqual({ running: 0, particles: 0 });
  }
});
