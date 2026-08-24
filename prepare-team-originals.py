from pathlib import Path

from PIL import Image, ImageOps
from pillow_heif import register_heif_opener


register_heif_opener()

SOURCE_DIR = Path("/home/ubuntu/upload")
TARGET_DIR = Path("/home/ubuntu/webdev-static-assets/face-to-love")
SOURCES = {
    "team-joseph-original.webp": SOURCE_DIR / "照片9（團隊成員鴻揚).HEIC",
    "team-hanwen-original.webp": SOURCE_DIR / "照片8(團隊成員-涵雯).webp",
    "team-hanyun-original.webp": SOURCE_DIR / "圖片10(團隊成員-鐘涵筠).webp",
}


def main() -> None:
    TARGET_DIR.mkdir(parents=True, exist_ok=True)
    for output_name, source_path in SOURCES.items():
        with Image.open(source_path) as source:
            image = ImageOps.exif_transpose(source).convert("RGB")
            output_path = TARGET_DIR / output_name
            image.save(output_path, "WEBP", quality=92, method=6)
            print(f"{output_path}\t{image.width}x{image.height}")


if __name__ == "__main__":
    main()
