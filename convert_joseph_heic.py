from pathlib import Path

from PIL import Image
import pillow_heif

pillow_heif.register_heif_opener()

source = Path('/home/ubuntu/upload/照片9（團隊成員鴻揚).HEIC')
output = Path('/home/ubuntu/webdev-static-assets/face-to-love/team-joseph-source.png')

with Image.open(source) as image:
    image.convert('RGBA').save(output, 'PNG')

print(output)
