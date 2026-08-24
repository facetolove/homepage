from collections import deque
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter


ROOT = Path("/home/ubuntu/webdev-static-assets/face-to-love")
FILENAMES = ("team-joseph-cutout.png", "team-hanwen-cutout.png", "team-hanyun-cutout.png")


def largest_component_mask(alpha: np.ndarray) -> np.ndarray:
    """Keep the largest 8-connected opaque shape: the person, not generator residue."""
    small_width = 384
    small_height = max(1, round(alpha.shape[0] * small_width / alpha.shape[1]))
    small = Image.fromarray(alpha, mode="L").resize((small_width, small_height), Image.Resampling.NEAREST)
    binary = np.asarray(small) > 32
    visited = np.zeros(binary.shape, dtype=bool)
    largest: list[tuple[int, int]] = []

    for y, x in zip(*np.where(binary & ~visited)):
        if visited[y, x]:
            continue
        queue = deque([(int(y), int(x))])
        visited[y, x] = True
        component: list[tuple[int, int]] = []
        while queue:
            current_y, current_x = queue.popleft()
            component.append((current_y, current_x))
            for delta_y, delta_x in ((-1, -1), (-1, 0), (-1, 1), (0, -1), (0, 1), (1, -1), (1, 0), (1, 1)):
                next_y, next_x = current_y + delta_y, current_x + delta_x
                if 0 <= next_y < binary.shape[0] and 0 <= next_x < binary.shape[1] and binary[next_y, next_x] and not visited[next_y, next_x]:
                    visited[next_y, next_x] = True
                    queue.append((next_y, next_x))
        if len(component) > len(largest):
            largest = component

    mask = np.zeros(binary.shape, dtype=np.uint8)
    for y, x in largest:
        mask[y, x] = 255
    expanded = Image.fromarray(mask, mode="L").resize((alpha.shape[1], alpha.shape[0]), Image.Resampling.NEAREST)
    return np.asarray(expanded)


def make_transparent(source: Path, output: Path) -> None:
    image = Image.open(source).convert("RGBA")
    rgba = np.asarray(image).copy()
    rgb = rgba[:, :, :3].astype(np.int16)
    channel_max = rgb.max(axis=2)
    channel_min = rgb.min(axis=2)
    saturation = channel_max - channel_min
    luminance = (rgb[:, :, 0] * 0.2126 + rgb[:, :, 1] * 0.7152 + rgb[:, :, 2] * 0.0722)
    checkerboard = (luminance > 188) & (saturation < 18)
    alpha = np.where(checkerboard, 0, 255).astype(np.uint8)
    alpha = np.minimum(alpha, largest_component_mask(alpha))
    alpha_image = Image.fromarray(alpha, mode="L").filter(ImageFilter.MaxFilter(3)).filter(ImageFilter.GaussianBlur(0.65))
    result = image.copy()
    result.putalpha(alpha_image)
    result.save(output, "PNG")


for filename in FILENAMES:
    source = ROOT / filename
    destination = ROOT / filename.replace("-cutout.png", "-portrait.png")
    make_transparent(source, destination)
    print(destination)
