import { test as base, expect } from "@playwright/test";
import type { Page } from "@playwright/test";

/** Mark the title gate as already seen (keeps any other saved settings), for tests that are not about the gate. */
export async function skipGate(page: Page) {
  await page.addInitScript(() => {
    const KEY = "enuk.settings.v1";
    try {
      const s = JSON.parse(localStorage.getItem(KEY) || "{}");
      if (s.seenGate !== true) localStorage.setItem(KEY, JSON.stringify({ ...s, seenGate: true }));
    } catch {
      /* ignore */
    }
  });
}

/** Batch 16: contexts made with browser.newContext() skip the intro film the same way the fixture does. */
export async function noIntro(ctx: { addInitScript: Page["addInitScript"] }) {
  await ctx.addInitScript(() => {
    (window as unknown as { __ENUK_NO_INTRO__?: boolean }).__ENUK_NO_INTRO__ = true;
  });
}

/**
 * Every test gets a page whose goto() also waits for React's streamed boundaries to be revealed. With
 * Cache Components + View Transitions, React can reveal streamed content a frame or two after "load";
 * until then a second, hidden copy of that content sits in `<div hidden id="S:…">`, and locators briefly
 * match twice (seen as rare strict-mode failures in Batches 6–8).
 */
export const test = base.extend({
  page: async ({ page }, provide) => {
    // Batch 16: the intro film plays on every arrival; tests that are not about it run without it.
    await page.addInitScript(() => {
      (window as unknown as { __ENUK_NO_INTRO__?: boolean }).__ENUK_NO_INTRO__ = true;
    });
    const goto = page.goto.bind(page);
    page.goto = async (url, options) => {
      const res = await goto(url, options);
      await page
        .waitForFunction(() => !document.querySelector('div[hidden][id^="S:"]'), undefined, { timeout: 5000 })
        .catch(() => {});
      return res;
    };
    const reload = page.reload.bind(page);
    page.reload = async (options) => {
      const res = await reload(options);
      await page
        .waitForFunction(() => !document.querySelector('div[hidden][id^="S:"]'), undefined, { timeout: 5000 })
        .catch(() => {});
      return res;
    };
    await provide(page);
  },
});
export { expect };
