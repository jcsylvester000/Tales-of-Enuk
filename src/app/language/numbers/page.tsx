import type { Metadata } from "next";
import { PageTurn } from "@/components/chrome/PageTurn";
import { Talri } from "@/components/language/Talri";
import { TwelveCount } from "@/components/language/TwelveCount";
import { PowerTip } from "@/components/magazine/PowerTip";
import { DIGIT_KEYS, DIGIT_WORDS, MONTHS, WEEKDAYS } from "@/content/enukar";
import { tabByHref } from "@/content/site";
import lang from "@/components/language/language.module.css";
import styles from "../../pages.module.css";

const tab = tabByHref("/language/numbers");

export const metadata: Metadata = {
  title: tab.title,
  description: tab.blurb,
  alternates: { canonical: tab.href },
};

export default function NumbersPage() {
  return (
    <PageTurn>
      <div>
        <section className={`${styles.block} ${styles.paper}`} aria-labelledby="twelve-h">
          <div>
            <h2 id="twelve-h" className={styles.h2}>
              Count like a clock
            </h2>
            <p className={styles.lede}>
              The first thing every child of Enuk learns to read is a clock face, so Enukar counts in twelves. Each
              digit is a little clock with its hand on the hour; the empty face is zero.
            </p>
            <ul className={lang.clocks} data-testid="clocks">
              {DIGIT_WORDS.map((w, i) => (
                <li key={w} className={lang.clock}>
                  <Talri text={DIGIT_KEYS[i]} size="md" />
                  <b>{i}</b>
                  <i>{w}</i>
                </li>
              ))}
            </ul>
            <PowerTip>
              Twelve is <i>chra</i>, &ldquo;one clock&rdquo;. A gross, 144, is <i>chrav</i>, &ldquo;a clock of
              clocks&rdquo;. Merchants love it: twelve splits evenly into halves, thirds and quarters.
            </PowerTip>
          </div>
        </section>

        <section className={`${styles.block} ${styles.paper}`} aria-labelledby="convert-h">
          <div>
            <h2 id="convert-h" className={styles.h2}>
              Number converter
            </h2>
            <p className={styles.lede}>
              Type a number and see how a Frostfell trader would say and write it. 29 is <i>tov chra rim</i>: two
              twelves and five.
            </p>
            <TwelveCount />
          </div>
        </section>

        <section className={`${styles.block} ${styles.paper}`} aria-labelledby="cal-h">
          <div>
            <h2 id="cal-h" className={styles.h2}>
              The calendar
            </h2>
            <p className={styles.lede}>
              Twelve months of thirty days, like the twelve hours of a clock, plus five Void Days at the end of the year
              that belong to no month at all. The week has six days, one for each element.
            </p>
            <div
              className={lang.tableBox}
              tabIndex={0}
              role="region"
              aria-label="Table, scrolls sideways on small screens"
            >
              <table className={lang.table} data-testid="months">
                <thead>
                  <tr>
                    <th scope="col">Month</th>
                    <th scope="col">In Talri</th>
                    <th scope="col">Means</th>
                    <th scope="col">Season</th>
                    <th scope="col">What happens</th>
                  </tr>
                </thead>
                <tbody>
                  {MONTHS.map((m) => (
                    <tr key={m.name}>
                      <td>
                        <b>{m.name}</b>
                      </td>
                      <td>
                        <Talri text={m.name} size="sm" />
                      </td>
                      <td>{m.meaning}</td>
                      <td>{m.season}</td>
                      <td>{m.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <h3 className={styles.h2}>The six-day week</h3>
            <ul className={lang.clocks}>
              {WEEKDAYS.map((d) => (
                <li key={d.name} className={lang.clock}>
                  <Talri text={d.name} size="sm" />
                  <b>{d.name}</b>
                  <i>{d.meaning}</i>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </PageTurn>
  );
}
