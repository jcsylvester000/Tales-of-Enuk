import type { Metadata } from "next";
import Image from "next/image";
import { asset, allAssets } from "@/lib/assets";
import { PixelSprite } from "@/components/fx/PixelSprite";
import { SettingsPanel } from "./SettingsPanel";
import styles from "./kit.module.css";

export const metadata: Metadata = {
  title: "Design kit",
  robots: { index: false, follow: false },
};

const PALETTE = [
  ["Ink", "--ink", "#121A2E"],
  ["Midnight Navy", "--night", "#1F2A44"],
  ["Methrill Brass", "--brass", "#B08D3B"],
  ["Solar Gold", "--gold", "#E8C86A"],
  ["Methrill Glow", "--glow", "#2FA6B8"],
  ["Ember", "--ember", "#D9542B"],
  ["Shadow Violet", "--violet", "#5B4B8A"],
  ["Parchment", "--parchment", "#F4ECD6"],
  ["Slate", "--slate", "#4A5568"],
] as const;

const ELEMENTS = [
  ["Fire", "--el-fire"],
  ["Ice / Water", "--el-ice"],
  ["Earth", "--el-earth"],
  ["Light", "--el-light"],
  ["Shadow", "--el-shadow"],
  ["Aether", "--el-aether"],
  ["Physical", "--el-physical"],
] as const;

const HEROES = ["malakor", "lyra", "vesper", "kaelen", "bardock", "cera", "syd"] as const;

export default function KitPage() {
  const mark = asset("mark");
  return (
    <main id="main" className={styles.page}>
      <header className={styles.header}>
        <Image src={mark.src} alt="" width={64} height={Math.round((64 * mark.height) / mark.width)} />
        <div>
          <h1 className={styles.h1}>Design kit</h1>
          <p className={styles.lede}>
            Tokens, type, textures and imported art for the Enuk site. Internal page, not indexed.
          </p>
        </div>
      </header>

      <section className={styles.section} aria-labelledby="palette">
        <h2 id="palette" className={styles.h2}>
          Core palette
        </h2>
        <ul className={styles.swatches}>
          {PALETTE.map(([name, v, hex]) => (
            <li key={v} className={styles.swatch}>
              <span className={styles.chip} style={{ background: `var(${v})` }} />
              <b>{name}</b>
              <code>{hex}</code>
            </li>
          ))}
        </ul>
        <h3 className={styles.h3}>Elements (Affinity Wheel)</h3>
        <ul className={styles.elements}>
          {ELEMENTS.map(([name, v]) => (
            <li key={v} className={styles.element} style={{ background: `var(${v})` }}>
              {name}
            </li>
          ))}
        </ul>
      </section>

      <section className={styles.section} aria-labelledby="type">
        <h2 id="type" className={styles.h2}>
          Type
        </h2>
        <p className={styles.specDisplay}>Methrill Monthly</p>
        <p className={styles.note}>Bungee · magazine voice: masthead, cover lines, Power Tips</p>
        <p className={styles.specBrand}>Malakor · Frostfell Rim</p>
        <p className={styles.note}>Cinzel · names and places, rare</p>
        <p className={styles.specLore}>A world of golden light, and the shadow that pays for it.</p>
        <p className={styles.note}>Cormorant Garamond · lore and story</p>
        <p className={styles.specSans}>Seven strangers, one failing world. Pick a hero to read their file.</p>
        <p className={styles.note}>Nunito Sans · interface and body copy</p>
        <p className={styles.specPixel}>PRESS START · PAGE 14 · HP 1450</p>
        <p className={styles.note}>Press Start 2P · HUD, tabs, folios (small sizes only)</p>
      </section>

      <section className={styles.section} aria-labelledby="textures">
        <h2 id="textures" className={styles.h2}>
          Textures and shadows
        </h2>
        <div className={styles.texGrid}>
          <div className={`${styles.tex} tex-halftone`}>Halftone</div>
          <div className={`${styles.tex} ${styles.parch} tex-grain`}>Parchment + grain</div>
          <div className={`${styles.tex} tex-scanlines`}>Scanlines</div>
          <div className={`${styles.tex} ${styles.burst} clip-starburst`}>Starburst</div>
          <div className={`${styles.tex} ${styles.paste}`}>
            <span className="tape" style={{ top: -12, left: 30 }} />
            Tape
          </div>
          <div className={`${styles.tex} ${styles.dialog}`}>Dialog frame</div>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="pixel">
        <h2 id="pixel" className={styles.h2}>
          Pixel heroes
        </h2>
        <p className={styles.note}>
          Malakor and Lyra are the game&apos;s own pixel sprites. The other idles are made by the import script from
          each hero&apos;s 8-frame battle idle (shrunk, then cut to 40 colours).
        </p>
        <ul className={styles.sprites}>
          {HEROES.map((h) => (
            <li key={h}>
              <PixelSprite id={`${h}-px-idle`} scale={2} fps={8} label={`${h} idle`} />
              <span>{h}</span>
            </li>
          ))}
          <li>
            <PixelSprite id="malakor-px-walk" row={2} scale={2} fps={8} label="Malakor walking right" />
            <span>walk</span>
          </li>
        </ul>
      </section>

      <section className={styles.section} aria-labelledby="settings">
        <h2 id="settings" className={styles.h2}>
          Visitor settings
        </h2>
        <SettingsPanel />
      </section>

      <section className={styles.section} aria-labelledby="assets">
        <h2 id="assets" className={styles.h2}>
          Imported art
        </h2>
        <p className={styles.note}>{allAssets().length} assets from scripts/asset-manifest.json.</p>
        <ul className={styles.thumbs}>
          {allAssets()
            .filter((a) => a.src.endsWith(".webp"))
            .map((a) => (
              <li key={a.id}>
                <Image
                  src={a.src}
                  alt={a.title ?? a.id}
                  width={a.width}
                  height={a.height}
                  sizes="160px"
                  loading="eager"
                />
                <code>{a.id}</code>
              </li>
            ))}
        </ul>
      </section>
    </main>
  );
}
