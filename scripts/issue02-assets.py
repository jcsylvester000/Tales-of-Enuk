#!/usr/bin/env python3
"""
Batch 20 (Issue #02): the Christmas cover, the anime-opening hero poses and the Frostfell game captures.

Also (same folder): the four prologue heroes (ward/, idle/) and the legend pictures (leg/).

Usage: python3 scripts/issue02-assets.py <folder>
<folder> holds the source pictures, flat: cover.png, anime/, dun/, pix/ (copied from the studio folder).
Writes public/assets/issue02/*.webp and src/content/issue02.generated.json (read by src/lib/assets.ts).
Needs Pillow, numpy and opencv.
"""
import json, os, sys
import cv2
import numpy as np
from PIL import Image

SRC = sys.argv[1]
HERE = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
OUT = os.path.join(HERE, "public", "assets", "issue02")
os.makedirs(OUT, exist_ok=True)
data = {}


def put(aid, im, q=82, max_w=None, max_h=None, **extra):
    s = min(1, (max_w or im.width) / im.width, (max_h or im.height) / im.height)
    if s < 1:
        im = im.resize((round(im.width * s), round(im.height * s)), Image.LANCZOS)
    im.save(os.path.join(OUT, aid + ".webp"), "WEBP", quality=q, method=6)
    data[aid] = {"id": aid, "src": f"/assets/issue02/{aid}.webp", "width": im.width, "height": im.height, **extra}


def poster(aid, path, title):
    im = Image.open(path).convert("RGB")
    im.save(os.path.join(OUT, aid + "-download.jpg"), quality=92)
    put(aid, im, title=title, download=f"/assets/issue02/{aid}-download.jpg")
    return im


cover = poster("xmas-cover", f"{SRC}/cover.png", "Merry Christmas from Enuk")
# share card, 1200 x 630, keeping the logo and the faces
w, h = cover.size
cover.crop((0, 0, w, round(w * 630 / 1200))).resize((1200, 630), Image.LANCZOS).save(
    os.path.join(HERE, "public", "assets", "og", "issue02.jpg"), quality=86
)
poster("anime-all-seven", f"{SRC}/anime/Anime_A13_all-seven-run.png.png", "All Seven, Running")
poster("anime-great-moon", f"{SRC}/anime/Anime_A14_great-moon.png.png", "The Great Moon")
poster("anime-burning-desert", f"{SRC}/anime/Anime_A15_burning-desert.png.png", "The Burning Desert")

# hero poses: two on each sheet; keep each pose's own pieces (tassels, birds) with it
POSES = {"A01_malakor-stands": "malakor", "A04_lyra-casts": "lyra", "A05_syd-swings": "syd",
         "A06_vesper-burns": "vesper", "A07_cera-fires": "cera", "A08_kaelen-holds": "kaelen",
         "A09_bardock-strikes": "bardock"}
for name, hero in POSES.items():
    im = Image.open(f"{SRC}/anime/Anime_{name}.png.png").convert("RGBA")
    a = np.asarray(im)
    n, lab, st, cen = cv2.connectedComponentsWithStats((a[..., 3] > 40).astype(np.uint8), connectivity=8)
    big = sorted(sorted(range(1, n), key=lambda i: -st[i, 4])[:2], key=lambda i: cen[i][0])
    if len(big) < 2 or st[big[0], 4] < 40000 or st[big[1], 4] < 40000:
        print("PROBLEM", hero, [st[i, 4] for i in big]); continue
    for k, b in enumerate(big):
        o = big[1 - k]
        keep = np.zeros(n, bool); keep[b] = True
        for i in range(1, n):
            if i in big or st[i, 4] < 30: continue
            def gap(j): return max(st[j, 0] - cen[i][0], cen[i][0] - st[j, 0] - st[j, 2], 0)
            if (gap(b), abs(cen[i][0] - cen[b][0])) < (gap(o), abs(cen[i][0] - cen[o][0])): keep[i] = True
        m = keep[lab]
        m = cv2.dilate(m.astype(np.uint8), np.ones((3, 3), np.uint8)) & ((lab == 0) | m)
        c = a.copy(); c[..., 3] = np.where(m > 0, c[..., 3], 0)
        p = Image.fromarray(c); p = p.crop(p.getbbox())
        put(f"anime-{hero}-{k + 1}", p, q=86, max_h=720)


def tile(path, x, y, w, h, bottom=0.075):
    """One picture out of a contact sheet, without the strip of key hints along its bottom."""
    im = Image.open(f"{SRC}/{path}").convert("RGB")
    return im.crop((x, y, x + w, y + round(h * (1 - bottom))))


F, W = "dun/01_Glacial_Fissure.jpg", "dun/02_Northern_Wilds_and_Tomb.jpg"
FP, SO, TD = "pix/Frostfell Post - Sprite Stack.jpg", "pix/Solitude Outpost - Sprite Stack.jpg", "pix/Towns and dialogue.jpg"
SHOTS = {
    "game-fissure-mouth": (F, 0, 0, 960, 540, 0.115),
    "game-fissure-altar": (F, 960, 0, 960, 540, 0.115),
    "game-fissure-cavern": (F, 0, 540, 960, 540, 0.115),
    "game-fissure-stairs": (F, 0, 1080, 960, 540),
    "game-wilds-road": (W, 0, 0, 960, 540),
    "game-wilds-ring": (W, 960, 0, 960, 540),
    "game-wilds-cave": (W, 0, 540, 960, 540),
    "game-wilds-camp": (W, 960, 540, 960, 540),
    "game-post-gate": (FP, 0, 0, 1280, 720),
    "game-post-side": (FP, 0, 720, 640, 360),
    "game-post-night": (FP, 640, 720, 640, 360),
    "game-post-square": (TD, 960, 0, 960, 540),
    "game-solitude": (SO, 0, 0, 1280, 720),
    "game-solitude-lift": (SO, 0, 720, 640, 360),
    "game-solitude-night": (SO, 640, 720, 640, 360),
    "game-solitude-kessel": (TD, 0, 540, 960, 540, 0),
    "game-battle-screen": ("pix/Battle screen.jpg", 960, 0, 960, 540, 0),
}
for aid, t in SHOTS.items():
    put(aid, tile(*t), q=80)
put("game-map-night", tile("pix/wm3d_c_night.png", 0, 0, 1280, 720), q=80, max_w=1100)
for c in ("fissure", "northern_wilds"):
    put(f"{c.replace('_', '-')}-crest", Image.open(f"{SRC}/pix/{c}_crest.png").convert("RGBA"), q=88, max_w=384)

# The first heroes (owner, 2026-12-25): painted art, idle sprites, and the game's lantern-lit legend
FIRST = {"rhogar": "ward/story__rhogar_prologue.png.png", "sirocca": "ward/story__sirocca.png.png",
         "maren": "ward/story__maren.png.png", "thessaly": "ward/thessaly_art.png"}
for h, f in FIRST.items():
    im = Image.open(f"{SRC}/{f}").convert("RGBA")
    put(f"first-{h}", im.crop(im.getbbox()), q=86, max_h=820)
    s = Image.open(f"{SRC}/idle/{h}/field/idle_down.png").convert("RGBA")  # 24 cells of 280 x 360
    put(f"first-{h}-idle", s.resize((s.width // 2, s.height // 2), Image.LANCZOS), q=84,
        frames=24, frameW=140, frameH=180, cols=24, rows=1)
LEGEND = ["K1_three-rings", "K2_machine-beneath", "K3_the-gift", "K4_black-well", "K5_knock", "K6_four-go-down"]
for i, n in enumerate(LEGEND, 1):
    put(f"legend-{i}", Image.open(f"{SRC}/leg/Legend_{n}.png.png").convert("RGB"), q=80, max_w=1280)
put("first-seal", Image.open(f"{SRC}/leg/sb_p_s02_a.webp").convert("RGB"), q=80, max_w=1280)
put("first-summit", Image.open(f"{SRC}/leg/sb_p_s05_a.webp").convert("RGB"), q=80, max_w=1280)

with open(os.path.join(HERE, "src", "content", "issue02.generated.json"), "w") as fh:
    json.dump(data, fh, indent=2); fh.write("\n")
print(len(data), "pictures", sum(os.path.getsize(os.path.join(OUT, f)) for f in os.listdir(OUT)) // 1024, "KB")
