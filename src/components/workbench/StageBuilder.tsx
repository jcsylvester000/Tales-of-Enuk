"use client";

import Image from "next/image";
import { useId, useState, type CSSProperties } from "react";
import type { Stage } from "@/content/workbench";
import styles from "./Workbench.module.css";

/**
 * Batch 13 How a battle stage is built: drag the slider to wipe from the bare floor plate to the finished set.
 * The slider is a native range input, so arrows, Home and End work.
 */
export function StageBuilder({ stage }: { stage: Stage }) {
  const [pct, setPct] = useState(50);
  const id = useId();
  return (
    <figure className={styles.stageCard}>
      <div className={styles.wipe} style={{ "--cut": `${pct}%` } as CSSProperties}>
        <Image
          src={stage.floor.src}
          alt={`${stage.name}: the bare floor plate`}
          width={stage.floor.width}
          height={stage.floor.height}
          sizes="(max-width: 900px) 92vw, 560px"
          className={styles.wipeBase}
        />
        <Image
          src={stage.layout.src}
          alt={`${stage.name}: the finished stage with its scenery`}
          width={stage.layout.width}
          height={stage.layout.height}
          sizes="(max-width: 900px) 92vw, 560px"
          className={styles.wipeTop}
        />
        <span className={styles.wipeLine} aria-hidden />
      </div>
      <label htmlFor={id} className={styles.wipeLabel}>
        <span>Floor</span>
        <input
          id={id}
          type="range"
          min={0}
          max={100}
          value={pct}
          onChange={(e) => setPct(Number(e.target.value))}
          aria-label={`${stage.name}: how much of the finished set to show`}
          aria-valuetext={`${pct}% finished set`}
          data-testid={`wipe-${stage.code}`}
        />
        <span>Finished</span>
      </label>
      <figcaption>
        <strong>{stage.name}.</strong> {stage.note}
      </figcaption>
    </figure>
  );
}
