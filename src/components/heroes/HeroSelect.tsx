"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import { HEROES, STAT_KEYS, gradeFor, type Hero } from "@/content/heroes";
import { asset } from "@/lib/assets";
import { useSettings } from "@/lib/settings";
import { playBlip, playConfirm } from "@/lib/sound";
import { DialogFrame } from "@/components/game/DialogFrame";
import { ElementChip, TagChip } from "@/components/game/ElementChip";
import { StatBar } from "@/components/game/StatBar";
import { Typewriter } from "@/components/game/Typewriter";
import { PixelSprite } from "@/components/fx/PixelSprite";
import styles from "./HeroSelect.module.css";

/**
 * H-02…H-05, H-07: the character-select screen.
 * - Tiles are a listbox with a roving focus: arrow keys move (2-column grid), Home/End jump,
 *   Enter opens the hero's page, B flips the card. Mouse, touch and swipe work too.
 * - All seven full-body paintings are stacked and preloaded; the selected one slides in behind a
 *   light-sweep wipe (AN-12) inside two counter-rotating rings tinted with the hero's element.
 * - The hero file types its bio out (AN-14) and fills stat bars in 8-bit steps (AN-13).
 * - The selection is mirrored to the URL hash (#lyra) so a hero can be linked directly.
 */
export function HeroSelect() {
  const router = useRouter();
  const { settings } = useSettings();
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const tileRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const swipe = useRef<number | null>(null);
  const hero = HEROES[index];

  // Read #slug on arrival.
  useEffect(() => {
    const slug = window.location.hash.slice(1);
    const i = HEROES.findIndex((h) => h.slug === slug);
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (i >= 0) setIndex(i);
  }, []);

  const select = useCallback(
    (i: number, focus = false) => {
      const next = (i + HEROES.length) % HEROES.length;
      setIndex(next);
      setFlipped(false);
      if (settings.sound) playBlip();
      history.replaceState(null, "", `#${HEROES[next].slug}`);
      if (focus) tileRefs.current[next]?.focus();
    },
    [settings.sound],
  );

  const open = (h: Hero) => {
    if (settings.sound) playConfirm();
    router.push(`/heroes/${h.slug}`, { transitionTypes: ["page-forward"] });
  };

  const onTileKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const moves: Record<string, number> = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: 2, ArrowUp: -2 };
    if (e.key in moves) {
      e.preventDefault();
      select(i + moves[e.key], true);
    } else if (e.key === "Home") {
      e.preventDefault();
      select(0, true);
    } else if (e.key === "End") {
      e.preventDefault();
      select(HEROES.length - 1, true);
    } else if (e.key === "Enter") {
      e.preventDefault();
      open(HEROES[i]);
    } else if (e.key.toLowerCase() === "b") {
      e.preventDefault();
      setFlipped((f) => !f);
    }
  };

  const onPointerDown = (e: PointerEvent) => {
    swipe.current = e.clientX;
  };
  const onPointerUp = (e: PointerEvent) => {
    if (swipe.current === null) return;
    const dx = e.clientX - swipe.current;
    swipe.current = null;
    if (Math.abs(dx) > 50) select(index + (dx < 0 ? 1 : -1));
  };

  const fileNo = String(index + 1).padStart(2, "0");

  return (
    <section
      className={`${styles.select} tex-halftone`}
      aria-labelledby="meet-heading"
      style={{ "--hero": `var(${hero.colourVar})` } as CSSProperties}
    >
      <div className={styles.intro}>
        <p className={styles.kicker}>Page 12</p>
        <h1 id="meet-heading" className={styles.title}>
          Meet the Seven
        </h1>
        <p className={styles.lede}>Seven strangers, one failing world. Pick a hero to read their file.</p>
      </div>

      <div className={styles.tiles} role="listbox" aria-label="Heroes" aria-orientation="horizontal">
        {HEROES.map((h, i) => {
          const p = asset(`${h.slug}-portrait`);
          const on = i === index;
          return (
            <button
              key={h.slug}
              ref={(el) => {
                tileRefs.current[i] = el;
              }}
              type="button"
              role="option"
              aria-selected={on}
              tabIndex={on ? 0 : -1}
              className={`${styles.tile} ${on ? styles.tileOn : ""}`}
              onClick={() => select(i)}
              onDoubleClick={() => open(h)}
              onKeyDown={(e) => onTileKey(e, i)}
            >
              <Image src={p.src} alt="" width={p.width} height={p.height} sizes="130px" className={styles.tileImg} />
              <span className={styles.tileName}>{h.name}</span>
            </button>
          );
        })}
      </div>

      <div className={styles.stage} onPointerDown={onPointerDown} onPointerUp={onPointerUp}>
        <span className={styles.ringA} aria-hidden />
        <span className={styles.ringB} aria-hidden />
        {HEROES.map((h, i) => {
          const f = asset(`${h.slug}-full`);
          return (
            <Image
              key={h.slug}
              src={f.src}
              alt={i === index ? `${h.name}, ${h.title}` : ""}
              aria-hidden={i !== index}
              width={f.width}
              height={f.height}
              sizes="(max-width: 900px) 70vw, 520px"
              priority={i === 0}
              className={`${styles.full} ${i === index ? styles.fullOn : ""}`}
            />
          );
        })}
        <span className={styles.sweep} key={`sweep-${hero.slug}`} aria-hidden />
        <span className={styles.sprite} key={`sprite-${hero.slug}`}>
          <PixelSprite id={`${hero.slug}-px-idle`} scale={2} fps={8} label={`${hero.name}, pixel sprite`} />
        </span>
      </div>

      <div className={`${styles.card} ${flipped ? styles.cardFlipped : ""}`}>
        <div className={styles.cardInner}>
          <DialogFrame label={`HERO FILE ${fileNo} / 07`} className={styles.face}>
            <div aria-hidden={flipped} className={styles.faceBody}>
              <h2 className={styles.name}>{hero.name}</h2>
              <p className={styles.heroTitle}>{hero.title}</p>
              <div className={styles.chips}>
                {hero.elements.map((e) => (
                  <ElementChip key={e} element={e} />
                ))}
                <TagChip>{hero.race}</TagChip>
              </div>
              <p className={styles.role}>{hero.role}</p>
              <div className={styles.stats} key={`stats-${hero.slug}`}>
                {STAT_KEYS.map((s) => (
                  <StatBar key={s.key} label={s.label} grade={gradeFor(hero.slug, s.key)} colourVar={s.colourVar} />
                ))}
              </div>
              <p className={styles.joins}>Joins in {hero.joins}</p>
              <Typewriter key={`bio-${hero.slug}`} text={hero.bio} className={styles.bio} />
              <p className={styles.quote}>&ldquo;{hero.quote}&rdquo;</p>
            </div>
          </DialogFrame>
          <DialogFrame label="SIGNATURE ARTS" className={styles.back}>
            <div aria-hidden={!flipped} className={styles.backBody}>
              <PixelSprite id={`${hero.slug}-px-idle`} scale={3} fps={8} />
              <ul className={styles.arts}>
                {hero.arts.slice(0, 4).map((a) => (
                  <li key={a.name}>
                    <b>{a.name}</b> {a.effect}
                  </li>
                ))}
              </ul>
              <Link
                href={`/heroes/${hero.slug}`}
                className={styles.more}
                transitionTypes={["page-forward"]}
                tabIndex={flipped ? 0 : -1}
              >
                Read {hero.name}&apos;s full file
              </Link>
            </div>
          </DialogFrame>
        </div>
        <div className={styles.cardActions}>
          <button type="button" className={styles.flip} onClick={() => setFlipped((f) => !f)} aria-pressed={flipped}>
            {flipped ? "Show the file" : "Flip card"}
          </button>
          <Link href={`/heroes/${hero.slug}`} className={styles.open} transitionTypes={["page-forward"]}>
            Full file
          </Link>
        </div>
      </div>

      <p className={styles.controls} aria-hidden>
        <span>
          <b>◀ ▶</b> change hero
        </span>
        <span>
          <b>ENTER</b> open file
        </span>
        <span>
          <b>B</b> flip card
        </span>
        <span className={styles.swipeHint}>swipe the hero to change</span>
      </p>
    </section>
  );
}
