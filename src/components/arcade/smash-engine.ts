import data from "@/content/smash.generated.json";

/**
 * Batch 18 Smash and Clash, the web edition: rules and physics only (no DOM), at a fixed 60 steps a second.
 * The stage grid, damage table, Malakor's movement numbers and the Ice Behemoth's attacks come from the game's own
 * arcade (scenes/minigames/smash_clash). Kept: run, short and full jumps, double jump, wall kick, dash, 3-hit combo
 * that throws a Sonic Blade, the bouncing spin, guard, Aether Burst, the four power-ups, checkpoints, lives.
 * Left out: stages 2 and 3, wall dash, drop-through, squash and stretch.
 */
export const T = 32;
const DT = 1 / 60;
const GRAV = 2300;
const JUMP = 900;
const RUN = 280;
const HALF = 17;
const BODY = 86;

export type Btn = "left" | "right" | "down" | "jump" | "attack" | "guard" | "burst" | "dash";
export type Power = "" | "blade" | "gauntlet" | "boots" | "ward";
export interface Frame {
  r: number[];
  a: number[];
}
interface FoeDef {
  id: string;
  w: number;
  h: number;
  faces: string;
  hp: number;
  dmg: number;
  ai: string;
  speed: number;
  score: number;
  shot?: number;
  rate?: number;
  dash?: number;
}
export const SMASH = data as unknown as {
  name: string;
  sub: string;
  rows: string[];
  arena: [number, number];
  anims: Record<string, Frame[]>;
  foes: Record<string, FoeDef>;
  boss: { id: string; name: string; hp: number; dmg: number; score: number; w: number; h: number };
  rules: {
    hp: number;
    lives: number;
    burst_max: number;
    burst_kills: number;
    shards_for_life: number;
    invuln: number;
    boss_burst_damage: number;
    double_jump_cd: number;
    pickups: Record<string, { kind: string; amount?: number; score?: number; power?: string }>;
  };
  powers: Record<string, { name: string; tip: string }>;
  lift: { range: number; period: number; w: number };
};

export interface Box {
  x: number;
  y: number;
  w: number;
  h: number;
}
const hit = (a: Box, b: Box) => a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const toward = (v: number, to: number, by: number) => (v < to ? Math.min(to, v + by) : Math.max(to, v - by));

export interface Foe {
  def: FoeDef;
  x: number;
  y: number;
  vx: number;
  vy: number;
  hx: number;
  hy: number;
  hp: number;
  dir: number;
  st: string;
  stT: number;
  t: number;
  fire: number;
  stun: number;
  flash: number;
  ground: boolean;
  dead: boolean;
  tx: number;
  ty: number;
}
export interface Shot {
  kind: "blade" | "ice" | "wave" | "icicle";
  x: number;
  y: number;
  vx: number;
  vy: number;
  dmg: number;
  life: number;
  wait: number;
  pierce: boolean;
  seen: Set<Foe | "boss">;
}
export interface Bit {
  kind: "dust" | "spark" | "ring" | "arc" | "boom" | "text" | "ghost";
  x: number;
  y: number;
  vx: number;
  vy: number;
  t: number;
  life: number;
  size: number;
  color: string;
  text?: string;
  face?: number;
  n?: number;
}
export type Phase = "play" | "dead" | "over" | "clear";
export type Sound = "jump" | "slash" | "hit" | "hurt" | "block" | "pickup" | "power" | "burst" | "boom" | "clear";

export class Smash {
  rows = SMASH.rows.map((r) => r.split(""));
  W = SMASH.rows[0].length;
  H = SMASH.rows.length;
  phase: Phase = "play";
  time = 0;
  phaseT = 0;
  score = 0;
  shards = 0;
  kills = 0;
  killsForBurst = 0;
  lives = SMASH.rules.lives;
  falls = 0; // lives lost this run
  shake = 0;
  white = 0;
  foes: Foe[] = [];
  shots: Shot[] = [];
  bits: Bit[] = [];
  picks: { c: string; x: number; y: number }[] = [];
  flags: { x: number; y: number; on: boolean }[] = [];
  lifts: { x: number; y0: number; y: number; dy: number; t: number }[] = [];
  spawn = { x: 0, y: 0 };
  gate = 0;
  arena = { x0: SMASH.arena[0] * T, x1: (SMASH.arena[1] + 1) * T };
  inArena = false;
  message = { text: "", t: 0 };
  sounds: Sound[] = [];
  hero = {
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    face: 1,
    hp: SMASH.rules.hp,
    burst: SMASH.rules.burst_max,
    power: "" as Power,
    st: "move" as "move" | "attack" | "spin" | "guard" | "burst" | "hurt" | "dead" | "dash" | "wall",
    stT: 0,
    combo: 0,
    queued: false,
    done: false,
    ground: true,
    wall: 0,
    inv: 0,
    coyote: 0,
    buffer: 0,
    air: 1,
    doubleCd: 0,
    dashCd: 0,
    airDash: true,
    wallLock: 0,
    fullJump: 0,
    guardT: 0,
    crouch: false,
    anim: "idle",
    frame: 0,
    animT: 0,
    rot: 0,
  };
  boss = {
    on: false,
    x: 0,
    y: 0,
    hp: SMASH.boss.hp,
    dir: -1,
    st: "wait",
    stT: 0,
    flash: 0,
    n: 0,
    next: 0,
    fx: 0,
    tx: 0,
    dead: false,
    can: false,
  };
  held = new Set<Btn>();
  private tapped = new Set<Btn>();
  private seed: number;

  constructor(seed = 7) {
    this.seed = seed;
    for (let y = 0; y < this.H; y++)
      for (let x = 0; x < this.W; x++) {
        const c = this.rows[y][x];
        const wx = x * T + T / 2;
        const wy = y * T + T;
        if ("#~XB=^ ".includes(c)) continue;
        this.rows[y][x] = " ";
        if (c === "P") this.spawn = { x: wx, y: wy };
        else if (c === "C") this.flags.push({ x: wx, y: wy, on: false });
        else if (c === "E") this.gate = wx;
        else if (c === "L") this.lifts.push({ x: x * T, y0: y * T, y: y * T, dy: 0, t: 0 });
        else if (SMASH.rules.pickups[c]) this.picks.push({ c, x: wx, y: wy - 16 });
        else if (SMASH.foes[c]) this.addFoe(SMASH.foes[c], wx, wy);
      }
    this.hero.x = this.spawn.x;
    this.hero.y = this.spawn.y;
  }

  rnd(a = 0, b = 1) {
    this.seed = (this.seed * 1664525 + 1013904223) >>> 0;
    return a + (this.seed / 4294967296) * (b - a);
  }
  press(b: Btn) {
    if (!this.held.has(b)) this.tapped.add(b);
    this.held.add(b);
  }
  release(b: Btn) {
    this.held.delete(b);
  }

  /* ------------------------------------------------------------------ the world */
  char(px: number, py: number): string {
    const x = Math.floor(px / T);
    const y = Math.floor(py / T);
    if (x < 0 || x >= this.W) return "#";
    if (y < 0 || y >= this.H) return " ";
    return this.rows[y][x];
  }
  solid(px: number, py: number) {
    return "#~XB".includes(this.char(px, py)) && this.char(px, py) !== " ";
  }
  /** Move a body (feet at x, y; half width hw; height h) through tiles, ledges and lifts. */
  private move(b: { x: number; y: number; vx: number; vy: number }, hw: number, h: number) {
    let wall = 0;
    let ground = false;
    const n = Math.max(1, Math.ceil((Math.max(Math.abs(b.vx), Math.abs(b.vy)) * DT) / 12));
    for (let i = 0; i < n; i++) {
      const nx = b.x + (b.vx * DT) / n;
      const side = Math.sign(b.vx);
      let block = false;
      if (side) for (let yy = b.y - 2; yy > b.y - h; yy -= 14) if (this.solid(nx + side * hw, yy)) block = true;
      if (block) {
        wall = side;
        b.vx = 0;
      } else b.x = nx;
      const py = b.y;
      let ny = b.y + (b.vy * DT) / n;
      if (b.vy >= 0) {
        for (const xx of [b.x - hw + 3, b.x, b.x + hw - 3]) {
          const top = Math.floor(ny / T) * T;
          const c = this.char(xx, ny);
          if (this.solid(xx, ny) || (c === "=" && py <= top + 1)) {
            ny = Math.min(ny, top);
            ground = true;
          }
        }
        for (const l of this.lifts)
          if (b.x + hw > l.x && b.x - hw < l.x + SMASH.lift.w * T && py <= l.y - l.dy + 4 && ny >= l.y - 2) {
            ny = l.y;
            ground = true;
          }
        if (ground) b.vy = 0;
      } else
        for (const xx of [b.x - hw + 3, b.x + hw - 3])
          if (this.solid(xx, ny - h)) {
            ny = (Math.floor((ny - h) / T) + 1) * T + h;
            b.vy = 0;
          }
      b.y = ny;
    }
    return { wall, ground };
  }

  /* ------------------------------------------------------------------ bits of show */
  private bit(b: Partial<Bit> & Pick<Bit, "kind" | "x" | "y">) {
    if (this.bits.length < 160) this.bits.push({ vx: 0, vy: 0, t: 0, life: 0.4, size: 4, color: "#fff", ...b });
  }
  private sparks(x: number, y: number, color: string, n = 7) {
    for (let i = 0; i < n; i++)
      this.bit({
        kind: "spark",
        x,
        y,
        vx: this.rnd(-220, 220),
        vy: this.rnd(-260, 60),
        life: this.rnd(0.2, 0.5),
        size: this.rnd(2, 5),
        color,
      });
  }
  private dust(x: number, y: number, n = 5) {
    for (let i = 0; i < n; i++)
      this.bit({
        kind: "dust",
        x: x + this.rnd(-12, 12),
        y,
        vx: this.rnd(-70, 70),
        vy: this.rnd(-60, -10),
        life: this.rnd(0.25, 0.5),
        size: this.rnd(4, 9),
        color: "rgba(235,240,255,0.8)",
      });
  }
  private pop(x: number, y: number, text: string, color = "#ffe08a") {
    this.bit({ kind: "text", x, y, vy: -60, life: 0.8, text, color, size: 15 });
  }
  say(text: string, t = 1.6) {
    this.message = { text, t };
  }

  /* ------------------------------------------------------------------ one step */
  step() {
    this.time += DT;
    this.phaseT += DT;
    this.shake = Math.max(0, this.shake - DT * 24);
    this.white = Math.max(0, this.white - DT * 2.4);
    this.message.t = Math.max(0, this.message.t - DT);
    for (const l of this.lifts) {
      l.t += DT;
      const y = l.y0 - (1 - Math.cos((Math.PI * 2 * l.t) / SMASH.lift.period)) * 0.5 * SMASH.lift.range * T;
      l.dy = y - l.y;
      l.y = y;
    }
    this.stepHero();
    this.foes.forEach((f) => this.stepFoe(f));
    this.foes = this.foes.filter((f) => !f.dead);
    if (this.boss.on && !this.boss.dead) this.stepBoss();
    this.stepShots();
    this.takePicks();
    for (const b of this.bits) {
      b.t += DT;
      b.x += b.vx * DT;
      b.y += b.vy * DT;
      if (b.kind === "spark") b.vy += 700 * DT;
    }
    this.bits = this.bits.filter((b) => b.t < b.life);
    this.tapped.clear();
    if (this.phase === "dead" && this.phaseT > 1.5) this.afterDeath();
  }

  /* ------------------------------------------------------------------ Malakor */
  heroBox(): Box {
    const h = this.hero.st === "dash" ? 46 : this.hero.crouch ? 58 : BODY;
    return { x: this.hero.x - HALF, y: this.hero.y - h, w: HALF * 2, h };
  }
  private stepHero() {
    const h = this.hero;
    const tap = (b: Btn) => this.tapped.has(b);
    const on = (b: Btn) => this.held.has(b);
    h.stT += DT;
    h.animT += DT;
    h.inv = Math.max(0, h.inv - DT);
    h.dashCd = Math.max(0, h.dashCd - DT);
    h.doubleCd = Math.max(0, h.doubleCd - DT);
    h.wallLock = Math.max(0, h.wallLock - DT);
    h.fullJump = Math.max(0, h.fullJump - DT);
    h.coyote = h.ground ? 0.12 : Math.max(0, h.coyote - DT);
    h.buffer = tap("jump") ? 0.13 : Math.max(0, h.buffer - DT);
    if (h.ground) {
      h.air = h.power === "boots" ? 2 : 1;
      h.airDash = true;
    }
    const go = (st: typeof h.st) => {
      h.st = st;
      h.stT = 0;
      h.done = false;
    };
    const run = () => {
      const was = h.ground;
      const vy = h.vy;
      const r = this.move(h, HALF, BODY);
      h.ground = r.ground;
      h.wall = r.wall;
      if (r.ground && !was && vy > 300) this.dust(h.x, h.y);
      if (this.inArena) h.x = clamp(h.x, this.arena.x0 + HALF, this.arena.x1 - HALF);
    };
    if (h.st === "dead") {
      h.vy = Math.min(h.vy + GRAV * DT, 1150);
      h.rot = toward(h.rot, (-Math.PI / 2) * h.face, DT * 6);
      run();
      return;
    }
    if (this.phase !== "play") {
      h.vx = toward(h.vx, 0, 2000 * DT);
      h.vy = Math.min(h.vy + GRAV * DT, 1150);
      run();
      this.show("idle", Math.floor(this.time * 6) % 8);
      return;
    }
    if (tap("burst") && h.burst > 0 && h.st !== "burst") {
      h.burst--;
      h.inv = Math.max(h.inv, 0.9);
      h.rot = 0;
      go("burst");
    }
    if (h.st === "burst") {
      h.vx = h.vy = 0;
      this.show("burst", Math.min(6, Math.floor(h.stT / 0.1)));
      if (h.stT >= 0.2 && !h.done) {
        h.done = true;
        this.fireBurst();
      }
      if (h.stT > 0.75) go("move");
      return;
    }
    if (h.st === "hurt") {
      h.vy = Math.min(h.vy + GRAV * DT, 1150);
      h.vx = toward(h.vx, 0, 900 * DT);
      run();
      this.show("jump", 4);
      if (h.stT > 0.32) go("move");
      return;
    }
    if (h.st === "dash") {
      const k = clamp(h.stT / 0.3, 0, 1);
      h.vx = h.face * 640 * (1 - k * k * 0.7);
      h.vy = Math.min(h.vy + GRAV * DT * (h.ground ? 1 : 0.35), 1150);
      run();
      this.show("run", 5);
      h.rot = h.face * 0.12;
      if (Math.floor(h.stT * 60) % 3 === 0)
        this.bit({ kind: "ghost", x: h.x, y: h.y, life: 0.2, face: h.face, n: 5, color: "run" });
      const jump = tap("jump") && h.ground;
      const cut = tap("attack") && h.stT > 0.08;
      if (h.stT >= 0.3 || h.wall || jump || cut) {
        h.rot = 0;
        h.vx *= 0.45;
        go("move");
        if (cut) this.swing(1);
        else if (jump) {
          h.vy = -JUMP;
          h.vx = h.face * RUN * 1.2;
          h.ground = false;
          h.buffer = 0;
          this.sounds.push("jump");
        }
      }
      return;
    }
    let mv = (on("right") ? 1 : 0) - (on("left") ? 1 : 0);
    if (h.wallLock > 0) mv = 0;
    if (h.st === "wall") {
      h.vy = Math.min(h.vy + GRAV * 0.35 * DT, 150);
      h.vx = -h.face * 40;
      run();
      this.show("jump", 4);
      if (h.buffer > 0) {
        h.buffer = 0;
        h.vx = h.face * 340;
        h.vy = -JUMP;
        h.wallLock = 0.12;
        h.fullJump = 0.3;
        this.dust(h.x - h.face * 14, h.y - 30, 6);
        this.sounds.push("jump");
        go("move");
      } else if (h.ground || !h.wall || mv * h.face > 0) go("move");
      return;
    }
    if (h.st === "guard") {
      if (!on("guard") || !h.ground) go("move");
      else {
        h.guardT += DT;
        h.vx = toward(h.vx, 0, 2400 * DT);
        h.vy = 60;
        run();
        if (mv) h.face = mv;
        this.show("guard", h.guardT > 0.08 ? 2 : 1);
        return;
      }
    }
    if (h.st === "move" && h.ground && on("guard")) {
      h.guardT = 0;
      go("guard");
      return;
    }
    if (
      tap("dash") &&
      (h.st === "move" || h.st === "attack") &&
      h.dashCd <= 0 &&
      (h.ground || (h.airDash && h.power === "boots"))
    ) {
      if (!h.ground) h.airDash = false;
      if (mv) h.face = mv;
      h.dashCd = 0.5;
      this.dust(h.x, h.y, 6);
      this.sounds.push("jump");
      go("dash");
      return;
    }
    if (tap("attack")) {
      if (h.st === "attack") h.queued = true;
      else if (h.st === "move") {
        if (h.ground) this.swing(1);
        else go("spin");
      }
    }
    h.crouch = h.st === "move" && h.ground && on("down") && !mv;
    const ice = h.ground && this.char(h.x, h.y + 4) === "~";
    const top = RUN * (h.power === "boots" ? 1.15 : 1);
    const acc = !h.ground ? 1700 : ice ? 900 : 2600;
    const fric = !h.ground ? 900 : ice ? 420 : 2800;
    if (h.st === "attack") h.vx = toward(h.vx, h.stT < 0.1 ? h.face * 40 : 0, 4000 * DT);
    else if (mv && !h.crouch) {
      h.vx = toward(h.vx, mv * top, acc * DT);
      if (h.st !== "spin") h.face = mv;
    } else h.vx = toward(h.vx, 0, fric * DT);
    if (h.buffer > 0 && (h.st === "move" || h.st === "spin")) {
      if (h.coyote > 0) {
        h.vy = -JUMP;
        h.buffer = h.coyote = 0;
        this.dust(h.x, h.y);
        this.sounds.push("jump");
      } else if (h.air > 0 && (h.power === "boots" || h.doubleCd <= 0)) {
        h.air--;
        h.vy = -JUMP * 0.9;
        h.buffer = 0;
        if (h.power !== "boots") h.doubleCd = SMASH.rules.double_jump_cd;
        this.bit({ kind: "ring", x: h.x, y: h.y - 6, size: 46, life: 0.3, color: "#8df1ff" });
        this.sounds.push("jump");
      }
    }
    if (h.vy < 0 && !on("jump") && h.st !== "spin" && h.fullJump <= 0) h.vy *= Math.pow(0.02, DT);
    h.vy = Math.min(h.vy + GRAV * DT * (h.st === "spin" ? 0.85 : 1), 1150);
    const wallPush = mv;
    run();
    if (h.st === "move" && !h.ground && h.wall && wallPush === h.wall && h.vy > -220 && h.wallLock <= 0) {
      h.face = -h.wall;
      h.vy = Math.min(h.vy, 60);
      go("wall");
    }
    if (h.st === "attack") this.tickSwing();
    else if (h.st === "spin") this.tickSpin();
    else if (!h.ground) {
      h.rot = 0;
      this.show("jump", h.vy < -300 ? 2 : h.vy < 120 ? 3 : 5);
    } else if (h.crouch) this.show("jump", 1);
    else if (Math.abs(h.vx) > 30) this.show("run", Math.floor(h.animT * 14) % 8);
    else this.show("idle", Math.floor(h.animT * 6) % 8);
    // spikes, and the drop below the world
    const c = this.char(h.x, h.y - 6);
    if (c === "^" || h.y > this.H * T + 80) {
      const r = this.hurt(25, h.x + h.face);
      if (r) h.vy = -880;
    }
    if (!this.inArena && h.x > this.arena.x0 + HALF) this.startBoss();
    for (const f of this.flags)
      if (!f.on && Math.abs(f.x - h.x) < 30 && Math.abs(f.y - h.y) < 70) {
        f.on = true;
        this.spawn = { x: f.x, y: f.y };
        this.pop(f.x, f.y - 80, "Checkpoint", "#8df1ff");
        this.sounds.push("pickup");
      }
  }
  private show(anim: string, frame: number) {
    this.hero.anim = anim;
    this.hero.frame = frame;
  }
  private swing(n: number) {
    const h = this.hero;
    h.st = "attack";
    h.stT = 0;
    h.done = false;
    h.queued = false;
    h.combo = n;
    this.bit({
      kind: "arc",
      x: h.x + h.face * 6,
      y: h.y - 52,
      life: n === 3 ? 0.2 : 0.16,
      size: n === 3 ? 104 : 84,
      face: h.face,
      n,
      color: n === 3 || h.power === "gauntlet" ? "#ffd977" : "#b8f8ff",
    });
    this.sounds.push("slash");
  }
  private tickSwing() {
    const h = this.hero;
    const len = h.combo === 3 ? 0.34 : 0.26;
    const k = h.stT / len;
    const g = h.power === "gauntlet";
    const i = clamp(Math.floor(k * 5), 0, 4);
    if (g) this.show("power", clamp(Math.floor(k * 4), 0, 3));
    else if (h.combo === 3) this.show("burst", [3, 4, 4, 5, 6][i]);
    else this.show("attack", (h.combo === 1 ? [1, 2, 3, 4, 5] : [0, 3, 2, 4, 5])[i]);
    if (!h.done && h.stT >= len * 0.3) {
      h.done = true;
      const w = h.combo === 3 || g ? 92 : 74;
      this.strike(
        { x: h.face > 0 ? h.x + 8 : h.x - w - 8, y: h.y - 78, w, h: 70 },
        (h.combo === 3 ? 2 : 1) * (g ? 2 : 1),
        g ? "gauntlet" : "slash",
      );
      this.blade();
    }
    if (h.queued && h.stT >= len * 0.55 && h.combo < 3) this.swing(h.combo + 1);
    else if (h.stT >= len) {
      h.st = "move";
      h.stT = 0;
    }
  }
  private tickSpin() {
    const h = this.hero;
    this.show("attack", 3);
    h.rot = h.stT * Math.PI * 5.2 * h.face;
    if (h.stT < 0.42) {
      if (!h.done) {
        h.done = true;
        this.bit({ kind: "ring", x: h.x, y: h.y - 48, size: 60, life: 0.25, color: "#b8f8ff" });
        this.blade();
        this.sounds.push("slash");
      }
      this.strike({ x: h.x - 58, y: h.y - 104, w: 116, h: 112 }, h.power === "gauntlet" ? 2 : 1, "spin");
    }
    if (h.stT >= 0.42 || h.ground) {
      h.st = "move";
      h.stT = 0;
      h.rot = 0;
    }
  }
  private blade() {
    const h = this.hero;
    const storm = h.power === "blade";
    if (this.shots.filter((s) => s.kind === "blade").length >= (storm ? 9 : 2)) return;
    for (const a of storm ? [-0.16, 0, 0.16] : [0]) {
      const v = storm ? 820 : 720;
      this.shoot(
        "blade",
        h.x + h.face * 40,
        h.y - 50,
        h.face * v * Math.cos(a),
        v * Math.sin(a),
        1,
        storm ? 0.85 : 0.5,
        storm,
      );
    }
  }
  private shoot(
    kind: Shot["kind"],
    x: number,
    y: number,
    vx: number,
    vy: number,
    dmg: number,
    life: number,
    pierce = false,
    wait = 0,
  ) {
    this.shots.push({ kind, x, y, vx, vy, dmg, life, pierce, wait, seen: new Set() });
  }
  private spinHit = new Map<Foe | "boss", number>();
  private strike(b: Box, dmg: number, kind: "slash" | "gauntlet" | "spin") {
    const h = this.hero;
    for (const f of this.foes) {
      if (f.dead || !hit(b, this.foeBox(f))) continue;
      if (kind === "spin") {
        if (this.time - (this.spinHit.get(f) ?? -9) < 0.3) continue;
        this.spinHit.set(f, this.time);
      }
      this.hitFoe(f, dmg);
      if (kind === "spin" && f.y - f.def.h * 0.5 > h.y - 30) this.bounce();
    }
    if (this.boss.on && this.boss.can && !this.boss.dead && hit(b, this.bossBox())) {
      if (kind !== "spin" || this.time - (this.spinHit.get("boss") ?? -9) > 0.35) {
        this.spinHit.set("boss", this.time);
        this.hitBoss(dmg);
        if (kind === "spin") this.bounce();
      }
    }
    // crates break to anything; cracked walls only to the Gauntlet
    for (let y = Math.floor(b.y / T); y <= Math.floor((b.y + b.h) / T); y++)
      for (let x = Math.floor(b.x / T); x <= Math.floor((b.x + b.w) / T); x++) {
        const c = this.rows[y]?.[x];
        if (c === "B" || (c === "X" && kind === "gauntlet")) {
          this.rows[y][x] = " ";
          this.sparks(x * T + 16, y * T + 16, c === "B" ? "#c98b45" : "#9fb0cc", 6);
          this.shake = Math.max(this.shake, 3);
          this.sounds.push("boom");
          if (c === "X") this.crumble(x, y);
          else this.score += 20;
        }
      }
  }
  /** A cracked wall comes down as one piece, so nobody has to chip through it. */
  private crumble(x: number, y: number) {
    for (const [dx, dy] of [
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1],
    ])
      if (this.rows[y + dy]?.[x + dx] === "X") {
        this.rows[y + dy][x + dx] = " ";
        this.sparks((x + dx) * T + 16, (y + dy) * T + 16, "#9fb0cc", 3);
        this.crumble(x + dx, y + dy);
      }
  }
  private bounce() {
    const h = this.hero;
    h.vy = -680;
    h.st = "spin";
    h.stT = 0;
    h.done = false;
    h.air = Math.max(h.air, 1);
  }
  private fireBurst() {
    const h = this.hero;
    this.white = 1;
    this.shake = 9;
    this.sounds.push("burst");
    this.bit({ kind: "ring", x: h.x, y: h.y - 45, size: 620, life: 0.6, color: "#d9fbff" });
    for (const f of this.foes) if (Math.abs(f.x - h.x) < 560 && Math.abs(f.y - h.y) < 420) this.hitFoe(f, 99);
    this.shots = this.shots.filter((s) => s.kind === "blade");
    if (this.boss.on && this.boss.can) this.hitBoss(SMASH.rules.boss_burst_damage);
  }
  /** Returns true when the hit landed. */
  hurt(dmg: number, srcX: number): boolean {
    const h = this.hero;
    if (h.st === "dead" || h.inv > 0 || this.phase !== "play") return false;
    const front = Math.sign(srcX - h.x) === h.face || Math.abs(srcX - h.x) < 6;
    if (h.st === "guard" && front) {
      h.vx = -h.face * 160;
      h.inv = 0.25;
      this.sparks(h.x + h.face * 34, h.y - 50, "#b8f8ff");
      this.sounds.push("block");
      if (h.guardT < 0.16) this.pop(h.x, h.y - 100, "Perfect!", "#8df1ff");
      return false;
    }
    if (h.power === "ward") {
      h.power = "";
      h.inv = 0.8;
      this.bit({ kind: "ring", x: h.x, y: h.y - 45, size: 70, life: 0.4, color: "#d9c0ff" });
      this.sounds.push("block");
      return false;
    }
    h.hp = Math.max(0, h.hp - dmg);
    if (h.power) this.pop(h.x, h.y - 110, `${SMASH.powers[h.power].name} lost`, "#ffb0a0");
    h.power = "";
    h.inv = SMASH.rules.invuln;
    h.rot = 0;
    this.shake = 6;
    this.sounds.push("hurt");
    this.sparks(h.x, h.y - 50, "#ff8a7a");
    h.stT = 0;
    if (h.hp <= 0) {
      h.st = "dead";
      h.vx = -h.face * 120;
      h.vy = -520;
      this.phase = "dead";
      this.phaseT = 0;
      this.lives--;
      this.falls++;
    } else {
      h.st = "hurt";
      h.vx = (Math.sign(h.x - srcX) || -h.face) * 280;
      h.vy = -360;
    }
    return true;
  }
  private afterDeath() {
    if (this.lives <= 0) {
      this.phase = "over";
      this.phaseT = 0;
      return;
    }
    const h = this.hero;
    Object.assign(h, {
      x: this.spawn.x,
      y: this.spawn.y,
      vx: 0,
      vy: 0,
      hp: SMASH.rules.hp,
      power: "",
      burst: SMASH.rules.burst_max,
      st: "move",
      inv: 1.6,
      rot: 0,
      face: 1,
    });
    this.phase = "play";
    this.shots = [];
    if (this.inArena) {
      this.inArena = false;
      Object.assign(this.boss, { on: false, st: "wait", hp: SMASH.boss.hp, can: false });
    }
  }

  /* ------------------------------------------------------------------ foes */
  private addFoe(def: FoeDef, x: number, y: number) {
    const fy = def.ai === "flyer" ? y - 30 : y;
    this.foes.push({
      def,
      x,
      y: fy,
      vx: 0,
      vy: 0,
      hx: x,
      hy: fy,
      hp: def.hp,
      dir: -1,
      st: "idle",
      stT: 0,
      t: this.rnd(0, 10),
      fire: this.rnd(0.5, def.rate ?? 2),
      stun: 0,
      flash: 0,
      ground: false,
      dead: false,
      tx: 0,
      ty: 0,
    });
  }
  foeBox(f: Foe): Box {
    return { x: f.x - f.def.w * 0.35, y: f.y - f.def.h * 0.8, w: f.def.w * 0.7, h: f.def.h * 0.8 };
  }
  private hitFoe(f: Foe, dmg: number) {
    if (f.dead) return;
    f.hp -= dmg;
    f.flash = 0.09;
    f.stun = 0.2;
    f.vx = (Math.sign(f.x - this.hero.x) || 1) * 260;
    f.vy = -180;
    f.st = "idle";
    f.stT = 0;
    this.sparks(f.x, f.y - f.def.h * 0.5, "#b8f8ff", 5);
    this.sounds.push("hit");
    if (f.hp > 0) return;
    f.dead = true;
    this.kills++;
    this.score += f.def.score;
    this.pop(f.x, f.y - f.def.h, String(f.def.score));
    this.bit({ kind: "boom", x: f.x, y: f.y - f.def.h * 0.5, life: 0.35, size: 90 });
    this.shake = Math.max(this.shake, 3);
    if (++this.killsForBurst >= SMASH.rules.burst_kills) {
      this.killsForBurst = 0;
      if (this.hero.burst < SMASH.rules.burst_max) {
        this.hero.burst++;
        this.pop(this.hero.x, this.hero.y - 110, "Burst +1", "#ffe08a");
      }
    }
  }
  private stepFoe(f: Foe) {
    const h = this.hero;
    const dx = h.x - f.x;
    const dy = h.y - f.y;
    f.t += DT;
    f.stT += DT;
    f.flash = Math.max(0, f.flash - DT);
    if (Math.abs(dx) > 900 || Math.abs(dy) > 700) return;
    const d = f.def;
    const hw = Math.min(d.w * 0.3, 30);
    const fall = () => {
      f.vy = Math.min(f.vy + 2100 * DT, 1100);
      const r = this.move(f, hw, d.h * 0.7);
      f.ground = r.ground;
      return r.wall;
    };
    const walk = () => {
      f.vx = f.dir * d.speed;
      const wall = fall();
      const ax = f.x + f.dir * (d.w * 0.35 + 6);
      const under = this.char(ax, f.y + 6);
      if (f.ground && (wall || !"#~XB=".includes(under) || under === " ")) f.dir = -f.dir;
    };
    if (f.stun > 0) {
      f.stun -= DT;
      f.vx = toward(f.vx, 0, 900 * DT);
      if (d.ai !== "flyer") fall();
    } else if (d.ai === "walker") walk();
    else if (d.ai === "flyer") {
      if (f.st === "idle") {
        f.x = f.hx + Math.sin(f.t * 1.3) * 70;
        f.y = f.hy + Math.sin(f.t * 2.6) * 16;
        f.dir = Math.sign(dx) || 1;
        if (Math.abs(dx) < 300 && dy > 20 && f.stT > 1.4) {
          f.st = "dive";
          f.stT = 0;
          f.tx = h.x;
          f.ty = h.y - 20;
        }
      } else {
        const back = f.st === "rise";
        const tx = back ? f.hx : f.tx;
        const ty = back ? f.hy : f.ty;
        const l = Math.hypot(tx - f.x, ty - f.y) || 1;
        const v = Math.min(l, d.speed * (back ? 1.4 : 2.6) * DT);
        f.x += ((tx - f.x) / l) * v;
        f.y += ((ty - f.y) / l) * v;
        if (l < 8 || (!back && f.stT > 1)) {
          f.st = back ? "idle" : "rise";
          f.stT = 0;
          if (back) f.t = 0;
        }
      }
    } else if (d.ai === "shooter") {
      f.dir = Math.sign(dx) || f.dir;
      f.vx = 0;
      fall();
      if (Math.abs(dx) < 560 && Math.abs(dy) < 300) {
        f.fire -= DT;
        if (f.st === "tell" && f.stT > 0.4) {
          f.st = "idle";
          const x = f.x + f.dir * d.w * 0.32;
          const y = f.y - d.h * 0.62;
          const l = Math.hypot(h.x - x, h.y - 52 - y) || 1;
          const vy = clamp((h.y - 52 - y) / l, -0.25, 0.25);
          this.shoot("ice", x, y, f.dir * 420, vy * 420, d.shot ?? 10, 3);
        } else if (f.st !== "tell" && f.fire <= 0) {
          f.fire = d.rate ?? 2;
          f.st = "tell";
          f.stT = 0;
        }
      }
    } else if (d.ai === "charger") {
      if (f.st === "idle") {
        walk();
        if (Math.abs(dx) < 400 && Math.abs(dy) < 70 && Math.sign(dx) === f.dir && f.stT > 0.8) {
          f.st = "tell";
          f.stT = 0;
        }
      } else if (f.st === "tell") {
        f.vx = 0;
        fall();
        if (f.stT > 0.45) {
          f.st = "dash";
          f.stT = 0;
        }
      } else if (f.st === "dash") {
        f.vx = f.dir * (d.dash ?? 400);
        const wall = fall();
        const under = this.char(f.x + f.dir * d.w * 0.4, f.y + 6);
        if (wall || f.stT > 0.95 || under === " " || under === "^") {
          f.st = "recover";
          f.stT = 0;
        }
      } else {
        f.vx = 0;
        fall();
        if (f.stT > 0.7) {
          f.st = "idle";
          f.stT = 0;
          f.dir = Math.sign(dx) || f.dir;
        }
      }
    } else if (d.ai === "hopper") {
      if (f.ground) {
        f.vx = toward(f.vx, 0, 1400 * DT);
        if (f.stT > 0.95 && Math.abs(dx) < 600) {
          f.stT = this.rnd(-0.3, 0.1);
          f.dir = Math.sign(dx) || f.dir;
          f.vx = f.dir * d.speed * this.rnd(0.9, 1.3);
          f.vy = -560;
          f.ground = false;
        }
      }
      fall();
    }
    if (f.y > this.H * T + 100 || this.char(f.x, f.y - 6) === "^") {
      if (d.ai !== "flyer") f.dead = true;
    }
    if (!f.dead && hit(this.heroBox(), this.foeBox(f)) && h.st !== "spin") {
      const guarding = h.st === "guard";
      const landed = this.hurt(d.dmg, f.x);
      if (guarding && !landed && f.stun <= 0) {
        f.stun = h.guardT < 0.16 ? 0.9 : 0.3;
        f.vx = (Math.sign(f.x - h.x) || 1) * 300;
      }
    }
  }

  /* ------------------------------------------------------------------ the Ice Behemoth */
  bossBox(): Box {
    const { w, h } = SMASH.boss;
    return { x: this.boss.x - w * 0.31, y: this.boss.y - h * 0.72, w: w * 0.62, h: h * 0.72 };
  }
  private startBoss() {
    this.inArena = true;
    this.foes = [];
    // fall in the arena, stand up again on the ledge before it
    let y = 0;
    while (y < this.H * T && !this.solid(this.gate, y)) y += T;
    this.spawn = { x: this.gate, y };
    Object.assign(this.boss, {
      on: true,
      dead: false,
      x: this.arena.x1 - 260,
      y: this.floor() - 700,
      st: "intro",
      stT: 0,
    });
    this.say(SMASH.boss.name, 2.4);
  }
  floor() {
    return (this.H - 6) * T;
  }
  private hitBoss(dmg: number) {
    const b = this.boss;
    b.hp = Math.max(0, b.hp - dmg);
    b.flash = 0.08;
    this.sparks(b.x + this.rnd(-90, 90), b.y - this.rnd(80, 180), "#d9fbff", 6);
    this.sounds.push("hit");
    if (b.hp > 0) return;
    b.dead = true;
    this.score += SMASH.boss.score + this.lives * 500 + Math.max(0, Math.round(300 - this.time)) * 20;
    this.shots = [];
    this.shake = 14;
    this.white = 0.8;
    for (let i = 0; i < 9; i++)
      this.bit({
        kind: "boom",
        x: b.x + this.rnd(-150, 150),
        y: b.y - this.rnd(20, 230),
        life: 0.4 + i * 0.14,
        size: this.rnd(110, 220),
      });
    this.sounds.push("boom", "clear");
    this.phase = "clear";
    this.phaseT = 0;
    this.say("Stage clear!", 2.3);
  }
  private stepBoss() {
    const b = this.boss;
    const h = this.hero;
    const { w, h: bh } = SMASH.boss;
    const fast = b.hp * 2 <= SMASH.boss.hp ? 1.35 : 1;
    const x0 = this.arena.x0 + w * 0.42;
    const x1 = this.arena.x1 - w * 0.42;
    const go = (st: string) => {
      b.st = st;
      b.stT = 0;
      b.n = 0;
    };
    b.stT += DT;
    b.flash = Math.max(0, b.flash - DT);
    if (b.st === "intro") {
      b.y = Math.min(b.y + 1400 * DT, this.floor());
      if (b.y >= this.floor()) {
        this.shake = 12;
        this.dust(b.x, b.y, 14);
        this.sounds.push("boom");
        b.can = true;
        go("idle");
      }
    } else if (b.st === "idle") {
      if (Math.abs(h.x - b.x) > 8) b.dir = Math.sign(h.x - b.x);
      b.x = clamp(b.x + b.dir * 70 * fast * DT, x0, x1);
      if (b.stT > 1.5 / fast) {
        b.next = (b.next + 1 + (this.rnd() < 0.5 ? 0 : 1)) % 3;
        go(["charge", "slam", "breath"][b.next]);
        b.fx = b.x;
        b.tx = clamp(h.x, x0, x1);
      }
    } else if (b.st === "charge") {
      if (b.stT >= 0.7) {
        b.x += b.dir * 560 * fast * DT;
        if (b.x <= x0 || b.x >= x1) {
          b.x = clamp(b.x, x0, x1);
          this.shake = 10;
          this.sounds.push("boom");
          for (let i = 0; i < (fast > 1 ? 7 : 4); i++) {
            const wait = this.rnd(0.5, 1.6);
            this.shoot(
              "icicle",
              this.rnd(this.arena.x0 + 40, this.arena.x1 - 40),
              this.floor() - 560,
              0,
              0,
              15,
              4,
              false,
              wait,
            );
          }
          go("dazed");
        }
      }
    } else if (b.st === "dazed") {
      if (b.stT > 1.6) go("idle");
    } else if (b.st === "slam") {
      const k = clamp((b.stT - 0.35) / (0.85 / fast), 0, 1);
      b.x = b.fx + (b.tx - b.fx) * k;
      b.y = this.floor() - Math.sin(k * Math.PI) * 320;
      if (k >= 1) {
        b.y = this.floor();
        this.shake = 12;
        this.dust(b.x, b.y, 14);
        this.sounds.push("boom");
        this.shoot("wave", b.x - w * 0.3, b.y, -470, 0, 15, 2.2);
        this.shoot("wave", b.x + w * 0.3, b.y, 470, 0, 15, 2.2);
        go("recover");
      }
    } else if (b.st === "breath") {
      b.dir = Math.sign(h.x - b.x) || b.dir;
      if (b.stT > 0.55 + b.n * 0.13 && b.n < (fast > 1 ? 7 : 5)) {
        b.n++;
        const x = b.x + b.dir * w * 0.38;
        const y = b.y - bh * 0.55;
        const a = Math.atan2(h.y - 50 - y, h.x - x) + this.rnd(-0.25, 0.25);
        this.shoot("ice", x, y, Math.cos(a) * 440, Math.sin(a) * 440, 10, 3);
      }
      if (b.stT > 1.9) go("idle");
    } else if (b.st === "recover" && b.stT > 1 / fast) go("idle");
    if (hit(this.heroBox(), this.bossBox()) && h.st !== "spin" && b.st !== "dazed") this.hurt(SMASH.boss.dmg, b.x);
  }

  /* ------------------------------------------------------------------ shots and pickups */
  private stepShots() {
    const hb = this.heroBox();
    for (const s of this.shots) {
      if (s.wait > 0) {
        s.wait -= DT;
        continue;
      }
      s.life -= DT;
      if (s.kind === "icicle") s.vy += 1500 * DT;
      s.x += s.vx * DT;
      s.y += s.vy * DT;
      if (s.kind === "blade") {
        const b = { x: s.x - 26, y: s.y - 24, w: 52, h: 48 };
        for (const f of this.foes)
          if (!f.dead && !s.seen.has(f) && hit(b, this.foeBox(f))) {
            s.seen.add(f);
            this.hitFoe(f, s.dmg);
            if (!s.pierce) s.life = 0;
          }
        if (this.boss.on && this.boss.can && !this.boss.dead && !s.seen.has("boss") && hit(b, this.bossBox())) {
          s.seen.add("boss");
          this.hitBoss(s.dmg);
          s.life = 0;
        }
        if (this.solid(s.x, s.y)) s.life = 0;
        continue;
      }
      const b =
        s.kind === "wave"
          ? { x: s.x - 18, y: s.y - 40, w: 36, h: 40 }
          : s.kind === "icicle"
            ? { x: s.x - 11, y: s.y - 44, w: 22, h: 44 }
            : { x: s.x - 11, y: s.y - 9, w: 22, h: 18 };
      if (hit(b, hb)) {
        const was = this.hero.inv;
        this.hurt(s.dmg, s.vx ? s.x - Math.sign(s.vx) * 20 : s.x);
        if (was <= 0) s.life = 0;
      }
      if (s.kind !== "wave" && this.solid(s.x, s.y)) {
        s.life = 0;
        this.sparks(s.x, s.y - 4, "#d9fbff", 5);
      }
    }
    this.shots = this.shots.filter((s) => s.life > 0);
  }
  private takePicks() {
    const h = this.hero;
    if (this.phase !== "play") return;
    const b = this.heroBox();
    this.picks = this.picks.filter((p) => {
      if (!hit({ x: p.x - 16, y: p.y - 16, w: 32, h: 32 }, b)) return true;
      const r = SMASH.rules.pickups[p.c];
      if (r.kind === "shard") {
        this.score += r.score ?? 10;
        this.shards++;
      } else if (r.kind === "heal") h.hp = Math.min(SMASH.rules.hp, h.hp + (r.amount ?? 30));
      else if (r.kind === "burst") h.burst = Math.min(SMASH.rules.burst_max, h.burst + 1);
      else if (r.kind === "life") this.lives++;
      else if (r.kind === "power") {
        h.power = r.power as Power;
        const w = SMASH.powers[h.power];
        this.say(`${w.name}: ${w.tip}`, 2.6);
      }
      this.sounds.push(r.kind === "power" || r.kind === "life" ? "power" : "pickup");
      this.sparks(p.x, p.y, "#ffe08a", 5);
      return false;
    });
  }

  /** Letter grade for a clear: quick, few falls. */
  rank(): "S" | "A" | "B" | "C" {
    if (this.falls === 0 && this.time < 150) return "S";
    if (this.falls <= 1 && this.time < 240) return "A";
    return this.falls <= 2 ? "B" : "C";
  }
}
