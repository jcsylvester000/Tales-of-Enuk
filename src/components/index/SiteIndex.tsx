"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { TECH_CARDS } from "@/content/battle";
import { DESTINATIONS, destinationHref } from "@/content/destinations";
import { ENEMIES } from "@/content/enemies";
import { FIRST_HEROES } from "@/content/first-heroes";
import { HEROES } from "@/content/heroes";
import { RINGS } from "@/content/regions";
import { BACK_PAGES, SECTIONS, SUBSCRIBE, allPages, pageFor } from "@/content/site";
import styles from "./SiteIndex.module.css";

interface Entry {
  name: string;
  kind: "Page" | "Hero" | "Place" | "Monster" | "Tech";
  href: string;
  page: string;
  words: string; // extra words to search by
}

const plain = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f'’]/g, "");

function build(): Entry[] {
  const out: Entry[] = [];
  for (const s of [...SECTIONS, BACK_PAGES, SUBSCRIBE])
    for (const t of s.tabs ?? [s])
      out.push({ name: t.title, kind: "Page", href: t.href, page: t.page, words: `${t.label} ${s.title} ${t.blurb}` });
  HEROES.forEach((h, i) =>
    out.push({
      name: h.name,
      kind: "Hero",
      href: `/heroes/${h.slug}`,
      page: String(12 + i * 2),
      words: `${h.title} ${h.role} ${h.race} ${h.elements.join(" ")}`,
    }),
  );
  for (const h of FIRST_HEROES)
    out.push({
      name: h.name,
      kind: "Hero",
      href: `/heroes/first-heroes#${h.id}`,
      page: pageFor("/heroes/first-heroes")!.page,
      words: `${h.title} warden prologue legend`,
    });
  for (const r of RINGS)
    for (const p of r.places) {
      const d = DESTINATIONS.find((x) => x.place === p.id);
      out.push({
        name: p.name,
        kind: "Place",
        href: d ? destinationHref(d) : `/world/${r.id}#${p.id}`,
        page: pageFor(`/world/${r.id}`)?.page ?? "04",
        words: `${p.kind} ${r.name}`,
      });
    }
  const manual = pageFor("/battle/bestiary")!.page;
  for (const e of ENEMIES)
    out.push({
      name: e.name,
      kind: "Monster",
      href: `/battle/bestiary#${e.id}`,
      page: manual,
      words: `${e.family} ${e.elementLabel} ${e.habitat}`,
    });
  const techs = pageFor("/battle/techs")!.page;
  for (const t of TECH_CARDS)
    out.push({ name: t.name, kind: "Tech", href: "/battle/techs", page: techs, words: t.heroes.join(" ") });
  return out;
}

const PLURAL: Record<Entry["kind"], string> = {
  Page: "Pages",
  Hero: "Heroes",
  Place: "Places",
  Monster: "Monsters",
  Tech: "Techs",
};
const KINDS = Object.keys(PLURAL) as Entry["kind"][];

/**
 * Batch 19 The Index at the back of the magazine, as a dialog. Type to narrow it; the arrow keys walk the results and
 * Enter turns to that page (from the search box it takes the first result). A native <dialog> traps focus.
 */
export function SiteIndex({ onClose }: { onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const [q, setQ] = useState("");
  const all = useMemo(() => build(), []);

  useEffect(() => {
    const d = ref.current!;
    if (!d.open) d.showModal();
    input.current?.focus();
  }, []);

  const found = useMemo(() => {
    const terms = plain(q).split(/\s+/).filter(Boolean);
    if (!terms.length) return all;
    const rank = (e: Entry) => {
      const n = plain(e.name);
      return n.startsWith(terms[0]) ? 0 : terms.every((t) => n.includes(t)) ? 1 : 2;
    };
    return all
      .filter((e) => {
        const hay = plain(`${e.name} ${e.kind} ${e.words}`);
        return terms.every((t) => hay.includes(t));
      })
      .sort((a, b) => rank(a) - rank(b));
  }, [all, q]);

  const best = q.trim() ? found[0] : undefined;
  // Keep the kinds in the order of their best match, so the closest hit sits at the top.
  const kinds = q.trim() ? [...new Set(found.map((e) => e.kind))] : KINDS;

  const walk = (e: KeyboardEvent) => {
    const step = e.key === "ArrowDown" ? 1 : e.key === "ArrowUp" ? -1 : 0;
    if (!step) return;
    const stops = [input.current!, ...ref.current!.querySelectorAll<HTMLElement>("a[data-entry]")];
    const at = stops.indexOf(document.activeElement as HTMLElement);
    if (at < 0) return;
    e.preventDefault();
    stops[Math.min(stops.length - 1, Math.max(0, at + step))].focus();
  };

  const lucky = () => {
    const pages = allPages().filter((p) => p.href !== window.location.pathname && p.href !== "/");
    onClose();
    router.push(pages[Math.floor(Math.random() * pages.length)].href);
  };

  return (
    <dialog
      ref={ref}
      className={styles.sheet}
      aria-labelledby="index-title"
      onClose={onClose}
      onKeyDown={walk}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
    >
      <div className={styles.head}>
        <h2 id="index-title" className={styles.title}>
          Index
        </h2>
        <button type="button" className={styles.close} onClick={onClose}>
          Close
        </button>
      </div>
      <form
        className={styles.form}
        role="search"
        onSubmit={(e) => {
          e.preventDefault();
          if (!best) return;
          onClose();
          router.push(best.href);
        }}
      >
        <label htmlFor="index-q">Look something up</label>
        <input
          ref={input}
          id="index-q"
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Try: ice, tank, Neo-Luxor"
          autoComplete="off"
          enterKeyHint="go"
        />
        <button type="button" className={styles.lucky} onClick={lucky}>
          Open me at a random page
        </button>
      </form>
      <p className={styles.count} role="status">
        {found.length === 0
          ? "Nothing under that name. Try a hero, a place, a monster or an element."
          : `${found.length} ${found.length === 1 ? "entry" : "entries"}`}
      </p>
      <div className={styles.columns}>
        {kinds.map((k) => (
          <section key={k} aria-labelledby={`index-${k}`} className={styles.group}>
            <h3 id={`index-${k}`}>{PLURAL[k]}</h3>
            <ul>
              {found
                .filter((e) => e.kind === k)
                .map((e) => (
                  <li key={e.href + e.name}>
                    <Link href={e.href} onClick={onClose} data-entry data-best={e === best ? "" : undefined}>
                      <span className={styles.name}>{e.name}</span>
                      <span className={styles.dots} aria-hidden />
                      <span className={styles.pg}>
                        <span className={styles.vh}>page </span>
                        {e.page}
                      </span>
                    </Link>
                  </li>
                ))}
            </ul>
          </section>
        ))}
      </div>
    </dialog>
  );
}
