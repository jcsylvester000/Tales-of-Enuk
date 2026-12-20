#!/usr/bin/env python3
"""
Batch 15 — Malakor's canon battle moves for the website (DEC-156 art).

Reads the game's canon battle atlases and packages:
  <studio>/5 - Final Application/Enuk - Tales/entities/characters/malakor/moves_canon/Malakor_canon_<move>_{char,vfx}_right.png
  <studio>/5 - Final Application/Enuk - Tales/data/battle/move_packages_canon.json   (solo.malakor)
and composites each move in place (the travel across the field is left out; the leap's forward drift is kept),
the way scenes/battle/test/diorama_canon_malakor_test.gd places them: char at feet + off + (shift, 0), vfx at feet + off.

Writes public/assets/heroes/canon/malakor-<move>.webp (a frame grid) and src/content/canon-moves.generated.json.
Needs Python 3 with Pillow. Run:  python3 scripts/canon-moves.py "<studio root>"
"""
import json
import os
import sys

from PIL import Image

ROOT = sys.argv[1] if len(sys.argv) > 1 else "/mnt/user-data/uploads/Godot Games - Engine Creator"
GAME = os.path.join(ROOT, "5 - Final Application/Enuk - Tales")
HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, "..", "public", "assets", "heroes", "canon")
JSON = os.path.join(HERE, "..", "src", "content", "canon-moves.generated.json")
SCALE = 0.5
COLS = 10

# move -> frames to keep (package frame numbers). Attack: ready, then wind-up, slash and recover (the run in and
# back are travel). Vagris Slash: all of it (the leap's drift carries him forward and the run back brings him home).
PICK = {
    "_idle": None,
    "regular_attack": [0, 1] + list(range(26, 53)),
    "vagris_slash": None,
}


def res(p):
    return os.path.join(GAME, p.replace("res://", ""))


def cell(img, lay, idx):
    c = lay["cols"]
    x, y = (idx % c) * lay["fw"], (idx // c) * lay["fh"]
    return img.crop((x, y, x + lay["fw"], y + lay["fh"]))


def main():
    pk = json.load(open(os.path.join(GAME, "data/battle/move_packages_canon.json")))
    fps = pk.get("fps", 24)
    solo = pk["solo"]["malakor"]
    os.makedirs(OUT, exist_ok=True)
    data = {}
    for move, keep in PICK.items():
        rec = solo[move]
        if move == "_idle":
            layers = {"char": rec["char_right"]}
            n = rec["frames"]
            mfps = rec.get("fps", 8)
        else:
            layers = {k.split("_")[0]: v for k, v in rec["layers"].items() if k.endswith("_right")}
            n = rec["frames"]
            mfps = fps
        frames = keep if keep is not None else list(range(n))
        sheets = {k: Image.open(res(v["sheet"])).convert("RGBA") for k, v in layers.items()}
        # placements: (layer, cell index, x, y) per frame, feet at (0, 0)
        placed = []
        for f in frames:
            items = []
            for k in ("char", "vfx"):  # char first, effects on top
                lay = layers.get(k)
                if not lay:
                    continue
                m = lay.get("map")
                idx = m[min(f, len(m) - 1)] if m else f
                if idx is None or idx < 0:
                    continue
                sh = lay.get("shift") or []
                dx = sh[min(f, len(sh) - 1)] if sh else 0
                items.append((k, idx, lay["off"][0] + dx, lay["off"][1]))
            placed.append(items)
        x0 = min(x for it in placed for (k, i, x, y) in it)
        y0 = min(y for it in placed for (k, i, x, y) in it)
        x1 = max(x + layers[k]["fw"] for it in placed for (k, i, x, y) in it)
        y1 = max(y + layers[k]["fh"] for it in placed for (k, i, x, y) in it)
        y1 = max(y1, 8)  # keep a little ground under the feet
        w, h = x1 - x0, y1 - y0
        fw, fh = round(w * SCALE), round(h * SCALE)
        cols = min(COLS, len(frames))
        rows = (len(frames) + cols - 1) // cols
        grid = Image.new("RGBA", (fw * cols, fh * rows), (0, 0, 0, 0))
        for n_, items in enumerate(placed):
            fr = Image.new("RGBA", (w, h), (0, 0, 0, 0))
            for k, idx, x, y in items:
                fr.alpha_composite(cell(sheets[k], layers[k], idx), (x - x0, y - y0))
            fr = fr.resize((fw, fh), Image.LANCZOS)
            grid.alpha_composite(fr, ((n_ % cols) * fw, (n_ // cols) * fh))
        name = "malakor-" + move.strip("_").replace("_", "-")
        path = os.path.join(OUT, name + ".webp")
        grid.save(path, "WEBP", quality=88, method=6)
        data[move.strip("_")] = {
            "src": f"/assets/heroes/canon/{name}.webp",
            "width": grid.width,
            "height": grid.height,
            "cols": cols,
            "rows": rows,
            "frameW": fw,
            "frameH": fh,
            "frames": len(frames),
            "fps": mfps,
            "feetX": round(-x0 * SCALE),
            "feetY": round(-y0 * SCALE),
        }
        print(move, len(frames), (fw, fh), grid.size, os.path.getsize(path) // 1024, "KB")
    with open(JSON, "w") as fh_:
        json.dump(data, fh_, indent=1)
        fh_.write("\n")


if __name__ == "__main__":
    main()
