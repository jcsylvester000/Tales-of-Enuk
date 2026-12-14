"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { STORYBOARD, type Panel } from "@/content/storyboard";
import { asset } from "@/lib/assets";
import { playBlip, playCancel } from "@/lib/sound";
import styles from "./StoryboardStrip.module.css";

/** Running frame number across all acts (01, 02, …), worked out once at module load. */
const FRAME_NO = new Map(STORYBOARD.flatMap((act) => act.panels).map((p, i) => [p.id, i + 1]));

/**
 * Batch 8.2 "From the storyboard": the studio's storyboard panels pinned up as film strips, one strip
 * per act, each frame stamped CONCEPT. A frame opens in a native <dialog> (Esc closes, focus returns).
 * The strips scroll sideways inside themselves on narrow screens; the page itself never does.
 */
export function StoryboardStrip() {
  const [open, setOpen] = useState<Panel | null>(null);
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  const big = open ? asset(open.id) : null;
  return (
    <div className={styles.board}>
      {STORYBOARD.map((act) => (
        <section key={act.id} className={styles.act} aria-labelledby={`sb-${act.id}`} data-act={act.id}>
          <h3 id={`sb-${act.id}`} className={styles.actHead}>
            <span className={styles.actLabel}>{act.label}</span> {act.title}
          </h3>
          <ol className={styles.strip}>
            {act.panels.map((p) => {
              const a = asset(p.id);
              const frame = FRAME_NO.get(p.id) ?? 0;
              return (
                <li key={p.id} className={styles.frame} style={{ "--n": frame } as CSSProperties} data-panel={p.id}>
                  <div className={styles.thumb}>
                    <button
                      type="button"
                      className={styles.open}
                      onClick={() => {
                        playBlip();
                        setOpen(p);
                      }}
                      aria-label={`Enlarge storyboard panel: ${p.caption}`}
                    >
                      <Image
                        src={a.src}
                        alt=""
                        width={a.width}
                        height={a.height}
                        sizes="(max-width: 700px) 80vw, 300px"
                      />
                    </button>
                    {/* Outside the button, so the button's name is just the caption (axe: label-content-name-mismatch). */}
                    <span className={styles.stamp} aria-hidden>
                      Concept
                    </span>
                    <span className={styles.no} aria-hidden>
                      {String(frame).padStart(2, "0")}
                    </span>
                  </div>
                  <p className={styles.caption}>{p.caption}</p>
                </li>
              );
            })}
          </ol>
        </section>
      ))}

      <dialog
        ref={ref}
        className={styles.dialog}
        aria-labelledby="sb-dialog-caption"
        onClose={() => setOpen(null)}
        onClick={(e) => {
          if (e.target === e.currentTarget) setOpen(null);
        }}
      >
        {open && big && (
          <figure className={styles.big}>
            <Image src={big.src} alt={open.caption} width={big.width} height={big.height} sizes="96vw" />
            <figcaption>
              <span id="sb-dialog-caption">{open.caption}</span>
              <small>Storyboard concept. The finished scene will look different in the game.</small>
            </figcaption>
            <button
              type="button"
              className={styles.close}
              autoFocus
              onClick={() => {
                playCancel();
                setOpen(null);
              }}
            >
              Close <small>Esc</small>
            </button>
          </figure>
        )}
      </dialog>
    </div>
  );
}
