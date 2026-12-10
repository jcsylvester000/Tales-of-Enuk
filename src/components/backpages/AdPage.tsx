import Image from "next/image";
import type { Ad } from "@/content/ads";
import { asset } from "@/lib/assets";
import styles from "./AdPage.module.css";

/** N-11 A half-page in-world advertisement, clearly marked as such. */
export function AdPage({ ad }: { ad: Ad }) {
  const a = asset(ad.img);
  return (
    <aside className={styles.ad} data-tone={ad.tone} aria-label={`In-world advertisement: ${ad.shop}`}>
      <span className={styles.flag}>Advertisement</span>
      <div className={styles.art}>
        <Image src={a.src} alt="" width={a.width} height={a.height} sizes="240px" />
      </div>
      <div className={styles.copy}>
        <span className={styles.shop}>{ad.shop}</span>
        <p className={styles.headline}>{ad.headline}</p>
        <p className={styles.body}>{ad.body}</p>
        {ad.coupon && <p className={styles.coupon}>{ad.coupon}</p>}
        <p className={styles.where}>{ad.where}</p>
      </div>
      <span className={styles.fine}>An in-world ad from the land of Enuk. Not a real product.</span>
    </aside>
  );
}
