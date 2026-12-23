import { SMASH, T, type Bit, type Smash } from "./smash-engine";

/** Batch 18 Smash and Clash, drawing only (canvas 2D). Reads the engine, never changes it. */
export type Art = Record<string, HTMLImageElement>;
const DIR = "/assets/arcade/smash/";
export const ART = [
  "hero",
  "frost",
  "sonic-blade",
  "frost-crawler",
  "rime-gnasher",
  "aurora-wisp",
  "permafrost-squall",
  "hoar-broodling",
  "ice-behemoth",
  "explosion",
  "aircraft",
  "mekka",
  "far",
  "mid",
];

export function loadArt(): Promise<Art> {
  const art: Art = {};
  return Promise.all(
    ART.map(
      (n) =>
        new Promise<void>((done, fail) => {
          const im = new Image();
          im.onload = () => done();
          im.onerror = () => fail(new Error(n));
          im.src = `${DIR}${n}.webp`;
          art[n] = im;
        }),
    ),
  ).then(() => art);
}

const TILE: Record<string, number> = { X: 1, B: 5, "~": 4, "=": 2, "^": 3 };
const FONT = "ui-rounded, system-ui, sans-serif";
const POWER_COLOR: Record<string, string> = {
  blade: "#73f2ff",
  gauntlet: "#ffc74d",
  boots: "#8cff99",
  ward: "#d9bfff",
};

export interface View {
  w: number;
  h: number;
  cx: number;
  cy: number;
  calm: boolean; // reduced motion: no shake, no flashes, still backdrop
}

export function camera(g: Smash, v: View, snap = false) {
  const h = g.hero;
  let x = h.x + h.face * 60 - v.w / 2;
  x = g.inArena
    ? Math.max(g.arena.x0 - 32, Math.min(g.arena.x1 + 32 - v.w, x))
    : Math.max(0, Math.min(g.W * T - v.w, x));
  const y = Math.max(0, Math.min(g.H * T - v.h, h.y - v.h * 0.66));
  const k = snap ? 1 : 0.1;
  v.cx += (x - v.cx) * k;
  v.cy += (y - v.cy) * (snap ? 1 : 0.13);
}

function text(c: CanvasRenderingContext2D, s: string, x: number, y: number, size: number, color: string, w = 4) {
  c.font = `800 ${size}px ${FONT}`;
  c.lineWidth = w;
  c.lineJoin = "round";
  c.strokeStyle = "rgba(8,12,30,0.85)";
  c.strokeText(s, x, y);
  c.fillStyle = color;
  c.fillText(s, x, y);
}

function sprite(
  c: CanvasRenderingContext2D,
  im: HTMLImageElement,
  x: number,
  y: number,
  w: number,
  h: number,
  flip: boolean,
  rot = 0,
  sx = 1,
  sy = 1,
) {
  c.save();
  c.translate(x, y);
  c.rotate(rot);
  c.scale(flip ? -sx : sx, sy);
  c.drawImage(im, -w / 2, -h, w, h);
  c.restore();
}

function drawHero(
  c: CanvasRenderingContext2D,
  art: Art,
  anim: string,
  frame: number,
  x: number,
  y: number,
  face: number,
  rot = 0,
) {
  const f = SMASH.anims[anim][frame] ?? SMASH.anims.idle[0];
  const [rx, ry, rw, rh] = f.r;
  c.save();
  c.translate(x, y - 46);
  c.rotate(rot);
  c.translate(0, 46);
  c.scale(face, 1);
  c.drawImage(art.hero, rx, ry, rw, rh, -f.a[0], -f.a[1], rw, rh);
  c.restore();
}

/** The war in the distance: aircraft with tracers, a Mekka on the ridge, shell bursts. Behind play, never touches it. */
function war(c: CanvasRenderingContext2D, g: Smash, art: Art, v: View) {
  const t = v.calm ? 4 : g.time;
  c.globalAlpha = 0.85;
  for (let i = 0; i < 3; i++) {
    const span = v.w + 500;
    const x = ((((t * (46 + i * 17) + i * 420 - v.cx * 0.12) % span) + span) % span) - 200;
    const y = 60 + i * 46 + Math.sin(t * 1.4 + i) * 7;
    c.drawImage(art.aircraft, x, y, 96 - i * 14, 49 - i * 7);
    if (Math.floor(t * 9 + i * 3) % 5 < 2) {
      c.strokeStyle = "#ffe3a0";
      c.lineWidth = 2;
      c.beginPath();
      c.moveTo(x + 90 - i * 14, y + 30);
      c.lineTo(x + 150 + i * 10, y + 62 + i * 9);
      c.stroke();
    }
  }
  const mx = v.w * 0.72 - ((v.cx * 0.2) % (v.w * 1.6));
  c.globalAlpha = 0.55;
  c.drawImage(art.mekka, mx < -160 ? mx + v.w * 1.6 : mx, v.h * 0.44 + Math.sin(t * 2) * 3, 120, 121);
  c.globalAlpha = 0.8;
  for (let i = 0; i < 4; i++) {
    const k = (t * 0.55 + i * 0.27) % 1;
    const seed = Math.floor(t * 0.55 + i * 0.27) * 7 + i * 13;
    if (k > 0.3 || v.calm) continue;
    const s = 34 + (seed % 5) * 9 + k * 40;
    c.globalAlpha = 0.85 * (1 - k / 0.3);
    c.drawImage(art.explosion, ((seed * 97) % v.w) - s / 2, v.h * 0.3 + ((seed * 31) % 130) - s / 2, s, s * 0.87);
  }
  c.globalAlpha = 1;
}

function wrap(c: CanvasRenderingContext2D, im: HTMLImageElement, v: View, k: number, y: number) {
  const w = im.naturalWidth;
  let x = -((v.cx * k) % w);
  if (x > 0) x -= w;
  for (; x < v.w; x += w) c.drawImage(im, Math.round(x), y);
}

function drawBit(c: CanvasRenderingContext2D, b: Bit, art: Art) {
  const k = b.t / b.life;
  c.globalAlpha = Math.max(0, 1 - k);
  if (b.kind === "dust" || b.kind === "spark") {
    c.fillStyle = b.color;
    const s = b.size * (b.kind === "dust" ? 1 + k : 1 - k * 0.5);
    c.fillRect(b.x - s / 2, b.y - s / 2, s, s);
  } else if (b.kind === "ring") {
    c.strokeStyle = b.color;
    c.lineWidth = Math.max(1, 7 * (1 - k));
    c.beginPath();
    c.arc(b.x, b.y, b.size * (0.2 + 0.8 * k), 0, Math.PI * 2);
    c.stroke();
  } else if (b.kind === "boom") {
    const s = b.size * (0.6 + 0.6 * k);
    c.drawImage(art.explosion, b.x - s / 2, b.y - s / 2, s, s * 0.87);
  } else if (b.kind === "ghost") {
    c.globalAlpha = 0.35 * (1 - k);
    drawHero(c, art, b.color, b.n ?? 0, b.x, b.y, b.face ?? 1);
  } else if (b.kind === "text") {
    c.textAlign = "center";
    text(c, b.text ?? "", b.x, b.y, b.size, b.color);
  } else if (b.kind === "arc") {
    // the sword stroke: a crescent swept down, up, or right over the head
    const [a0, a1] = b.n === 1 ? [-118, 42] : b.n === 2 ? [48, -112] : [-160, 70];
    const rad = Math.PI / 180;
    const head = a0 + (a1 - a0) * Math.min(1, k * 1.8);
    const tail = a0 + (a1 - a0) * Math.max(0, k * 1.8 - 0.8);
    c.save();
    c.translate(b.x, b.y);
    c.scale(b.face ?? 1, 1);
    c.lineCap = "round";
    for (const [w, col] of [
      [24, b.color],
      [9, "#ffffff"],
    ] as const) {
      c.strokeStyle = col;
      c.lineWidth = w * (1 - k * 0.6);
      c.beginPath();
      c.arc(0, 0, b.size * 0.82, tail * rad, head * rad, a1 < a0);
      c.stroke();
    }
    c.restore();
  }
  c.globalAlpha = 1;
}

function drawPick(c: CanvasRenderingContext2D, ch: string, x: number, y: number, t: number) {
  const by = y + Math.sin(t * 3 + x) * 3;
  const r = SMASH.rules.pickups[ch];
  c.textAlign = "center";
  if (r.kind === "shard") {
    c.fillStyle = "#5fe9ff";
    c.strokeStyle = "#0d2b52";
    c.lineWidth = 2;
    c.beginPath();
    c.moveTo(x, by - 11);
    c.lineTo(x + 7 * Math.abs(Math.cos(t * 2 + x)) + 1, by);
    c.lineTo(x, by + 11);
    c.lineTo(x - 7 * Math.abs(Math.cos(t * 2 + x)) - 1, by);
    c.closePath();
    c.fill();
    c.stroke();
    return;
  }
  const [bg, label] =
    r.kind === "heal"
      ? ["#ff6b7d", r.amount === 100 ? "♥♥" : "♥"]
      : r.kind === "burst"
        ? ["#ffd24a", "✦"]
        : r.kind === "life"
          ? ["#ffffff", "1UP"]
          : [POWER_COLOR[r.power ?? ""], ch];
  c.fillStyle = bg;
  c.strokeStyle = "#0d1430";
  c.lineWidth = 3;
  c.beginPath();
  c.arc(x, by, r.kind === "power" ? 17 : 13, 0, Math.PI * 2);
  c.fill();
  c.stroke();
  c.fillStyle = "#0d1430";
  c.font = `800 ${label.length > 2 ? 10 : 15}px ${FONT}`;
  c.fillText(label, x, by + 5);
}

export function draw(c: CanvasRenderingContext2D, g: Smash, art: Art, v: View) {
  const h = g.hero;
  const t = g.time;
  c.imageSmoothingEnabled = true;
  c.drawImage(art.far, 0, 0, 8, 8, 0, 0, v.w, v.h);
  const slack = v.cy / Math.max(1, g.H * T - v.h);
  wrap(c, art.far, v, v.calm ? 0 : 0.08, -(art.far.naturalHeight - v.h) * slack);
  war(c, g, art, v);
  wrap(c, art.mid, v, v.calm ? 0 : 0.28, v.h - art.mid.naturalHeight + (1 - slack) * 90);
  c.fillStyle = "rgba(40,40,90,0.18)";
  c.fillRect(0, 0, v.w, v.h);

  c.save();
  const sh = v.calm ? 0 : g.shake;
  c.translate(
    -Math.round(v.cx) + (sh ? Math.sin(t * 91) * sh * 0.6 : 0),
    -Math.round(v.cy) + (sh ? Math.cos(t * 77) * sh * 0.6 : 0),
  );
  /* tiles */
  const x0 = Math.max(0, Math.floor(v.cx / T) - 1);
  const x1 = Math.min(g.W - 1, Math.floor((v.cx + v.w) / T) + 1);
  const y0 = Math.max(0, Math.floor(v.cy / T) - 1);
  const y1 = Math.min(g.H - 1, Math.floor((v.cy + v.h) / T) + 1);
  const solid = (x: number, y: number) => {
    const ch = g.rows[y]?.[x];
    return ch === "#" || ch === "~" || ch === "X";
  };
  for (let y = y0; y <= y1; y++)
    for (let x = x0; x <= x1; x++) {
      const ch = g.rows[y][x];
      if (ch === " ") continue;
      const i = ch === "#" ? (!solid(x, y - 1) ? 0 : solid(x, y - 2) && solid(x, y - 3) ? 6 : 1) : TILE[ch];
      c.drawImage(art.frost, i * T + 0.5, 0.5, T - 1, T - 1, x * T, y * T, T + 0.8, T + 0.8); // no seams when scaled
      if (ch === "X") {
        c.strokeStyle = "#ffc74d";
        c.lineWidth = 2;
        c.beginPath();
        c.moveTo(x * T + 6, y * T);
        c.lineTo(x * T + 18, y * T + 14);
        c.lineTo(x * T + 10, y * T + T);
        c.stroke();
      }
    }
  for (const l of g.lifts)
    for (let i = 0; i < SMASH.lift.w; i++) c.drawImage(art.frost, 2 * T, 0, T, T, l.x + i * T, l.y, T, T);
  for (const f of g.flags) {
    c.fillStyle = "#20284f";
    c.fillRect(f.x - 2, f.y - 74, 4, 74);
    c.fillStyle = f.on ? "#ffd24a" : "#8ea0c8";
    c.beginPath();
    c.moveTo(f.x + 2, f.y - 74);
    c.lineTo(f.x + 38, f.y - 61 + (v.calm ? 0 : Math.sin(t * 5) * 3));
    c.lineTo(f.x + 2, f.y - 48);
    c.fill();
  }
  for (const p of g.picks) if (p.x > v.cx - 40 && p.x < v.cx + v.w + 40) drawPick(c, p.c, p.x, p.y, v.calm ? 0 : t);

  /* foes */
  for (const f of g.foes) {
    if (f.x < v.cx - 140 || f.x > v.cx + v.w + 140) continue;
    const moving = Math.abs(f.vx) > 10;
    const rot = f.def.ai === "flyer" ? Math.sin(f.t * 3) * 0.07 : moving ? Math.sin(f.t * 9) * 0.06 : 0;
    const tell = f.st === "tell";
    const sq = f.flash > 0 ? 1.15 : 1;
    if (f.flash > 0) c.filter = "brightness(2.6)";
    else if (tell && Math.floor(f.stT * 18) % 2 === 0) c.filter = "brightness(1.6)";
    sprite(
      c,
      art[f.def.id],
      f.x + (tell ? Math.sin(f.stT * 80) * 3 : 0),
      f.y - (moving ? Math.abs(Math.sin(f.t * 8)) * 4 : 0),
      f.def.w,
      f.def.h,
      f.def.faces === "right" ? f.dir < 0 : f.dir > 0,
      rot,
      sq,
      (f.def.ai === "flyer" ? 1 + Math.sin(f.t * 12) * 0.05 : 1) / sq,
    );
    c.filter = "none";
    if (tell) {
      c.textAlign = "center";
      text(c, "!", f.x, f.y - f.def.h - 8, 24, "#ffd24a");
    }
  }

  /* the boss */
  const b = g.boss;
  if (b.on && (!b.dead || g.phaseT < 1)) {
    const { w, h: bh, id } = SMASH.boss;
    const shiver = b.st === "charge" && b.stT < 0.7 ? Math.sin(b.stT * 70) * 4 : 0;
    const crouch = b.st === "slam" && b.stT < 0.35 ? 0.88 : 1;
    if (b.dead) c.globalAlpha = Math.max(0, 1 - g.phaseT);
    if (b.flash > 0) c.filter = "brightness(1.9)";
    c.fillStyle = "rgba(10,14,40,0.35)";
    c.beginPath();
    c.ellipse(b.x, g.floor(), w * 0.4, 12, 0, 0, Math.PI * 2);
    c.fill();
    sprite(
      c,
      art[id],
      b.x + shiver,
      b.y,
      w,
      bh,
      b.dir < 0,
      b.st === "dazed" ? Math.sin(b.stT * 6) * 0.04 : 0,
      1,
      crouch * (1 + Math.sin(t * 2.4) * 0.012),
    );
    c.filter = "none";
    c.globalAlpha = 1;
    c.textAlign = "center";
    if (b.st === "dazed" && !b.dead) text(c, "★  ★  ★", b.x + b.dir * 120, b.y - bh * 0.8, 20, "#ffd24a");
    if (b.st === "charge" && b.stT < 0.7) text(c, "!", b.x + b.dir * 130, b.y - bh * 0.82, 40, "#ff7a6b");
  }

  /* shots */
  for (const s of g.shots) {
    if (s.wait > 0) {
      c.fillStyle = "rgba(255,70,60,0.35)";
      c.beginPath();
      c.ellipse(s.x, g.floor() - 2, 26, 7, 0, 0, Math.PI * 2);
      c.fill();
      continue;
    }
    c.save();
    c.translate(s.x, s.y);
    if (s.kind === "blade") {
      const f = Math.floor(t * 18) % 4;
      const k = s.pierce ? 1.35 : 1;
      c.rotate(Math.atan2(s.vy, Math.abs(s.vx)) * Math.sign(s.vx));
      c.scale(Math.sign(s.vx) * k, k);
      c.drawImage(art["sonic-blade"], f * 77, 0, 77, 60, -38, -30, 77, 60);
    } else {
      if (s.kind === "ice") c.rotate(Math.atan2(s.vy, s.vx));
      if (s.kind === "icicle") c.rotate(Math.PI / 2);
      const l = s.kind === "ice" ? 15 : s.kind === "icicle" ? 26 : 0;
      c.fillStyle = "#c9f4ff";
      c.strokeStyle = "#2a63b8";
      c.lineWidth = 3;
      c.beginPath();
      if (s.kind === "wave") {
        c.moveTo(-26, 0);
        c.lineTo(-10, -26);
        c.lineTo(-2, -12);
        c.lineTo(8, -44);
        c.lineTo(16, -14);
        c.lineTo(26, 0);
      } else {
        c.moveTo(l, 0);
        c.lineTo(-l * 0.5, -8);
        c.lineTo(-l, 0);
        c.lineTo(-l * 0.5, 8);
      }
      c.closePath();
      c.fill();
      c.stroke();
    }
    c.restore();
  }

  /* Malakor */
  for (const x of g.bits) if (x.kind === "ghost") drawBit(c, x, art);
  c.fillStyle = "rgba(10,14,40,0.3)";
  if (h.ground) {
    c.beginPath();
    c.ellipse(h.x, h.y, 22, 5, 0, 0, Math.PI * 2);
    c.fill();
  }
  if (h.power) {
    c.globalAlpha = 0.28 + (v.calm ? 0 : Math.sin(t * 6) * 0.08);
    c.fillStyle = POWER_COLOR[h.power];
    c.beginPath();
    c.ellipse(h.x, h.y - 46, 38, 56, 0, 0, Math.PI * 2);
    c.fill();
    c.globalAlpha = 1;
  }
  if (!(h.inv > 0 && h.st !== "burst" && h.st !== "dead" && Math.floor(t * 16) % 2 === 0) || v.calm)
    drawHero(c, art, h.anim, h.frame, h.x, h.y, h.face, h.rot);
  if (h.st === "guard") {
    c.strokeStyle = "rgba(170,245,255,0.9)";
    c.lineWidth = 6;
    c.beginPath();
    c.ellipse(h.x, h.y - 48, 40, 52, 0, h.face > 0 ? -1.2 : Math.PI - 1.2, h.face > 0 ? 1.2 : Math.PI + 1.2);
    c.stroke();
  }
  for (const x of g.bits) if (x.kind !== "ghost") drawBit(c, x, art);
  c.restore();

  /* snow, then the flash */
  if (!v.calm) {
    c.fillStyle = "rgba(255,255,255,0.75)";
    for (let i = 0; i < 46; i++) {
      const x = (((i * 137.5 - t * (24 + (i % 5) * 9) - v.cx * (0.4 + (i % 3) * 0.2)) % v.w) + v.w) % v.w;
      const y = (i * 71.3 + t * (40 + (i % 7) * 11)) % v.h;
      c.fillRect(x, y, 2 + (i % 2), 2 + (i % 2));
    }
    if (g.white > 0) {
      c.fillStyle = `rgba(230,250,255,${g.white * 0.55})`;
      c.fillRect(0, 0, v.w, v.h);
    }
  }
  hud(c, g, v);
}

function hud(c: CanvasRenderingContext2D, g: Smash, v: View) {
  const h = g.hero;
  c.textAlign = "left";
  c.fillStyle = "rgba(10,14,40,0.72)";
  c.strokeStyle = "#d8b45c";
  c.lineWidth = 2;
  c.beginPath();
  c.roundRect(12, 12, 236, 62, 8);
  c.fill();
  c.stroke();
  c.fillStyle = "#3a2038";
  c.fillRect(22, 22, 216, 18);
  c.fillStyle = h.hp > 50 ? "#e8445a" : h.hp > 25 ? "#f08a3c" : "#ffd24a";
  c.fillRect(22, 22, (216 * h.hp) / SMASH.rules.hp, 18);
  text(c, `Malakor  ${h.hp}`, 28, 36, 13, "#fff", 3);
  for (let i = 0; i < SMASH.rules.burst_max; i++) {
    c.fillStyle = i < h.burst ? "#ffd24a" : "rgba(255,255,255,0.2)";
    c.beginPath();
    c.moveTo(32 + i * 20, 48);
    c.lineTo(40 + i * 20, 57);
    c.lineTo(32 + i * 20, 66);
    c.lineTo(24 + i * 20, 57);
    c.fill();
  }
  text(c, `× ${Math.max(0, g.lives)}`, 112, 63, 15, "#fff", 3);
  if (h.doubleCd > 0) {
    c.fillStyle = "rgba(255,255,255,0.2)";
    c.fillRect(158, 55, 80, 5);
    c.fillStyle = "#8df1ff";
    c.fillRect(158, 55, 80 * (1 - h.doubleCd / SMASH.rules.double_jump_cd), 5);
  }
  if (h.power) {
    text(c, SMASH.powers[h.power].name, 14, 96, 15, POWER_COLOR[h.power]);
  }
  c.textAlign = "right";
  text(c, g.score.toLocaleString("en-US"), v.w - 16, 36, 24, "#ffe08a");
  text(c, `◆ ${g.shards}`, v.w - 16, 60, 15, "#8df1ff");
  if (g.boss.on && !g.boss.dead) {
    const w = Math.min(520, v.w - 60);
    const x = (v.w - w) / 2;
    c.textAlign = "center";
    text(c, SMASH.boss.name, v.w / 2, v.h - 40, 17, "#fff");
    c.fillStyle = "rgba(10,14,40,0.8)";
    c.fillRect(x, v.h - 32, w, 16);
    c.fillStyle = g.boss.hp * 2 <= SMASH.boss.hp ? "#ff5d3b" : "#58c9ff";
    c.fillRect(x + 2, v.h - 30, ((w - 4) * g.boss.hp) / SMASH.boss.hp, 12);
  }
  if (g.message.t > 0) {
    c.textAlign = "center";
    c.globalAlpha = Math.min(1, g.message.t * 2);
    const big = g.message.text.length < 18;
    text(c, g.message.text, v.w / 2, v.h * 0.3, big ? 44 : 19, big ? "#ffe08a" : "#fff", big ? 8 : 5);
    c.globalAlpha = 1;
  }
}
