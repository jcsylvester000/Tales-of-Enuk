import type { Metadata } from "next";
import { HOTLINE } from "@/content/backpages";
import pages from "../../pages.module.css";
import styles from "../back.module.css";
import { PageTurn } from "@/components/chrome/PageTurn";
import { tabByHref } from "@/content/site";

const tab = tabByHref("/back-pages/hotline");

export const metadata: Metadata = {
  title: tab.title,
  description: tab.blurb,
  alternates: { canonical: tab.href },
};

export default function BackPagesHotlinePage() {
  return (
    <PageTurn>
      <section className={`${pages.block} ${styles.hotlineBlock}`} aria-labelledby="hot-h">
        <div className={styles.hotline}>
          <div className={styles.phone}>
            <span className={styles.phoneTitle} id="hot-h">
              Gyver Hotline
            </span>
            <span className={styles.number}>{HOTLINE.number}</span>
            <span className={styles.phoneNote}>A made-up number in the world of Enuk. It doesn&apos;t connect.</span>
          </div>
          <div className={styles.tips}>
            <h3 className={styles.totm}>{HOTLINE.tipOfTheMonth.title}</h3>
            <p>{HOTLINE.tipOfTheMonth.text}</p>
            <dl className={styles.qa}>
              {HOTLINE.tips.map((t) => (
                <div key={t.q}>
                  <dt>{t.q}</dt>
                  <dd>{t.a}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>
    </PageTurn>
  );
}
