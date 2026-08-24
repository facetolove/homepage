from pathlib import Path

import numpy as np
from PIL import Image


ROOT = Path("/home/ubuntu/webdev-static-assets/face-to-love")
for filename in ("team-joseph-portrait.png", "team-hanwen-portrait.png", "team-hanyun-portrait.png"):
    alpha = np.asarray(Image.open(ROOT / filename).convert("RGBA"))[:, :, 3]
    opaque_share = float((alpha > 240).mean())
    partial_share = float(((alpha > 5) & (alpha <= 240)).mean())
    print(f"{filename}: opaque={opaque_share:.4f} partial={partial_share:.4f} alpha_min={int(alpha.min())} alpha_max={int(alpha.max())}")
