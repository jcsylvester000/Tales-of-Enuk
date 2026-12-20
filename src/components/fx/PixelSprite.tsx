import type { CSSProperties } from "react";
import { asset } from "@/lib/assets";
import styles from "./PixelSprite.module.css";

interface PixelSpriteProps {
  /** Asset id of a sprite sheet that has a frame grid (frames, frameW, frameH, cols). */
  id: string;
  /** Integer scale only: pixel art must not be resampled to fractional sizes. */
  scale?: 1 | 2 | 3 | 4;
  /** Row of the sheet to play (for multi-row sheets such as the 4x4 walk). */
  row?: number;
  /** Frames per second; 8 to 12 gives the 90s feel. */
  fps?: number;
  /** Accessible label; omit for decorative sprites. */
  label?: string;
  className?: string;
}

/**
 * Plays one row of a sprite sheet with CSS steps(). No JavaScript runs per frame.
 * Under reduced motion the first frame is shown still.
 */
export function PixelSprite({ id, scale = 2, row = 0, fps = 8, label, className }: PixelSpriteProps) {
  const a = asset(id);
  const cols = a.cols ?? a.frames ?? 1;
  const fw = a.frameW ?? a.width;
  const fh = a.frameH ?? a.height;
  const style = {
    "--sprite-url": `url(${a.src})`,
    "--fw": `${fw * scale}px`,
    "--fh": `${fh * scale}px`,
    "--sheet-w": `${a.width * scale}px`,
    "--sheet-h": `${a.height * scale}px`,
    "--row-y": `${-row * fh * scale}px`,
    "--cols": cols,
    "--dur": `${cols / fps}s`,
  } as CSSProperties;
  return (
    <span
      className={[styles.sprite, className].filter(Boolean).join(" ")}
      style={style}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      data-sprite={id}
    />
  );
}
