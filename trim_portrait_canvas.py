from pathlib import Path

import numpy as np
from PIL import Image


ROOT = Path("/home/ubuntu/webdev-static-assets/face-to-love")
for filename in ("team-joseph-portrait.png", "team-hanwen-portrait.png", "team-hanyun-portrait.png"):
    path = ROOT / filename
    image = Image.open(path).convert("RGBA")
    alpha = np.asarray(image)[:, :, 3]
    ys, xs = np.where(alpha > 12)
    if not len(xs):
        raise RuntimeError(f"No visible subject found in {filename}")
    padding_x = max(24, round((xs.max() - xs.min() + 1) * 0.10))
    padding_y = max(24, round((ys.max() - ys.min() + 1) * 0.06))
    left = max(0, int(xs.min()) - padding_x)
    top = max(0, int(ys.min()) - padding_y)
    right = min(image.width, int(xs.max()) + padding_x + 1)
    bottom = min(image.height, int(ys.max()) + padding_y + 1)
    image.crop((left, top, right, bottom)).save(path, "PNG")
    print(f"{filename}: {right - left}x{bottom - top}")
