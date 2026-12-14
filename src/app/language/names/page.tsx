import type { Metadata } from "next";
import { PageTurn } from "@/components/chrome/PageTurn";
import { NameForge } from "@/components/language/NameForge";
import { Talri } from "@/components/language/Talri";
import { NAMES } from "@/content/enukar";
import { tabByHref } from "@/content/site";
import lang from "@/components/language/language.module.css";
import styles from "../../pages.module.css";

const tab = tabByHref("/language/names");

export const metadata: Metadata = {
  title: tab.title,
  description: tab.blurb,
  alternates: { canonical: tab.href },
};

const GROUPS = [
  { kind: "hero", title: "The heroes" },
  { kind: "place", title: "The places" },
  { kind: "word", title: "The words themselves" },
] as const;

export default function NamesPage() {
  return (
    <PageTurn>
      <div>
        {GROUPS.map((g) => (
          <section key={g.kind} className={`${styles.block} ${styles.paper}`} aria-labelledby={`n-${g.kind}`}>
            <div>
              <h2 id={`n-${g.kind}`} className={styles.h2}>
                {g.title}
              </h2>
              {g.kind === "hero" && (
                <p className={styles.lede}>
                  Every name in Enuk used to mean something. Here is what your party is really called.
                </p>
              )}
              <ul className={lang.cards} data-testid={`names-${g.kind}`}>
                {NAMES.filter((n) => n.kind === g.kind).map((n) => (
                  <li key={n.name} className={lang.card}>
                    <Talri text={n.talri} size="md" />
                    <span className={lang.lname}>{n.name}</span>
                    <p className={lang.cardEn}>{n.meaning}</p>
                    {n.from && <p className={lang.cardMeaning}>{n.from}</p>}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ))}

        <section className={`${styles.block} ${styles.paper}`} aria-labelledby="forge-h">
          <div>
            <h2 id="forge-h" className={styles.h2}>
              The name forge
            </h2>
            <p className={styles.lede}>
              Enuk&apos;s parents named children with a root for a hoped-for quality, plus an ending. Build one for your
              own character, then write it on the Talri page.
            </p>
            <NameForge />
          </div>
        </section>
      </div>
    </PageTurn>
  );
}
