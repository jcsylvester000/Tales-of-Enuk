import type { Metadata } from "next";
import { AdPage } from "@/components/backpages/AdPage";
import { adById } from "@/content/ads";
import pages from "../../pages.module.css";
import styles from "../back.module.css";
import { PageTurn } from "@/components/chrome/PageTurn";
import { tabByHref } from "@/content/site";

const tab = tabByHref("/back-pages/printables");

export const metadata: Metadata = {
  title: tab.title,
  description: tab.blurb,
  alternates: { canonical: tab.href },
};

export default function BackPagesPrintablesPage() {
  return (
    <PageTurn>
      <section className={`${pages.block} ${pages.paper}`} aria-labelledby="print-h">
        <div className={pages.two}>
          <div>
            <h2 id="print-h" className={pages.h2}>
              Cut-outs
            </h2>
            <p className={pages.lede}>
              Seven hero trading cards (fronts and backs) and a sticker sheet. They fit A4 and US Letter.
            </p>
            <ul className={styles.prints}>
              <li>
                <a href="/print/enuk-hero-cards-a4.pdf" download>
                  Hero cards · A4 PDF
                </a>
              </li>
              <li>
                <a href="/print/enuk-hero-cards-letter.pdf" download>
                  Hero cards · US Letter PDF
                </a>
              </li>
              <li>
                <a href="/print/enuk-stickers-a4.pdf" download>
                  Sticker sheet · A4 PDF
                </a>
              </li>
              <li>
                <a href="/print/enuk-stickers-letter.pdf" download>
                  Sticker sheet · US Letter PDF
                </a>
              </li>
            </ul>
          </div>
          <AdPage ad={adById("ironwood")} />
        </div>
      </section>
    </PageTurn>
  );
}
