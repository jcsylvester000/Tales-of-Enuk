import styles from "./CrtOverlay.module.css";

/**
 * K-14 Site-wide CRT overlay: scanlines, a curved-glass vignette and a faint flicker.
 * Shown only when <html data-crt="on"> (CSS decides, so toggling never re-renders React).
 * Never takes pointer events; the flicker stops under reduced motion.
 */
export function CrtOverlay() {
  return <div className={styles.crt} aria-hidden />;
}
