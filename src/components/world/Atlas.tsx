"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { DialogFrame } from "@/components/game/DialogFrame";
import { ElementChip, TagChip } from "@/components/game/ElementChip";
import { Particles } from "@/components/fx/Particles";
import { MAP_SIZE, RINGS, ringFocus, type Place, type Ring, type RingId } from "@/content/regions";
import { asset } from "@/lib/assets";
import { useSettings } from "@/lib/settings";
import { useInView } from "@/lib/useInView";
import { playBlip } from "@/lib/sound";
import styles from "./Atlas.module.css";

type Focus = RingId | "all";

const placeRing = new Map<string, Ring>(RINGS.flatMap((r) => r.places.map((p) => [p.id, r] as const)));

/**
 * W-02…W-05 The world atlas: the official map pasted onto the page like a photo.
 * - AN-17 it tilts toward the mouse (transform only, once per frame, mouse pointers only);
 * - AN-18 pins drop in when the map first scrolls into view, and the chosen pin pulses;
 * - AN-19 choosing a ring zooms the map to it (pins counter-scale so they stay the same size);
 * - AN-20 each ring swaps the weather: snow, leaves and fireflies, or blowing sand with a heat shimmer
 *   (the shimmer is an SVG filter, desktop only).
 * Reduced motion: flat map, no particles, instant zoom.
 */
export function Atlas() {
  const [focus, setFocus] = useState<Focus>("all");
  const [selected, setSelected] = useState<Place>(RINGS[0].places[0]);
  const { reducedMotion } = useSettings();
  const { ref: viewRef, inView } = useInView<HTMLDivElement>({ once: true, threshold: 0.25 });
  const tiltRef = useRef<HTMLDivElement>(null);
  const turbRef = useRef<SVGFETurbulenceElement>(null);

  // AN-17 tilt toward the pointer
  useEffect(() => {
    const el = tiltRef.current;
    if (!el || reducedMotion) return;
    let raf = 0;
    let rx = 0;
    let ry = 0;
    const apply = () => {
      raf = 0;
      el.style.setProperty("--rx", `${rx.toFixed(2)}deg`);
      el.style.setProperty("--ry", `${ry.toFixed(2)}deg`);
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      rx = -y * 8;
      ry = x * 10;
      if (!raf) raf = requestAnimationFrame(apply);
    };
    const onLeave = () => {
      rx = 0;
      ry = 0;
      if (!raf) raf = requestAnimationFrame(apply);
    };
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [reducedMotion]);

  const ring = focus === "all" ? null : RINGS.find((r) => r.id === focus)!;
  const heatOn = !!ring?.heat && !reducedMotion;

  // The shimmer is desktop-only (CSS gates the filter with the same query).
  const [desk, setDesk] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1100px) and (pointer: fine)");
    const on = () => setDesk(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  // AN-20 step the shimmer only while it is showing; the filter is redrawn just when the seed changes.
  useEffect(() => {
    const t = turbRef.current;
    if (!heatOn || !desk || !t) return;
    let n = 0;
    const id = window.setInterval(() => t.setAttribute("seed", String((n = (n + 1) % 8) * 7 + 3)), 166);
    return () => window.clearInterval(id);
  }, [heatOn, desk]);

  const zoom = ring ? ringFocus(ring) : { cx: 0.5, cy: 0.5, scale: 1 };
  // Keep the zoomed map covering the frame: clamp the shift so no edge shows.
  const lim = (zoom.scale - 1) / 2;
  const tx = Math.max(-lim, Math.min(lim, -(zoom.cx - 0.5) * zoom.scale));
  const ty = Math.max(-lim, Math.min(lim, -(zoom.cy - 0.5) * zoom.scale));
  // Measured: blowing sand animating over the heat-filtered map forces the filter to redraw every frame
  // (60 → 27 fps), so where the shimmer runs it replaces the sand; the Meridian panel below keeps its sand.
  const weather = (ring?.weather ?? []).filter((k) => !(heatOn && desk && k === "sand"));
  const heat = heatOn;

  const choose = (f: Focus) => {
    setFocus(f);
    playBlip();
    if (f !== "all") {
      const r = RINGS.find((x) => x.id === f)!;
      if (placeRing.get(selected.id)?.id !== f) setSelected(r.places[0]);
    }
  };

  const pick = (p: Place) => {
    setSelected(p);
    playBlip();
  };

  const map = asset("world-map");
  const selRing = placeRing.get(selected.id)!;
  const img = selected.crest ?? selected.photo;

  return (
    <section className={styles.atlas} aria-labelledby="atlas-h">
      <div className={styles.side}>
        <h2 id="atlas-h" className={styles.h2}>
          Choose a ring
        </h2>
        <div className={styles.rings} role="group" aria-label="Zoom the map to a ring">
          {RINGS.map((r) => (
            <button
              key={r.id}
              type="button"
              className={styles.ringCard}
              data-ring={r.id}
              aria-pressed={focus === r.id}
              onClick={() => choose(focus === r.id ? "all" : r.id)}
            >
              <span className={styles.numeral} aria-hidden>
                {r.numeral}
              </span>
              <span className={styles.ringText}>
                <span className={styles.ringName}>{r.name}</span>
                <span className={styles.ringTag}>
                  Ring {r.numeral} · {r.tagline}
                </span>
              </span>
            </button>
          ))}
          <button type="button" className={styles.allBtn} aria-pressed={focus === "all"} onClick={() => choose("all")}>
            Whole world
          </button>
        </div>

        <DialogFrame className={styles.readout} label={`RING ${selRing.numeral} · ${selected.kind.toUpperCase()}`}>
          <div className={styles.readoutBody} aria-live="polite">
            {img && (
              <span className={selected.crest ? styles.crest : styles.photo}>
                <Image
                  src={asset(img).src}
                  alt=""
                  width={selected.crest ? 96 : 120}
                  height={selected.crest ? 96 : 80}
                  sizes="120px"
                />
              </span>
            )}
            <span>
              <strong className={styles.placeName}>{selected.name}</strong>
              <span className={styles.placeHook}>{selected.hook}</span>
            </span>
          </div>
          <div className={styles.readoutChips}>
            <ElementChip element={selRing.element} />
            <TagChip>{`Chapter ${selRing.chapter}`}</TagChip>
            <Link
              className={styles.more}
              href={`/world/${selRing.id}#${selected.id}`}
              transitionTypes={["page-forward"]}
            >
              Read the entry
            </Link>
            <Link
              className={styles.more}
              href={`/world/${selRing.id}/${selected.id}`}
              transitionTypes={["page-forward"]}
            >
              Travel guide
            </Link>
          </div>
        </DialogFrame>
      </div>

      <div ref={viewRef} className={styles.stage} data-in={inView ? "y" : "n"}>
        <div ref={tiltRef} className={styles.tilt} data-tilt>
          <div className={styles.frame} data-focus={focus}>
            <div
              className={styles.plane}
              style={
                {
                  "--z": zoom.scale,
                  "--tx": `${(tx * 100).toFixed(2)}%`,
                  "--ty": `${(ty * 100).toFixed(2)}%`,
                } as CSSProperties
              }
              data-heat={heat ? "y" : "n"}
            >
              <Image
                src={map.src}
                alt="The official map of Enuk: three rings of tundra, forest and desert around a central crater"
                width={map.width}
                height={map.height}
                sizes="(max-width: 900px) 96vw, 860px"
                quality={60} // QA-03: the LCP image on /world; 60 keeps the coastlines and labels clean at half the bytes
                className={styles.map}
                priority
              />
              {RINGS.map((r) =>
                r.places.map((p, i) => (
                  <button
                    key={p.id}
                    type="button"
                    className={styles.pin}
                    data-ring={r.id}
                    data-dim={focus !== "all" && focus !== r.id ? "y" : "n"}
                    aria-pressed={selected.id === p.id}
                    aria-label={`${p.name}, ${r.name}`}
                    onClick={() => pick(p)}
                    onFocus={() => setSelected(p)}
                    style={
                      {
                        left: `${(p.p[0] / MAP_SIZE) * 100}%`,
                        top: `${(p.p[1] / MAP_SIZE) * 100}%`,
                        "--d": `${(RINGS.indexOf(r) * 4 + i) * 70}ms`,
                      } as CSSProperties
                    }
                  >
                    <span className={styles.pinHead} aria-hidden />
                    <span className={styles.pinLabel} aria-hidden>
                      {p.name}
                    </span>
                  </button>
                )),
              )}
            </div>
            <div className={styles.weather} aria-hidden>
              {weather.map((k, i) => (
                <Particles key={`${focus}-${k}`} kind={k} density={0.5 / weather.length} seed={11 + i} />
              ))}
            </div>
            <span className={styles.cornerTL} aria-hidden />
            <span className={styles.cornerBR} aria-hidden />
          </div>
          <span className={`${styles.tape} ${styles.tapeA} tape`} aria-hidden />
          <span className={`${styles.tape} ${styles.tapeB} tape`} aria-hidden />
        </div>
        <p className={styles.caption}>
          Fig. 1 · The world of Enuk, from the official map. {ring ? `Showing Ring ${ring.numeral}.` : "Pick a pin."}
        </p>

        {/* AN-20 heat shimmer: a turbulence displacement whose seed is stepped from JS at 6 fps (choppy on purpose).
            SMIL <animate> was measured first and made Chrome re-filter every frame (60 → 29 fps). */}
        <svg width="0" height="0" className={styles.defs} aria-hidden focusable="false">
          <filter id="enuk-heat" x="0" y="0" width="100%" height="100%">
            <feTurbulence
              ref={turbRef}
              type="fractalNoise"
              baseFrequency="0.012 0.06"
              numOctaves="1"
              seed="3"
              result="n"
            />
            <feDisplacementMap in="SourceGraphic" in2="n" scale="5" />
          </filter>
        </svg>
      </div>
    </section>
  );
}
