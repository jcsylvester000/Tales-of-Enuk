"use client";

import Image from "next/image";
import { useId, useState, type FormEvent } from "react";
import { HEROES } from "@/content/heroes";
import { asset } from "@/lib/assets";
import { playConfirm } from "@/lib/sound";
import styles from "./TearOutCard.module.css";

/**
 * M-07 / AN-33 The tear-out subscription postcard. The visitor fills it in; on success the card tears off
 * along the perforation and flies away.
 *
 * Provider (decision D5): none is chosen yet, and v1 may ship without one. When the site is deployed with
 * NEXT_PUBLIC_SIGNUP_ENDPOINT set, the form POSTs { email, hero } as JSON there and treats any 2xx as success.
 * Without it the card says plainly that sign-ups are not open and that nothing was sent.
 */
const ENDPOINT = process.env.NEXT_PUBLIC_SIGNUP_ENDPOINT ?? "";
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

type State = { kind: "idle" | "sending" | "error" | "closed" | "sent"; msg?: string };

export function TearOutCard() {
  const [email, setEmail] = useState("");
  const [hero, setHero] = useState("");
  const [state, setState] = useState<State>({ kind: "idle" });
  const id = useId();

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!EMAIL.test(email.trim())) {
      setState({ kind: "error", msg: "That email address doesn't look right. Check it and try again." });
      return;
    }
    if (!ENDPOINT) {
      setState({
        kind: "closed",
        msg: "Thanks! Sign-ups aren't open yet, so nothing was sent and nothing was saved. Check back soon.",
      });
      return;
    }
    setState({ kind: "sending" });
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), hero }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setState({ kind: "sent", msg: "You're on the list! Watch your mailbox." });
      playConfirm();
    } catch {
      setState({ kind: "error", msg: "The card got lost in the post. Please try again in a moment." });
    }
  };

  const mark = asset("mark");
  const sent = state.kind === "sent";
  return (
    <div className={styles.wrap} data-sent={sent ? "y" : "n"}>
      <div className={styles.stub} aria-hidden>
        <span>Slyderverse Monthly</span>
        <span>Reader service</span>
      </div>
      <form className={styles.card} onSubmit={submit} noValidate aria-labelledby={`${id}-h`}>
        <span className={styles.perf} aria-hidden />
        <div className={styles.stamp} aria-hidden>
          <Image src={mark.src} alt="" width={56} height={56} />
          <span>ENUK 1¢</span>
        </div>
        <h2 id={`${id}-h`} className={styles.h}>
          Send me news from Enuk!
        </h2>
        <p className={styles.sub}>Launch dates, new art and the next issue. No spam, ever.</p>
        <label className={styles.field} htmlFor={`${id}-email`}>
          <span>Email address</span>
          <input
            id={`${id}-email`}
            type="email"
            autoComplete="email"
            inputMode="email"
            required
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (state.kind === "error") setState({ kind: "idle" });
            }}
            aria-invalid={state.kind === "error" ? true : undefined}
            aria-describedby={`${id}-msg`}
            disabled={sent}
          />
        </label>
        <label className={styles.field} htmlFor={`${id}-hero`}>
          <span>Favourite hero so far (optional)</span>
          <select id={`${id}-hero`} value={hero} onChange={(e) => setHero(e.target.value)} disabled={sent}>
            <option value="">Can&apos;t choose!</option>
            {HEROES.map((h) => (
              <option key={h.slug} value={h.slug}>
                {h.name}
              </option>
            ))}
          </select>
        </label>
        <button type="submit" className={styles.send} disabled={state.kind === "sending" || sent}>
          {state.kind === "sending" ? "Posting…" : "Tear off & post"}
        </button>
        <p id={`${id}-msg`} className={styles.msg} data-kind={state.kind} role="status">
          {state.msg ?? ""}
        </p>
      </form>
      {sent && (
        <p className={styles.after} role="status">
          Posted! You&apos;re on the list.
        </p>
      )}
    </div>
  );
}
