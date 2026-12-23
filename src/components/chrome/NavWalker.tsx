import { PixelSprite } from "@/components/fx/PixelSprite";
import styles from "./NavWalker.module.css";

/**
 * K-02 / AN-03: pixel Malakor walks the nav rail, stops at each end to look at you, then walks back.
 * Batch 15: the canon sprite (DEC-156) with its own left- and right-facing walks (no mirroring).
 * Batch 18: Lyra walks a few steps behind him.
 * Pure CSS: the track is a size container, so the walk distance is 100cqw; three sprite layers take turns.
 * Hidden on narrow screens and under reduced motion.
 */
export function NavWalker() {
  return (
    <div className={styles.track} aria-hidden>
      <div className={styles.walker}>
        <PixelSprite id="malakor-cn-nav" row={0} scale={1} fps={11} className={styles.right} />
        <PixelSprite id="malakor-cn-nav" row={2} scale={1} fps={6} className={styles.idle} />
        <PixelSprite id="malakor-cn-nav" row={1} scale={1} fps={11} className={styles.left} />
      </div>
      <div className={`${styles.walker} ${styles.friend}`}>
        <PixelSprite id="lyra-cn-nav" row={0} scale={1} fps={11} className={styles.right} />
        <PixelSprite id="lyra-cn-nav" row={2} scale={1} fps={6} className={styles.idle} />
        <PixelSprite id="lyra-cn-nav" row={1} scale={1} fps={11} className={styles.left} />
      </div>
    </div>
  );
}
