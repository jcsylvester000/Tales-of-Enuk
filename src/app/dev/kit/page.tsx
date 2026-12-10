import type { Metadata } from "next";
import Image from "next/image";
import { asset, allAssets } from "@/lib/assets";
import { PixelSprite } from "@/components/fx/PixelSprite";
import { SettingsPanel } from "./SettingsPanel";
import { PageTurn } from "@/components/chrome/PageTurn";
import { Button } from "@/components/ui/Button";
import { Masthead } from "@/components/magazine/Masthead";
import { CoverLine } from "@/components/magazine/CoverLine";
import { Starburst } from "@/components/magazine/Starburst";
import { Sticker } from "@/components/magazine/Sticker";
import { PowerTip } from "@/components/magazine/PowerTip";
import { MagShot } from "@/components/magazine/MagShot";
import { NewTag } from "@/components/magazine/NewTag";
import { Marquee } from "@/components/magazine/Marquee";
import { Spread } from "@/components/magazine/Spread";
import { DialogFrame } from "@/components/game/DialogFrame";
import { StatBar } from "@/components/game/StatBar";
import { ElementChip, TagChip } from "@/components/game/ElementChip";
import { Particles, type ParticleKind } from "@/components/fx/Particles";
import { Parallax } from "@/components/fx/Parallax";
import { GearLoader } from "@/components/fx/GearLoader";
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
    <PageTurn>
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
          <p className={styles.specDisplay}>Slyderverse Monthly</p>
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

        <section className={styles.section} aria-labelledby="buttons">
          <h2 id="buttons" className={styles.h2}>
            Buttons (K-10)
          </h2>
          <div className={styles.row}>
            <Button>Primary</Button>
            <Button variant="pixel">Pixel</Button>
            <Button variant="ghost">Ghost</Button>
            <Button href="/world" variant="pixel" transitionTypes={["page-forward"]}>
              Link: to The World
            </Button>
            <Button disabled>Disabled</Button>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="magazine">
          <h2 id="magazine" className={styles.h2}>
            Magazine kit (K-11, N-05)
          </h2>
          <Masthead as="p" />
          <div className={styles.coverDemo}>
            <div>
              <CoverLine
                href="/heroes"
                title="7 Heroes Revealed!"
                sub="Full character dossiers inside"
                big
                delay={200}
              />
              <CoverLine
                href="/world"
                title="Map of the Rings"
                sub="Frostfell, the Heartlands and the Sunken Meridian, charted"
                delay={350}
              />
            </div>
            <div>
              <CoverLine
                href="/gallery"
                title="Free Fold-out Poster"
                sub="Neo-Luxor at Dusk, desktop size"
                from="right"
                delay={500}
              />
            </div>
          </div>
          <div className={styles.row}>
            <Starburst href="/heroes">Exclusive first look!</Starburst>
            <Starburst tone="ember" size={130} tilt={-12}>
              HD-2D RPG
            </Starburst>
            <Starburst tone="glow" size={110} tilt={6}>
              New!
            </Starburst>
            <Sticker>Sticker slap</Sticker>
            <Sticker tone="ember" tilt={5}>
              Hot tip
            </Sticker>
            <span>
              Tag <NewTag />
            </span>
          </div>
          <PowerTip>Watch the turn-order ribbon. A well-timed Stun pushes an enemy further down it.</PowerTip>
          <div style={{ height: 16 }} />
          <PowerTip tone="ember" label="Secret!">
            Placeholder tip text. Every real tip gets a source note in the copy pass.
          </PowerTip>
          <div style={{ height: 24 }} />
          <Marquee
            label="News"
            items={[
              "Issue #01 on sale now",
              "Seven heroes revealed",
              "Fold-out poster inside",
              "Decode the Talen glyphs",
            ]}
          />
        </section>

        <section className={styles.section} aria-labelledby="game">
          <h2 id="game" className={styles.h2}>
            Game UI (K-07, K-08, K-09)
          </h2>
          <div className={styles.twoCol}>
            <DialogFrame label="HERO FILE 02 / 07">
              <p className={styles.dialogName}>Lyra</p>
              <ElementChip element="aether" />
              <TagChip>Support</TagChip>
              <TagChip>High Elf</TagChip>
              <StatBar label="MP" grade="S" colourVar="--glow" />
              <StatBar label="M.ATK" grade="A" colourVar="--el-aether" />
              <StatBar label="Speed" grade="B" colourVar="--gold" />
            </DialogFrame>
            <div>
              <p className={styles.note}>All seven element chips:</p>
              {(["fire", "ice", "earth", "light", "shadow", "aether", "physical"] as const).map((e) => (
                <ElementChip key={e} element={e} />
              ))}
            </div>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="shots">
          <h2 id="shots" className={styles.h2}>
            Magazine screenshots (N-03)
          </h2>
          <div className={styles.row}>
            <MagShot
              image={asset("wp02-frostfell-first-snow")}
              alt="Frostfell Post under the first snow"
              caption="Frostfell Post: your first stop. The inn is to the left of the square."
              callouts={[{ x: 30, y: 62, r: 9, arrowFrom: { x: 8, y: 20 } }]}
            />
            <MagShot
              image={asset("wp05-siege-of-ironwood-watch")}
              alt="The siege of Ironwood Watch"
              caption="Hold the gate! Siege battles test your whole party."
              tilt={3}
              callouts={[{ x: 62, y: 40, r: 10 }]}
            />
          </div>
        </section>

        <section aria-labelledby="spread">
          <h2 id="spread" className={`${styles.h2} ${styles.inset}`}>
            Two-page spread (N-01, N-02)
          </h2>
          <Spread
            staples
            label="Spread demo"
            left={
              <div>
                <p className={styles.spreadKicker}>p.14</p>
                <h3 className={`${styles.spreadTitle} ink-bleed`}>Paper, spine and staples</h3>
                <p className={styles.spreadBody}>
                  Yellowed gloss stock, a shadowed spine, centrefold staples, crop marks and a colour bar in the trim.
                  Hover the spread to lift the corner.
                </p>
              </div>
            }
            right={
              <div>
                <PowerTip>On phones the spread folds into one page.</PowerTip>
              </div>
            }
          />
        </section>

        <section className={styles.section} aria-labelledby="fx">
          <h2 id="fx" className={styles.h2}>
            Particles (K-12) and parallax (K-13)
          </h2>
          <div className={styles.fxGrid}>
            {(["snow", "embers", "leaves", "fireflies", "sand", "sparkles"] as ParticleKind[]).map((k) => (
              <div key={k} className={styles.fxBox}>
                <Particles kind={k} density={0.4} />
                <span>{k}</span>
              </div>
            ))}
          </div>
          <div style={{ height: 24 }} />
          <Parallax
            height={360}
            layers={[
              { id: "frostfell-bg", depth: 0.15, alt: "Frostfell under the aurora" },
              { id: "frostfell-mid", depth: 0.5 },
              { id: "frostfell-fg", depth: 1 },
            ]}
          >
            <Particles kind="snow" density={0.6} />
          </Parallax>
        </section>

        <section className={styles.section} aria-labelledby="loader">
          <h2 id="loader" className={styles.h2}>
            Loader (K-17)
          </h2>
          <div className={styles.loaderBox}>
            <GearLoader />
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
    </PageTurn>
  );
}
