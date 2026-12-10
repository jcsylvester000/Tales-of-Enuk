"use client";

import Image from "next/image";
import { asset } from "@/lib/assets";
import { useInView } from "@/lib/useInView";
import styles from "./Footer.module.css";

/** AN-36 A Vanguard dune buggy drives across the back cover, kicking up pixel dust, when it scrolls into view. */
export function FooterBuggy() {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.1 });
  const b = asset("buggy-standard-vanguard");
  return (
    <div ref={ref} className={`${styles.road} ${inView ? styles.driving : ""}`} aria-hidden>
      <div className={styles.buggy}>
        <Image src={b.src} alt="" width={180} height={Math.round((180 * b.height) / b.width)} data-no16 />
        <span className={styles.dust}>
          <i />
          <i />
          <i />
        </span>
      </div>
    </div>
  );
}
