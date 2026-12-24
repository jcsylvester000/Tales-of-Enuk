import Image from "next/image";
import { asset } from "@/lib/assets";
import { Masthead } from "@/components/magazine/Masthead";
import { CoverLine } from "@/components/magazine/CoverLine";
import { Marquee } from "@/components/magazine/Marquee";
import { Particles } from "@/components/fx/Particles";
import { Button } from "@/components/ui/Button";
import { COVER_LINES, COVER_NEWS } from "@/content/cover";
import { IssueBox } from "./IssueBox";
import styles from "./Cover.module.css";

/**
 * The magazine cover. Batch 20, Issue #02: the Christmas picture is the cover. It carries its own logo, greeting and
 * all seven faces, so nothing is printed over them: the masthead sits above it, the buttons on the snow at its foot
 * and the cover lines on a gift-wrap band below. The load sequence still waits for the title gate and the film.
 */
export function Cover() {
  const art = asset("xmas-cover");
  return (
    <section className={styles.cover} aria-label="Cover: Slyderverse Monthly, Issue #02, Christmas Edition">
      <div className={styles.front}>
        <div className={styles.top}>
          <div className={styles.mast}>
            <Masthead />
          </div>
          <IssueBox />
        </div>
        <div className={styles.picture}>
          <Image
            src={art.src}
            alt="ENUK – Tales of Luna. Merry Christmas, from all of us to all of you: the seven heroes in scarves, Santa hats and holly, with presents and a lit tree in a snowy village at night."
            fill
            priority
            quality={75}
            sizes="100vw"
            className={styles.art}
          />
          <div className={styles.snow} aria-hidden>
            <Particles kind="snow" density={0.6} seed={25} />
          </div>
          <div className={styles.ctas}>
            <Button href="/subscribe" transitionTypes={["page-forward"]}>
              Wishlist
            </Button>
            <Button href="/arcade" variant="pixel" transitionTypes={["page-forward"]}>
              Play free games
            </Button>
          </div>
        </div>
      </div>

      <ul className={styles.lines}>
        {COVER_LINES.map((l, i) => (
          <li key={l.href}>
            <CoverLine {...l} delay={1200 + i * 120} />
          </li>
        ))}
      </ul>

      <div className={styles.news}>
        <Marquee label="Hot news" items={COVER_NEWS} />
      </div>
    </section>
  );
}
