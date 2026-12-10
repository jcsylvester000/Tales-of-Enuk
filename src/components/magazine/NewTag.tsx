import styles from "./magazine.module.css";

/** N-05 / AN-47 Blinking "NEW!" tag. Blinks at most twice a second; steady under reduced motion. */
export function NewTag({ children = "NEW!" }: { children?: string }) {
  return <span className={styles.newTag}>{children}</span>;
}
