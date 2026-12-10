/**
 * N-16 Renders the printables to PDF in A4 and US Letter: public/print/*.pdf.
 *
 *   npm run build && npx next start -p 3100     (in one terminal)
 *   PRINT_BASE=http://localhost:3100 npm run print-pdfs
 *
 * Uses Playwright's Chromium (or PW_CHROME). Re-run whenever the hero data or the print pages change.
 */
import fs from "node:fs";
import path from "node:path";
import { chromium } from "@playwright/test";

const BASE = process.env.PRINT_BASE ?? "http://localhost:3000";
const OUT = path.join(process.cwd(), "public", "print");
const JOBS = [
  { route: "/print/cards", name: "enuk-hero-cards" },
  { route: "/print/stickers", name: "enuk-stickers" },
];
const SIZES = [
  { tag: "a4", format: "A4" as const },
  { tag: "letter", format: "Letter" as const },
];

async function run() {
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch(process.env.PW_CHROME ? { executablePath: process.env.PW_CHROME } : {});
  const page = await browser.newPage();
  for (const job of JOBS) {
    await page.goto(BASE + job.route, { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    for (const s of SIZES) {
      const file = path.join(OUT, `${job.name}-${s.tag}.pdf`);
      await page.pdf({ path: file, format: s.format, printBackground: true, margin: { top: "10mm", bottom: "10mm", left: "10mm", right: "10mm" } });
      console.log("wrote", path.relative(process.cwd(), file));
    }
  }
  await browser.close();
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
