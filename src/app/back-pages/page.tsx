import type { Metadata } from "next";
import Image from "next/image";
import { PageTurn } from "@/components/chrome/PageTurn";
import { PageHead } from "@/components/magazine/PageHead";
import { AdPage } from "@/components/backpages/AdPage";
import { ContestCard } from "@/components/backpages/ContestCard";
import { adById } from "@/content/ads";
import { CONTEST, HOTLINE, LETTERS, REVIEWS } from "@/content/backpages";
import { heroBySlug } from "@/content/heroes";
import { BACK_PAGES } from "@/content/site";
import { asset } from "@/lib/assets";
import pages from "../pages.module.css";
import styles from "./back.module.css";

export const metadata: Metadata = {
  title: BACK_PAGES.title,
  description: `${BACK_PAGES.blurb} Plus printable hero cards and stickers, all from inside the world of ENUK – Tales of Luna.`,
  alternates: { canonical: BACK_PAGES.href },
};

export default function BackPages() {
  return (
    <PageTurn>
      <main id="main" className={`${pages.paperPage} tex-parchment`}>
        <PageHead
          kicker={`The back of the issue · Page ${BACK_PAGES.page}`}
          title={BACK_PAGES.title}
          deck="Mail from across the rings, a hotline for stuck adventurers, the heroes' own reviews, a contest and things to print. Everything on these pages comes from inside the world of Enuk."
          tone="paper"
          accent="var(--ember)"
        />

        <section className={`${pages.block} ${pages.paper}`} aria-labelledby="mail-h">
          <div>
            <h2 id="mail-h" className={pages.h2}>
              The Mailbag
            </h2>
            <p className={styles.disclaimer}>
              These letters are fiction, written by folk of Enuk, not by real readers.
            </p>
            <ul className={styles.letters}>
              {LETTERS.map((l, i) => (
                <li key={l.from} className={styles.letter} style={{ rotate: `${i % 2 ? 1 : -1.2}deg` }}>
                  <p className={styles.letterText}>{l.text}</p>
                  <p className={styles.from}>
                    {l.from}, <i>{l.place}</i>
                  </p>
                  <p className={styles.reply}>
                    <b>Ed:</b> {l.reply}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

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

        <section className={`${pages.block} ${pages.paper}`} aria-label="Contest and advertisement">
          <div className={pages.ads}>
            <ContestCard contest={CONTEST} />
            <AdPage ad={adById("marta")} />
          </div>
        </section>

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
      </main>
    </PageTurn>
  );
}
