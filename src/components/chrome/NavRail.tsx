"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { SECTIONS, SUBSCRIBE, sectionFor } from "@/content/site";
import { asset } from "@/lib/assets";
import { NavWalker } from "./NavWalker";
import { IndexButton } from "@/components/index/IndexButton";
import { MobileMenu } from "./MobileMenu";
import { SettingsRow } from "./SettingsRow";
import styles from "./NavRail.module.css";

/**
 * K-01 Sticky brass nav rail. Pixel tabs; the active tab becomes a gold cartridge label.
 * A Methrill vein of light runs along the underline (AN-01). A pixel hero walks the rail (AN-03).
 */
export function NavRail() {
  const pathname = usePathname();
  const current = sectionFor(pathname);
  const mark = asset("mark");
  return (
    <header className={styles.rail} style={{ viewTransitionName: "site-header" }}>
      <div className={styles.inner}>
        <Link href="/" className={styles.mark} aria-label="ENUK – Tales of Luna, cover" transitionTypes={["page-back"]}>
          <Image src={mark.src} alt="" width={40} height={Math.round((40 * mark.height) / mark.width)} priority />
          <span>ENUK</span>
        </Link>
        <nav aria-label="Magazine sections" className={styles.tabs}>
          <ul>
            {SECTIONS.map((s, i) => {
              const active = s.href === current?.href;
              const currentIndex = SECTIONS.findIndex((x) => x.href === current?.href);
              return (
                <li key={s.href}>
                  <Link
                    href={s.href}
                    className={styles.tab}
                    aria-current={active ? "page" : undefined}
                    transitionTypes={[i >= currentIndex ? "page-forward" : "page-back"]}
                    aria-label={s.short ? s.label : undefined}
                  >
                    {s.short ? (
                      <>
                        <span className={styles.long}>{s.label}</span>
                        <span className={styles.short}>{s.short}</span>
                      </>
                    ) : (
                      s.label
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        <div className={styles.end}>
          <IndexButton />
          <SettingsRow compact />
          <Link
            href={SUBSCRIBE.href}
            className={styles.wishlist}
            aria-current={current?.href === SUBSCRIBE.href ? "page" : undefined}
            transitionTypes={["page-forward"]}
          >
            {SUBSCRIBE.label}
          </Link>
          <MobileMenu />
        </div>
      </div>
      <span className={styles.lights} aria-hidden />
      <NavWalker />
    </header>
  );
}
