import type { Metadata } from "next";
import { PageTurn } from "@/components/chrome/PageTurn";
import { FirstWords } from "@/components/language/FirstWords";
import { Phrasebook } from "@/components/language/Phrasebook";
import { PopQuiz } from "@/components/language/PopQuiz";
import { PowerTip } from "@/components/magazine/PowerTip";
import { Sticker } from "@/components/magazine/Sticker";
import { tabByHref } from "@/content/site";
import lang from "@/components/language/language.module.css";
import styles from "../pages.module.css";

const tab = tabByHref("/language");

export const metadata: Metadata = {
  title: tab.title,
  description: tab.blurb,
  alternates: { canonical: tab.href },
};

const SOUNDS = [
  ["a", "as in father"],
  ["e", "as in bed"],
  ["i", "as in machine"],
  ["o", "as in more"],
  ["u", "as in rule"],
  ["th", "as in thin"],
  ["sh", "as in ship"],
  ["ch", "as in Scottish loch, never church"],
  ["g", "always hard, as in go"],
  ["r", "a quick tap, as in Spanish pero"],
];

export default function SpeakEnukarPage() {
  return (
    <PageTurn>
      <div>
        <section className={`${styles.block} ${styles.paper}`} aria-labelledby="what-h">
          <div>
            <h2 id="what-h" className={styles.h2}>
              Three ways to write in Enuk
            </h2>
            <p className={styles.lede}>
              Don&apos;t mix them up at the inn. Enukar means &ldquo;soul-speech&rdquo;: <i>enu</i> (soul) and{" "}
              <i>kar</i> (speech).
            </p>
            <div className={lang.compare}>
              <div>
                <h3>Enukar</h3>
                <p>The old spoken tongue of Enuk&apos;s peoples. Used today for greetings, names, songs and oaths.</p>
              </div>
              <div>
                <h3>Talri</h3>
                <p>
                  Enukar&apos;s alphabet: 24 letters hanging from a line of light. Its name means &ldquo;little
                  Talen&rdquo;.
                </p>
              </div>
              <div>
                <h3>Talen</h3>
                <p>A far older script of glowing glyphs, from the builders of the world. Nobody speaks it.</p>
              </div>
            </div>
            <p className={styles.note}>
              <Sticker tone="gold" tilt={-2}>
                Work in progress
              </Sticker>{" "}
              From the studio&apos;s first language guide. Words may still change before the game ships.
            </p>
          </div>
        </section>

        <section className={`${styles.block} ${styles.paper}`} aria-labelledby="first-h">
          <div>
            <h2 id="first-h" className={styles.h2}>
              Your first six words
            </h2>
            <p className={styles.lede}>Flip each card. The squiggles on top are the word in Talri.</p>
            <FirstWords />
          </div>
        </section>

        <section className={`${styles.block} ${styles.paper}`} aria-labelledby="sound-h">
          <div>
            <h2 id="sound-h" className={styles.h2}>
              How to say it
            </h2>
            <p className={styles.lede}>
              Every letter makes one sound, always. Stress the first syllable of the root: MA-la-kor, VA-gris, E-nu-kar.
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
                    <th scope="col">Letter</th>
                    <th scope="col">Sounds like</th>
                  </tr>
                </thead>
                <tbody>
                  {SOUNDS.map(([l, s]) => (
                    <tr key={l}>
                      <td>
                        <b>{l}</b>
                      </td>
                      <td>{s}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section className={`${styles.block} ${styles.paper}`} aria-labelledby="book-h">
          <div>
            <h2 id="book-h" className={styles.h2}>
              The phrasebook
            </h2>
            <p className={styles.lede}>
              Eighty-odd phrases for the road. The middle line shows each one word by word, so you can see how it is
              built. Notice the verb always comes last: <i>Na num yal</i>, &ldquo;I sleep want&rdquo;.
            </p>
            <Phrasebook />
          </div>
        </section>

        <section className={`${styles.block} ${styles.paper}`} aria-labelledby="quiz-h">
          <div>
            <h2 id="quiz-h" className={styles.h2}>
              Pop quiz!
            </h2>
            <p className={styles.lede}>Six questions. Score them all and earn the title of Talen Scholar.</p>
            <PopQuiz />
            <PowerTip>Stuck on the last one? The Names page has every hero&apos;s meaning.</PowerTip>
          </div>
        </section>
      </div>
    </PageTurn>
  );
}
