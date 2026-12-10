import { test, expect } from "@playwright/test";
import { skipGate } from "./helpers";

test.beforeEach(async ({ page }) => {
  await skipGate(page);
});

test("home renders the logo with no console errors", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  await page.goto("/");
  await expect(page.getByRole("main").getByRole("img", { name: "ENUK – Tales of Luna" })).toBeVisible();
  expect(errors).toEqual([]);
});

test("settings boot script honours reduced motion before hydration", async ({ browser }) => {
  const ctx = await browser.newContext({ reducedMotion: "reduce" });
  const page = await ctx.newPage();
  await skipGate(page);
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-motion", "reduced");
  await ctx.close();
});

test("a saved setting survives a reload", async ({ page }) => {
  await page.goto("/dev/kit");
  const crt = page.getByRole("button", { name: /CRT overlay/ });
  await expect(crt).toHaveAttribute("aria-pressed", "true");
  await crt.click();
  await expect(page.locator("html")).toHaveAttribute("data-crt", "off");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-crt", "off");
});

test("skip link is the first focus stop", async ({ page, isMobile }) => {
  test.skip(isMobile, "keyboard test");
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Skip to content" })).toBeFocused();
});
