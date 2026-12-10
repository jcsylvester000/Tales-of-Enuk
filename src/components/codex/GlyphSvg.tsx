import type { Glyph } from "@/content/talen";
import styles from "./Codex.module.css";

/** One Talen glyph as strokes on a 100 × 100 grid. `lit` draws it in Methrill light (AN-28). */
export function GlyphSvg({ glyph, lit = false, size = 72 }: { glyph: Glyph; lit?: boolean; size?: number }) {
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      className={styles.glyph}
      data-lit={lit ? "y" : "n"}
      aria-hidden
      focusable="false"
    >
      {glyph.d.map((d, i) => (
        <path key={i} d={d} pathLength={100} style={{ animationDelay: `${i * 90}ms` }} />
      ))}
    </svg>
  );
}
