import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import styles from "./magazine.module.css";

/**
 * K-11 / AN-08 Starburst badge ("EXCLUSIVE FIRST LOOK!"). Spins slowly and pulses; pops on hover.
 * Give it `href` to make it a link to the feature it names.
 */
export function Starburst({
  children,
  href,
  size = 170,
  tone = "gold",
  tilt = 10,
  className,
  style,
}: {
  children: ReactNode;
  href?: string;
  size?: number;
  tone?: "gold" | "ember" | "glow";
  tilt?: number;
  className?: string;
  style?: CSSProperties;
}) {
  const cls = [styles.burst, styles[`burst_${tone}`], className].filter(Boolean).join(" ");
  const st = { "--size": `${size}px`, "--tilt": `${tilt}deg`, ...style } as CSSProperties;
  const inner = (
    <>
      <span className={`${styles.burstShape} clip-starburst`} aria-hidden />
      <span className={styles.burstText}>{children}</span>
    </>
  );
  return href ? (
    <Link href={href} className={cls} style={st} transitionTypes={["page-forward"]}>
      {inner}
    </Link>
  ) : (
    <span className={cls} style={st}>
      {inner}
    </span>
  );
}
