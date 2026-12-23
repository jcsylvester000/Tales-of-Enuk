"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import { asset } from "@/lib/assets";
import { earnStamp } from "@/lib/arcade";
import { playGame } from "@/lib/sound";
import styles from "./Playground.module.css";

type Anim = "idle" | "walk" | "run" | "jump";
/** Rows of the canon sheets, in the game's field.json order. */
const DIRS = ["down", "down_right", "right", "up_right", "up", "up_left", "left", "down_left"] as const;
const DIR_LABEL = ["down", "down-right", "right", "up-right", "up", "up-left", "left", "down-left"];
/** The game's clocks (entities/characters/malakor/field/field.json). */
const FPS: Record<Anim, number> = { idle: 6, walk: 11, run: 15, jump: 13 };
const SPEED = 120; // px per second walking; running is 1.65x, as on the World Map
const KEYS: Record<string, [number, number]> = {
  ArrowUp: [0, -1],
  KeyW: [0, -1],
  ArrowDown: [0, 1],
  KeyS: [0, 1],
  ArrowLeft: [-1, 0],
  KeyA: [-1, 0],
  ArrowRight: [1, 0],
  KeyD: [1, 0],
};

/** Vector -> row: 0 = down, counting round anticlockwise as the sheets do (down, down-right, right, ...). */
function dirOf(dx: number, dy: number): number {
  const a = Math.atan2(-dy, dx); // screen y down, so flip
  const oct = Math.round(a / (Math.PI / 4)); // 0 = right, 2 = up, -2 = down
  return (oct + 10) % 8; // right (0) -> row 2, up (2) -> row 4, down (-2) -> row 0 ...
}

type Hero = "malakor" | "lyra";
const NAME: Record<Hero, string> = { malakor: "Malakor", lyra: "Lyra" };
const SHARDS = 6;
type Spot = { x: number; y: number };
/** Six moon shards, spread out and away from the middle, where the hero starts. */
const scatter = (): Spot[] =>
  Array.from({ length: SHARDS }, (_, i) => {
    const a = ((i + Math.random() * 0.7) / SHARDS) * Math.PI * 2;
    const r = 0.27 + Math.random() * 0.16;
    return { x: 0.5 + Math.cos(a) * r, y: 0.56 + Math.sin(a) * r * 0.9 };
  });

/**
 * Batch 15 "Take Malakor for a walk": the canon field sprite (DEC-156) on a patch of Frostfell snow.
 * WASD / arrows walk in 8 directions, Shift runs, Space or J jumps: the game's own controls.
 * Touch: the pad and the Run / Jump buttons. Nothing moves until you do.
 * Batch 18: any hero with field sheets; the other one follows a few steps behind; six moon shards to find. The
 * loop sleeps while the box is off screen.
 */
export function Playground({ hero = "malakor" }: { hero?: Hero }) {
  const pal: Hero = hero === "malakor" ? "lyra" : "malakor";
  const sheets = {
    idle: asset(`${hero}-cn-idle`),
    walk: asset(`${hero}-cn-walk`),
    run: asset(`${hero}-cn-run`),
    jump: asset(`${hero}-cn-jump`),
  };
  const fw = sheets.walk.frameW ?? 172;
  const fh = sheets.walk.frameH ?? 182;
  const field = useRef<HTMLDivElement>(null);
  const held = useRef(new Set<string>());
  const pad = useRef<[number, number]>([0, 0]);
  const runLatch = useRef(false);
  const state = useRef({ x: 0.5, y: 0.6, dir: 0, anim: "idle" as Anim, t: 0, jumpT: -1 });
  const [view, setView] = useState({ x: 0.5, y: 0.6, dir: 0, anim: "idle" as Anim, frame: 0 });
  const [run, setRun] = useState(false);
  const mate = useRef({ x: 0.4, y: 0.6, dir: 0, anim: "idle" as Anim, t: 0 });
  const [mateView, setMateView] = useState({ x: 0.4, y: 0.6, dir: 0, anim: "idle" as Anim, frame: 0 });
  const shards = useRef<Spot[]>([]);
  const [left, setLeft] = useState<Spot[]>([]);
  const [found, setFound] = useState("");

  const jump = useCallback(() => {
    if (state.current.jumpT < 0) state.current.jumpT = 0;
  }, []);

  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    let walked = 0;
    shards.current = scatter();

    setLeft(shards.current);
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const s = state.current;
      let dx = pad.current[0];
      let dy = pad.current[1];
      for (const k of held.current) {
        const v = KEYS[k];
        if (v) {
          dx += v[0];
          dy += v[1];
        }
      }
      dx = Math.sign(dx);
      dy = Math.sign(dy);
      const moving = dx !== 0 || dy !== 0;
      const running = moving && (held.current.has("ShiftLeft") || held.current.has("ShiftRight") || runLatch.current);
      if (moving) s.dir = dirOf(dx, dy);
      const el = field.current;
      if (moving && el) {
        const len = Math.hypot(dx, dy);
        const v = (SPEED * (running ? 1.65 : 1) * dt) / len;
        s.x = Math.min(1, Math.max(0, s.x + (dx * v) / el.clientWidth));
        s.y = Math.min(1, Math.max(0, s.y + (dy * v) / el.clientHeight));
        walked += dt;
        if (walked > 1.5) earnStamp("walk");
        const near = shards.current.findIndex(
          (p) => Math.hypot((p.x - s.x) * el.clientWidth, (p.y - s.y) * el.clientHeight) < 30,
        );
        if (near >= 0) {
          shards.current = shards.current.filter((_, i) => i !== near);
          setLeft(shards.current);
          playGame("pickup");
          const n = shards.current.length;
          setFound(n ? `${SHARDS - n} of ${SHARDS} moon shards found.` : "All six moon shards found!");
          if (!n) {
            earnStamp("shards");
            window.setTimeout(() => {
              shards.current = scatter();
              setLeft(shards.current);
            }, 2500);
          }
        }
      }
      // the friend: walks up when left behind, stands when close
      const m = mate.current;
      if (el) {
        const mx = (s.x - m.x) * el.clientWidth;
        const my = (s.y - m.y) * el.clientHeight;
        const d = Math.hypot(mx, my);
        const go = d > (m.anim === "idle" ? 105 : 80);
        const fast = d > 190;
        const now2: Anim = go ? (fast ? "run" : "walk") : "idle";
        if (now2 !== m.anim) {
          m.anim = now2;
          m.t = 0;
        }
        m.t += dt;
        if (go) {
          const v = SPEED * (fast ? 1.65 : 1) * dt;
          m.x += ((mx / d) * v) / el.clientWidth;
          m.y += ((my / d) * v) / el.clientHeight;
          m.dir = dirOf(mx, my);
        }
        const f = Math.floor(m.t * FPS[m.anim]) % 8;
        setMateView((p) =>
          p.x === m.x && p.y === m.y && p.dir === m.dir && p.anim === m.anim && p.frame === f
            ? p
            : { x: m.x, y: m.y, dir: m.dir, anim: m.anim, frame: f },
        );
      }
      let anim: Anim = moving ? (running ? "run" : "walk") : "idle";
      if (s.jumpT >= 0) {
        s.jumpT += dt;
        anim = "jump";
        if (s.jumpT * FPS.jump >= 8) s.jumpT = -1; // one jump: 8 frames (~0.6 s)
      }
      if (anim !== s.anim) {
        s.anim = anim;
        s.t = 0;
      }
      s.t += dt;
      const frame = anim === "jump" ? Math.min(7, Math.floor(s.jumpT * FPS.jump)) : Math.floor(s.t * FPS[anim]) % 8;
      setView((p) =>
        p.x === s.x && p.y === s.y && p.dir === s.dir && p.anim === anim && p.frame === frame
          ? p
          : { x: s.x, y: s.y, dir: s.dir, anim, frame },
      );
      raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf);
      last = performance.now();
      if (e.isIntersecting) raf = requestAnimationFrame(tick);
    });
    if (field.current) io.observe(field.current);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, []);

  const onKey = (e: KeyboardEvent, down: boolean) => {
    const k = e.code;
    if (KEYS[k] || k.startsWith("Shift")) {
      e.preventDefault();
      if (down) held.current.add(k);
      else held.current.delete(k);
    } else if (down && (k === "Space" || k === "KeyJ")) {
      e.preventDefault();
      jump();
    }
  };

  const padPress = (e: PointerEvent<HTMLButtonElement>, v: [number, number]) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    pad.current = v;
  };
  const padRelease = () => {
    pad.current = [0, 0];
  };

  const place = (sheet: { src: string; width: number; height: number }, v: typeof view) =>
    ({
      "--sheet": `url(${sheet.src})`,
      "--fw": `${fw}px`,
      "--fh": `${fh}px`,
      "--bx": `${-v.frame * fw}px`,
      "--by": `${-v.dir * fh}px`,
      "--sw": `${sheet.width}px`,
      "--sh": `${sheet.height}px`,
      left: `${v.x * 100}%`,
      top: `${v.y * 100}%`,
      zIndex: Math.round(v.y * 100) + 1,
    }) as CSSProperties;
  const doing =
    view.anim === "idle" ? "standing" : view.anim === "walk" ? "walking" : view.anim === "run" ? "running" : "jumping";

  return (
    <div className={styles.wrap} data-testid="playground">
      <div
        ref={field}
        className={styles.field}
        tabIndex={0}
        role="group"
        aria-label={`${NAME[hero]} on a patch of snow. Focus here, then use the arrow keys or WASD to walk, Shift to run, Space or J to jump.`}
        aria-describedby="pg-status"
        onKeyDown={(e) => onKey(e, true)}
        onKeyUp={(e) => onKey(e, false)}
        onBlur={() => held.current.clear()}
        data-anim={view.anim}
        data-dir={DIRS[view.dir]}
      >
        <span className={styles.hint} aria-hidden>
          Click here, then WASD / arrows · Shift run · Space jump
        </span>
        {left.map((p) => (
          <span
            key={`${p.x}`}
            className={styles.shard}
            style={{ left: `${p.x * 100}%`, top: `${p.y * 100}%` }}
            aria-hidden
          />
        ))}
        <div
          className={styles.hero}
          style={place(asset(`${pal}-cn-${mateView.anim}`), mateView)}
          data-testid="pg-friend"
        >
          <span className={styles.shadow} aria-hidden />
          <span className={styles.sprite} aria-hidden />
        </div>
        <div className={styles.hero} style={place(sheets[view.anim], view)}>
          <span className={styles.shadow} aria-hidden />
          <span className={styles.sprite} aria-hidden />
        </div>
      </div>
      <p id="pg-status" className={styles.status} aria-live="polite" data-testid="pg-status">
        {NAME[hero]} is {doing}, facing {DIR_LABEL[view.dir]}. {found || "Six moon shards are hidden in the snow."}
      </p>
      <div className={styles.controls}>
        <div className={styles.pad} role="group" aria-label="Walk">
          {(
            [
              ["↖", "up-left", [-1, -1]],
              ["↑", "up", [0, -1]],
              ["↗", "up-right", [1, -1]],
              ["←", "left", [-1, 0]],
              ["", "", [0, 0]],
              ["→", "right", [1, 0]],
              ["↙", "down-left", [-1, 1]],
              ["↓", "down", [0, 1]],
              ["↘", "down-right", [1, 1]],
            ] as [string, string, [number, number]][]
          ).map(([glyph, name, v], n) =>
            name ? (
              <button
                key={n}
                type="button"
                className={styles.padBtn}
                aria-label={`Walk ${name}`}
                onPointerDown={(e) => padPress(e, v)}
                onPointerUp={padRelease}
                onPointerCancel={padRelease}
                onPointerLeave={padRelease}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    pad.current = v;
                  }
                }}
                onKeyUp={padRelease}
              >
                <span aria-hidden>{glyph}</span>
              </button>
            ) : (
              <span key={n} aria-hidden />
            ),
          )}
        </div>
        <div className={styles.actions}>
          <button
            type="button"
            className={styles.actBtn}
            aria-pressed={run}
            onClick={() => {
              runLatch.current = !run;
              setRun(!run);
            }}
            data-testid="pg-run"
          >
            Run
          </button>
          <button type="button" className={styles.actBtn} onClick={jump} data-testid="pg-jump">
            Jump
          </button>
        </div>
      </div>
    </div>
  );
}
