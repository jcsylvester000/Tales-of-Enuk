import Image from "next/image";
import { asset } from "@/lib/assets";
import { Masthead } from "@/components/magazine/Masthead";
import { CoverLine } from "@/components/magazine/CoverLine";
import { Starburst } from "@/components/magazine/Starburst";
import { Marquee } from "@/components/magazine/Marquee";
import { Particles } from "@/components/fx/Particles";
import { Button } from "@/components/ui/Button";
import { COVER_LINES_LEFT, COVER_LINES_RIGHT, COVER_NEWS } from "@/content/cover";
import { IssueBox } from "./IssueBox";
import styles from "./Cover.module.css";

/**
 * G-03 / G-04 / G-05 The magazine cover. One orchestrated load sequence: the key art fades up,
 * the masthead letters drop in, the logo flares, cover lines flip in from the edges, and the
 * starbursts pop last. The whole sequence waits while the title gate is up.
 */
export function Cover() {
  const art = asset("wp06-neo-luxor-at-dusk");
  const logo = asset("logo");
  return (
    <section className={`${styles.cover} tex-scanlines`} aria-label="Cover: Slyderverse Monthly, Issue #01">
      <Image
        src={art.src}
        alt="Cover art: the seven heroes stand together on a neon-lit plaza in Neo-Luxor at sunset."
        fill
        priority
        quality={60}
        sizes="100vw"
        className={styles.art}
      />
      <div className={styles.shade} aria-hidden />
      <div className={styles.sparkles} aria-hidden>
        <Particles kind="sparkles" density={0.35} seed={5} />
      </div>

      <div className={styles.grid}>
        <div className={styles.mast}>
          <Masthead />
        </div>
        <div className={styles.issue}>
          <IssueBox />
        </div>

        <div className={styles.left}>
          {COVER_LINES_LEFT.map((l, i) => (
            <CoverLine key={l.href} {...l} from="left" delay={1500 + i * 160} />
          ))}
        </div>

        <div className={styles.logoWrap}>
          <div className={styles.scrim} aria-hidden />
          <Image
            src={logo.src}
            alt="ENUK – Tales of Luna"
            width={logo.width}
            height={logo.height}
            priority
            sizes="(max-width: 760px) 86vw, 640px" // QA-03: matches the title gate logo
            className={styles.logo}
          />
          <p className={styles.tagline}>A world of golden light, and the shadow that pays for it.</p>
          <div className={styles.ctas}>
            <Button href="/subscribe" transitionTypes={["page-forward"]}>
              Wishlist
            </Button>
            {/* Batch 18: was "Watch the trailer", which led to a trailer that is not out yet */}
            <Button href="/quests/arcade" variant="pixel" transitionTypes={["page-forward"]}>
              Play free games
            </Button>
          </div>
        </div>

        <div className={styles.right}>
          {COVER_LINES_RIGHT.map((l, i) => (
            <CoverLine key={l.href} {...l} from="right" delay={1580 + i * 160} />
          ))}
        </div>

        <div className={styles.burstA}>
          <Starburst href="/heroes" size={176} tilt={10}>
            Exclusive first look!
          </Starburst>
        </div>
        <div className={styles.burstB}>
          <Starburst tone="ember" size={128} tilt={-12}>
            HD-2D RPG
          </Starburst>
        </div>
      </div>

      <div className={styles.news}>
        <Marquee label="Hot news" items={COVER_NEWS} />
      </div>
    </section>
  );
}
