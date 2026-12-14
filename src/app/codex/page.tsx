import type { Metadata } from "next";
import { PageTurn } from "@/components/chrome/PageTurn";
import { PageHead } from "@/components/magazine/PageHead";
import { CodexGame } from "@/components/codex/CodexGame";
import { PowerTip } from "@/components/magazine/PowerTip";
import { sectionByHref } from "@/content/site";
import styles from "../pages.module.css";

const section = sectionByHref("/codex");

export const metadata: Metadata = {
  alternates: { canonical: "/codex" },
  title: section.title,
  description: "Talen is the written language of Enuk's old builders. Match eight glyphs to their meanings.",
};

export default function CodexPage() {
  return (
    <PageTurn>
      <main id="main" className={`${styles.paperPage} tex-parchment`}>
        <PageHead
          kicker={`Talen Codex · Page ${section.page}`}
          title={section.title}
          deck="Across Enuk, old doors and slates carry lines of glowing glyphs called Talen. Nobody speaks it any more, but scholars can still read it. Can you?"
          accent="var(--glow)"
        />
        <section className={`${styles.block} ${styles.paper}`} aria-labelledby="codex-h">
          <div>
            <h2 id="codex-h" className={styles.h2}>
              Decode the Talen
            </h2>
            <p className={styles.lede}>
              Each glyph is a single idea, drawn in lines of light. Match all eight to their meanings. Drag them with a
              mouse, or pick a glyph and then a word.
            </p>
            <CodexGame />
          </div>
        </section>
        <section className={`${styles.block} ${styles.paper}`} aria-label="Tip">
          <div>
            <PowerTip>Look for the idea inside the shape: an hourglass, a barred ring, a sun with rays.</PowerTip>
          </div>
        </section>
      </main>
    </PageTurn>
  );
}
