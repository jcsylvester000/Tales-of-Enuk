import type { Metadata } from "next";
import { PageTurn } from "@/components/chrome/PageTurn";
import { PageHead } from "@/components/magazine/PageHead";
import { TearOutCard } from "@/components/subscribe/TearOutCard";
import { SUBSCRIBE } from "@/content/site";
import styles from "../pages.module.css";

export const metadata: Metadata = {
  title: SUBSCRIBE.title,
  description: `${SUBSCRIBE.blurb} Tear out the card to hear when ENUK – Tales of Luna opens its wishlist, demo and launch dates.`,
  alternates: { canonical: SUBSCRIBE.href },
};

export default function SubscribePage() {
  return (
    <PageTurn>
      <main id="main" className={`${styles.paperPage} tex-parchment`}>
        <PageHead
          kicker={`Reader service · Page ${SUBSCRIBE.page}`}
          title={SUBSCRIBE.title}
          deck="Tear out the card, fill it in and drop it in the box. We'll tell you the moment Enuk is ready to play."
          accent="var(--ember)"
        />
        <section className={`${styles.block} ${styles.paper}`} aria-label="Sign up">
          <TearOutCard />
        </section>
        <section className={`${styles.block} ${styles.paper}`} aria-labelledby="wish-h">
          <div>
            <h2 id="wish-h" className={styles.h2}>
              Wishlist: coming soon
            </h2>
            <p className={styles.lede}>
              Store pages aren&apos;t up yet. When they are, the Wishlist button at the top of every page will take you
              straight there.
            </p>
          </div>
        </section>
      </main>
    </PageTurn>
  );
}
