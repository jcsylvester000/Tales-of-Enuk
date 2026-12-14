import { test, expect } from "./helpers";
import { LETTERS, MONTHS, PROVERBS, twelveCount, forgeName, soundSpell } from "../src/content/enukar";

/** The Language of Enuk (/language, 2026-12-15). */
test("speak Enukar: flip cards turn over, the phrasebook switches topic, the quiz scores", async ({ page }) => {
  await page.goto("/language");
  const card = page.getByTestId("flip-0");
  await expect(card).toHaveAccessibleName(/Solve!/);
  await card.click();
  await expect(card).toHaveAttribute("aria-pressed", "true");
  await expect(card).toHaveAccessibleName(/Hello!/);
  await page.getByRole("button", { name: "At the market" }).click();
  await expect(page.getByTestId("phrases")).toContainText("How much is this?");
  const quiz = page.getByTestId("quiz");
  await quiz.getByRole("button", { name: "Sol aun!" }).click();
  await expect(quiz).toContainText("Yu! Right.");
  await expect(quiz).toContainText("Score 1");
});

test("Talri: 24 letters, and a typed name appears in Talri spelled by sound", async ({ page }) => {
  await page.goto("/language/talri");
  await expect(page.getByTestId("letters").locator("li")).toHaveCount(LETTERS.length);
  expect(LETTERS).toHaveLength(24);
  await page.getByTestId("name-input").fill("Cera");
  await expect(page.getByTestId("name-talri")).toHaveText("kera");
  await expect(page.getByText(/4 Talri letters/)).toBeVisible();
  const font = await page.getByTestId("name-talri").evaluate((e) => getComputedStyle(e).fontFamily);
  expect(font.toLowerCase()).toContain("talri");
});

test("numbers: the converter counts in twelves; the calendar has twelve months", async ({ page }) => {
  await page.goto("/language/numbers");
  await expect(page.getByTestId("clocks").first().locator("li")).toHaveCount(12);
  await page.getByTestId("count-input").fill("144");
  await expect(page.getByTestId("count-out")).toContainText("chrav");
  await expect(page.getByTestId("months").locator("tbody tr")).toHaveCount(MONTHS.length);
});

test("sayings and names pages list their content", async ({ page }) => {
  await page.goto("/language/sayings");
  await expect(page.getByTestId("proverbs").locator("li")).toHaveCount(PROVERBS.length);
  await expect(page.getByTestId("lullaby").locator("li")).toHaveCount(6);
  await page.goto("/language/names");
  await expect(page.getByTestId("names-hero").locator("li")).toHaveCount(7);
  await page.getByTestId("forge-root").selectOption("oka");
  await page.getByTestId("forge-end").selectOption("i");
  await expect(page.getByTestId("forge-out")).toContainText("Okari");
});

test("the old /codex link lands on the Talen Codex tab", async ({ page }) => {
  await page.goto("/codex");
  await expect(page).toHaveURL(/\/language\/talen$/);
  await expect(page.getByRole("heading", { name: "Decode the Talen" })).toBeVisible();
});

test("language helpers match the Bible's examples", () => {
  expect(twelveCount(12).words).toBe("chra");
  expect(twelveCount(13).words).toBe("chra ain");
  expect(twelveCount(24).words).toBe("tov chra");
  expect(twelveCount(29)).toMatchObject({ words: "tov chra rim", dozenal: "2·5" });
  expect(twelveCount(30).words).toBe("tov chra hesh");
  expect(twelveCount(144)).toMatchObject({ words: "chrav", dozenal: "1·0·0" });
  expect(twelveCount(1728).words).toBe("orv");
  expect(forgeName("sol", "en")).toBe("Solen");
  expect(forgeName("thes", "a")).toBe("Thesa");
  expect(forgeName("oka", "i")).toBe("Okari");
  expect(soundSpell("Cera Quinn-Wax")).toBe("kera kuinnvak");
});

test("model sheets: every hero page shows the four canon pixel views", async ({ page }) => {
  await page.goto("/heroes/bardock");
  const sheet = page.getByTestId("model-sheet");
  await expect(sheet.getByRole("img")).toHaveCount(4);
  await expect(sheet.getByRole("img", { name: /side view/ })).toHaveAttribute("src", /model\/bardock-side/);
});
