import type { Metadata } from "next";
import { PageTurn } from "@/components/chrome/PageTurn";
import { NameWriter } from "@/components/language/NameWriter";
import { Talri } from "@/components/language/Talri";
import { PowerTip } from "@/components/magazine/PowerTip";
import { LETTERS } from "@/content/enukar";
import { tabByHref } from "@/content/site";
import lang from "@/components/language/language.module.css";
import styles from "../../pages.module.css";

const tab = tabByHref("/language/talri");

export const metadata: Metadata = {
  title: tab.title,
  description: tab.blurb,
  alternates: { canonical: tab.href },
};

const PARTS = [
  ["Bow", "a stem with a curve", "made with the lips: p b m f v"],
  ["Arm", "a stem with a flat arm", "made with the tongue at the teeth: t d n s z th l r"],
  ["Angle", "an open < shape", "made in the throat: k g ch h"],
  ["Mirror", "a stem with an arm to the left", "made at the roof of the mouth: y sh"],
  ["Foot", "a short bar at the bottom", "voiced, the throat hums: p → b, t → d, k → g"],
  ["Breath-slash", "a slanting stroke across the foot", "a hiss or a breath: p → f, t → s, k → ch"],
];

export default function TalriPage() {
  return (
    <PageTurn>
      <div>
        <section className={`${styles.block} ${styles.paper}`} aria-labelledby="abc-h">
          <div>
            <h2 id="abc-h" className={styles.h2}>
              Twenty-four letters
            </h2>
            <p className={styles.lede}>
              Talri letters hang from a top line, the light-line, like lanterns on a string. Each letter is named after
              an Enukar word that starts with it, so learning the alphabet teaches you twenty words for free.
            </p>
            <ul className={lang.letters} data-testid="letters">
              {LETTERS.map((l) => (
                <li key={l.key} className={lang.letter}>
                  <Talri text={l.key} size="lg" />
                  <span className={lang.lname}>
                    {l.key} · <i>{l.name}</i>
                  </span>
                  <span className={lang.lsub}>
                    {l.meaning ? `"${l.meaning}" · ` : ""}
                    {l.sound}
                  </span>
                  <span className={lang.fam}>{l.family}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className={`${styles.block} ${styles.paper}`} aria-labelledby="built-h">
          <div>
            <h2 id="built-h" className={styles.h2}>
              How the letters are built
            </h2>
            <p className={styles.lede}>
              Talri is logical. The shape tells you where in your mouth the sound is made; little marks tell you how.
              Spot the foot and the slash and you can guess letters you have never seen.
            </p>
            <div
              className={lang.tableBox}
              tabIndex={0}
              role="region"
              aria-label="Table, scrolls sideways on small screens"
            >
              <table className={lang.table}>
                <thead>
                  <tr>
                    <th scope="col">Part</th>
                    <th scope="col">Looks like</th>
                    <th scope="col">Means</th>
                  </tr>
                </thead>
                <tbody>
                  {PARTS.map(([p, l, m]) => (
                    <tr key={p}>
                      <td>
                        <b>{p}</b>
                      </td>
                      <td>{l}</td>
                      <td>{m}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <PowerTip>
              End a sentence with the hanging diamond. A small ring on the line before a word marks it as one of the old
              sacred words.
            </PowerTip>
          </div>
        </section>

        <section className={`${styles.block} ${styles.paper}`} aria-labelledby="write-h">
          <div>
            <h2 id="write-h" className={styles.h2}>
              Write your name in Talri
            </h2>
            <p className={styles.lede}>
              Type any name. Talri spells by sound, so letters Enukar doesn&apos;t have turn into the nearest one: c, q
              and x become k, w becomes v, j becomes y. Cera is written <i>kera</i>.
            </p>
            <NameWriter />
          </div>
        </section>
      </div>
    </PageTurn>
  );
}
