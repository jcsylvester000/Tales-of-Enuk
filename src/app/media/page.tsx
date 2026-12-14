import type { Metadata } from "next";
import Link from "next/link";
import { PageTurn } from "@/components/chrome/PageTurn";
import { PageHead } from "@/components/magazine/PageHead";
import { MediaRoom } from "@/components/media/MediaRoom";
import { AdPage } from "@/components/backpages/AdPage";
import { adById } from "@/content/ads";
import { BACK_PAGES, sectionByHref } from "@/content/site";
import styles from "../pages.module.css";

const section = sectionByHref("/media");

export const metadata: Metadata = {
  alternates: { canonical: "/media" },
  title: section.title,
  description: "Watch the trailer on a living-room CRT, spin the free demo disc and play the sampler tape.",
};

export default function MediaPage() {
  return (
    <PageTurn>
      <main id="main" className={styles.night}>
        <PageHead
          kicker={`Media · Page ${section.page}`}
          title={section.title}
          deck="Dim the lights, pull the TV closer and grab the disc that came taped to the cover. This one's for watching and listening."
          accent="var(--el-light)"
        />
        <section className={styles.block} aria-label="Trailer, demo disc and sampler tape">
          <MediaRoom />
        </section>
        <section className={`${styles.block} ${styles.paper} tex-paper`} aria-label="Advertisement">
          <div className={styles.ads}>
            <AdPage ad={adById("haldor")} />
            <div>
              <h2 className={styles.h2}>Still flipping?</h2>
              <p className={styles.lede}>
                The back of the issue has letters from Enuk, the Gyver Hotline, hero reviews and printable trading
                cards.
              </p>
              <Link href={BACK_PAGES.href} className={styles.more} transitionTypes={["page-forward"]}>
                Turn to page {BACK_PAGES.page}
              </Link>
            </div>
          </div>
        </section>
      </main>
    </PageTurn>
  );
}
