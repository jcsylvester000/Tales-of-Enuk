import styles from "./DangerMeter.module.css";

/** Batch 12 A five-pip danger meter for a destination (1 = bring a scarf, 5 = bring friends). */
export function DangerMeter({ level }: { level: number }) {
  return (
    <span className={styles.meter} role="img" aria-label={`Danger: ${level} of 5`} data-level={level}>
      {[1, 2, 3, 4, 5].map((n) => (
        <span key={n} className={styles.pip} data-on={n <= level || undefined} />
      ))}
    </span>
  );
}
