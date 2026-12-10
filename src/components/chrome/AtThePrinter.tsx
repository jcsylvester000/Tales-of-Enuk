import { PageTurn } from "./PageTurn";
import { Spread } from "@/components/magazine/Spread";
import { Sticker } from "@/components/magazine/Sticker";
import { Button } from "@/components/ui/Button";
import type { Section } from "@/content/site";
import styles from "./AtThePrinter.module.css";

/** Placeholder for sections not built yet: a page "still at the printer". Replaced batch by batch. */
export function AtThePrinter({ section, batch }: { section: Section; batch: number }) {
  return (
    <PageTurn>
      <main id="main">
        <Spread
          label={section.title}
          left={
            <div>
              <p className={styles.page}>Page {section.page}</p>
              <h1 className={`${styles.title} ink-bleed`}>{section.title}</h1>
              <p className={styles.blurb}>{section.blurb}</p>
            </div>
          }
          right={
            <div className={styles.right}>
              <Sticker tone="ember" tilt={-6}>
                Still at the printer!
              </Sticker>
              <p className={styles.note}>This page is being built in batch {batch}. Check back soon.</p>
              <Button href="/" variant="pixel" transitionTypes={["page-back"]}>
                Back to the cover
              </Button>
            </div>
          }
        />
      </main>
    </PageTurn>
  );
}
