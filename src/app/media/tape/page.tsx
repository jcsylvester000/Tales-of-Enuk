import type { Metadata } from "next";
import { PageTurn } from "@/components/chrome/PageTurn";
import { TapeRoom } from "@/components/media/MediaRoom";
import { AdPage } from "@/components/backpages/AdPage";
import { adById } from "@/content/ads";
import { tabByHref } from "@/content/site";
import styles from "../../pages.module.css";
import room from "@/components/media/MediaRoom.module.css";

const tab = tabByHref("/media/tape");

export const metadata: Metadata = {
  title: tab.title,
  description: tab.blurb,
  alternates: { canonical: tab.href },
};

export default function MediaTapePage() {
  return (
    <PageTurn>
      <div>
        <section className={styles.block} aria-label="Sampler tape">
          <div className={room.solo}>
            <TapeRoom />
          </div>
        </section>
        <section className={`${styles.block} ${styles.paper} tex-paper`} aria-label="Advertisement">
          <div className={styles.ads}>
            <AdPage ad={adById("haldor")} />
          </div>
        </section>
      </div>
    </PageTurn>
  );
}
