import { test, expect } from "./helpers";
import { BACK_PAGES, SECTIONS } from "../src/content/site";

/** Batch 10: sections split into tabbed pages. Every tab is its own page, marked current, with its own title. */
const SPLIT = [...SECTIONS, BACK_PAGES].filter((s) => s.tabs);

for (const s of SPLIT) {
  test(`${s.title}: every tab is its own page and is marked current`, async ({ page }) => {
    for (const t of s.tabs!) {
      const res = await page.goto(t.href);
      expect(res?.status(), t.href).toBe(200);
      const nav = page.getByRole("navigation", { name: `${s.title}: pages` });
      await expect(nav.getByRole("link")).toHaveCount(s.tabs!.length);
      await expect(nav.getByRole("link", { name: new RegExp(t.label) })).toHaveAttribute("aria-current", "page");
      await expect(nav.locator('[aria-current="page"]')).toHaveCount(1);
      await expect(page).toHaveTitle(new RegExp(`^${t.title.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")} · `));
      await expect(page.locator("h1")).toHaveCount(1);
    }
  });
}

test("clicking a tab turns the page and keeps the section title", async ({ page }) => {
  await page.goto("/battle");
  const nav = page.getByRole("navigation", { name: "Battle Strategy Guide: pages" });
  await nav.getByRole("link", { name: /Turn Clock/ }).click();
  await expect(page).toHaveURL(/\/battle\/turns$/);
  await expect(page.getByRole("heading", { level: 1, name: "Battle Strategy Guide" })).toBeVisible();
  await expect(page.getByRole("heading", { level: 2, name: "Read the turn clock" })).toBeVisible();
});

test("turn the page: next and previous walk the issue in order", async ({ page }) => {
  await page.goto("/world/heartlands");
  const pager = page.getByRole("navigation", { name: "Turn the page" });
  await expect(pager.getByRole("link", { name: /Frostfell Rim/ })).toHaveAttribute("href", "/world/frostfell");
  await pager.getByRole("link", { name: /Sunken Meridian/ }).click();
  await expect(page).toHaveURL(/\/world\/meridian$/);
});

test("old one-page links with #anchors forward to the new pages", async ({ page }) => {
  for (const [from, to] of [
    ["/world#ring-heartlands", /\/world\/heartlands$/],
    ["/world#neo-luxor", /\/world\/meridian#neo-luxor$/],
    ["/world#guide", /\/world\/guide$/],
    ["/gallery#garage", /\/gallery\/garage$/],
    ["/quests#arcade", /\/quests\/arcade$/],
  ] as const) {
    await page.goto(from);
    await expect(page, from).toHaveURL(to);
  }
});

test("the map's 'Read the entry' goes to the place on its ring's page", async ({ page }) => {
  await page.goto("/world");
  await page.getByRole("link", { name: "Read the entry" }).click();
  await expect(page).toHaveURL(/\/world\/frostfell#frostfell-post$/);
});

test("an unknown ring is a real 404", async ({ page }) => {
  const res = await page.goto("/world/atlantis");
  expect(res?.status()).toBe(404);
});

test("folio shows each tab's own page number", async ({ page, isMobile }) => {
  test.skip(isMobile, "the folio is a desktop corner badge");
  await page.goto("/quests/hunt");
  await expect(page.getByLabel(/^Page 33,/)).toBeVisible();
});
