"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { addTokens, earnStamp, setBest, useArcade } from "@/lib/arcade";
import { useSettings } from "@/lib/settings";
import { playGame } from "@/lib/sound";
import { BUGGIES, PX_PER_M, RALLY, angleIndex, cellOf, type Buggy } from "./rally-data";
import styles from "./RallyGame.module.css";

/**
 * Batch 17 Glass-Dust Rally, the web edition: the game's track (Glass-Dust Dunes), buggies and rivals on a plain
 * 2D canvas. Kept from the game: the track, 3 laps, 6 racers, the three buggies' handling numbers, boost pads and
 * drift turbos. Left out so it runs smoothly in a browser: items, humps and the ramp, wheel spin, dust trails,
 * shadows and sound.
 */

const VIEW_W = 960;
const VIEW_H = 540;
const S = 18; // screen px per metre on the ground
const SQUASH = 0.7071; // the game's 45-degree look-down
const SPRITE = S / PX_PER_M; // baked stacks are 1 px per voxel at 48 voxels per metre
const STEP = 1 / 60;
const RACERS = 6;
const ORDINAL = ["1st", "2nd", "3rd", "4th", "5th", "6th"];

type Phase = "select" | "count" | "race" | "done";

interface Kart {
  name: string;
  color: string;
  b: Buggy;
  ai: boolean;
  lane: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  h: number; // heading, radians, 0 = +x
  seg: number; // nearest centre-line sample
  s: number; // metres along the lap
  lap: number;
  half: boolean; // passed the far side this lap (no shortcut laps)
  boost: number;
  drift: number; // seconds held in a drift, or -1
  driftDir: number;
  finished: number; // finish time, or -1
  skill: number;
}

/* ---------------------------------------------------------------- track geometry (built once) */
function buildTrack() {
  const P = RALLY.points;
  const n = P.length;
  const pts: [number, number][] = [];
  const PER = 24;
  for (let i = 0; i < n; i++) {
    const p0 = P[(i - 1 + n) % n];
    const p1 = P[i];
    const p2 = P[(i + 1) % n];
    const p3 = P[(i + 2) % n];
    for (let k = 0; k < PER; k++) {
      const t = k / PER;
      const t2 = t * t;
      const t3 = t2 * t;
      const f = (a: number, b: number, c: number, d: number) =>
        0.5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3);
      pts.push([f(p0[0], p1[0], p2[0], p3[0]), f(p0[1], p1[1], p2[1], p3[1])]);
    }
  }
  const len: number[] = [0];
  for (let i = 1; i <= pts.length; i++) {
    const a = pts[i - 1];
    const b = pts[i % pts.length];
    len.push(len[i - 1] + Math.hypot(b[0] - a[0], b[1] - a[1]));
  }
  const total = len[pts.length];
  const tangent = (i: number): [number, number] => {
    const a = pts[(i - 1 + pts.length) % pts.length];
    const b = pts[(i + 1) % pts.length];
    const d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    return [(b[0] - a[0]) / d, (b[1] - a[1]) / d];
  };
  const at = (s: number) => {
    s = ((s % total) + total) % total;
    let lo = 0;
    let hi = pts.length;
    while (lo < hi - 1) {
      const m = (lo + hi) >> 1;
      if (len[m] <= s) lo = m;
      else hi = m;
    }
    const a = pts[lo];
    const b = pts[(lo + 1) % pts.length];
    const u = (s - len[lo]) / Math.max(1e-6, len[lo + 1] - len[lo]);
    return { x: a[0] + (b[0] - a[0]) * u, y: a[1] + (b[1] - a[1]) * u, i: lo };
  };
  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  for (const [x, y] of pts) {
    minX = Math.min(minX, x);
    minY = Math.min(minY, y);
    maxX = Math.max(maxX, x);
    maxY = Math.max(maxY, y);
  }
  for (const sc of RALLY.scenery) {
    minX = Math.min(minX, sc.p[0] - 10);
    maxX = Math.max(maxX, sc.p[0] + 10);
    minY = Math.min(minY, sc.p[1] - 10);
    maxY = Math.max(maxY, sc.p[1] + 10);
  }
  const pad = 24;
  return {
    pts,
    len,
    total,
    tangent,
    at,
    box: { x0: minX - pad, y0: minY - pad, x1: maxX + pad, y1: maxY + pad },
  };
}

type Track = ReturnType<typeof buildTrack>;

/** The ground, drawn once: sand, the road with its teal / orange kerbs, pads, start line, oasis, palms, crystals. */
function paintGround(tr: Track): HTMLCanvasElement {
  const { box } = tr;
  const c = document.createElement("canvas");
  c.width = Math.ceil((box.x1 - box.x0) * S);
  c.height = Math.ceil((box.y1 - box.y0) * S * SQUASH);
  const g = c.getContext("2d")!;
  g.fillStyle = "#e3c58f";
  g.fillRect(0, 0, c.width, c.height);
  g.setTransform(S, 0, 0, S * SQUASH, -box.x0 * S, -box.y0 * S * SQUASH);
  // dune ripples
  g.strokeStyle = "rgba(160,110,60,0.16)";
  g.lineWidth = 0.35;
  for (let y = box.y0; y < box.y1; y += 3.2) {
    g.beginPath();
    for (let x = box.x0; x <= box.x1; x += 2) {
      const yy = y + Math.sin(x * 0.18 + y * 0.7) * 0.9;
      if (x === box.x0) g.moveTo(x, yy);
      else g.lineTo(x, yy);
    }
    g.stroke();
  }
  const path = new Path2D();
  tr.pts.forEach(([x, y], i) => (i ? path.lineTo(x, y) : path.moveTo(x, y)));
  path.closePath();
  g.lineJoin = "round";
  g.strokeStyle = "#b08a57";
  g.lineWidth = RALLY.width + 3.2;
  g.stroke(path);
  // kerbs: two dashed colours under the road edge
  g.lineWidth = RALLY.width + 1.4;
  g.setLineDash([2.2, 2.2]);
  g.strokeStyle = "#2ab3a6";
  g.stroke(path);
  g.lineDashOffset = 2.2;
  g.strokeStyle = "#f0a73a";
  g.stroke(path);
  g.setLineDash([]);
  g.strokeStyle = "#d7c8a8";
  g.lineWidth = RALLY.width;
  g.stroke(path);
  g.strokeStyle = "rgba(255,255,255,0.18)";
  g.lineWidth = 0.25;
  g.setLineDash([1.5, 2.5]);
  g.stroke(path);
  g.setLineDash([]);
  // boost pads: cyan chevrons
  for (const p of RALLY.boost_pads) {
    const q = tr.at(p.at * tr.total);
    const [tx, ty] = tr.tangent(q.i);
    const cx = q.x - ty * p.lane * RALLY.width * 0.4;
    const cy = q.y + tx * p.lane * RALLY.width * 0.4;
    g.save();
    g.translate(cx, cy);
    g.rotate(Math.atan2(ty, tx));
    g.fillStyle = "#1b9fb5";
    g.fillRect(-1.6, -1.2, 3.2, 2.4);
    g.strokeStyle = "#a6f3ff";
    g.lineWidth = 0.35;
    for (const o of [-0.8, 0.4]) {
      g.beginPath();
      g.moveTo(o - 0.3, -0.8);
      g.lineTo(o + 0.5, 0);
      g.lineTo(o - 0.3, 0.8);
      g.stroke();
    }
    g.restore();
  }
  // start line, chequered
  {
    const q = tr.at(0);
    const [tx, ty] = tr.tangent(q.i);
    g.save();
    g.translate(q.x, q.y);
    g.rotate(Math.atan2(ty, tx));
    const cell = 0.75;
    for (let r = 0; r < 2; r++)
      for (let k = 0; k < Math.ceil(RALLY.width / cell); k++) {
        g.fillStyle = (r + k) % 2 ? "#111" : "#f4f4f4";
        g.fillRect(r * cell - cell, -RALLY.width / 2 + k * cell, cell, cell);
      }
    g.restore();
  }
  // scenery
  for (const sc of RALLY.scenery) {
    const [x, y] = sc.p;
    if (sc.kind === "oasis") {
      g.fillStyle = "#c9a86b";
      g.beginPath();
      g.arc(x, y, (sc.r ?? 6) + 1.2, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = "#2fb6c0";
      g.beginPath();
      g.arc(x, y, sc.r ?? 6, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = "rgba(255,255,255,0.25)";
      g.beginPath();
      g.arc(x - 1.5, y - 1.5, (sc.r ?? 6) * 0.45, 0, Math.PI * 2);
      g.fill();
    } else if (sc.kind === "crystal") {
      const s = sc.s ?? 1;
      g.fillStyle = sc.hue === "violet" ? "#9b6be0" : "#7fd7e8";
      for (const [ox, h] of [
        [-0.5, 2.4],
        [0.3, 3.2],
        [0.9, 1.8],
      ]) {
        g.beginPath();
        g.moveTo(x + ox * s - 0.35 * s, y);
        g.lineTo(x + ox * s, y - h * s * 1.4);
        g.lineTo(x + ox * s + 0.35 * s, y);
        g.fill();
      }
    }
  }
  g.setTransform(1, 0, 0, 1, 0, 0);
  return c;
}

/** Upright things drawn with the karts in depth order (palms, pillars), screen coords from ground metres. */
const PROPS = RALLY.scenery.filter((s) => s.kind === "palm" || s.kind === "pillar");

/* ---------------------------------------------------------------- the component */
export function RallyGame() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const wrap = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<Phase>("select");
  const [pick, setPick] = useState(1); // Standard Vanguard
  const [cup, setCup] = useState(1); // Normal
  const [results, setResults] = useState<{ name: string; time: number; me: boolean }[]>([]);
  const [status, setStatus] = useState("Choose a buggy and a cup, then start the race.");
  const [prize, setPrize] = useState("");
  const save = useArcade();
  const { settings, update } = useSettings();
  const keys = useRef(new Set<string>());
  const touch = useRef({ left: false, right: false, gas: false, brake: false, drift: false });
  const game = useRef<{
    tr: Track;
    ground: HTMLCanvasElement;
    sheets: Record<string, HTMLImageElement>;
    karts: Kart[];
    t: number;
    count: number;
    cam: { x: number; y: number };
    msg: { text: string; t: number };
    lastPlace: number;
    lastLap: number;
  } | null>(null);
  const phaseRef = useRef<Phase>("select");
  useEffect(() => {
    phaseRef.current = phase;
  }, [phase]);

  /* -------- build the race */
  const start = useCallback(() => {
    if (!game.current) {
      const tr = buildTrack();
      const sheets: Record<string, HTMLImageElement> = {};
      for (const b of BUGGIES) {
        const im = new Image();
        im.src = b.sheet;
        sheets[b.id] = im;
      }
      game.current = {
        tr,
        ground: paintGround(tr),
        sheets,
        karts: [],
        t: 0,
        count: 3.2,
        cam: { x: 0, y: 0 },
        msg: { text: "", t: 0 },
        lastPlace: -1,
        lastLap: -1,
      };
    }
    const G = game.current;
    const tr = G.tr;
    const c = RALLY.cups[cup];
    const me = BUGGIES[pick];
    const grid: Kart[] = [];
    const field = [
      { name: RALLY.driver, color: "#ffffff", b: me, ai: false },
      ...RALLY.rivals.slice(0, RACERS - 1).map((r) => ({
        name: r.name,
        color: r.color,
        b: RALLY.vehicles[r.vehicle] ? { ...RALLY.vehicles[r.vehicle], id: r.vehicle } : me,
        ai: true,
      })),
    ];
    // a staggered grid behind the line, the player last like the game
    const order = [1, 2, 3, 4, 5, 0];
    order.forEach((fi, slot) => {
      const f = field[fi];
      const back = 4 + Math.floor(slot / 2) * 4.2;
      const side = slot % 2 ? 1 : -1;
      const q = tr.at(tr.total - back);
      const [tx, ty] = tr.tangent(q.i);
      grid.push({
        ...f,
        lane: (fi % 3) * 0.28 - 0.28,
        x: q.x - ty * side * 1.9,
        y: q.y + tx * side * 1.9,
        vx: 0,
        vy: 0,
        h: Math.atan2(ty, tx),
        seg: q.i,
        s: tr.total - back,
        lap: -1, // the grid is behind the line: crossing it starts lap 1 (lap index 0)
        half: true,
        boost: 0,
        drift: -1,
        driftDir: 0,
        finished: -1,
        skill: f.ai ? c.ai * (0.95 + fi * 0.014) : 1,
      });
    });
    G.karts = grid;
    G.t = 0;
    G.count = 3.2;
    G.lastPlace = -1;
    G.lastLap = -1;
    G.msg = { text: "", t: 0 };
    const p = grid.find((k) => !k.ai)!;
    G.cam = { x: p.x, y: p.y };
    setResults([]);
    phaseRef.current = "count";
    setPhase("count");
    setStatus("Get ready: 3, 2, 1.");
    window.requestAnimationFrame(() => canvas.current?.focus({ preventScroll: true }));
  }, [cup, pick]);

  /* -------- the loop */
  useEffect(() => {
    if (phase !== "count" && phase !== "race") return;
    const cv = canvas.current;
    const G = game.current;
    if (!cv || !G) return;
    const ctx = cv.getContext("2d")!;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    cv.width = VIEW_W * dpr;
    cv.height = VIEW_H * dpr;
    const tr = G.tr;
    const H = RALLY.handling;
    let raf = 0;
    let last = performance.now();
    let acc = 0;
    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { threshold: 0.2 });
    io.observe(cv);

    const nearest = (k: Kart) => {
      let best = k.seg;
      let bd = Infinity;
      for (let d = -30; d <= 30; d++) {
        const i = (k.seg + d + tr.pts.length) % tr.pts.length;
        const p = tr.pts[i];
        const dd = (p[0] - k.x) ** 2 + (p[1] - k.y) ** 2;
        if (dd < bd) {
          bd = dd;
          best = i;
        }
      }
      return { i: best, d: Math.sqrt(bd) };
    };

    const place = () =>
      [...G.karts]
        .sort((a, b) => {
          if (a.finished >= 0 && b.finished >= 0) return a.finished - b.finished;
          if (a.finished >= 0) return -1;
          if (b.finished >= 0) return 1;
          return b.lap * tr.total + b.s - (a.lap * tr.total + a.s);
        })
        .indexOf(G.karts.find((k) => !k.ai)!);

    const step = () => {
      const racing = phaseRef.current === "race";
      if (!racing) {
        const tick = Math.ceil(G.count - 0.2);
        G.count -= STEP;
        if (Math.ceil(G.count - 0.2) < tick && tick <= 4) playGame("count");
        if (G.count <= 0) {
          playGame("go");
          setPhase("race");
          phaseRef.current = "race";
          G.msg = { text: "GO!", t: 1 };
          setStatus("Go! Lap 1 of 3.");
        }
        return;
      }
      G.t += STEP;
      G.msg.t = Math.max(0, G.msg.t - STEP);
      const player = G.karts.find((k) => !k.ai)!;
      for (const k of G.karts) {
        const ph = k.b.physics;
        const top = (ph.top / PX_PER_M) * (k.ai ? k.skill : 1);
        const accel = ph.accel / PX_PER_M;
        const fx = Math.cos(k.h);
        const fy = Math.sin(k.h);
        let vf = k.vx * fx + k.vy * fy;
        let vl = -k.vx * fy + k.vy * fx;
        let gas = 0;
        let steer = 0;
        let drift = false;
        if (k.finished >= 0) {
          gas = 0;
        } else if (k.ai) {
          // aim a little down the road on its own lane; ease off for the tight bends
          const ahead = k.s + 6 + Math.max(0, vf) * 0.35;
          const q = tr.at(ahead);
          const [tx, ty] = tr.tangent(q.i);
          const lane = k.lane * RALLY.width * 0.5;
          const tx2 = q.x - ty * lane;
          const ty2 = q.y + tx * lane;
          const want = Math.atan2(ty2 - k.y, tx2 - k.x);
          let diff = want - k.h;
          diff = Math.atan2(Math.sin(diff), Math.cos(diff));
          steer = Math.max(-1, Math.min(1, diff * 2.4));
          const t2 = tr.tangent(tr.at(k.s + 18).i);
          const t1 = tr.tangent(k.seg);
          const bend = Math.acos(Math.max(-1, Math.min(1, t1[0] * t2[0] + t1[1] * t2[1])));
          const want_v = top * (bend > 0.9 ? 0.62 : bend > 0.5 ? 0.8 : 1);
          // rubber band: a little help when well behind the player, a little less when well ahead
          const gap = player.lap * tr.total + player.s - (k.lap * tr.total + k.s);
          const rb = 1 + Math.max(-1, Math.min(1, gap / 60)) * RALLY.cups[cup].rubber;
          gas = vf < want_v * rb ? 1 : 0;
        } else {
          const K = keys.current;
          const T = touch.current;
          gas = K.has("ArrowUp") || K.has("KeyW") || T.gas ? 1 : 0;
          if (K.has("ArrowDown") || K.has("KeyS") || T.brake) gas = -1;
          steer =
            (K.has("ArrowLeft") || K.has("KeyA") || T.left ? -1 : 0) +
            (K.has("ArrowRight") || K.has("KeyD") || T.right ? 1 : 0);
          drift = K.has("Space") || K.has("KeyJ") || K.has("ShiftLeft") || T.drift;
        }
        // off the road: slower top speed
        const near = nearest(k);
        k.seg = near.i;
        const off = near.d > RALLY.width / 2 + 0.3;
        let cap = top * (off ? ph.offroad : 1);
        if (k.boost > 0) {
          cap *= H.boost_mult;
          k.boost -= STEP;
          if (gas >= 0) gas = 1.6;
        }
        if (gas > 0) vf = Math.min(Math.max(vf, 0) + accel * gas * STEP, Math.max(cap, vf - 12 * STEP));
        else if (gas < 0) vf = Math.max(vf - (900 / PX_PER_M) * STEP, -top * 0.3);
        else vf -= Math.sign(vf) * Math.min(Math.abs(vf), (260 / PX_PER_M) * STEP);
        if (vf > cap) vf = Math.max(cap, vf - 20 * STEP);
        // drift: hold while turning at speed, let go for a turbo (the game's tiers)
        const canDrift = drift && steer !== 0 && vf * PX_PER_M > H.drift_min_speed;
        if (canDrift) {
          if (k.drift < 0) {
            k.drift = 0;
            k.driftDir = Math.sign(steer);
          }
          k.drift += STEP;
        } else if (k.drift >= 0) {
          let tier = -1;
          H.drift_tiers.forEach((th, i) => {
            if (k.drift >= th) tier = i;
          });
          if (tier >= 0) {
            k.boost = Math.max(k.boost, H.drift_boost[tier]);
            if (!k.ai) {
              G.msg = { text: ["Turbo!", "Super turbo!", "Ultra turbo!"][tier], t: 0.9 };
              playGame("drift");
            }
          }
          k.drift = -1;
        }
        const turn = ph.steer * Math.min(1, Math.abs(vf) / 5) * Math.sign(vf || 1);
        const dSteer = k.drift >= 0 ? k.driftDir * 0.55 + steer * 0.75 : steer;
        k.h += dSteer * turn * STEP;
        vl *= Math.exp(-(k.drift >= 0 ? ph.grip * 0.35 : ph.grip) * STEP);
        const nfx = Math.cos(k.h);
        const nfy = Math.sin(k.h);
        k.vx = nfx * vf - nfy * vl;
        k.vy = nfy * vf + nfx * vl;
        k.x += k.vx * STEP;
        k.y += k.vy * STEP;
        // far off the road: the dunes push back
        if (near.d > RALLY.width / 2 + 7) {
          const p = tr.pts[near.i];
          const dx = p[0] - k.x;
          const dy = p[1] - k.y;
          const dl = Math.hypot(dx, dy) || 1;
          k.x += (dx / dl) * 0.12;
          k.y += (dy / dl) * 0.12;
          k.vx *= 0.96;
          k.vy *= 0.96;
        }
        // boost pads
        for (const pd of RALLY.boost_pads) {
          const q = tr.at(pd.at * tr.total);
          const [tx, ty] = tr.tangent(q.i);
          const cx = q.x - ty * pd.lane * RALLY.width * 0.4;
          const cy = q.y + tx * pd.lane * RALLY.width * 0.4;
          if ((cx - k.x) ** 2 + (cy - k.y) ** 2 < 2.4 * 2.4 && k.boost < H.pad_boost * 0.6) {
            k.boost = H.pad_boost;
            if (!k.ai) {
              G.msg = { text: "Boost!", t: 0.8 };
              playGame("drift");
            }
          }
        }
        // progress and laps
        const s = tr.len[k.seg];
        if (s > tr.total * 0.4 && s < tr.total * 0.6) k.half = true;
        if (k.s > tr.total * 0.8 && s < tr.total * 0.2 && k.half) {
          k.lap += 1;
          k.half = false;
          if (k.lap >= RALLY.laps && k.finished < 0) k.finished = G.t;
        } else if (k.s < tr.total * 0.2 && s > tr.total * 0.8 && k.lap > -1) {
          k.lap -= 1; // backed over the line
        }
        k.s = s;
      }
      // bumps: karts push apart by weight
      for (let i = 0; i < G.karts.length; i++)
        for (let j = i + 1; j < G.karts.length; j++) {
          const a = G.karts[i];
          const b = G.karts[j];
          const r = (a.b.physics.radius + b.b.physics.radius) * 1.1;
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const d = Math.hypot(dx, dy);
          if (d > 0 && d < r) {
            const ma = a.b.physics.mass;
            const mb = b.b.physics.mass;
            const push = (r - d) / d;
            a.x -= dx * push * (mb / (ma + mb));
            a.y -= dy * push * (mb / (ma + mb));
            b.x += dx * push * (ma / (ma + mb));
            b.y += dy * push * (ma / (ma + mb));
            a.vx *= 0.97;
            a.vy *= 0.97;
            b.vx *= 0.97;
            b.vy *= 0.97;
          }
        }
      // the player's place and lap, for the live region
      const me = G.karts.find((k) => !k.ai)!;
      const pl = place();
      if (me.lap !== G.lastLap && me.finished < 0) {
        G.lastLap = me.lap;
        if (me.lap >= 1) {
          G.msg = { text: me.lap === RALLY.laps - 1 ? "Final lap!" : `Lap ${me.lap + 1}`, t: 1.2 };
          setStatus(`Lap ${me.lap + 1} of ${RALLY.laps}, ${ORDINAL[pl]}.`);
        }
      }
      G.lastPlace = pl;
      if (me.finished >= 0) {
        // the rest finish on their projected times
        const done = [...G.karts]
          .map((k) => {
            if (k.finished >= 0) return { name: k.name, time: k.finished, me: !k.ai };
            const left = (RALLY.laps - k.lap) * tr.total - k.s;
            const v = Math.max(5, (k.b.physics.top / PX_PER_M) * k.skill * 0.82);
            return { name: k.name, time: G.t + left / v, me: !k.ai };
          })
          .sort((a, b) => a.time - b.time);
        setResults(done);
        const mine = done.findIndex((r) => r.me);
        const tokens = [6, 4, 3, 2, 1, 1][mine];
        const best = setBest(`rally:${RALLY.cups[cup].name}`, me.finished, true);
        addTokens(tokens);
        earnStamp("rally");
        if (mine === 0) earnStamp("podium");
        playGame("clear");
        setPrize(`${best ? "New best time! " : ""}+${tokens} Arcade ${tokens === 1 ? "Token" : "Tokens"}`);
        setStatus(`Finished ${ORDINAL[mine]} in ${fmt(me.finished)}.`);
        setPhase("done");
        phaseRef.current = "done";
      }
    };

    const draw = () => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const me = G.karts.find((k) => !k.ai)!;
      // camera leads a little in the direction of travel
      const lx = me.x + me.vx * 0.35;
      const ly = me.y + me.vy * 0.35;
      G.cam.x += (lx - G.cam.x) * 0.12;
      G.cam.y += (ly - G.cam.y) * 0.12;
      const box = tr.box;
      const ox = (G.cam.x - box.x0) * S - VIEW_W / 2;
      const oy = (G.cam.y - box.y0) * S * SQUASH - VIEW_H / 2 - 40;
      ctx.fillStyle = "#e3c58f";
      ctx.fillRect(0, 0, VIEW_W, VIEW_H);
      ctx.drawImage(G.ground, ox, oy, VIEW_W, VIEW_H, 0, 0, VIEW_W, VIEW_H);
      const sx = (x: number) => (x - box.x0) * S - ox;
      const sy = (y: number) => (y - box.y0) * S * SQUASH - oy;
      // depth-sorted: karts and upright props
      const items: { y: number; f: () => void }[] = [];
      for (const pr of PROPS) {
        const X = sx(pr.p[0]);
        const Y = sy(pr.p[1]);
        if (X < -80 || X > VIEW_W + 80 || Y < -40 || Y > VIEW_H + 160) continue;
        items.push({
          y: pr.p[1],
          f: () => {
            if (pr.kind === "palm") {
              const s = (pr.s ?? 1) * S;
              ctx.strokeStyle = "#8a5a2b";
              ctx.lineWidth = 0.35 * s;
              ctx.beginPath();
              ctx.moveTo(X, Y);
              ctx.quadraticCurveTo(X + 0.6 * s, Y - 2 * s, X + 0.3 * s, Y - 3.6 * s);
              ctx.stroke();
              ctx.fillStyle = "#3e8f3a";
              for (let a = 0; a < 6; a++) {
                const ang = (a / 6) * Math.PI * 2;
                ctx.beginPath();
                ctx.ellipse(
                  X + 0.3 * s + Math.cos(ang) * 0.9 * s,
                  Y - 3.6 * s + Math.sin(ang) * 0.45 * s,
                  1.1 * s,
                  0.32 * s,
                  ang,
                  0,
                  Math.PI * 2,
                );
                ctx.fill();
              }
            } else {
              const h = (pr.h ?? 4) * S * 0.75;
              ctx.fillStyle = "rgba(90,60,30,0.25)";
              ctx.beginPath();
              ctx.ellipse(X + 6, Y + 2, 0.9 * S, 0.45 * S, 0, 0, Math.PI * 2);
              ctx.fill();
              ctx.fillStyle = "#e4cfa0";
              ctx.fillRect(X - 0.6 * S, Y - h, 1.2 * S, h);
              ctx.fillStyle = "#2ab3a6";
              ctx.fillRect(X - 0.6 * S, Y - h * 0.55, 1.2 * S, 0.28 * S);
              ctx.fillStyle = "#f3e2b8";
              ctx.beginPath();
              ctx.ellipse(X, Y - h, 0.75 * S, 0.36 * S, 0, 0, Math.PI * 2);
              ctx.fill();
            }
          },
        });
      }
      for (const k of G.karts) {
        const X = sx(k.x);
        const Y = sy(k.y);
        if (X < -120 || X > VIEW_W + 120 || Y < -120 || Y > VIEW_H + 120) continue;
        items.push({
          y: k.y,
          f: () => {
            const im = G.sheets[k.b.id];
            const ki = angleIndex(k.b, k.h);
            const [cx, cy] = cellOf(k.b, ki);
            if (im?.complete && im.naturalWidth) {
              const w = k.b.cell[0] * SPRITE;
              const h = k.b.cell[1] * SPRITE;
              ctx.drawImage(
                im,
                cx,
                cy,
                k.b.cell[0],
                k.b.cell[1],
                X - k.b.pivot[0] * SPRITE,
                Y - k.b.pivot[1] * SPRITE,
                w,
                h,
              );
            }
            if (k.boost > 0) {
              ctx.strokeStyle = "rgba(120,240,255,0.8)";
              ctx.lineWidth = 2;
              ctx.beginPath();
              ctx.ellipse(X, Y, 22, 9, 0, 0, Math.PI * 2);
              ctx.stroke();
            }
            ctx.font = "bold 12px system-ui, sans-serif";
            ctx.textAlign = "center";
            ctx.lineWidth = 3;
            ctx.strokeStyle = "rgba(0,0,0,0.75)";
            const top = Y - k.b.pivot[1] * SPRITE + 6;
            ctx.strokeText(k.name, X, top);
            ctx.fillStyle = k.color;
            ctx.fillText(k.name, X, top);
          },
        });
      }
      items.sort((a, b) => a.y - b.y).forEach((it) => it.f());
      drawHud(ctx, G, me);
    };

    const loop = (now: number) => {
      raf = window.requestAnimationFrame(loop);
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      if (!visible || document.hidden) return;
      acc += dt;
      let n = 0;
      while (acc >= STEP && n < 5) {
        step();
        acc -= STEP;
        n++;
        if (phaseRef.current === "done") break;
      }
      draw();
    };
    raf = window.requestAnimationFrame(loop);
    return () => {
      window.cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, [phase === "count" || phase === "race", cup]); // eslint-disable-line react-hooks/exhaustive-deps

  const onKey = (e: React.KeyboardEvent, down: boolean) => {
    const game = ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Space", "KeyW", "KeyA", "KeyS", "KeyD", "KeyJ"];
    if (game.includes(e.code) || e.code === "ShiftLeft") {
      e.preventDefault();
      if (down) keys.current.add(e.code);
      else keys.current.delete(e.code);
    }
  };

  const hold = (key: keyof typeof touch.current) => ({
    onPointerDown: (e: React.PointerEvent<HTMLButtonElement>) => {
      e.currentTarget.setPointerCapture(e.pointerId);
      touch.current[key] = true;
    },
    onPointerUp: () => (touch.current[key] = false),
    onPointerCancel: () => (touch.current[key] = false),
    onPointerLeave: () => (touch.current[key] = false),
  });

  const playing = phase === "count" || phase === "race";

  return (
    <div ref={wrap} className={styles.wrap} data-testid="rally" data-phase={phase}>
      <div className={styles.screen}>
        <canvas
          ref={canvas}
          className={styles.canvas}
          width={VIEW_W}
          height={VIEW_H}
          tabIndex={0}
          role="application"
          aria-label="Glass-Dust Rally. Arrow keys or W A S D to drive, hold Space while turning to drift."
          aria-describedby="rally-status"
          onKeyDown={(e) => onKey(e, true)}
          onKeyUp={(e) => onKey(e, false)}
          onBlur={() => keys.current.clear()}
          hidden={!playing && phase !== "done"}
        />
        {phase === "select" && (
          <div className={styles.panel} data-testid="rally-select">
            <h3 className={styles.panelH}>{RALLY.name}</h3>
            <p className={styles.panelSub}>{RALLY.subtitle} · 3 laps · 6 racers</p>
            <fieldset className={styles.choose}>
              <legend>Your buggy</legend>
              {BUGGIES.map((b, i) => (
                <label key={b.id} className={styles.option}>
                  <input type="radio" name="buggy" checked={pick === i} onChange={() => setPick(i)} />
                  <span
                    className={styles.thumb}
                    aria-hidden
                    style={{
                      backgroundImage: `url(${b.sheet})`,
                      backgroundPosition: `${-cellOf(b, 28)[0] * 0.5}px ${-cellOf(b, 28)[1] * 0.5}px`,
                      backgroundSize: `${b.cols * b.cell[0] * 0.5}px auto`,
                      width: b.cell[0] * 0.5,
                      height: b.cell[1] * 0.5,
                    }}
                  />
                  <span className={styles.optName}>{b.name}</span>
                  <span className={styles.optNote}>
                    Speed {b.stats.speed} · Handling {b.stats.handling} · Weight {b.stats.weight}
                  </span>
                </label>
              ))}
            </fieldset>
            <fieldset className={styles.choose}>
              <legend>Cup</legend>
              {RALLY.cups.map((c, i) => (
                <label key={c.name} className={styles.option}>
                  <input type="radio" name="cup" checked={cup === i} onChange={() => setCup(i)} />
                  <span className={styles.optName}>{c.name}</span>
                  <span className={styles.optNote}>{c.note}</span>
                  {save.best[`rally:${c.name}`] && (
                    <span className={styles.optNote}>Best {fmt(save.best[`rally:${c.name}`])}</span>
                  )}
                </label>
              ))}
            </fieldset>
            <button type="button" className={styles.go} onClick={start} data-testid="rally-start">
              Start race
            </button>
          </div>
        )}
        {phase === "done" && (
          <div className={styles.panel} data-testid="rally-results">
            <h3 className={styles.panelH}>Results</h3>
            <ol className={styles.results}>
              {results.map((r) => (
                <li key={r.name} data-me={r.me ? "" : undefined}>
                  <span>{r.name}</span>
                  <span>{fmt(r.time)}</span>
                </li>
              ))}
            </ol>
            <p className={styles.panelSub}>{prize}</p>
            <div className={styles.row}>
              <button type="button" className={styles.go} onClick={start}>
                Race again
              </button>
              <button type="button" className={styles.alt} onClick={() => setPhase("select")}>
                Change buggy
              </button>
            </div>
          </div>
        )}
      </div>
      {playing && (
        <div className={styles.pads} aria-label="Touch controls">
          <div className={styles.padGroup}>
            <button type="button" className={styles.pad} aria-label="Steer left" {...hold("left")}>
              ◀
            </button>
            <button type="button" className={styles.pad} aria-label="Steer right" {...hold("right")}>
              ▶
            </button>
          </div>
          <div className={styles.padGroup}>
            <button type="button" className={styles.pad} aria-label="Drift" {...hold("drift")}>
              Drift
            </button>
            <button type="button" className={styles.pad} aria-label="Brake" {...hold("brake")}>
              Brake
            </button>
            <button type="button" className={`${styles.pad} ${styles.gas}`} aria-label="Accelerate" {...hold("gas")}>
              Go
            </button>
          </div>
        </div>
      )}
      <p id="rally-status" className={styles.status} aria-live="polite" data-testid="rally-status">
        {status}
      </p>
      <button
        type="button"
        className={styles.alt}
        style={{ justifySelf: "start" }}
        aria-pressed={settings.sound}
        onClick={() => update({ sound: !settings.sound })}
      >
        Sound {settings.sound ? "on" : "off"}
      </button>
    </div>
  );
}

function fmt(t: number) {
  const m = Math.floor(t / 60);
  const s = t - m * 60;
  return `${m}:${s.toFixed(2).padStart(5, "0")}`;
}

type G = {
  tr: Track;
  karts: Kart[];
  t: number;
  count: number;
  msg: { text: string; t: number };
};

function drawHud(ctx: CanvasRenderingContext2D, G: G, me: Kart) {
  const tr = G.tr;
  // lap and time
  ctx.textAlign = "left";
  ctx.font = "bold 22px system-ui, sans-serif";
  ctx.lineWidth = 4;
  ctx.strokeStyle = "rgba(0,0,0,0.7)";
  const lap = `LAP ${Math.max(1, Math.min(RALLY.laps, me.lap + 1))} / ${RALLY.laps}`;
  ctx.strokeText(lap, 16, 32);
  ctx.fillStyle = "#fff";
  ctx.fillText(lap, 16, 32);
  ctx.font = "bold 15px system-ui, sans-serif";
  ctx.strokeText(fmt(G.t), 16, 54);
  ctx.fillText(fmt(G.t), 16, 54);
  // place
  const order = [...G.karts].sort((a, b) => b.lap * tr.total + b.s - (a.lap * tr.total + a.s));
  const pl = order.indexOf(me);
  ctx.textAlign = "right";
  ctx.font = "bold 46px system-ui, sans-serif";
  ctx.lineWidth = 6;
  ctx.strokeText(ORDINAL[pl], VIEW_W - 16, VIEW_H - 18);
  ctx.fillStyle = "#fff";
  ctx.fillText(ORDINAL[pl], VIEW_W - 16, VIEW_H - 18);
  // speed
  const kmh = Math.round(Math.hypot(me.vx, me.vy) * 3.6);
  ctx.textAlign = "center";
  ctx.fillStyle = "rgba(20,24,40,0.78)";
  ctx.beginPath();
  ctx.arc(VIEW_W / 2, VIEW_H - 4, 54, Math.PI, 0);
  ctx.fill();
  ctx.fillStyle = me.boost > 0 ? "#7ff3ff" : "#fff";
  ctx.font = "bold 26px system-ui, sans-serif";
  ctx.fillText(String(kmh), VIEW_W / 2, VIEW_H - 22);
  ctx.font = "11px system-ui, sans-serif";
  ctx.fillText(me.boost > 0 ? "BOOST" : "km/h", VIEW_W / 2, VIEW_H - 8);
  // mini map
  const mm = 120;
  const b = tr.box;
  const sc = mm / Math.max(b.x1 - b.x0, b.y1 - b.y0);
  const mx = VIEW_W - mm - 14;
  const my = 12;
  ctx.fillStyle = "rgba(20,24,40,0.45)";
  ctx.fillRect(mx - 6, my - 6, mm + 12, mm + 12);
  ctx.strokeStyle = "#f3e2b8";
  ctx.lineWidth = 3;
  ctx.beginPath();
  tr.pts.forEach(([x, y], i) => {
    const X = mx + (x - b.x0) * sc;
    const Y = my + (y - b.y0) * sc;
    if (i) ctx.lineTo(X, Y);
    else ctx.moveTo(X, Y);
  });
  ctx.closePath();
  ctx.stroke();
  for (const k of G.karts) {
    ctx.fillStyle = k.color;
    ctx.beginPath();
    ctx.arc(mx + (k.x - b.x0) * sc, my + (k.y - b.y0) * sc, k.ai ? 3 : 4.5, 0, Math.PI * 2);
    ctx.fill();
  }
  // countdown and callouts
  let big = "";
  if (G.count > 0 && G.t === 0) big = G.count > 2.2 ? "3" : G.count > 1.2 ? "2" : "1";
  else if (G.msg.t > 0) big = G.msg.text;
  if (big) {
    ctx.textAlign = "center";
    ctx.font = "bold 56px system-ui, sans-serif";
    ctx.lineWidth = 8;
    ctx.strokeStyle = "rgba(10,20,40,0.8)";
    ctx.strokeText(big, VIEW_W / 2, VIEW_H / 2 - 60);
    ctx.fillStyle = "#8ff6ff";
    ctx.fillText(big, VIEW_W / 2, VIEW_H / 2 - 60);
  }
}
