import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import { PageTurn } from "@/components/chrome/PageTurn";
import { Spread } from "@/components/magazine/Spread";
import { PowerTip } from "@/components/magazine/PowerTip";
import { Sticker } from "@/components/magazine/Sticker";
import { DialogFrame } from "@/components/game/DialogFrame";
import { ElementChip, TagChip } from "@/components/game/ElementChip";
import { StatBar } from "@/components/game/StatBar";
import { ArtsReel } from "@/components/game/ArtsReel";
import { Playground } from "@/components/heroes/Playground";
import { TechClips } from "@/components/heroes/TechClips";
import { MALAKOR_TECHS, type TechClip } from "@/content/techclips";
import { Particles } from "@/components/fx/Particles";
import { DOUBLE_TECHS, HEROES, STAT_KEYS, TRIPLE_COUNTS, gradeFor, heroBySlug, type HeroSlug } from "@/content/heroes";
import { asset } from "@/lib/assets";
import styles from "./hero.module.css";

/** The four pixel views from the canon character sheet (DEC-138; owner 2026-12-15: the sheets are canon). */
const VIEWS = [
  { id: "front", label: "Front" },
  { id: "side", label: "Side" },
  { id: "back", label: "Back" },
  { id: "walk", label: "Walk" },
];

/** All seven pages are built at compile time; any other slug is a 404 (Cache Components forbids dynamicParams). */
export function generateStaticParams() {
  return HEROES.map((h) => ({ slug: h.slug }));
}

export async function generateMetadata({ params }: PageProps<"/heroes/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const hero = heroBySlug(slug);
  if (!hero) return {};
  return {
    title: `${hero.name}, ${hero.title}`,
    description: `${hero.name}: ${hero.role}. ${hero.bio}`,
    alternates: { canonical: `/heroes/${hero.slug}` },
    openGraph: {
      images: [{ url: `/assets/og/${hero.slug}.jpg`, width: 1200, height: 630, alt: `${hero.name}, ${hero.title}` }],
    },
  };
}

/** Batch 15: canon battle reels (scripts/canon-moves.py) that replace a hero's older Signature Art reel. */
const CANON_REEL: Record<string, string> = { malakor: "malakor-canon-vagris-slash" };

/** Batch 17: heroes whose Single Techs have been filmed in the game. */
const TECH_CLIPS: Record<string, TechClip[]> = { malakor: MALAKOR_TECHS };

/** Batch 20: what each hero is doing in the two anime poses (alt text). */
const ANIME_POSE: Record<HeroSlug, [string, string]> = {
  malakor: ["head down, sword at his side, scarf flying", "raising his glowing gauntlet"],
  lyra: ["looking back over her shoulder with her staff", "thrusting her staff forward as it flares"],
  vesper: ["holding a violet flame in her palm", "arms spread, ringed by violet fire"],
  kaelen: ["braced behind his great shield", "swinging a huge stone hammer"],
  bardock: ["resting on his fists with a bird on his head", "throwing a giant punch"],
  cera: ["kneeling with her cannon, grinning through her goggles", "firing her cannon straight at us"],
  syd: ["a burning, frozen broadsword over his shoulder", "driving the sword down in a leap"],
};

export default async function HeroPage({ params }: PageProps<"/heroes/[slug]">) {
  const { slug } = await params;
  const hero = heroBySlug(slug);
  if (!hero) notFound();

  const i = HEROES.findIndex((h) => h.slug === hero.slug);
  const prev = HEROES[(i - 1 + HEROES.length) % HEROES.length];
  const next = HEROES[(i + 1) % HEROES.length];
  const full = asset(`${hero.slug}-full`);
  const doubles = DOUBLE_TECHS.filter((t) => t.heroes.includes(hero.slug));
  const reel = asset(`${hero.slug}-reel`);
  // Batch 15: heroes whose canon battle animation exists (DEC-156) show it in place of the older reel.
  const canonReel = CANON_REEL[hero.slug];

  return (
    <PageTurn>
      <main id="main" className={styles.page} style={{ "--hero": `var(${hero.colourVar})` } as CSSProperties}>
        {/* ---------- Splash ---------- */}
        <section className={`${styles.splash} tex-halftone`} aria-labelledby="hero-name">
          <div className={styles.art}>
            <span className={styles.glow} aria-hidden />
            <Image
              src={full.src}
              alt={`${hero.name}, ${hero.title}`}
              width={full.width}
              height={full.height}
              priority
              sizes="(max-width: 900px) 80vw, 560px"
              className={styles.full}
            />
            <div className={styles.particles} aria-hidden>
              <Particles
                kind={
                  hero.elements[0] === "fire"
                    ? "embers"
                    : hero.elements[0] === "earth"
                      ? "leaves"
                      : hero.elements[0] === "ice"
                        ? "snow"
                        : "sparkles"
                }
                density={0.35}
                seed={i + 3}
              />
            </div>
          </div>
          <div className={styles.file}>
            <p className={styles.kicker}>
              Hero file {String(i + 1).padStart(2, "0")} / 07 · Page {12 + i * 2}
            </p>
            <h1 id="hero-name" className={styles.name}>
              {hero.name}
            </h1>
            <p className={styles.title}>{hero.title}</p>
            <div className={styles.chips}>
              {hero.elements.map((e) => (
                <ElementChip key={e} element={e} />
              ))}
              <TagChip>{hero.race}</TagChip>
            </div>
            <DialogFrame label="STATUS" className={styles.status}>
              <p className={styles.role}>{hero.role}</p>
              {STAT_KEYS.map((s) => (
                <StatBar key={s.key} label={s.label} grade={gradeFor(hero.slug, s.key)} colourVar={s.colourVar} />
              ))}
              <p className={styles.gradeNote}>Grades compare the seven heroes at the same level.</p>
            </DialogFrame>
            <p className={styles.joins}>Joins the party in {hero.joins}</p>
            <div className={styles.quote}>
              <Sticker tone="parchment" tilt={-3}>
                &ldquo;{hero.quote}&rdquo;
              </Sticker>
            </div>
          </div>
        </section>

        {/* ---------- Spread: who + arts ---------- */}
        <Spread
          label={`${hero.name}: profile and signature Arts`}
          left={
            <div className={styles.left}>
              <h2 className={`${styles.h2} ink-bleed`}>Who is {hero.name}?</h2>
              <p className={styles.bio}>{hero.bio}</p>
              <figure className={styles.modelSheet} data-testid="model-sheet">
                <ul className={styles.views}>
                  {VIEWS.map((v) => {
                    const a = asset(`ms-${hero.slug}-${v.id}`);
                    return (
                      <li key={v.id}>
                        <Image
                          src={a.src}
                          alt={`${hero.name}, pixel sprite, ${v.label.toLowerCase()} view`}
                          width={a.width}
                          height={a.height}
                          sizes="90px"
                          unoptimized
                        />
                        <span>{v.label}</span>
                      </li>
                    );
                  })}
                </ul>
                <figcaption className={styles.spriteNote}>
                  Official model sheet: this is how {hero.name} looks in towns, on the map and in battle.
                </figcaption>
              </figure>
              <PowerTip>{hero.tip}</PowerTip>
            </div>
          }
          right={
            <div className={styles.right}>
              <h2 className={`${styles.h2} ink-bleed`}>Signature Arts</h2>
              <ArtsReel
                id={canonReel ?? `${hero.slug}-reel`}
                label={reel.title ?? "Signature Art"}
                fps={canonReel ? undefined : 12}
              />
              <ul className={styles.arts}>
                {hero.arts.map((a) => (
                  <li key={a.name}>
                    <b>{a.name}</b>
                    <span>{a.effect}</span>
                  </li>
                ))}
              </ul>
            </div>
          }
        />

        {/* ---------- Batch 20: poses from the anime opening ---------- */}
        <section className={styles.anime} aria-labelledby="anime-h" data-testid="anime-poses">
          <h2 id="anime-h" className={styles.h2Night}>
            {hero.name} in the anime opening
          </h2>
          <ul>
            {[1, 2].map((n) => {
              const a = asset(`anime-${hero.slug}-${n}`);
              return (
                <li key={n} data-pose={n}>
                  <Image
                    src={a.src}
                    alt={`Anime art of ${hero.name}, ${ANIME_POSE[hero.slug][n - 1]}`}
                    width={a.width}
                    height={a.height}
                    sizes="(max-width: 700px) 90vw, 560px"
                  />
                </li>
              );
            })}
          </ul>
          <Link href="/media/footage">Watch the anime opening</Link>
        </section>

        {/* ---------- Batch 15: canon animation (Malakor first; the other heroes follow as their sheets land) ---------- */}
        {(hero.slug === "malakor" || hero.slug === "lyra") && (
          <section className={styles.motion} aria-labelledby="motion-h" data-testid="motion">
            <h2 id="motion-h" className={`${styles.h2} ink-bleed`}>
              Take {hero.name} for a walk
            </h2>
            <p className={styles.motionLede}>
              This is the new {hero.name}, straight from the game: walking, running and jumping in all eight directions,
              with the same keys you&apos;ll use on the World Map. {hero.slug === "lyra" ? "Malakor" : "Lyra"} tags
              along. Can you find all six moon shards?
            </p>
            <div className={hero.slug === "malakor" ? styles.motionGrid : undefined}>
              <Playground hero={hero.slug} />
              {hero.slug === "malakor" && (
                <div className={styles.motionSide}>
                  <h3 className={styles.motionH3}>Basic attack</h3>
                  <ArtsReel id="malakor-canon-regular-attack" label="Basic attack" />
                  <p className={styles.motionNote}>
                    Click to play. His Signature Art above is the new Vagris Slash: charge, leap, cleave.
                  </p>
                </div>
              )}
            </div>
            <p className={styles.motionNote}>Work in progress: the finished game may look different.</p>
          </section>
        )}

        {/* ---------- Batch 17: Single Techs filmed in the game ---------- */}
        {TECH_CLIPS[hero.slug] && (
          <section className={styles.techs} aria-labelledby="single-techs-h" data-testid="single-techs">
            <h2 id="single-techs-h" className={styles.h2Night}>
              Single Techs, in the game
            </h2>
            <p className={styles.techsLede}>
              Every one of {hero.name}&apos;s new Single Tech animations, filmed in the battle test room. Press play on
              any of them. The diamonds show the Gauge each one costs. Work in progress: the finished game will look
              different.
            </p>
            <TechClips hero={hero.slug} techs={TECH_CLIPS[hero.slug]} />
          </section>
        )}

        {/* ---------- Team-ups ---------- */}
        <section className={styles.techs} aria-labelledby="techs-heading">
          <h2 id="techs-heading" className={styles.h2Night}>
            Teams up with
          </h2>
          <ul className={styles.techList}>
            {doubles.map((t) => {
              const partner = heroBySlug(t.heroes.find((h) => h !== hero.slug)!)!;
              const p = asset(`${partner.slug}-portrait`);
              return (
                <li key={t.name}>
                  <DialogFrame label="DOUBLE TECH" className={styles.tech}>
                    <Link
                      href={`/heroes/${partner.slug}`}
                      className={styles.partner}
                      transitionTypes={["page-forward"]}
                    >
                      <Image src={p.src} alt="" width={64} height={64} className={styles.partnerImg} />
                      <span>with {partner.name}</span>
                    </Link>
                    <p className={styles.techName}>{t.name}</p>
                    <p className={styles.techEffect}>{t.effect}</p>
                  </DialogFrame>
                </li>
              );
            })}
            {Array.from({ length: TRIPLE_COUNTS[hero.slug] }, (_, k) => (
              <li key={`triple-${k}`}>
                <DialogFrame label="TRIPLE TECH" className={`${styles.tech} ${styles.locked}`}>
                  <p className={styles.techName}>? ? ?</p>
                  <p className={styles.techEffect}>Three heroes, one move. Find the right party to reveal it.</p>
                </DialogFrame>
              </li>
            ))}
          </ul>
        </section>

        {/* ---------- Prev / next ---------- */}
        <nav className={styles.pager} aria-label="Other heroes">
          <Link href={`/heroes/${prev.slug}`} className={styles.pagerLink} transitionTypes={["page-back"]}>
            <span className={styles.pagerDir}>◀ Previous</span>
            <span className={styles.pagerName}>{prev.name}</span>
          </Link>
          <Link href={`/heroes#${hero.slug}`} className={styles.pagerAll} transitionTypes={["page-back"]}>
            All seven heroes
          </Link>
          <Link
            href={`/heroes/${next.slug}`}
            className={`${styles.pagerLink} ${styles.pagerNext}`}
            transitionTypes={["page-forward"]}
          >
            <span className={styles.pagerDir}>Next ▶</span>
            <span className={styles.pagerName}>{next.name}</span>
          </Link>
        </nav>
      </main>
    </PageTurn>
  );
}
