import Image from "next/image";
import { ALSO_IN_THE_GARAGE, CHASSIS, HARDPOINTS } from "@/content/garage";
import { asset } from "@/lib/assets";
import styles from "./ScrapForgeGarage.module.css";

/**
 * Batch 8.2 The Scrap-Forge garage: a 90s buyer's-guide spread for the fortress buggies. Three chassis,
 * the hardpoint parts by slot, and the other machines in the garage. No stats on purpose: nothing is final.
 */
export function ScrapForgeGarage() {
  return (
    <div className={styles.garage}>
      <ul className={styles.chassis}>
        {CHASSIS.map((c) => {
          const a = asset(c.id);
          return (
            <li key={c.id} className={styles.car} data-chassis={c.id}>
              <Image
                src={a.src}
                alt={`${c.name} buggy, concept art`}
                width={a.width}
                height={a.height}
                sizes="(max-width: 900px) 90vw, 360px"
              />
              <h3 className={styles.name}>{c.name}</h3>
              <p className={styles.note}>{c.note}</p>
            </li>
          );
        })}
      </ul>

      <div className={styles.parts}>
        <h3 className={styles.sub}>Bolt-on hardpoints</h3>
        <p className={styles.small}>Every buggy has three slots: one up front, one on the roof, one at the back.</p>
        <div className={styles.slots}>
          {HARDPOINTS.map((s) => (
            <section key={s.slot} className={styles.slot} aria-label={`${s.slot} slot`}>
              <h4 className={styles.slotName}>{s.slot}</h4>
              <ul className={styles.partRow}>
                {s.parts.map((p) => {
                  const a = asset(p.id);
                  return (
                    <li key={p.id} className={styles.part}>
                      <Image src={a.src} alt="" width={a.width} height={a.height} sizes="120px" />
                      <span>{p.name}</span>
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </div>
      </div>

      <div className={styles.also}>
        <h3 className={styles.sub}>Also in the garage</h3>
        <ul className={styles.alsoRow}>
          {ALSO_IN_THE_GARAGE.map((c) => {
            const a = asset(c.id);
            return (
              <li key={c.id} className={styles.alsoItem}>
                <Image
                  src={a.src}
                  alt={`${c.name}, concept art`}
                  width={a.width}
                  height={a.height}
                  sizes="(max-width: 900px) 45vw, 240px"
                />
                <strong>{c.name}</strong>
                <span>{c.note}</span>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
