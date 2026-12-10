"use client";

import Image from "next/image";
import { useId, type CSSProperties } from "react";
import type { Asset } from "@/lib/assets";
import { useInView } from "@/lib/useInView";
import styles from "./magazine.module.css";

export interface Callout {
  /** Position of the marker circle's centre, in % of the image. */
  x: number;
  y: number;
  /** Circle radius in % of the image width. */
  r?: number;
  /** Optional arrow: where it starts, in %; it points at the circle. */
  arrowFrom?: { x: number; y: number };
}

/**
 * N-03 / AN-39 A screenshot the way 90s magazines printed them: thin white border, tilted, a tiny
 * bold caption, and hand-drawn marker circles and arrows that draw themselves on when scrolled into view.
 */
export function MagShot({
  image,
  alt,
  caption,
  tilt = -2,
  callouts = [],
  sizes = "(max-width: 760px) 90vw, 480px",
  className,
}: {
  image: Asset;
  alt: string;
  caption: string;
  tilt?: number;
  callouts?: Callout[];
  sizes?: string;
  className?: string;
}) {
  const { ref, inView } = useInView<HTMLElement>({ once: true, threshold: 0.4 });
  const arrowId = `mag-arrow-${useId().replace(/:/g, "")}`;
  const ratio = image.height / image.width;
  return (
    <figure
      ref={ref}
      className={[styles.shot, inView ? styles.shotOn : "", className].filter(Boolean).join(" ")}
      style={{ "--tilt": `${tilt}deg` } as CSSProperties}
    >
      <div className={styles.shotImg}>
        <Image src={image.src} alt={alt} width={image.width} height={image.height} sizes={sizes} />
        {callouts.length > 0 && (
          <svg className={styles.marker} viewBox={`0 0 100 ${100 * ratio}`} preserveAspectRatio="none" aria-hidden>
            {callouts.map((c, i) => {
              const r = c.r ?? 8;
              const cy = (c.y / 100) * 100 * ratio;
              // A slightly wobbly, overshooting loop, like a felt-tip pen.
              const d = `M ${c.x - r} ${cy} C ${c.x - r} ${cy - r * 0.9}, ${c.x + r * 1.1} ${cy - r}, ${c.x + r} ${cy} S ${c.x - r * 0.6} ${cy + r * 1.05}, ${c.x - r * 1.05} ${cy - r * 0.15}`;
              return (
                <g key={i} style={{ "--d": `${i * 250}ms` } as CSSProperties}>
                  <path d={d} pathLength={1} className={styles.markerPath} />
                  {c.arrowFrom && (
                    <path
                      d={`M ${c.arrowFrom.x} ${(c.arrowFrom.y / 100) * 100 * ratio} L ${c.x - r * 0.9} ${cy - r * 0.6}`}
                      pathLength={1}
                      className={styles.markerPath}
                      markerEnd={`url(#${arrowId})`}
                    />
                  )}
                </g>
              );
            })}
            <defs>
              <marker
                id={arrowId}
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="4"
                markerHeight="4"
                orient="auto-start-reverse"
              >
                <path d="M0 0 L10 5 L0 10 z" fill="#d9542b" />
              </marker>
            </defs>
          </svg>
        )}
      </div>
      <figcaption className={styles.shotCaption}>{caption}</figcaption>
    </figure>
  );
}
