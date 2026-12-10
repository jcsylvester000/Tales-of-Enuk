import { test, expect } from "@playwright/test";
import { skipGate } from "./helpers";

test.beforeEach(async ({ page }) => {
  await skipGate(page);
});

test("character select: arrow keys move, hash follows, B flips, Enter opens the file", async ({ page, isMobile }) => {
  test.skip(isMobile, "keyboard test");
  await page.goto("/heroes");
  const list = page.getByRole("listbox", { name: "Heroes" });
  await list.getByRole("option", { name: "Malakor" }).focus();
  await page.keyboard.press("ArrowRight");
  await expect(list.getByRole("option", { name: "Lyra" })).toHaveAttribute("aria-selected", "true");
  await expect(list.getByRole("option", { name: "Lyra" })).toBeFocused();
  await expect(page).toHaveURL(/#lyra$/);
  await expect(page.getByRole("heading", { level: 2, name: "Lyra" })).toBeVisible();
  await page.keyboard.press("ArrowDown");
  await expect(list.getByRole("option", { name: "Kaelen" })).toHaveAttribute("aria-selected", "true");
  await page.keyboard.press("b");
  await expect(page.getByRole("button", { name: "Show the file" })).toBeVisible();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/heroes\/kaelen$/);
  await expect(page.getByRole("heading", { level: 1, name: "Kaelen" })).toBeVisible();
});

test("a #hash link opens the select screen on that hero", async ({ page }) => {
  await page.goto("/heroes#syd");
  await expect(page.getByRole("heading", { level: 2, name: "Syd" })).toBeVisible();
});

test("every hero page renders with stats, Arts and team-ups", async ({ page }) => {
  for (const slug of ["malakor", "lyra", "vesper", "kaelen", "bardock", "cera", "syd"]) {
    await page.goto(`/heroes/${slug}`);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(page.getByRole("meter")).toHaveCount(6);
    await expect(page.getByRole("heading", { name: "Signature Arts" })).toBeVisible();
    await expect(page.getByRole("button", { name: /^Play / })).toBeVisible();
    await expect(page.getByText("DOUBLE TECH").first()).toBeVisible();
  }
});

test("an unknown hero is a 404", async ({ page }) => {
  const res = await page.goto("/heroes/nobody");
  expect(res?.status()).toBe(404);
});

test("hero pages carry their own Open Graph image", async ({ page }) => {
  await page.goto("/heroes/cera");
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute("content", /\/assets\/og\/cera\.jpg$/);
});
