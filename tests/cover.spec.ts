import { test, expect } from "@playwright/test";
import { skipGate } from "./helpers";

const gate = (page: import("@playwright/test").Page) => page.getByRole("dialog", { name: /title screen/ });

test("first visit shows the title gate; any key continues; a return visit skips it", async ({ page }) => {
  await page.goto("/");
  await expect(gate(page)).toBeVisible();
  await expect(page.locator("html")).toHaveAttribute("data-gate", "show");
  await expect(page.getByRole("button", { name: "Press Start" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(gate(page)).toBeHidden({ timeout: 3000 });
  await expect(page.locator("html")).toHaveAttribute("data-gate", "seen");
  await page.reload();
  await expect(gate(page)).toBeHidden();
});

test("the gate asks before any sound", async ({ page }) => {
  await page.goto("/");
  const sound = page.getByRole("button", { name: /Sound: OFF/ });
  await expect(sound).toHaveAttribute("aria-pressed", "false");
  await sound.click();
  await expect(page.getByRole("button", { name: /Sound: ON/ })).toBeVisible();
  await expect(gate(page)).toBeVisible(); // toggling sound does not start
});

test("cover lines and the contents strip link to their sections", async ({ page }) => {
  await skipGate(page);
  await page.goto("/");
  await page.getByRole("link", { name: /Map of the Rings/ }).click();
  await expect(page).toHaveURL(/\/world$/);
  await page.goto("/");
  const contents = page.getByRole("region", { name: "In this issue" });
  await contents.getByRole("link", { name: /Meet the Seven/ }).click();
  await expect(page).toHaveURL(/\/heroes$/);
});

test("the subscription card falls out on first scroll (desktop) and closes", async ({ page, isMobile }) => {
  test.skip(isMobile, "desktop only by design");
  await skipGate(page);
  await page.goto("/");
  await page.mouse.wheel(0, 600);
  const card = page.getByRole("complementary", { name: "Subscribe card" });
  await expect(card).toBeVisible();
  await card.getByRole("button", { name: "Close the subscribe card" }).click();
  await expect(card).toBeHidden();
});
