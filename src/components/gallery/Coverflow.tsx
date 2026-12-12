"use client";

import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from "react";
import { GALLERY, type GalleryItem, type PosterKind } from "@/content/gallery";
import { asset } from "@/lib/assets";
import { useSettings } from "@/lib/settings";
import { playBlip } from "@/lib/sound";
import { UnfoldLightbox } from "./UnfoldLightbox";
import styles from "./Coverflow.module.css";

type Filter = "All" | PosterKind;
const FILTERS: Filter[] = ["All", "Wallpaper", "Poster", "Side Quest"];

/**
 * M-02 / AN-26 3D coverflow of the fold-out posters (Embla Carousel). Drag, swipe, the arrow buttons,
 * the dots or the arrow keys move it; the centre poster opens the fold-out viewer. Each slide's tilt is
 * written straight to the DOM on Embla's scroll event (no re-render per frame). Reduced motion: a flat
 * slider with no tilt.
 */
export function Coverflow() {
  const [filter, setFilter] = useState<Filter>("All");
  const items = filter === "All" ? GALLERY : GALLERY.filter((g) => g.kind === filter);
  return (
    <div className={styles.wrap}>
      <div className={styles.filters} role="group" aria-label="Show">
        {FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={filter === f}
            onClick={() => {
              setFilter(f);
              playBlip();
            }}
          >
            {f === "All" ? "Everything" : `${f}s`}
          </button>
        ))}
      </div>
      {/* a new carousel per filter: Embla measures its slides on mount */}
      <Carousel key={filter} items={items} />
    </div>
  );
}

function Carousel({ items }: { items: GalleryItem[] }) {
  const { reducedMotion } = useSettings();
  const [emblaRef, embla] = useEmblaCarousel({ align: "center", containScroll: false, skipSnaps: false });
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState<GalleryItem | null>(null);
  const cards = useRef<(HTMLDivElement | null)[]>([]);

  const tilt = useCallback(() => {
    if (!embla) return;
    const snaps = embla.scrollSnapList();
    const progress = embla.scrollProgress();
    const span = Math.max(1, snaps.length - 1);
    snaps.forEach((snap, i) => {
      const el = cards.current[i];
      if (!el) return;
      const d = reducedMotion ? 0 : Math.max(-3, Math.min(3, (snap - progress) * span));
      el.style.transform = `perspective(1000px) rotateY(${(-d * 38).toFixed(1)}deg) translateZ(${(-Math.abs(d) * 90).toFixed(0)}px) scale(${(1 - Math.min(1, Math.abs(d)) * 0.12).toFixed(3)})`;
      el.style.opacity = String(1 - Math.min(0.6, Math.abs(d) * 0.25));
      el.style.zIndex = String(100 - Math.round(Math.abs(d) * 10));
    });
  }, [embla, reducedMotion]);

  useEffect(() => {
    if (!embla) return;
    const onSelect = () => setIndex(embla.selectedScrollSnap());
    embla.on("select", onSelect).on("scroll", tilt).on("reInit", tilt);
    tilt();
    return () => {
      embla.off("select", onSelect).off("scroll", tilt).off("reInit", tilt);
    };
  }, [embla, tilt]);

  const go = (i: number) => {
    embla?.scrollTo(i);
    playBlip();
  };

  const onKey = (e: KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      go(Math.max(0, index - 1));
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      go(Math.min(items.length - 1, index + 1));
    }
  };

  const current = items[index];

  return (
    <section
      className={styles.carousel}
      aria-roledescription="carousel"
      aria-label="Fold-out posters"
      onKeyDown={onKey}
    >
      <div className={styles.viewport} ref={emblaRef}>
        <div className={styles.track}>
          {items.map((g, i) => {
            const a = asset(g.id);
            return (
              <div
                key={g.id}
                className={styles.slide}
                role="group"
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${items.length}: ${a.title}`}
              >
                <div
                  className={styles.card}
                  ref={(el) => {
                    cards.current[i] = el;
                  }}
                  data-on={i === index ? "y" : "n"}
                >
                  <button
                    type="button"
                    className={styles.open}
                    tabIndex={i === index ? 0 : -1}
                    onClick={() => (i === index ? setOpen(g) : go(i))}
                    aria-label={i === index ? `Open ${a.title}` : `Show ${a.title}`}
                  >
                    <Image
                      src={a.src}
                      alt={g.alt}
                      width={a.width}
                      height={a.height}
                      sizes="(max-width: 700px) 80vw, 620px"
                      priority={i < 2}
                    />
                  </button>
                  <span className={styles.kind}>{g.kind}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className={styles.controls}>
        <button
          type="button"
          className={styles.arrow}
          onClick={() => go(Math.max(0, index - 1))}
          disabled={index === 0}
        >
          <span aria-hidden>◀</span>
          <span className="sr-only">Previous poster</span>
        </button>
        <div className={styles.caption} aria-live="polite">
          <strong>{current && asset(current.id).title}</strong>
          <span>
            {index + 1} / {items.length} · {current?.kind}
          </span>
        </div>
        <button
          type="button"
          className={styles.arrow}
          onClick={() => go(Math.min(items.length - 1, index + 1))}
          disabled={index === items.length - 1}
        >
          <span aria-hidden>▶</span>
          <span className="sr-only">Next poster</span>
        </button>
      </div>
      <div className={styles.dots} role="group" aria-label="Choose a poster">
        {items.map((g, i) => (
          <button
            key={g.id}
            type="button"
            aria-label={`Poster ${i + 1}: ${asset(g.id).title}`}
            aria-current={i === index ? "true" : undefined}
            onClick={() => go(i)}
          />
        ))}
      </div>
      <button type="button" className={styles.unfold} onClick={() => current && setOpen(current)}>
        Unfold this poster
      </button>
      <UnfoldLightbox item={open} onClose={() => setOpen(null)} />
    </section>
  );
}
