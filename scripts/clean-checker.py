"""Batch 18: clear leftover transparency-checkerboard (grey squares baked into the source art) from bestiary pictures.

Usage: python3 scripts/clean-checker.py        (Pillow, numpy, scipy)
Run it again after re-importing any of FILES with scripts/import-assets.ts: the source art still has the squares.
"""
import numpy as np
from PIL import Image
from scipy import ndimage as nd

FILES = ["blizzard-gorehound", "blizzard-sprite", "hoar-broodling", "hoar-wisp", "permafrost-galeling"]

for name in FILES:
    path = f"public/assets/bestiary/{name}.webp"
    a = np.asarray(Image.open(path).convert("RGBA")).copy()
    rgb = a[..., :3].astype(int)
    neutral = (rgb.max(2) - rgb.min(2) < 17) & (rgb.min(2) > 88) & (rgb.max(2) < 240) & (a[..., 3] > 60)
    core = nd.uniform_filter(neutral.astype(float), 9) > 0.8  # dense neutral grey = squares, not fur or metal
    lab, n = nd.label(core)
    size = nd.sum(core, lab, range(1, n + 1))
    keep = np.zeros(n + 1, bool)
    keep[1:] = size > 25
    hole = nd.binary_propagation(keep[lab], mask=neutral | keep[lab])
    hole = nd.binary_opening(hole, iterations=1) | keep[lab]
    hole = nd.binary_dilation(hole, iterations=1)
    a[..., 3] = np.where(hole, 0, a[..., 3])
    Image.fromarray(a).save(path, "WEBP", quality=88, alpha_quality=100, method=6)
    print(name, int(hole.sum()), "px cleared")
