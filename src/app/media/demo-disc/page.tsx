import type { Metadata } from "next";
import { PageTurn } from "@/components/chrome/PageTurn";
import { DiscRoom } from "@/components/media/MediaRoom";
import { tabByHref } from "@/content/site";
import styles from "../../pages.module.css";
import room from "@/components/media/MediaRoom.module.css";

const tab = tabByHref("/media/demo-disc");

export const metadata: Metadata = {
  title: tab.title,
  description: tab.blurb,
  alternates: { canonical: tab.href },
};

export default function MediaDiscPage() {
  return (
    <PageTurn>
      <section className={styles.block} aria-label="Demo disc">
        <div className={room.solo}>
          <DiscRoom />
        </div>
      </section>
    </PageTurn>
  );
}
