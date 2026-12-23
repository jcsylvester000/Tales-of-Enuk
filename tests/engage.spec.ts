import { skipGate, test, expect } from "./helpers";
import { ENEMIES } from "../src/content/enemies";
import { HERO_QUIZ, HERO_RESULT, scoreQuiz } from "../src/content/hero-quiz";
import { allPages } from "../src/content/site";

/** Batch 19: the Index, today's page, the hero quiz, the reading place, and the moved Arcade and Monster Manual. */
test("old arcade and bestiary addresses forward to the new pages", async ({ page }) => {
  for (const [from, to] of [
    ["/quests/arcade", "/arcade"],
    ["/quests/rally", "/arcade/rally"],
    ["/quests/smash-and-clash", "/arcade/smash-and-clash"],
    ["/bestiary", "/battle/bestiary"],
  ]) {
    await page.goto(from);
    expect(new URL(page.url()).pathname, from).toBe(to);
  }
});

test("the Index opens with Ctrl+K, narrows as you type, and Enter turns to the page", async ({ page }) => {
  await skipGate(page);
  await page.goto("/world");
  await expect(page.getByRole("button", { name: "Index" })).toBeVisible();
  await page.keyboard.press("Control+k");
  const index = page.getByRole("dialog", { name: "Index" });
  const box = index.getByRole("searchbox", { name: "Look something up" });
  await expect(box).toBeFocused();
  await box.fill("lyra");
  await expect(index.getByRole("link", { name: /^Lyra/ })).toBeVisible();
  await page.keyboard.press("ArrowDown");
  await expect(index.getByRole("link").first()).toBeFocused();
  await box.fill("zzzz");
  await expect(index.getByRole("status")).toContainText("Nothing under that name");
  await box.fill("neo luxor");
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/world\/meridian\/neo-luxor$/);
  await expect(index).toBeHidden();
});

test("the Index: Escape closes it and gives focus back; every entry leads somewhere", async ({ page, request }) => {
  test.slow();
  await skipGate(page);
  await page.goto("/");
  const button = page.getByRole("button", { name: "Index" });
  await button.click();
  const index = page.getByRole("dialog", { name: "Index" });
  await expect(index.getByRole("searchbox")).toBeFocused();
  const hrefs = await index
    .locator("a[data-entry]")
    .evaluateAll((as) => as.map((a) => a.getAttribute("href")!.split("#")[0]));
  expect(hrefs.length).toBeGreaterThan(60);
  await page.keyboard.press("Escape");
  await expect(index).toBeHidden();
  await expect(button).toBeFocused();
  for (const h of new Set(hrefs)) expect((await request.get(h, { maxRedirects: 0 })).status(), h).toBe(200);
});

test("today's page: one guess a day, kept after reload, a new creature and a streak tomorrow", async ({ page }) => {
  await skipGate(page);
  await page.clock.setFixedTime(new Date("2027-01-05T10:00:00"));
  await page.goto("/");
  const box = page.getByTestId("daily-creature");
  await expect(box.getByRole("button")).toHaveCount(4);
  const first = await box.getByRole("button").allTextContents();
  await box.getByRole("button").first().click();
  await expect(box.getByRole("status")).toContainText("Arcade Token");
  await page.reload();
  await expect(box.getByRole("button")).toHaveCount(0);
  const name = await box.locator("img").getAttribute("alt");
  expect(first).toContain(name);
  expect(ENEMIES.map((e) => e.name)).toContain(name);
  await page.clock.setFixedTime(new Date("2027-01-06T10:00:00"));
  await page.reload();
  await box.getByRole("button").first().click();
  await expect(box.getByRole("status")).toContainText("2 days in a row");
  await expect(page.getByTestId("daily-word")).toContainText(/\w/);
});

test("hero quiz: answers lead to the right hero, the result is remembered, and it can be retaken", async ({ page }) => {
  await skipGate(page);
  await page.goto("/heroes/which-hero-are-you");
  const quiz = page.getByTestId("hero-quiz");
  await quiz.getByRole("button", { name: "Start the quiz" }).click();
  const picks = HERO_QUIZ.map((q) =>
    Math.max(
      0,
      q.answers.findIndex((a) => a.to[0] === "cera"),
    ),
  );
  for (let i = 0; i < picks.length; i++) {
    await expect(quiz.getByRole("heading", { name: HERO_QUIZ[i].q })).toBeFocused();
    await quiz.getByRole("listitem").getByRole("button").nth(picks[i]).click();
  }
  const { hero } = scoreQuiz(picks);
  expect(hero).toBe("cera");
  await expect(quiz.getByRole("heading", { name: "You are Cera!" })).toBeFocused();
  await expect(quiz).toContainText(HERO_RESULT.cera);
  await quiz.getByRole("button", { name: "Take it again" }).click();
  await expect(quiz.getByText("Question 1 of 7")).toBeVisible();
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "You are Cera!" })).toBeVisible();
});

test("hero quiz: every hero can win, and none is more than half as likely again as another", () => {
  const wins: Record<string, number> = {};
  for (let n = 0; n < 4 ** 7; n++) {
    const h = scoreQuiz(HERO_QUIZ.map((_, i) => (n >> (i * 2)) & 3)).hero;
    wins[h] = (wins[h] ?? 0) + 1;
  }
  expect(Object.keys(wins).sort()).toEqual(Object.keys(HERO_RESULT).sort());
  expect(Math.max(...Object.values(wins)) / Math.min(...Object.values(wins))).toBeLessThan(1.5);
});

test("the contents keep your place in the issue", async ({ page }) => {
  await skipGate(page);
  await page.goto("/subscribe");
  await page.goto("/battle/turns");
  await page.goto("/");
  const place = page.getByTestId("reading-place");
  await expect(place).toContainText(`3 of ${allPages().length} pages read`);
  const contents = page.getByRole("region", { name: "In this issue" });
  await expect(contents.getByRole("link", { name: /Battle Strategy Guide/ })).toContainText("1 of 5 pages read");
  await expect(contents.getByRole("link", { name: /Subscribe/ })).toContainText("All read");
  await place.getByRole("link", { name: /Back to page 27/ }).click();
  await expect(page).toHaveURL(/\/battle\/turns$/);
});
