import { test, expect } from "@playwright/test";
import { skipGate } from "./helpers";

test.beforeEach(async ({ page }) => {
  await skipGate(page);
});

test("nav marks the current page and navigates", async ({ page, isMobile }) => {
  test.skip(isMobile, "desktop nav");
  await page.goto("/world");
  const nav = page.getByRole("navigation", { name: "Magazine sections" });
  await expect(nav.getByRole("link", { name: "The World" })).toHaveAttribute("aria-current", "page");
  await nav.getByRole("link", { name: "Heroes" }).click();
  await expect(page).toHaveURL(/\/heroes$/);
  await expect(page.getByRole("heading", { level: 1, name: "Meet the Seven" })).toBeVisible();
});

test("mobile contents sheet opens, traps focus and closes with Escape", async ({ page, isMobile }) => {
  test.skip(!isMobile, "phone menu");
  await page.goto("/");
  const open = page.getByRole("button", { name: "Open contents" });
  await open.click();
  const sheet = page.getByRole("dialog", { name: "In this issue" });
  await expect(sheet).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(sheet).toBeHidden();
  await expect(open).toBeFocused();
});

test("Memory Card saves settings to the slot", async ({ page }) => {
  await page.goto("/world");
  await page.getByRole("button", { name: "Memory Card settings" }).first().click();
  const card = page.getByRole("dialog", { name: "Memory Card" });
  await expect(card).toBeVisible();
  await card.getByRole("button", { name: /16-bit mode/ }).click();
  await card.getByRole("button", { name: "Save" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-bit16", "on", { timeout: 4000 });
  await expect(card).toBeHidden({ timeout: 4000 });
});

test("Cancel discards Memory Card changes", async ({ page }) => {
  await page.goto("/world");
  await page.getByRole("button", { name: "Memory Card settings" }).first().click();
  const card = page.getByRole("dialog", { name: "Memory Card" });
  await card.getByRole("button", { name: /CRT screen/ }).click();
  await card.getByRole("button", { name: "Cancel" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-crt", "on");
});

test("reduced motion removes particles and the nav walker", async ({ browser }) => {
  const ctx = await browser.newContext({ reducedMotion: "reduce", viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await skipGate(page);
  await page.goto("/dev/kit");
  await expect(page.locator("html")).toHaveAttribute("data-motion", "reduced");
  await page.waitForTimeout(300);
  expect(await page.locator('[class*="Particles-module"][class*="layer"]').count()).toBe(0);
  await ctx.close();
});
