import type { Metadata } from "next";
import Image from "next/image";
import { REVIEWS } from "@/content/backpages";
import { heroBySlug } from "@/content/heroes";
import { asset } from "@/lib/assets";
import pages from "../../pages.module.css";
import styles from "../back.module.css";
import { PageTurn } from "@/components/chrome/PageTurn";
import { tabByHref } from "@/content/site";

const tab = tabByHref("/back-pages/reviews");

export const metadata: Metadata = {
  title: tab.title,
  description: tab.blurb,
  alternates: { canonical: tab.href },
};

export default function BackPagesReviewsPage() {
  return (
    <PageTurn>
      <section className={`${pages.block} ${pages.paper}`} aria-labelledby="rev-h">
        <div>
          <h2 id="rev-h" className={pages.h2}>
            The heroes review
          </h2>
          <p className={styles.disclaimer}>In character. The heroes rate things in their world, not the game.</p>
          <ul className={styles.reviews}>
            {REVIEWS.map((r) => {
              const h = heroBySlug(r.hero)!;
              return (
                <li key={r.hero} className={styles.review}>
                  <Image
                    src={asset(`${r.hero}-portrait`).src}
                    alt={h.name}
                    width={88}
                    height={88}
                    sizes="88px"
                    className={styles.revFace}
                  />
                  <div>
                    <span className={styles.revItem}>{r.item}</span>
                    <span className={styles.revBy}>reviewed by {h.name}</span>
                    <p>&ldquo;{r.text}&rdquo;</p>
                    <span className={styles.rating}>{r.rating}</span>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </PageTurn>
  );
}
