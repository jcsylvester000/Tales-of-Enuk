import styles from "./DangerMeter.module.css";

/**
 * Batch 12 A five-pip danger meter for a destination (1 = bring a scarf, 5 = bring friends).
 * Batch 14: `label` names what it measures (the siege foes use "Threat").
 */
export function DangerMeter({ level, label = "Danger" }: { level: number; label?: string }) {
  return (
    <span className={styles.meter} role="img" aria-label={`${label}: ${level} of 5`} data-level={level}>
      {[1, 2, 3, 4, 5].map((n) => (
        <span key={n} className={styles.pip} data-on={n <= level || undefined} />
      ))}
    </span>
  );
}
