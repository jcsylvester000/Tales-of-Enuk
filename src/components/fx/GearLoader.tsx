import Image from "next/image";
import { asset } from "@/lib/assets";
import styles from "./GearLoader.module.css";

/**
 * K-17 / AN-32 "NOW LOADING..." with the gear-and-crescent turning. It stays invisible for the
 * first 300 ms (CSS delay), so fast navigations never flash it.
 */
export function GearLoader({ label = "Now loading" }: { label?: string }) {
  const mark = asset("mark");
  return (
    <div className={styles.loader} role="status" aria-live="polite">
      <Image
        src={mark.src}
        alt=""
        width={96}
        height={Math.round((96 * mark.height) / mark.width)}
        className={styles.gear}
      />
      <p className={styles.text}>
        {label.toUpperCase()}
        <span className={styles.dots} aria-hidden>
          ...
        </span>
      </p>
    </div>
  );
}
