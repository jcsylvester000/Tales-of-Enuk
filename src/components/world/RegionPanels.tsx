import Image from "next/image";
import type { CSSProperties } from "react";
import { Parallax } from "@/components/fx/Parallax";
import { Particles } from "@/components/fx/Particles";
import { ElementChip, TagChip } from "@/components/game/ElementChip";
import { RINGS } from "@/content/regions";
import { asset } from "@/lib/assets";
import styles from "./RegionPanels.module.css";

/**
 * W-06 / AN-21 One panel per ring: a three-plate parallax scene from the game with the ring's weather,
 * then the ring's places as entries (crest or snapshot, kind, one-line hook).
 * Images are lazy (next/image default) and each panel skips rendering until it nears the viewport
 * (content-visibility), so nothing below the atlas costs anything on first paint.
 */
export function RegionPanels() {
  return (
    <div className={styles.panels}>
      {RINGS.map((ring, ri) => (
        <section
          key={ring.id}
          id={`ring-${ring.id}`}
          className={styles.panel}
          data-ring={ring.id}
          aria-labelledby={`ring-${ring.id}-h`}
        >
          <Parallax
            className={styles.scene}
            height="clamp(240px, 34vw, 420px)"
            layers={[
              { id: ring.scene[0], depth: 0.15, alt: `${ring.name}, painted backdrop` },
              { id: ring.scene[1], depth: 0.5 },
              { id: ring.scene[2], depth: 1 },
            ]}
          >
            <div className={styles.weather} aria-hidden>
              {ring.weather.map((k, i) => (
                <Particles key={k} kind={k} density={0.4 / ring.weather.length} seed={30 + ri * 5 + i} />
              ))}
            </div>
            <div className={styles.plate}>
              <span className={styles.ringNo}>Ring {ring.numeral}</span>
              <h2 id={`ring-${ring.id}-h`} className={styles.name}>
                {ring.name}
              </h2>
              <span className={styles.tagline}>{ring.tagline}</span>
            </div>
          </Parallax>

          <div className={`${styles.body} tex-paper`}>
            <div className={styles.intro}>
              <p className={styles.lede}>{ring.intro}</p>
              <div className={styles.chips}>
                <ElementChip element={ring.element} />
                <TagChip>{`Chapter ${ring.chapter}`}</TagChip>
                <TagChip>{`${ring.places.length} places`}</TagChip>
              </div>
            </div>
            <ul className={styles.places}>
              {ring.places.map((p, i) => {
                const img = asset(p.crest ?? p.photo!);
                return (
                  <li
                    key={p.id}
                    id={p.id}
                    className={styles.place}
                    style={{ "--tilt": `${i % 2 ? 1.2 : -1}deg` } as CSSProperties}
                  >
                    <span className={p.crest ? styles.crest : styles.snap}>
                      <Image
                        src={img.src}
                        alt={p.crest ? `Crest of ${p.name}` : `${p.name}, from the game's art`}
                        width={p.crest ? 120 : 200}
                        height={p.crest ? 120 : 112}
                        sizes={p.crest ? "120px" : "200px"}
                      />
                    </span>
                    <span className={styles.kind}>{p.kind}</span>
                    <h3 className={styles.placeName}>{p.name}</h3>
                    <p className={styles.hook}>{p.hook}</p>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      ))}
    </div>
  );
}
