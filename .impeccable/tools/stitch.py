"""Stitch STITCH-mode parts (public/projects/full/.parts/<slug>/NNN_<scrollY>.png) into <slug>.webp."""
import glob, os, shutil, sys
from PIL import Image

base = "public/projects/full"
for d in sorted(glob.glob(f"{base}/.parts/*")):
    slug = os.path.basename(d)
    parts = sorted(glob.glob(f"{d}/*.png"))
    ys = [int(os.path.basename(p).split("_")[1].split(".")[0]) for p in parts]
    first = Image.open(parts[0])
    w, vh = first.size
    total = ys[-1] + vh
    out = Image.new("RGB", (w, total), (0, 0, 0))
    for p, y in zip(parts, ys):
        out.paste(Image.open(p).convert("RGB"), (0, y))
    out.save(f"{base}/{slug}.webp", "WEBP", quality=72)
    print(slug, total)
shutil.rmtree(f"{base}/.parts", ignore_errors=True)
