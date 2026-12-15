import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { Parallax } from "@/components/fx/Parallax";
import { Particles } from "@/components/fx/Particles";
import { ElementChip, TagChip } from "@/components/game/ElementChip";
import { RINGS, type RingId } from "@/content/regions";
import { asset } from "@/lib/assets";
import styles from "./RegionPanels.module.css";

/**
 * W-06 / AN-21 One panel per ring: a three-plate parallax scene from the game with the ring's weather,
 * then the ring's places as entries (crest or snapshot, kind, one-line hook), and a bounty board of
 * wanted posters where the ring has one (Heartlands: The Hunt), and a row of townsfolk where the ring
 * has them (Meridian: Neo-Luxor, Batch 8.2).
 * Images are lazy (next/image default) and each panel skips rendering until it nears the viewport
 * (content-visibility), so nothing below the atlas costs anything on first paint.
 */
export function RegionPanels({ only }: { only?: RingId } = {}) {
  return (
    <div className={styles.panels}>
      {RINGS.map((ring, ri) => ({ ring, ri }))
        .filter(({ ring }) => !only || ring.id === only)
        .map(({ ring, ri }) => (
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
              priority={!!only} // on a ring's own page the scene is the first thing seen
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
                      <Link href={`/world/${ring.id}/${p.id}`} className={styles.visit}>
                        What to expect<span className="sr-only"> at {p.name}</span> →
                      </Link>
                    </li>
                  );
                })}
              </ul>
              {ring.locals && (
                <section className={styles.locals} aria-labelledby={`locals-${ring.id}`}>
                  <h3 id={`locals-${ring.id}`} className={styles.localsHead}>
                    Who&apos;s who in Neo-Luxor <span>Townsfolk · concept portraits</span>
                  </h3>
                  <ul className={styles.localRow}>
                    {ring.locals.map((l) => {
                      const a = asset(l.id);
                      return (
                        <li key={l.id} className={styles.local} data-local={l.id}>
                          <Image
                            src={a.src}
                            alt={`Portrait of ${l.name}`}
                            width={a.width}
                            height={a.height}
                            sizes="140px"
                          />
                          <strong>{l.name}</strong>
                          <span className={styles.localTitle}>{l.title}</span>
                          <q>{l.line}</q>
                        </li>
                      );
                    })}
                  </ul>
                </section>
              )}
              {ring.townsfolk && (
                <section className={styles.locals} aria-labelledby={`folk-${ring.id}`}>
                  <h3 id={`folk-${ring.id}`} className={styles.localsHead}>
                    Around the Meridian <span>Townsfolk · concept portraits</span>
                  </h3>
                  {ring.townsfolk.map((t) => (
                    <div key={t.town} className={styles.folkTown}>
                      <h4 className={styles.folkHead}>{t.town}</h4>
                      <ul className={styles.localRow}>
                        {t.people.map((l) => {
                          const a = asset(l.id);
                          return (
                            <li key={l.id} className={styles.local} data-local={l.id}>
                              <Image
                                src={a.src}
                                alt={`Portrait of ${l.name}`}
                                width={a.width}
                                height={a.height}
                                sizes="140px"
                              />
                              <strong>{l.name}</strong>
                              <span className={styles.localTitle}>{l.title}</span>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  ))}
                </section>
              )}
              {ring.bounties && (
                <section className={styles.bounties} aria-labelledby={`bounty-${ring.id}`}>
                  <h3 id={`bounty-${ring.id}`} className={styles.bountyHead}>
                    Bounty board <span>The Hunt · Chapter {ring.chapter}</span>
                  </h3>
                  <ul className={styles.bountyRow}>
                    {ring.bounties.map((b, i) => {
                      const a = asset(b.id);
                      return (
                        <li
                          key={b.id}
                          className={styles.bounty}
                          style={{ "--tilt": `${[-3, 2, -1, 3, -2, 1, -3][i % 7]}deg` } as CSSProperties}
                        >
                          <Image src={a.src} alt={b.alt} width={a.width} height={a.height} sizes="120px" />
                        </li>
                      );
                    })}
                  </ul>
                </section>
              )}
            </div>
          </section>
        ))}
    </div>
  );
}
