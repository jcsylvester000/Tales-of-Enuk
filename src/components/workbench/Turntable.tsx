"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { Shelf, View } from "@/content/workbench";
import styles from "./Workbench.module.css";

const ORDER: View[] = ["front", "right", "back", "left", "top", "3d"];
const LABEL: Record<View, string> = {
  front: "Front",
  right: "Right",
  back: "Back",
  left: "Left",
  top: "Top",
  "3d": "3D",
};
const SPIN: View[] = ["front", "right", "back", "left"];

/**
 * Batch 13 The turntable: pick a piece from a shelf, look at it from each side (the artists' four-sided
 * reference views), spin it round, or take it apart (the exploded parts sheet, where there is one).
 * Spin is off under reduced motion; the side buttons still work.
 */
export function Turntable({ shelves }: { shelves: Shelf[] }) {
  const [shelfId, setShelfId] = useState(shelves[0].id);
  const shelf = shelves.find((s) => s.id === shelfId)!;
  const [code, setCode] = useState(shelf.pieces[0].code);
  const piece = shelf.pieces.find((p) => p.code === code) ?? shelf.pieces[0];
  const [view, setView] = useState<View>("3d");
  const [spinning, setSpinning] = useState(false);
  const [apart, setApart] = useState(false);
  const [still, setStill] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setStill(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!spinning || still) return;
    const id = window.setInterval(() => {
      setView((v) => SPIN[(SPIN.indexOf(v) + 1) % SPIN.length] ?? "front");
    }, 650);
    return () => window.clearInterval(id);
  }, [spinning, still]);

  const views = ORDER.filter((v) => piece.views[v]);
  const shown = piece.views[view] ? view : views[views.length - 1];
  const pic = apart && piece.parts ? piece.parts : piece.views[shown]!;
  const alt =
    apart && piece.parts
      ? `${piece.name}, taken apart: every piece laid out separately`
      : `${piece.name}, ${LABEL[shown] === "3D" ? "3D view" : `${LABEL[shown].toLowerCase()} side`}`;

  function choose(c: string) {
    setCode(c);
    setView("3d");
    setApart(false);
    setSpinning(false);
  }

  return (
    <div className={styles.turntable} data-testid="turntable">
      <div className={styles.shelves} role="group" aria-label="Shelves">
        {shelves.map((s) => (
          <button
            key={s.id}
            type="button"
            className={styles.shelfBtn}
            aria-pressed={s.id === shelfId}
            onClick={() => {
              setShelfId(s.id);
              choose(s.pieces[0].code);
            }}
          >
            {s.label}
          </button>
        ))}
      </div>

      <div className={styles.bench}>
        <ul className={styles.pieces} aria-label={`${shelf.label}: pieces`} data-testid="pieces">
          {shelf.pieces.map((p) => {
            const thumb = p.views["3d"] ?? p.views.front!;
            return (
              <li key={p.code}>
                <button
                  type="button"
                  className={styles.pieceBtn}
                  aria-pressed={p.code === piece.code}
                  onClick={() => choose(p.code)}
                >
                  <Image src={thumb.src} alt="" width={thumb.width} height={thumb.height} sizes="64px" />
                  <span>{p.name}</span>
                </button>
              </li>
            );
          })}
        </ul>

        <figure className={styles.stage} data-apart={apart || undefined}>
          <div className={styles.plinth}>
            <Image
              key={pic.src}
              src={pic.src}
              alt={alt}
              width={pic.width}
              height={pic.height}
              sizes="(max-width: 900px) 90vw, 640px"
              className={styles.model}
              data-testid="turntable-pic"
            />
          </div>
          <figcaption>
            <strong>{piece.name}.</strong> {piece.note}
          </figcaption>
          <div className={styles.controls}>
            <div role="group" aria-label="Look from" className={styles.sides}>
              {views.map((v) => (
                <button
                  key={v}
                  type="button"
                  className={styles.sideBtn}
                  aria-pressed={!apart && v === shown}
                  onClick={() => {
                    setApart(false);
                    setSpinning(false);
                    setView(v);
                  }}
                >
                  {LABEL[v]}
                </button>
              ))}
            </div>
            <button
              type="button"
              className={styles.actionBtn}
              aria-pressed={spinning}
              disabled={still}
              onClick={() => {
                setApart(false);
                if (!spinning && !SPIN.includes(view)) setView("front");
                setSpinning((s) => !s);
              }}
              data-testid="spin"
            >
              Spin
            </button>
            {piece.parts && (
              <button
                type="button"
                className={styles.actionBtn}
                aria-pressed={apart}
                onClick={() => {
                  setSpinning(false);
                  setApart((a) => !a);
                }}
                data-testid="apart"
              >
                Take it apart
              </button>
            )}
          </div>
        </figure>
      </div>
    </div>
  );
}
