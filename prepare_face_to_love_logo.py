from pathlib import Path

from PIL import Image


source = Path("/home/ubuntu/webdev-static-assets/face-to-love/face-to-love-logo-original.jpg")
target = Path("/home/ubuntu/webdev-static-assets/face-to-love/face-to-love-logo-transparent.png")

image = Image.open(source).convert("RGBA")
pixels = image.load()

for y in range(image.height):
    for x in range(image.width):
        red, green, blue, _ = pixels[x, y]
        luminance = (red + green + blue) / 3
        alpha = max(0, min(255, int((252 - luminance) * 5.1)))
        pixels[x, y] = (0, 0, 0, alpha)

bounds = image.getbbox()
if bounds:
    image = image.crop(bounds)

image.save(target, "PNG", optimize=True)
print(target)
