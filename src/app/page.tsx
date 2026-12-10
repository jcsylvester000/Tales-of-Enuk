import Image from "next/image";
import Link from "next/link";
import { asset } from "@/lib/assets";
import { PixelSprite } from "@/components/fx/PixelSprite";
import { PageTurn } from "@/components/chrome/PageTurn";
import styles from "./page.module.css";

/*
 * Batch 1 placeholder. The real title gate and cover arrive in Batch 3 (tasks G-01 to G-08).
 */
export default function Home() {
  const bg = asset("wp06-neo-luxor-at-dusk");
  const logo = asset("logo");
  return (
    <PageTurn>
      <main id="main" className={`${styles.stage} tex-scanlines`}>
        <Image src={bg.src} alt="" fill priority sizes="100vw" className={styles.bg} />
        <div className={styles.scrim} />
        <div className={styles.content}>
          <Image
            src={logo.src}
            alt="ENUK – Tales of Luna"
            width={logo.width}
            height={logo.height}
            priority
            className={styles.logo}
          />
          <p className={styles.issue}>Methrill Monthly · Issue #01 · Now printing</p>
          <PixelSprite id="malakor-px-walk" row={2} scale={2} fps={8} label="Malakor walking" />
          <Link href="/dev/kit" className={styles.cta}>
            Open the design kit
          </Link>
        </div>
      </main>
    </PageTurn>
  );
}
