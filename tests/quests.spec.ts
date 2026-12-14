import { test, expect } from "./helpers";
import { PRIZES, SIDE_QUESTS } from "../src/content/quests";

/** Side Quests & Mini-Games (/quests). */
test("quests pages: quest board, prize counter, dungeon floors, Hunt and sieges", async ({ page }) => {
  await page.goto("/quests");
  await expect(page.getByRole("heading", { level: 1, name: "Side Quests & Mini-Games" })).toBeVisible();
  await expect(page.locator("[data-quest]")).toHaveCount(SIDE_QUESTS.length);
  await page.goto("/quests/arcade");
  await expect(page.locator("[data-prize]")).toHaveCount(PRIZES.length);
  await expect(page.getByText(/can.t swap them for gold/)).toBeVisible();
  await page.goto("/quests/vaults");
  await expect(page.locator("#vaults ol li")).toHaveCount(3);
  for (const [path, id] of [
    ["/quests/hunt", "#hunt"],
    ["/quests/sieges", "#sieges"],
  ]) {
    await page.goto(path);
    await expect(page.locator(id)).toBeVisible();
  }
});

test("prism puzzle: turn the four path prisms and the vault opens; reset closes it", async ({ page }) => {
  await page.goto("/quests/vaults");
  const status = page.locator("#vaults [aria-live=polite]");
  await expect(status).toContainText("Turn the prisms");
  // the decoy (prism 5) changes nothing
  await page.getByRole("button", { name: /^Prism 5,/ }).click();
  for (const n of [1, 2, 3, 4]) await page.getByRole("button", { name: new RegExp(`^Prism ${n},`) }).click();
  await expect(status).toContainText(/Vault open in 5 turns/);
  await expect(page.getByRole("button", { name: /^Prism 1,/ })).toBeDisabled();
  await page.getByRole("button", { name: "Reset puzzle" }).click();
  await expect(status).toContainText("Turn the prisms");
});

test("prism puzzle works from the keyboard", async ({ page }) => {
  await page.goto("/quests/vaults");
  const p1 = page.getByRole("button", { name: /^Prism 1,/ });
  await p1.focus();
  await page.keyboard.press("Enter");
  await expect(p1).toHaveAccessibleName(/down-right/);
  await page.keyboard.press("Space");
  await expect(p1).toHaveAccessibleName(/up-right/);
});

test("the nav rail lists Side Quests and every tab fits between 1181 and 1600 px", async ({ page, isMobile }) => {
  test.skip(isMobile, "desktop rail only");
  for (const w of [1181, 1280, 1366, 1440, 1600]) {
    await page.setViewportSize({ width: w, height: 800 });
    await page.goto("/quests");
    const nav = page.getByRole("navigation", { name: "Magazine sections" });
    await expect(nav.getByRole("link", { name: "Side Quests" })).toHaveAttribute("aria-current", "page");
    const over = await nav.evaluate((n) => n.scrollWidth - n.clientWidth);
    expect(over, `nav overflows at ${w}px`).toBeLessThanOrEqual(0);
  }
});
