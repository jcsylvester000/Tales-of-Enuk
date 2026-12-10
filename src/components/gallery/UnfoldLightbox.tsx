"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import type { GalleryItem } from "@/content/gallery";
import { asset } from "@/lib/assets";
import { playCancel } from "@/lib/sound";
import styles from "./UnfoldLightbox.module.css";

const PANELS = 4;

/**
 * M-03 / AN-27 The fold-out viewer: a native <dialog> (focus stays inside, Esc closes, focus returns to the
 * button that opened it). The poster opens like a magazine centrefold, four panels unfolding along their
 * creases one after another. Reduced motion: it simply fades in.
 */
export function UnfoldLightbox({ item, onClose }: { item: GalleryItem | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (item && !d.open) d.showModal();
    if (!item && d.open) d.close();
  }, [item]);

  const a = item ? asset(item.id) : null;
  return (
    <dialog
      ref={ref}
      className={styles.dialog}
      aria-labelledby="unfold-title"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose(); // backdrop click
      }}
    >
      {item && a && (
        <div className={styles.sheet}>
          <div
            className={styles.poster}
            style={{ "--img": `url(${a.src})`, aspectRatio: `${a.width} / ${a.height}` } as CSSProperties}
            role="img"
            aria-label={item.alt}
          >
            {Array.from({ length: PANELS }, (_, i) => (
              <span
                key={`${item.id}-${i}`}
                className={styles.panel}
                style={
                  {
                    "--i": i,
                    "--x": `${(i / (PANELS - 1)) * 100}%`,
                    "--dir": i % 2 ? -1 : 1,
                  } as CSSProperties
                }
              />
            ))}
            <span className={styles.creases} aria-hidden />
          </div>
          <div className={styles.bar}>
            <div>
              <span className={styles.kind}>{item.kind}</span>
              <h2 id="unfold-title" className={styles.title}>
                {a.title}
              </h2>
            </div>
            <div className={styles.actions}>
              {a.download && (
                <a className={styles.dl} href={a.download} download>
                  Download full size <small>1672 × 941 JPG</small>
                </a>
              )}
              <button
                type="button"
                className={styles.close}
                onClick={() => {
                  playCancel();
                  onClose();
                }}
                autoFocus
              >
                Close <small>Esc</small>
              </button>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
