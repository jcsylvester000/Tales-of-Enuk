"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { CABINETS, PRICES, STAMPS } from "@/content/arcade";
import { PRIZES } from "@/content/quests";
import { asset } from "@/lib/assets";
import { buyPrize, resetArcade, useArcade } from "@/lib/arcade";
import { playCancel, playGame } from "@/lib/sound";
import styles from "./Arcade.module.css";

const clock = (t: number) => `${Math.floor(t / 60)}:${(t % 60).toFixed(2).padStart(5, "0")}`;

/** Batch 18 The cabinets: the games you can play on the site, with your own best. */
export function Cabinets() {
  const save = useArcade();
  const rally = Object.entries(save.best)
    .filter(([k]) => k.startsWith("rally:"))
    .map(([, v]) => v);
  return (
    <ul className={styles.cabinets} data-testid="cabinets">
      {CABINETS.map((c) => {
        const a = c.asset ? asset(c.asset) : null;
        const best =
          c.best === "smash" && save.best.smash
            ? `Best: ${save.best.smash.toLocaleString("en-US")}`
            : c.best === "rally" && rally.length
              ? `Best race: ${clock(Math.min(...rally))}`
              : save.stamps[c.stamp]
                ? "Cleared"
                : "Not played yet";
        return (
          <li key={c.href} className={styles.cabinet}>
            <Link href={c.href} transitionTypes={["page-forward"]}>
              <span className={styles.marquee}>{c.name}</span>
              <span className={styles.tube} data-prop={a ? "" : undefined}>
                <Image
                  src={a ? a.src : c.img!}
                  alt=""
                  width={a?.width ?? 960}
                  height={a?.height ?? 540}
                  sizes="(max-width: 700px) 90vw, 280px"
                />
              </span>
              <span className={styles.line}>{c.line}</span>
              <span className={styles.controls}>{c.controls}</span>
              <span className={styles.best}>{best}</span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

/** The stamp card: things to do round the magazine. */
export function StampCard() {
  const save = useArcade();
  const got = STAMPS.filter((s) => save.stamps[s.id]).length;
  return (
    <div className={styles.card} data-testid="stamp-card">
      <p className={styles.count} aria-live="polite">
        {got === STAMPS.length ? "Card complete! You have done everything." : `${got} of ${STAMPS.length} stamps`}
      </p>
      <ul className={styles.stamps}>
        {STAMPS.map((s) => {
          const on = !!save.stamps[s.id];
          return (
            <li key={s.id} className={styles.stamp} data-on={on ? "" : undefined}>
              <span className={styles.ink} aria-hidden>
                {on ? "★" : ""}
              </span>
              <b>
                {s.href && !on ? <Link href={s.href}>{s.name}</Link> : s.name}
                {on && <span className={styles.vh}> (earned)</span>}
              </b>
              <span>{s.how}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/** The prize counter: spend tokens, and the prize goes on your shelf. */
export function PrizeCounter() {
  const save = useArcade();
  const [say, setSay] = useState("");
  const [sure, setSure] = useState(false);
  return (
    <div data-testid="prize-counter">
      <p className={styles.purse}>
        You have <b data-testid="tokens">{save.tokens}</b> Arcade {save.tokens === 1 ? "Token" : "Tokens"}
      </p>
      <ul className={styles.prizes}>
        {PRIZES.map((p) => {
          const a = asset(p.id);
          const mine = save.prizes.includes(p.id);
          const price = PRICES[p.id];
          const short = price - save.tokens;
          return (
            <li key={p.id} className={styles.prize} data-prize={p.id} data-mine={mine ? "" : undefined}>
              <Image src={a.src} alt="" width={a.width} height={a.height} sizes="150px" />
              <strong>{p.name}</strong>
              <span>{p.note}</span>
              {mine ? (
                <span className={styles.owned}>On your shelf</span>
              ) : (
                <button
                  type="button"
                  className={styles.buy}
                  aria-disabled={short > 0}
                  aria-label={`${p.name}, ${price} tokens`}
                  onClick={() => {
                    if (buyPrize(p.id, price)) {
                      playGame("power");
                      setSay(`${p.name} is on your shelf.`);
                    } else {
                      playCancel();
                      setSay(`You need ${short} more ${short === 1 ? "token" : "tokens"} for the ${p.name}.`);
                    }
                  }}
                >
                  {price} tokens
                </button>
              )}
            </li>
          );
        })}
      </ul>
      <p className={styles.say} aria-live="polite">
        {say}
      </p>
      <div className={styles.shelf} data-testid="shelf">
        <h3>Your shelf</h3>
        {save.prizes.length === 0 ? (
          <p>Empty for now. Win some tokens and bring something home.</p>
        ) : (
          <ul>
            {PRIZES.filter((p) => save.prizes.includes(p.id)).map((p) => {
              const a = asset(p.id);
              return (
                <li key={p.id}>
                  <Image src={a.src} alt={p.name} width={a.width} height={a.height} sizes="110px" />
                </li>
              );
            })}
          </ul>
        )}
      </div>
      {(save.earned > 0 || save.read.length > 0) && (
        <p className={styles.reset}>
          Your stamps, scores, prizes and pages read are saved in this browser only.{" "}
          {sure ? (
            <>
              <button
                type="button"
                onClick={() => {
                  resetArcade();
                  setSure(false);
                  setSay("Arcade save cleared.");
                }}
              >
                Yes, erase it all
              </button>{" "}
              <button type="button" onClick={() => setSure(false)}>
                Keep it
              </button>
            </>
          ) : (
            <button type="button" onClick={() => setSure(true)}>
              Erase my arcade save
            </button>
          )}
        </p>
      )}
    </div>
  );
}
