#!/usr/bin/env python3
"""draw the usage-section desk scene (macbook + mac mini) with penseli.

the scene sits under the live code overlay in index.html, so the screen
geometry here is load-bearing. keep these coordinates in sync with the
.desk-screen-code and .desk-hotspot rules in assets/site.css:

  screen inner      x 135..1205, y 115..675   (of 1800x1150)
  code overlay      x 225..1170, y 192..598
  mac mini hotspot  x 1335..1680, y 562..800

usage: python3 scripts/draw-usage-desk.py
penseli is looked up via $PENSELI_DIR, a pip install, or a sibling
checkout at ../penseli next to this repo.
"""

import math
import os
import sys
from pathlib import Path

try:
    import penseli  # noqa: F401
except ImportError:
    candidates = []
    if os.environ.get("PENSELI_DIR"):
        candidates.append(Path(os.environ["PENSELI_DIR"]))
    candidates.append(Path(__file__).resolve().parents[2] / "penseli")
    for cand in candidates:
        if (cand / "penseli" / "canvas.py").exists():
            sys.path.insert(0, str(cand))
            break
    import penseli  # noqa: F401

from penseli import Canvas

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "assets" / "images" / "usage-desk.png"

BG_KEY = (255, 0, 255)  # chroma key: far from every palette color, silver bodies included
INK = (10, 42, 58)
LID = (16, 54, 74)
SCREEN = (8, 26, 38)
TITLEBAR = (18, 58, 80)
SIDEBAR = (13, 44, 62)
PILL = (27, 74, 102)
URLBAR = (13, 44, 62)
SILVER = (215, 227, 234)
SILVER_FRONT = (143, 166, 180)
KEY = (198, 214, 224)
TRACKPAD = (205, 220, 228)
MINI_TOP = (247, 250, 251)
MINI_BODY = (226, 235, 240)
DESK = (199, 214, 222)
SHADOW = (172, 192, 205)
MINT = (174, 234, 215)
BLUE = (109, 187, 232)
LAV = (183, 166, 221)
WHITE = (250, 255, 253)
COFFEE = (36, 52, 60)

cv = Canvas(1800, 1150, background=BG_KEY)
S = cv.scale


def rr(x1, y1, x2, y2, r, fill=None, outline=None, width=3.0):
    cv.draw.rounded_rectangle(
        [x1 * S, y1 * S, x2 * S, y2 * S],
        radius=r * S,
        fill=fill,
        outline=outline,
        width=int(round(width * S)) if outline else 1,
    )


def poly(points, fill=None, outline=None, width=3.0):
    pts = [(x * S, y * S) for x, y in points]
    cv.draw.polygon(pts, fill=fill, outline=outline, width=int(round(width * S)) if outline else 1)


def dot(cx, cy, r, fill, outline=None, width=2.0):
    cv.draw.ellipse(
        [(cx - r) * S, (cy - r) * S, (cx + r) * S, (cy + r) * S],
        fill=fill,
        outline=outline,
        width=int(round(width * S)) if outline else 1,
    )


def ellipse_fill(x1, y1, x2, y2, fill):
    cv.draw.ellipse([x1 * S, y1 * S, x2 * S, y2 * S], fill=fill)


# ---- desk ---------------------------------------------------------------
cv.fill_rect(0, 838, 1800, 1150, DESK)
cv.line((0, 838), (1800, 838), INK, 4.0, 1.0, 7)

# shadows (drawn first so devices sit on them)
ellipse_fill(120, 836, 1280, 886, SHADOW)
ellipse_fill(1310, 796, 1760, 846, SHADOW)

# ---- mac mini -----------------------------------------------------------
poly([(1335, 605), (1395, 568), (1620, 568), (1680, 605)], fill=(203, 218, 226), outline=INK, width=3.5)
rr(1335, 605, 1680, 800, 10, fill=MINI_BODY, outline=INK, width=3.5)
cv.line((1335, 640), (1680, 640), (176, 196, 208), 3.0, 0.4, 21)
for i, y in enumerate((664, 686, 708)):
    cv.line((1372, y), (1505, y), INK, 3.0, 0.5, 22 + i)
rr(1372, 742, 1446, 766, 6, fill=KEY, outline=INK, width=2.5)
rr(1462, 742, 1536, 766, 6, fill=KEY, outline=INK, width=2.5)
dot(1638, 662, 10, MINT, outline=INK, width=2.0)
dot(1507, 588, 10, None, outline=INK, width=2.5)
dot(1507, 588, 4, INK)
cv.dashed((1682, 752), (1745, 845), (120, 150, 165), 3.0, 31)

# ---- macbook lid + screen ----------------------------------------------
rr(90, 70, 1250, 720, 26, fill=LID, outline=INK, width=4.0)
rr(135, 115, 1205, 675, 18, fill=SCREEN)
poly([(205, 675), (560, 115), (730, 115), (375, 675)], fill=(15, 50, 72))
rr(152, 130, 1188, 184, 12, fill=TITLEBAR)
rr(605, 115, 715, 139, 10, fill=(4, 18, 28))
dot(660, 127, 5, (140, 190, 220))
for i, color in enumerate((MINT, BLUE, LAV)):
    dot(190 + i * 38, 157, 10, color, outline=INK, width=1.5)
for x1, x2, label in ((320, 452, "html"), (468, 580, "jsx"), (596, 762, "artwork")):
    rr(x1, 141, x2, 173, 10, fill=PILL)
    cv.text(x1 + 20, 158, label, 20, WHITE, bold=False, anchor="lm")
rr(830, 141, 1160, 173, 10, fill=URLBAR)
cv.text(852, 158, "bomba/icons", 19, (160, 200, 220), bold=False, anchor="lm")

rr(152, 200, 225, 658, 12, fill=SIDEBAR)
for i, color in enumerate((MINT, BLUE, LAV, WHITE, BLUE, MINT)):
    y = 232 + i * 62
    rr(170, y, 207, y + 34, 9, fill=color if i % 2 else None, outline=color, width=2.5)

rr(430, 600, 930, 660, 16, fill=(24, 80, 110))
for i, color in enumerate((MINT, BLUE, LAV, WHITE, BLUE, MINT)):
    x = 458 + i * 78
    rr(x, 610, x + 42, 650, 10, fill=color)
    dot(x + 21, 630, 6, SCREEN)

# ---- macbook base --------------------------------------------------------
poly([(110, 720), (1230, 720), (1310, 812), (30, 812)], fill=SILVER, outline=INK, width=3.5)


def base_edges(y):
    """left/right x of the base top face at height y."""
    t = (y - 720) / 92.0
    return 110 - 80 * t, 1230 + 80 * t


for row, (y1, y2, inset) in enumerate(((734, 756, 120), (762, 784, 96))):
    left, right = base_edges((y1 + y2) / 2)
    x = left + inset
    stop = right - inset
    seed = 60 + row * 20
    n = 0
    while x + 42 < stop:
        rr(x, y1, x + 42, y2, 6, fill=KEY, outline=(150, 170, 184), width=1.5)
        x += 54
        n += 1
        seed += 1
poly([(562, 790), (778, 790), (794, 808), (546, 808)], fill=TRACKPAD, outline=INK, width=2.5)

poly([(30, 812), (1310, 812), (1310, 842), (30, 842)], fill=SILVER_FRONT, outline=INK, width=3.0)
rr(600, 812, 740, 828, 7, fill=DESK)
cv.line((90, 842), (1250, 842), INK, 3.0, 0.6, 95)

# ---- sticky note ---------------------------------------------------------


def rot(cx, cy, x, y, deg):
    a = math.radians(deg)
    return (cx + (x - cx) * math.cos(a) - (y - cy) * math.sin(a),
            cy + (x - cx) * math.sin(a) + (y - cy) * math.cos(a))


note = [(78, 896), (228, 896), (228, 1046), (78, 1046)]
poly([rot(153, 971, x, y, -8) for x, y in note], fill=MINT, outline=INK, width=3.0)
for i, y in enumerate((940, 972, 1004)):
    x1, y1 = rot(153, 971, 102, y, -8)
    x2, y2 = rot(153, 971, 196 - i * 22, y, -8)
    cv.line((x1, y1), (x2, y2), INK, 3.0, 0.8, 120 + i)

# ---- notebook + pencil ---------------------------------------------------
nb = [(430, 915), (720, 915), (720, 1075), (430, 1075)]
poly([rot(575, 995, x, y, 4) for x, y in nb], fill=WHITE, outline=INK, width=3.0)
for i in range(6):
    y = 935 + i * 24
    x1, y1 = rot(575, 995, 430, y, 4)
    x2, y2 = rot(575, 995, 452, y, 4)
    cv.line((x1, y1), (x2, y2), INK, 3.0, 0.4, 160 + i)
    dot(*rot(575, 995, 466, y, 4), 4, BLUE)
for i, y in enumerate((960, 995, 1030)):
    x1, y1 = rot(575, 995, 500, y, 4)
    x2, y2 = rot(575, 995, 660 - i * 40, y, 4)
    cv.line((x1, y1), (x2, y2), (120, 150, 165), 3.5, 0.8, 180 + i)

# ---- coffee mug ----------------------------------------------------------
rr(1575, 885, 1715, 1005, 16, fill=WHITE, outline=INK, width=3.5)
cv.fill_rect(1575, 942, 1715, 976, BLUE)
ellipse_fill(1588, 885, 1702, 917, COFFEE)
cv.ellipse(1742, 945, 30, 38, INK, 5.0, 1.0, 140)
cv.line((1635, 872), (1625, 850), BLUE, 4.0, 1.6, 141)
cv.line((1625, 850), (1646, 830), BLUE, 4.0, 1.6, 142)

OUT.parent.mkdir(parents=True, exist_ok=True)
cv.save(OUT)

# key the flat background out to transparency (the desk band stays)
import numpy as np
from PIL import Image

img = Image.open(OUT).convert("RGB")
arr = np.asarray(img).astype(np.int16)
dist = np.abs(arr - np.array(BG_KEY, dtype=np.int16)).max(axis=2)
alpha = np.clip((dist - 8) * 8, 0, 255).astype(np.uint8)
rgba = np.dstack([np.asarray(img), alpha])
Image.fromarray(rgba, "RGBA").save(OUT, optimize=True)
print(f"saved {OUT} ({OUT.stat().st_size // 1024} kb)")
