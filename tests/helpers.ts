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
