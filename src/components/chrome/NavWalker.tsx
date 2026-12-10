import { PixelSprite } from "@/components/fx/PixelSprite";
import styles from "./NavWalker.module.css";

/**
 * K-02 / AN-03: pixel Malakor walks the nav rail and turns at each end.
 * Pure CSS: the track is a size container, so the walk distance is 100cqw.
 * Hidden on narrow screens and under reduced motion.
 */
export function NavWalker() {
  return (
    <div className={styles.track} aria-hidden>
      <div className={styles.walker}>
        <PixelSprite id="malakor-px-walk" row={2} scale={1} fps={8} />
      </div>
    </div>
  );
}
