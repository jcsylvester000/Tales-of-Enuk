import type { Metadata } from "next";
import { PageTurn } from "@/components/chrome/PageTurn";
import { Talri } from "@/components/language/Talri";
import { PowerTip } from "@/components/magazine/PowerTip";
import { LULLABY, PROVERBS, TONGUE_TWISTERS } from "@/content/enukar";
import { tabByHref } from "@/content/site";
import lang from "@/components/language/language.module.css";
import styles from "../../pages.module.css";

const tab = tabByHref("/language/sayings");

export const metadata: Metadata = {
  title: tab.title,
  description: tab.blurb,
  alternates: { canonical: tab.href },
};

export default function SayingsPage() {
  return (
    <PageTurn>
      <div>
        <section className={`${styles.block} ${styles.paper}`} aria-labelledby="prov-h">
          <div>
            <h2 id="prov-h" className={styles.h2}>
              Sixteen proverbs
            </h2>
            <p className={styles.lede}>
              Old Enuk talks in short, stubborn sayings. Learn one and drop it into conversation at the inn. Nobody will
              argue with you.
            </p>
            <ul className={lang.cards} data-testid="proverbs">
              {PROVERBS.map((p) => (
                <li key={p.enukar} className={lang.card}>
                  <Talri text={p.enukar} size="sm" />
                  <span className={lang.lname}>{p.enukar}</span>
                  <p className={lang.cardEn}>{p.english}</p>
                  {p.meaning && <p className={lang.cardMeaning}>{p.meaning}</p>}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className={`${styles.block} ${styles.paper}`} aria-labelledby="twist-h">
          <div>
            <h2 id="twist-h" className={styles.h2}>
              Tongue-twisters
            </h2>
            <p className={styles.lede}>Say each one three times, fast. Bardock can do the first one in his sleep.</p>
            <ul className={lang.cards}>
              {TONGUE_TWISTERS.map((t) => (
                <li key={t.enukar} className={lang.card}>
                  <Talri text={t.enukar} size="sm" />
                  <p className={lang.cardEn}>{t.enukar}</p>
                  <p className={lang.cardMeaning}>{t.english}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className={`${styles.block} ${styles.paper}`} aria-labelledby="song-h">
          <div>
            <h2 id="song-h" className={styles.h2}>
              Numash, helli: a Rim lullaby
            </h2>
            <p className={styles.lede}>Sung to children in Frostfell when the wind howls round the palisade.</p>
            <ol className={lang.song} data-testid="lullaby">
              {LULLABY.map((l) => (
                <li key={l.enukar}>
                  <Talri text={l.enukar} size="sm" />
                  <b>{l.enukar}</b>
                  <span>{l.english}</span>
                </li>
              ))}
            </ol>
            <PowerTip>
              <i>Numash</i> is &ldquo;sleep!&rdquo;: the <i>-ash</i> ending turns any verb into a command.
            </PowerTip>
          </div>
        </section>
      </div>
    </PageTurn>
  );
}
