import { test, expect } from "./helpers";
import { HEROES } from "../src/content/heroes";
import { allPages, SECTIONS } from "../src/content/site";

/** QA-06: titles, descriptions, canonicals, sharing images, structured data, sitemap and robots.txt. */
const PUBLIC = [...allPages().map((p) => p.href), "/heroes/cera"];

test("every public page has a unique title, a real description, a canonical and a share image", async ({ page }) => {
  test.slow();
  const titles = new Set<string>();
  for (const r of PUBLIC) {
    await page.goto(r);
    const m = await page.evaluate(() => ({
      title: document.title,
      desc: document.querySelector<HTMLMetaElement>("meta[name=description]")?.content ?? "",
      canon: document.querySelector<HTMLLinkElement>("link[rel=canonical]")?.getAttribute("href") ?? "",
      og: document.querySelector<HTMLMetaElement>('meta[property="og:image"]')?.content ?? "",
    }));
    expect(titles.has(m.title), `${r}: duplicate title`).toBe(false);
    titles.add(m.title);
    expect(m.desc.length, `${r}: description too short`).toBeGreaterThanOrEqual(80);
    expect(new URL(m.canon).pathname, `${r}: canonical`).toBe(r);
    expect(m.og, `${r}: og:image`).toMatch(/\/assets\/og\/.+\.jpg$/);
  }
});

test("home carries VideoGame structured data with no unannounced facts", async ({ page }) => {
  await page.goto("/");
  const ld = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent()) ?? "{}");
  expect(ld["@type"]).toBe("VideoGame");
  expect(ld.playMode).toBe("SinglePlayer");
  for (const k of ["gamePlatform", "offers", "datePublished"]) expect(ld[k]).toBeUndefined();
});

test("sitemap lists every section and hero; robots points at it and hides the kit", async ({ request }) => {
  const xml = await (await request.get("/sitemap.xml")).text();
  for (const p of [
    ...allPages().map((x) => x.href),
    ...SECTIONS.map((s) => s.href),
    ...HEROES.map((h) => `/heroes/${h.slug}`),
  ])
    expect(xml).toContain(`${p === "/" ? "" : p}</loc>`);
  expect(xml).not.toContain("editors-desk");
  const robots = await (await request.get("/robots.txt")).text();
  expect(robots).toContain("Disallow: /dev/");
  expect(robots).toMatch(/Sitemap: .*\/sitemap\.xml/);
});
