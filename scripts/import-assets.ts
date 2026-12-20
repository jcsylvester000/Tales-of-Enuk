/**
 * Copies spoiler-cleared art from the Godot studio folder into public/assets and
 * writes src/content/assets.generated.json (sizes for next/image).
 *
 *   npm run assets
 *
 * Source root: ENUK_GAME_ROOT, or ../../../Godot Games - Engine Creator by default
 * (the website folder sits in Desktop/Ultimate Agency/5 - Final Application/).
 * Re-runnable: every output is regenerated. Never edit public/assets by hand.
 */
import fs from "node:fs";
import path from "node:path";
import sharp, { type OverlayOptions } from "sharp";

type Kind = "image" | "crop" | "pixel" | "pixelate" | "og" | "move-reel" | "layered" | "sheet";
interface Entry {
  id: string;
  src: string;
  kind: Kind;
  out: string;
  spoiler: string;
  use: string;
  maxWidth?: number;
  crop?: { left: number; top: number; width: number; height: number };
  fadeBottom?: number;
  sizes?: number[];
  frameW?: number;
  frameH?: number;
  scale?: number;
  colours?: number;
  grid?: { cols: number; rows: number; frameW: number; frameH: number };
  title?: string;
  download?: boolean;
  hero?: string;
  move?: string;
  tech?: string; // key in move_packages.json "techs" (Double/Triple Techs)
  height?: number;
  step?: number;
  label?: string;
  layers?: string[]; // "layered": same-size plates drawn over src in order (paths relative to the studio folder)
  keyMagenta?: boolean; // "image": the source sits on a flat magenta key; make it transparent and trim the edge
  rows?: string[]; // "sheet": one strip per row (paths relative to the studio folder), all cut on frameW x frameH
}

/** Turns the flat #ff00ff-ish key of the game's pixel props into alpha (with a soft edge), then trims. */
async function keyOutMagenta(src: string): Promise<Buffer> {
  const { data, info } = await sharp(src).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  for (let i = 0; i < data.length; i += 4) {
    const r = data[i], g = data[i + 1], b = data[i + 2];
    // distance from magenta: high red and blue, low green
    const m = Math.min(r, b) - g;
    if (m > 150) data[i + 3] = 0;
    else if (m > 90) {
      data[i + 3] = Math.round(((150 - m) / 60) * 255);
      data[i] = Math.min(r, g + 90); // de-fringe: pull the pink out of the edge pixel
      data[i + 2] = Math.min(b, g + 90);
    }
  }
  return sharp(data, { raw: info }).png().trim().toBuffer();
}
interface Output {
  id: string;
  src: string;
  width: number;
  height: number;
  title?: string;
  download?: string;
  frames?: number;
  frameW?: number;
  frameH?: number;
  cols?: number;
  rows?: number;
}

interface MoveLayer {
  sheet: string;
  off: [number, number];
  fw: number;
  fh: number;
  cols: number;
}

/**
 * A hero's Art as one reel: the game's character layer and effects layer (from the Hero Moves
 * packages, data/battle/move_packages.json) composited per frame, every `step`-th frame kept
 * (24 fps -> 12 fps for the stepped 90s feel), scaled to `height`, laid out in an 8-column grid.
 */
async function moveReel(e: Entry, pkgPath: string, base: string, url: (p: string) => string): Promise<Output> {
  const pkg = JSON.parse(fs.readFileSync(pkgPath, "utf8"));
  let layers: MoveLayer[];
  let move: { frames: number };
  if (e.tech) {
    // A Double/Triple Tech: every hero's right-facing layer, shifted by the hero's stage x, then the effects.
    const tech = pkg.techs?.[e.tech];
    if (!tech) throw new Error(`${e.id}: tech ${e.tech} not in move_packages.json`);
    move = tech;
    layers = [
      ...tech.heroes.map((h: { x: number; layers: { right: MoveLayer } }) => ({
        ...h.layers.right,
        off: [h.layers.right.off[0] + h.x, h.layers.right.off[1]] as [number, number],
      })),
      tech.vfx.right,
    ];
  } else {
    const solo = pkg.solo?.[e.hero!]?.[e.move!];
    if (!solo) throw new Error(`${e.id}: move ${e.hero}/${e.move} not in move_packages.json`);
    move = solo;
    layers = ["char_right", "vfx_right"].map((k) => solo.layers[k]).filter(Boolean);
  }
  const gameDir = path.join(GAME_ROOT, "5 - Final Application", "Enuk - Tales");
  const decoded = await Promise.all(
    layers.map(async (L) => {
      const file = path.join(gameDir, L.sheet.replace("res://", ""));
      const { data, info } = await sharp(file).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
      return { L, data, info };
    }),
  );
  const minX = Math.min(...layers.map((L) => L.off[0]));
  const minY = Math.min(...layers.map((L) => L.off[1]));
  const maxX = Math.max(...layers.map((L) => L.off[0] + L.fw));
  const maxY = Math.max(...layers.map((L) => L.off[1] + L.fh));
  const W = maxX - minX;
  const H = maxY - minY;
  const scale = Math.min((e.height ?? 200) / H, (e.maxWidth ?? 420) / W);
  const fw = Math.round(W * scale);
  const fh = Math.round(H * scale);
  const step = e.step ?? 2;
  const picks: number[] = [];
  for (let i = 0; i < move.frames; i += step) picks.push(i);
  const cols = 8;
  const rows = Math.ceil(picks.length / cols);
  const tiles: OverlayOptions[] = [];
  for (const [n, i] of picks.entries()) {
    const parts: OverlayOptions[] = [];
    for (const { L, data, info } of decoded) {
      const sx = (i % L.cols) * L.fw;
      const sy = Math.floor(i / L.cols) * L.fh;
      if (sy + L.fh > info.height) continue; // this layer has no frame here
      const piece = await sharp(data, { raw: info }).extract({ left: sx, top: sy, width: L.fw, height: L.fh }).png().toBuffer();
      parts.push({ input: piece, left: L.off[0] - minX, top: L.off[1] - minY });
    }
    const frame = await sharp({ create: { width: W, height: H, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
      .composite(parts)
      .png()
      .toBuffer();
    const small = await sharp(frame).resize(fw, fh, { kernel: "lanczos3" }).png().toBuffer();
    tiles.push({ input: small, left: (n % cols) * fw, top: Math.floor(n / cols) * fh });
  }
  const file = `${base}.webp`;
  await sharp({ create: { width: fw * cols, height: fh * rows, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
    .composite(tiles)
    .webp({ quality: 80, alphaQuality: 90, effort: 5 })
    .toFile(file);
  return { id: e.id, src: url(file), width: fw * cols, height: fh * rows, frames: picks.length, frameW: fw, frameH: fh, cols, rows, title: e.label };
}

const ROOT = process.cwd();
const GAME_ROOT = path.resolve(
  process.env.ENUK_GAME_ROOT ?? path.join(ROOT, "..", "..", "..", "Godot Games - Engine Creator"),
);
const PUBLIC = path.join(ROOT, "public", "assets");
const manifest: { entries: Entry[] } = JSON.parse(
  fs.readFileSync(path.join(ROOT, "scripts", "asset-manifest.json"), "utf8"),
);

/** Spoiler guard: only "None" (optionally annotated, e.g. "None (prologue)") may ship. */
const cleared = (s: string) => /^None\b/.test(s);

async function run() {
  if (!fs.existsSync(GAME_ROOT)) {
    throw new Error(
      `Game folder not found: ${GAME_ROOT}\nSet ENUK_GAME_ROOT to the "Godot Games - Engine Creator" folder.`,
    );
  }
  const results: Output[] = [];
  const failures: string[] = [];

  // ENUK_ONLY=prefix1,prefix2 imports just the matching entries and keeps the rest of
  // assets.generated.json as it is (handy when only part of the game folder is available).
  const only = (process.env.ENUK_ONLY ?? "").split(",").map((x) => x.trim()).filter(Boolean);
  for (const e of manifest.entries) {
    if (only.length && !only.some((p) => e.id.startsWith(p))) continue;
    if (!cleared(e.spoiler)) {
      failures.push(`${e.id}: spoiler label "${e.spoiler}" is not cleared; skipped`);
      continue;
    }
    const src = path.join(GAME_ROOT, e.src);
    if (!fs.existsSync(src)) {
      failures.push(`${e.id}: missing source ${e.src}`);
      continue;
    }
    const base = path.join(PUBLIC, e.out);
    fs.mkdirSync(path.dirname(base), { recursive: true });
    const url = (p: string) => "/assets/" + path.relative(PUBLIC, p).split(path.sep).join("/");

    if (e.kind === "image") {
      let input: string | Buffer = e.keyMagenta ? await keyOutMagenta(src) : src;
      if (e.crop) {
        // Reframe a picture (e.g. a bust whose source framing is off-centre) before scaling.
        input = await sharp(input).extract(e.crop).ensureAlpha().png().toBuffer();
        if (e.fadeBottom) {
          const { width, height } = e.crop;
          const fade = Buffer.from(
            `<svg width="${width}" height="${height}"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1">` +
              `<stop offset="${(1 - e.fadeBottom / height).toFixed(3)}" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/>` +
              `</linearGradient></defs><rect width="100%" height="100%" fill="url(#g)"/></svg>`,
          );
          input = await sharp(input).composite([{ input: fade, blend: "dest-in" }]).png().toBuffer();
        }
      }
      const img = sharp(input);
      const meta = await img.metadata();
      const w = Math.min(meta.width ?? 1920, e.maxWidth ?? 1920);
      const file = `${base}.webp`;
      const info = await img
        .resize({ width: w, withoutEnlargement: true })
        .webp({ quality: 82, effort: 5 })
        .toFile(file);
      const out: Output = { id: e.id, src: url(file), width: info.width, height: info.height, title: e.title };
      if (e.download) {
        // Full-size download at native resolution (sources are 1672x941; no upscaling here).
        const dl = `${base}-download.jpg`;
        await sharp(src).jpeg({ quality: 92, mozjpeg: true }).toFile(dl);
        out.download = url(dl);
      }
      results.push(out);
    } else if (e.kind === "layered" && e.layers?.length) {
      // A town's parallax plates (far + mid) flattened into one picture, then optionally cropped and scaled.
      const missing = e.layers.filter((l) => !fs.existsSync(path.join(GAME_ROOT, l)));
      if (missing.length) {
        failures.push(`${e.id}: missing layer ${missing.join(", ")}`);
        continue;
      }
      const over: OverlayOptions[] = e.layers.map((l) => ({ input: path.join(GAME_ROOT, l), left: 0, top: 0 }));
      let flat = await sharp(src).ensureAlpha().composite(over).png().toBuffer();
      if (e.crop) flat = await sharp(flat).extract(e.crop).png().toBuffer();
      const file = `${base}.webp`;
      const info = await sharp(flat)
        .resize({ width: e.maxWidth ?? 1280, withoutEnlargement: true })
        .flatten({ background: "#000" })
        .webp({ quality: 82, effort: 5 })
        .toFile(file);
      results.push({ id: e.id, src: url(file), width: info.width, height: info.height, title: e.title });
    } else if (e.kind === "crop" && e.crop) {
      let cropped = await sharp(src).extract(e.crop).ensureAlpha().png().toBuffer();
      if (e.fadeBottom) {
        // The gear's lower teeth overlap the wordmark: fade the last rows out instead of cutting hard.
        const { width, height } = e.crop;
        const fade = Buffer.from(
          `<svg width="${width}" height="${height}"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1">` +
            `<stop offset="${(1 - e.fadeBottom / height).toFixed(3)}" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/>` +
            `</linearGradient></defs><rect width="100%" height="100%" fill="url(#g)"/></svg>`,
        );
        cropped = await sharp(cropped)
          .composite([{ input: fade, blend: "dest-in" }])
          .png()
          .toBuffer();
      }
      cropped = await sharp(cropped).trim().png().toBuffer();
      const meta = await sharp(cropped).metadata();
      const file = `${base}.png`;
      await sharp(cropped).png({ compressionLevel: 9 }).toFile(file);
      results.push({ id: e.id, src: url(file), width: meta.width ?? 0, height: meta.height ?? 0 });
      for (const s of e.sizes ?? []) {
        await sharp(cropped)
          .resize(s, s, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
          .png()
          .toFile(`${base}-${s}.png`);
      }
    } else if (e.kind === "pixel") {
      // True pixel art: copied losslessly; CSS scales it with image-rendering: pixelated.
      const file = `${base}.png`;
      const info = await sharp(src).png({ compressionLevel: 9 }).toFile(file);
      results.push({
        id: e.id,
        src: url(file),
        width: info.width,
        height: info.height,
        ...(e.grid
          ? {
              cols: e.grid.cols,
              rows: e.grid.rows,
              frameW: e.grid.frameW,
              frameH: e.grid.frameH,
              frames: e.grid.cols * e.grid.rows,
            }
          : {}),
      });
    } else if (e.kind === "sheet" && e.rows && e.frameW && e.frameH && e.scale) {
      // Batch 15 Canon sprite strips (one animation per direction) -> one grid sheet, rows in the given order,
      // every cell scaled by the same factor so the feet line stays put. Small sheets are lossless WebP; big ones q90.
      const fw = Math.round(e.frameW * e.scale);
      const fh = Math.round(e.frameH * e.scale);
      const meta = await sharp(path.join(GAME_ROOT, e.rows[0])).metadata();
      const cols = Math.max(1, Math.round((meta.width ?? e.frameW) / e.frameW));
      const tiles: OverlayOptions[] = [];
      for (let r = 0; r < e.rows.length; r++) {
        const rowSrc = path.join(GAME_ROOT, e.rows[r]);
        for (let c = 0; c < cols; c++) {
          const tile = await sharp(rowSrc)
            .extract({ left: c * e.frameW, top: 0, width: e.frameW, height: e.frameH })
            .resize(fw, fh, { kernel: "lanczos3" })
            .png()
            .toBuffer();
          tiles.push({ input: tile, left: c * fw, top: r * fh });
        }
      }
      const file = `${base}.webp`;
      const info = await sharp({
        create: { width: fw * cols, height: fh * e.rows.length, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } },
      })
        .composite(tiles)
        .webp(e.scale >= 0.4 ? { quality: 90, alphaQuality: 100, effort: 6 } : { lossless: true, effort: 6 })
        .toFile(file);
      results.push({
        id: e.id,
        src: url(file),
        width: info.width,
        height: info.height,
        cols,
        rows: e.rows.length,
        frameW: fw,
        frameH: fh,
        frames: cols * e.rows.length,
      });
    } else if (e.kind === "pixelate" && e.frameW && e.frameH && e.scale) {
      // Painterly 8-frame battle idle -> pixel idle: downscale each frame, then cut to a small palette.
      const meta = await sharp(src).metadata();
      const frames = Math.max(1, Math.round((meta.width ?? e.frameW) / e.frameW));
      const fw = Math.round(e.frameW * e.scale);
      const fh = Math.round(e.frameH * e.scale);
      const tiles: OverlayOptions[] = [];
      for (let i = 0; i < frames; i++) {
        const tile = await sharp(src)
          .extract({ left: i * e.frameW, top: 0, width: e.frameW, height: e.frameH })
          .resize(fw, fh, { kernel: "lanczos3" })
          .png()
          .toBuffer();
        tiles.push({ input: tile, left: i * fw, top: 0 });
      }
      const sheet = await sharp({
        create: { width: fw * frames, height: fh, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } },
      })
        .composite(tiles)
        .png()
        .toBuffer();
      // Hard alpha edge (pixel art has no soft edges) + limited palette.
      const { data, info } = await sharp(sheet).raw().toBuffer({ resolveWithObject: true });
      for (let p = 3; p < data.length; p += 4) data[p] = data[p] > 110 ? 255 : 0;
      const file = `${base}.png`;
      await sharp(data, { raw: info })
        .png({ palette: true, colours: e.colours ?? 40, dither: 0 })
        .toFile(file);
      results.push({
        id: e.id,
        src: url(file),
        width: fw * frames,
        height: fh,
        frames,
        frameW: fw,
        frameH: fh,
        cols: frames,
        rows: 1,
      });
    } else if (e.kind === "move-reel" && ((e.hero && e.move) || e.tech)) {
      results.push(await moveReel(e, src, base, url));
    } else if (e.kind === "og") {
      const file = `${base}.jpg`;
      await sharp(src)
        .resize(1200, 630, { fit: "cover", position: "centre" })
        .jpeg({ quality: 86, mozjpeg: true })
        .toFile(file);
      results.push({ id: e.id, src: url(file), width: 1200, height: 630 });
    } else {
      failures.push(`${e.id}: unsupported kind ${e.kind}`);
    }
    process.stdout.write(".");
  }

  const genPath = path.join(ROOT, "src", "content", "assets.generated.json");
  const fresh = Object.fromEntries(results.map((r) => [r.id, r]));
  const old: Record<string, Output> = only.length && fs.existsSync(genPath) ? JSON.parse(fs.readFileSync(genPath, "utf8")) : {};
  // keep manifest order; a partial run overlays its fresh entries on the previous file
  const map = Object.fromEntries(
    manifest.entries.filter((e) => fresh[e.id] || old[e.id]).map((e) => [e.id, fresh[e.id] ?? old[e.id]]),
  );
  fs.writeFileSync(genPath, JSON.stringify(map, null, 2) + "\n");
  console.log(`\n${results.length} assets written to public/assets.`);
  if (failures.length) {
    console.error(`${failures.length} problem(s):\n - ` + failures.join("\n - "));
    process.exitCode = 1;
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
