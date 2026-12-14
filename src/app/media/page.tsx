import type { Metadata } from "next";
import { PageTurn } from "@/components/chrome/PageTurn";
import { TrailerRoom } from "@/components/media/MediaRoom";
import { tabByHref } from "@/content/site";
import styles from "../pages.module.css";
import room from "@/components/media/MediaRoom.module.css";

const tab = tabByHref("/media");

export const metadata: Metadata = {
  title: tab.title,
  description: tab.blurb,
  alternates: { canonical: tab.href },
};

export default function MediaTrailerPage() {
  return (
    <PageTurn>
      <section className={styles.block} aria-label="The trailer">
        <div className={room.solo}>
          <TrailerRoom />
        </div>
      </section>
    </PageTurn>
  );
}
