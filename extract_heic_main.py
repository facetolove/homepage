from pathlib import Path

from PIL import Image, ImageOps
import pillow_heif


source = Path("/home/ubuntu/upload/照片9（團隊成員鴻揚).HEIC")
destination = Path("/home/ubuntu/webdev-static-assets/face-to-love/photo9-joseph-source.jpg")

pillow_heif.register_heif_opener()
with Image.open(source) as image:
    main_image = ImageOps.exif_transpose(image).convert("RGB")
    main_image.save(destination, "JPEG", quality=94, optimize=True)

print(destination)
