"use client";

import Image from "next/image";
import { useState } from "react";
import styles from "./Postcard.module.css";

type Pic = { src: string; width: number; height: number; alt: string };

/**
 * Batch 12 The big postcard at the top of a destination page: the place's establishing shot in a white border,
 * "Greetings from …" lettering, a stamp and a postmark. Where the place has a night shot, a switch flips between
 * day and night (a cross-fade, or an instant swap with reduced motion).
 */
export function Postcard({
  name,
  stamp,
  postmark,
  day,
  night,
  captured = false,
}: {
  name: string;
  stamp: string;
  postmark: string;
  day: Pic;
  night?: Pic;
  captured?: boolean; // a capture from the game, not concept art
}) {
  const [dark, setDark] = useState(false);
  return (
    <figure className={styles.card} data-dark={dark || undefined} data-testid="postcard">
      <div className={styles.photo}>
        <Image
          src={day.src}
          alt={day.alt}
          width={day.width}
          height={day.height}
          priority
          sizes="(max-width: 900px) 94vw, 1100px"
          className={styles.day}
          aria-hidden={dark || undefined}
        />
        {night && (
          <Image
            src={night.src}
            alt={night.alt}
            width={night.width}
            height={night.height}
            sizes="(max-width: 900px) 94vw, 1100px"
            className={styles.night}
            aria-hidden={!dark || undefined}
          />
        )}
        <p className={styles.greet} aria-hidden>
          <span className={styles.from}>Greetings from</span>
          <span className={styles.name}>{name}</span>
        </p>
        <span className={styles.stamp} aria-hidden>
          {stamp}
        </span>
        <span className={styles.postmark} aria-hidden>
          {postmark}
        </span>
      </div>
      <figcaption className={styles.caption}>
        <span>
          {captured ? "Captured in the game, a work in progress." : "Storyboard concept art."} The finished game will
          look different.
        </span>
        {night && (
          <button
            type="button"
            className={styles.switch}
            aria-pressed={dark}
            onClick={() => setDark((d) => !d)}
            data-testid="day-night"
          >
            <span aria-hidden>{dark ? "☀" : "☾"}</span> Night view
          </button>
        )}
      </figcaption>
    </figure>
  );
}
