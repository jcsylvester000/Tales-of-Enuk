#!/usr/bin/env python3
"""
Batch 13 — The Workbench: cut the Frostfell 3D reference sheets into website pictures.

Source: <studio>/5 - Final Application/Enuk - Tales/art/incoming/Story Board Art - 12-13-2026/
        Work Bench 3D Asset/Locations and Levels/Frostfell Region - Chapter 2/<tab>/<ID>_<name>_<kind>.png.png
The sheets are painted on a magenta (#F903FB) key. "views" sheets hold FRONT · RIGHT · BACK · LEFT on the
first row and TOP · 3D on the second; "parts" sheets hold the exploded components; "tile" sheets hold a
top-down tile first, then its sides.

Writes public/assets/workbench/*.webp (alpha) and src/content/workbench.generated.json (sizes per picture).
Needs Python 3 with Pillow, numpy and scipy. Run:  python3 scripts/workbench-cut.py "<studio root>"
Only the ids in PICK are cut; spoiler-checked 2026-12-18 (DEC-148); the rest of the folder stays off the site.
"""
import json
import os
import sys

import numpy as np
from PIL import Image
from scipy import ndimage

ROOT = sys.argv[1] if len(sys.argv) > 1 else "/mnt/user-data/uploads/Godot Games - Engine Creator"
SRC = os.path.join(
    ROOT,
    "5 - Final Application/Enuk - Tales/art/incoming/Story Board Art - 12-13-2026/Work Bench 3D Asset/"
    "Locations and Levels/Frostfell Region - Chapter 2",
)
# Batch 20: the Solitude Outpost sheets sit in their own folder
SRC2 = os.path.join(ROOT, "5 - Final Application/Enuk - Tales/art/incoming/Solitude Outpost 3d - 12-23-2026")
HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, "..", "public", "assets", "workbench")
JSON = os.path.join(HERE, "..", "src", "content", "workbench.generated.json")

VIEWS = ["front", "right", "back", "left", "top", "3d"]

# id -> kinds to cut. "views" = turntable (6 pictures), "parts" = whole exploded sheet keyed,
# "tile" = first square swatch, "sheet" = whole keyed sheet, "photo" = whole picture as is.
PICK = {
    **{f"SB{i:02d}": ["views"] if i == 3 else ["views", "parts"] for i in range(1, 12)},
    "SM01": ["views", "parts"],
    **{f"FB0{i}": ["views", "parts"] for i in range(1, 10)},
    "FB11": ["views", "parts"],
    **{k: ["views"] for k in ["FW01", "FW02", "FW03", "FW04", "FW05"]},
    **{k: ["views"] for k in ["FX01", "FX02", "FX03", "FX04", "FX06", "FX09", "FX10"]},
    **{k: ["views"] for k in ["FG05", "FG06", "FG07", "FG08", "FG10", "FG11", "FG12", "FG16", "FG18"]},
    **{k: ["sheet"] for k in ["FG03", "FG04", "FG14"]},
    **{k: ["tile"] for k in ["FT01", "FT02", "FT03", "FT04", "FT05", "FT06", "FT07", "FT08", "FX05", "FG01", "FG09", "FG13"]},
    **{k: ["views"] for k in ["FM01", "FM02", "FM04", "FM05", "FM06", "FM07"]},
    **{k: ["photo"] for k in ["FD01", "FD02", "FD03", "FD04"]},
    **{k: ["sheet"] for k in ["FE01", "FE04", "FE06", "FE10"]},
}


def find(code, kind):
    for p in [os.path.join(s, d) for s in (SRC, SRC2) if os.path.isdir(s) for d in sorted(os.listdir(s))]:
        if not os.path.isdir(p):
            continue
        for f in sorted(os.listdir(p)):
            if f.startswith(code + "_") and f"_{kind}." in f:
                return os.path.join(p, f)
    return None


def key(im):
    """Magenta (or flat black) background -> alpha, with the pink fringe pulled back."""
    a = np.asarray(im.convert("RGB")).astype(np.int16)
    bg = np.median(np.concatenate([a[:4].reshape(-1, 3), a[-4:].reshape(-1, 3)]), axis=0)
    d = np.abs(a - bg).sum(axis=2)
    alpha = np.clip((d - 60) * 255 / 120, 0, 255).astype(np.uint8)
    rgb = a.copy()
    if bg[0] > 180 and bg[2] > 180 and bg[1] < 60:  # magenta: despill (R,B can't exceed G + edge allowance)
        spill = alpha < 250
        cap = np.minimum(rgb[..., 0], rgb[..., 2])
        lim = rgb[..., 1] + 40
        for c in (0, 2):
            ch = rgb[..., c]
            ch[spill] = np.minimum(ch[spill], np.maximum(lim[spill], cap[spill] // 2))
    out = np.dstack([np.clip(rgb, 0, 255).astype(np.uint8), alpha])
    return Image.fromarray(out, "RGBA")


def spans(profile, min_gap, min_len):
    on = profile > 0
    out, start, gap = [], None, 0
    for i, v in enumerate(on):
        if v:
            if start is None:
                start = i
            gap = 0
            end = i
        elif start is not None:
            gap += 1
            if gap >= min_gap:
                if end - start + 1 >= min_len:
                    out.append((start, end + 1))
                start = None
    if start is not None and end - start + 1 >= min_len:
        out.append((start, end + 1))
    return out


def blobs_by_row(rgba):
    al = np.asarray(rgba)[..., 3] > 64
    al = ndimage.binary_opening(al, iterations=2)
    rows = spans(al.sum(axis=1), 14, 30)
    result = []
    for y0, y1 in rows:
        band = al[y0:y1]
        lab, n = ndimage.label(ndimage.binary_dilation(band, iterations=10))
        boxes = ndimage.find_objects(lab)
        items = []
        for s in boxes:
            ys, xs = s
            if (xs.stop - xs.start) * (ys.stop - ys.start) < 2500:
                continue
            items.append((xs.start, y0 + ys.start, xs.stop, y0 + ys.stop))
        items.sort()
        # merge boxes that overlap a lot in x (smoke puffs, banner tips)
        merged = []
        for b in items:
            if merged and b[0] < merged[-1][2] - 8:
                m = merged[-1]
                merged[-1] = (min(m[0], b[0]), min(m[1], b[1]), max(m[2], b[2]), max(m[3], b[3]))
            else:
                merged.append(b)
        result.append(merged)
    return result


def split_views(rgba, grow=8):
    """Label every painted object on the sheet; the upper row holds 4 views, the lower row top + 3D."""
    al = np.asarray(rgba)[..., 3] > 64
    al = ndimage.binary_opening(al, iterations=2)
    lab, n = ndimage.label(ndimage.binary_dilation(al, iterations=grow))
    boxes = []
    for s in ndimage.find_objects(lab):
        ys, xs = s
        if (xs.stop - xs.start) * (ys.stop - ys.start) < 3000:
            continue
        boxes.append([xs.start, ys.start, xs.stop, ys.stop])
    # fold small boxes into a big one they touch or sit inside (smoke, sparkles, banner tips)
    boxes.sort(key=lambda b: -(b[2] - b[0]) * (b[3] - b[1]))
    kept = []
    for b in boxes:
        area = (b[2] - b[0]) * (b[3] - b[1])
        host = next(
            (
                k
                for k in kept
                if area < 0.12 * (k[2] - k[0]) * (k[3] - k[1])
                and b[0] >= k[0] - 6
                and b[2] <= k[2] + 6
                and b[1] >= k[1] - 60
                and b[3] <= k[3] + 6
            ),
            None,
        )
        if host:
            host[:] = [min(host[0], b[0]), min(host[1], b[1]), max(host[2], b[2]), max(host[3], b[3])]
        else:
            kept.append(b)
    if not kept:
        return [], []
    top = min(b[1] for b in kept)
    bottom = max(b[3] for b in kept)
    cut = top + 0.25 * (bottom - top)
    upper = sorted([b for b in kept if b[1] < cut], key=lambda b: b[0])
    lower = sorted([b for b in kept if b[1] >= cut], key=lambda b: b[0])
    # a view that runs into the 3D view below it (smoke touching): split it at its thinnest row
    if upper:
        hs = sorted(b[3] - b[1] for b in upper)
        med = hs[len(hs) // 2]
        for b in list(upper):
            if b[3] - b[1] > 1.5 * med:
                rows = al[b[1] : b[3], b[0] : b[2]].sum(axis=1)
                lo, hi = int(0.6 * med), min(len(rows) - 1, int(1.4 * med))
                y = b[1] + lo + int(np.argmin(rows[lo:hi]))
                upper[upper.index(b)] = [b[0], b[1], b[2], y]
                lower.append([b[0], y, b[2], b[3]])
        lower.sort(key=lambda b: b[0])
    return [tuple(b) for b in upper], [tuple(b) for b in lower]


def save(img, name, max_h=None, max_w=None):
    img = img.copy()
    w, h = img.size
    s = 1.0
    if max_h and h > max_h:
        s = min(s, max_h / h)
    if max_w and w > max_w:
        s = min(s, max_w / w)
    if s < 1:
        img = img.resize((round(w * s), round(h * s)), Image.LANCZOS)
    path = os.path.join(OUT, name + ".webp")
    img.save(path, "WEBP", quality=84, method=6)
    return {"src": f"/assets/workbench/{name}.webp", "width": img.width, "height": img.height}


def pad(box, img, p=6):
    x0, y0, x1, y1 = box
    return (max(0, x0 - p), max(0, y0 - p), min(img.width, x1 + p), min(img.height, y1 + p))


def main():
    os.makedirs(OUT, exist_ok=True)
    data, problems = {}, []
    only = set(filter(None, os.environ.get("ONLY", "").split(",")))
    if only and os.path.exists(JSON):
        data = json.load(open(JSON))
    for code, kinds in PICK.items():
        if only and code not in only:
            continue
        entry = {}
        for kind in kinds:
            f = find(code, {"views": "views", "parts": "parts", "tile": "tile", "sheet": "",
                            "photo": "layout"}[kind] or "")
            if kind == "sheet":
                f = find(code, "views") or find(code, "sections") or find(code, "tile")
            if not f:
                problems.append(f"{code} {kind}: source missing")
                continue
            im = Image.open(f)
            if kind == "photo":
                entry["layout"] = save(im.convert("RGB"), f"{code.lower()}-layout", max_w=1440)
                fl = find(code, "floor")
                if fl:
                    entry["floor"] = save(Image.open(fl).convert("RGB"), f"{code.lower()}-floor", max_w=1440)
                continue
            rgba = key(im)
            if kind in ("parts", "sheet"):
                bb = rgba.getbbox()
                entry[kind] = save(rgba.crop(pad(bb, rgba, 10)), f"{code.lower()}-{kind}", max_w=1400)
                continue
            rows = blobs_by_row(rgba)
            if kind == "tile":
                first = rows[0][0] if rows and rows[0] else None
                if not first:
                    problems.append(f"{code} tile: nothing found")
                    continue
                x0, y0, x1, y1 = first
                if y1 - y0 > 1.6 * (x1 - x0):  # a strip of tiles: keep the top square
                    y1 = y0 + (x1 - x0)
                entry["tile"] = save(rgba.crop(pad((x0, y0, x1, y1), rgba, 2)), f"{code.lower()}-tile", max_w=320)
                continue
            # views: expect 4 on the upper row (front, right, back, left), 2 below (top, 3d)
            # prefer a clean 4 + 2 split (small growth keeps the 3D view apart from the view above it)
            tries = [split_views(rgba, g) for g in (2, 4, 8, 12)]
            best = next((t for t in tries if len(t[0]) == 4 and len(t[1]) == 2), None) or next(
                (t for t in tries if len(t[0]) == 4 and len(t[1]) == 1), ([], [])
            )
            upper, lower = best
            if len(upper) != 4 or len(lower) not in (1, 2):
                problems.append(f"{code} views: upper {len(upper)}, lower {len(lower)}")
                continue
            boxes = upper + (lower if len(lower) == 2 else [None, lower[0]])
            views = {}
            for v, b in zip(VIEWS, boxes):
                if b is None:
                    continue
                views[v] = save(rgba.crop(pad(b, rgba)), f"{code.lower()}-{v}", max_h=560, max_w=760)
            entry["views"] = views
        data[code] = entry
    with open(JSON, "w") as fh:
        json.dump(data, fh, indent=1)
        fh.write("\n")
    print(f"{len(data)} items, {len(os.listdir(OUT))} pictures")
    for p in problems:
        print("PROBLEM", p)


if __name__ == "__main__":
    main()
