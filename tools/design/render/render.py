"""Makes the pictures of the 162 forms as three-dimensional models with Blender (Cycles).

  python3 -m venv v && v/bin/pip install bpy numpy pillow
  v/bin/python tools/design/render/render.py                 every picture that is still missing in tools/out/render
  v/bin/python tools/design/render/render.py lsd-0 thc-2     only these, again
  v/bin/python tools/design/render/pack.py                   cuts them out and writes tools/design/img

pictures.json says, for each form of each substance (id-number, in the order of data/substances): the kind of object (kinds.py), its colours,
the colour of its light and how it is framed. Several runs can work side by side: each takes a picture that no other has begun. RES=300 SAMPLES=20 in front makes a quick, rough one.
A main picture takes about a minute on two processor cores.
"""
import json
import os
import sys
import time

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, "..", "..", "out", "render")
sys.path.insert(0, HERE)
import kinds
from lib import R, render, reset, stage
from mathutils import noise

jobs = json.load(open(os.path.join(HERE, "pictures.json")))
asked = sys.argv[1:]
os.makedirs(OUT, exist_ok=True)
# the first picture of every substance is the large one, so those come first
for name in asked or sorted(jobs, key=lambda n: not n.endswith("-0")):
    job, path = jobs[name], os.path.abspath(os.path.join(OUT, name + ".png"))
    if not asked:
        if os.path.exists(path):
            continue
        try:
            os.close(os.open(path + ".lock", os.O_CREAT | os.O_EXCL))
        except FileExistsError:
            continue
    began, main = time.time(), name.endswith("-0")
    kinds._B.clear()
    reset()
    R.seed(job.get("seed", 7))
    noise.seed_set(job.get("seed", 7))
    kinds.K[job["k"]](job["c"], job.get("c2"), job.get("o", {}))
    stage(job["hue"], res=int(os.environ.get("RES", 800 if main else 600)), samples=int(os.environ.get("SAMPLES", 44 if main else 32)), **job.get("stage", {}))
    render(path)
    if not asked:
        os.remove(path + ".lock")
    print(name, round(time.time() - began), "s", flush=True)
