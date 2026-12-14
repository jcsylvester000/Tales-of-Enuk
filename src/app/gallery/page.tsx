import type { Metadata } from "next";
import { PageTurn } from "@/components/chrome/PageTurn";
import { Coverflow } from "@/components/gallery/Coverflow";
import { HashForward } from "@/components/sections/HashForward";
import { tabByHref } from "@/content/site";
import styles from "../pages.module.css";

const tab = tabByHref("/gallery");

export const metadata: Metadata = {
  title: tab.title,
  description: tab.blurb,
  alternates: { canonical: tab.href },
  openGraph: {
    images: [
      { url: "/assets/og/gallery.jpg", width: 1200, height: 630, alt: "Storyboard concept: Frostfell Post at dusk" },
    ],
  },
};

export default function GalleryPostersPage() {
  return (
    <PageTurn>
      <div>
        <HashForward map={{ storyboard: "/gallery/storyboards", garage: "/gallery/garage" }} />
        <section className={styles.block} aria-label="Poster carousel">
          <Coverflow />
        </section>
      </div>
    </PageTurn>
  );
}
