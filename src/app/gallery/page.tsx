import type { Metadata } from "next";
import { PageTurn } from "@/components/chrome/PageTurn";
import { PageHead } from "@/components/magazine/PageHead";
import { Coverflow } from "@/components/gallery/Coverflow";
import { AdPage } from "@/components/backpages/AdPage";
import { adById } from "@/content/ads";
import { GALLERY } from "@/content/gallery";
import { SECTIONS } from "@/content/site";
import styles from "../pages.module.css";

const section = SECTIONS[5];

export const metadata: Metadata = {
  title: section.title,
  description: `${GALLERY.length} fold-out posters, wallpapers and side-quest cards from ENUK – Tales of Luna, free to download.`,
};

export default function GalleryPage() {
  return (
    <PageTurn>
      <main id="main" className={styles.night}>
        <PageHead
          kicker={`Fold-out posters · Page ${section.page}`}
          title={section.title}
          deck="Thirteen pieces of key art, straight from the studio wall, now with three side-quest cards. Flick through, unfold your favourite and take it home as a wallpaper."
          accent="var(--glow)"
        />
        <section className={styles.block} aria-label="Poster carousel">
          <Coverflow />
        </section>
        <section className={`${styles.block} ${styles.paper} tex-paper`} aria-label="Advertisements">
          <div className={styles.ads}>
            <AdPage ad={adById("turbo")} />
            <AdPage ad={adById("arena")} />
          </div>
        </section>
      </main>
    </PageTurn>
  );
}
