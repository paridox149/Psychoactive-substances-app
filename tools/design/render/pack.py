"""Cuts the pictures of tools/out/render out and writes them to tools/design/img: 760 pixels, and 144 pixels ("s") for small places.

Each is trimmed to its object and squared. The shadow on the floor is kept as a soft ellipse, so that no edge shows on a light page.
  v/bin/python tools/design/render/pack.py [folder with the pictures]
"""
import glob
import os
import sys

import numpy as np
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
FROM = sys.argv[1] if len(sys.argv) > 1 else os.path.join(HERE, "..", "..", "out", "render")
TO = os.path.join(HERE, "..", "img")
os.makedirs(TO, exist_ok=True)
ease = lambda x: x * x * (3 - 2 * x)


def solid(p):
    """How much a pixel belongs to the object and not to its shadow"""
    return np.clip((p[..., 3] / 255 - 0.55) / 0.4, 0, 1) * (p[..., :3].max(2) > 14)


for path in sorted(glob.glob(os.path.join(FROM, "*.png"))):
    name = os.path.basename(path)[:-4]
    name = name if "-" in name else name + "-0"
    im = Image.open(path).convert("RGBA")
    p = np.asarray(im)
    body = (p[..., 3] > 153) & (p[..., :3].max(2) > 14)
    ys, xs = np.where(body.sum(1) > 2)[0], np.where(body.sum(0) > 2)[0]
    x0, x1, y0, y1 = xs[0], xs[-1], ys[0], ys[-1]
    w, h = x1 - x0, y1 - y0
    size = int(max(w * 1.13, h * 1.2))
    left = int((x0 + x1) / 2 - size / 2)
    top = int(y1 + size * 0.085 - size) if h > w * 0.72 else int((y0 + y1) / 2 - size * 0.52)  # tall things stand, flat ones lie in the middle
    cut = np.asarray(im.crop((left, top, left + size, top + size))).astype(float)
    k = np.linspace(0, 1, size)
    side = ease(np.clip(np.minimum(k, 1 - k) / 0.09, 0, 1))
    Y, X = np.mgrid[0:size, 0:size] / size
    r = np.hypot((X - 0.5) / 0.5, (Y - (y1 - top) / size + 0.04) / 0.17)
    shadow = np.minimum(ease(np.clip((1 - r) / 0.75, 0, 1)) * 0.62, np.minimum(side[None, :], side[:, None]))
    s = solid(cut)
    cut[..., 3] *= s + (1 - s) * shadow
    out = Image.fromarray(cut.astype("uint8"), "RGBA")
    out.resize((760, 760), Image.LANCZOS).save(os.path.join(TO, name + ".webp"), quality=84, alpha_quality=88, method=5)
    out.resize((144, 144), Image.LANCZOS).save(os.path.join(TO, name + "s.webp"), quality=80, method=5)
files = glob.glob(os.path.join(TO, "*.webp"))
print(len(files) // 2, "pictures,", sum(map(os.path.getsize, files)) // 1024, "KB")
