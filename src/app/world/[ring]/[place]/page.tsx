import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageTurn } from "@/components/chrome/PageTurn";
import { Postcard } from "@/components/world/Postcard";
import { DangerMeter } from "@/components/world/DangerMeter";
import { DESTINATIONS, destinationFor, destinationHref, placeOf } from "@/content/destinations";
import { asset } from "@/lib/assets";
import styles from "../../places.module.css";

/** Batch 12 One travel page per place on the map: /world/<ring>/<place>. "What to expect when you get here." */
export function generateStaticParams() {
  return DESTINATIONS.map((d) => ({ ring: d.ring, place: d.place }));
}

function find(ring: string, place: string) {
  const d = destinationFor(place);
  return d && d.ring === ring ? d : undefined;
}

export async function generateMetadata({ params }: PageProps<"/world/[ring]/[place]">): Promise<Metadata> {
  const { ring, place } = await params;
  const d = find(ring, place);
  if (!d) return {};
  const { place: p } = placeOf(d);
  const pic = asset(d.postcard);
  return {
    title: `${p.name}: travel guide`,
    description: d.welcome,
    alternates: { canonical: destinationHref(d) },
    openGraph: { images: [{ url: pic.src, width: pic.width, height: pic.height, alt: d.postcardAlt }] },
  };
}

export default async function DestinationPage({ params }: PageProps<"/world/[ring]/[place]">) {
  const { ring: ringId, place: placeId } = await params;
  const d = find(ringId, placeId);
  if (!d) notFound();
  const { ring, place } = placeOf(d);
  const i = DESTINATIONS.indexOf(d);
  const prev = DESTINATIONS[(i - 1 + DESTINATIONS.length) % DESTINATIONS.length];
  const next = DESTINATIONS[(i + 1) % DESTINATIONS.length];
  const day = asset(d.postcard);
  const night = d.night && asset(d.night.id);

  return (
    <PageTurn>
      <article className={styles.dest} aria-labelledby="dest-h" data-testid="destination">
        <nav className={styles.crumbs} aria-label="You are here">
          <ol>
            <li>
              <Link href="/world/destinations">Destinations</Link>
            </li>
            <li>
              <Link href={`/world/${ring.id}`}>
                Ring {ring.numeral}: {ring.name}
              </Link>
            </li>
            <li aria-current="page">{place.name}</li>
          </ol>
        </nav>

        <Postcard
          name={place.name}
          captured={d.postcard.startsWith("game-")}
          stamp={`Ring ${ring.numeral} · ${place.kind}`}
          postmark={`Chapter ${ring.chapter}`}
          day={{ ...day, alt: d.postcardAlt }}
          night={night ? { ...night, alt: d.night!.alt } : undefined}
        />

        <div className={styles.grid}>
          <div className={styles.letter}>
            <p className={styles.kicker}>
              {place.kind} · Ring {ring.numeral}, {ring.tagline} · Chapter {ring.chapter}
            </p>
            <h2 id="dest-h" className={styles.h2}>
              {place.name}
            </h2>
            <p className={styles.welcome}>{d.welcome}</p>
            <p className={styles.sign}>Wish you were here! — the Slyderverse travel desk</p>
          </div>

          <aside className={styles.ticket} aria-labelledby="expect-h">
            <h3 id="expect-h" className={styles.ticketHead}>
              What to expect when you get here
            </h3>
            <ul className={styles.expect} data-testid="expect">
              {d.expect.map((e) => (
                <li key={e}>{e}</li>
              ))}
            </ul>
            <div className={styles.row}>
              <span className={styles.label}>Danger</span>
              <DangerMeter level={d.danger} />
            </div>
            <div className={styles.row}>
              <span className={styles.label}>Pack</span>
              <span>{d.pack}</span>
            </div>
            {d.more && (
              <Link href={d.more.href} className={styles.more}>
                {d.more.label} <span aria-hidden>→</span>
              </Link>
            )}
          </aside>
        </div>

        {d.shots.length > 0 && (
          <section className={styles.sights} aria-labelledby="sights-h">
            <h3 id="sights-h" className={styles.h3}>
              Sights around {place.name}
            </h3>
            <ul className={styles.shots} data-testid="shots">
              {d.shots.map((s, n) => {
                const a = asset(s.id);
                return (
                  <li key={s.id} style={{ "--tilt": `${n % 2 ? 0.8 : -0.8}deg` } as CSSProperties}>
                    <figure className={styles.shot}>
                      <span className={styles.tag}>{s.kind}</span>
                      <Image
                        src={a.src}
                        alt={s.alt}
                        width={a.width}
                        height={a.height}
                        sizes="(max-width: 700px) 92vw, (max-width: 1200px) 46vw, 560px"
                      />
                      <figcaption>
                        <strong>{s.title}.</strong> {s.caption}
                      </figcaption>
                    </figure>
                  </li>
                );
              })}
            </ul>
          </section>
        )}

        {d.game && (
          <section className={styles.sights} aria-labelledby="game-h">
            <h3 id="game-h" className={styles.h3}>
              {place.name} in the game, right now
            </h3>
            <ul className={`${styles.shots} ${styles.two}`} data-testid="game-shots">
              {d.game.map((s, n) => {
                const a = asset(s.id);
                return (
                  <li key={s.id} style={{ "--tilt": `${n % 2 ? -0.6 : 0.6}deg` } as CSSProperties}>
                    <figure className={styles.shot}>
                      <span className={styles.tag}>From the game</span>
                      <Image
                        src={a.src}
                        alt={s.alt}
                        width={a.width}
                        height={a.height}
                        sizes="(max-width: 700px) 92vw, (max-width: 1200px) 46vw, 560px"
                      />
                      <figcaption>{s.caption}</figcaption>
                    </figure>
                  </li>
                );
              })}
            </ul>
            <p className={styles.wip}>Work in progress: the finished game will look different.</p>
          </section>
        )}

        <nav className={styles.trip} aria-label="More destinations">
          <Link href={destinationHref(prev)} className={styles.tripLink} rel="prev">
            <span aria-hidden>←</span> {placeOf(prev).place.name}
          </Link>
          <Link href={`/world/${ring.id}#${place.id}`} className={styles.tripHome}>
            Back to {ring.name}
          </Link>
          <Link href={destinationHref(next)} className={styles.tripLink} rel="next">
            {placeOf(next).place.name} <span aria-hidden>→</span>
          </Link>
        </nav>
      </article>
    </PageTurn>
  );
}
