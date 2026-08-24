from pathlib import Path

from rembg import new_session, remove


ROOT = Path("/home/ubuntu/webdev-static-assets/face-to-love")
FILES = ("team-joseph-cutout.png", "team-hanwen-cutout.png", "team-hanyun-cutout.png")
SESSION = new_session("u2netp")


for filename in FILES:
    source = ROOT / filename
    output = ROOT / filename.replace("-cutout.png", "-portrait.png")
    with source.open("rb") as handle:
        isolated = remove(handle.read(), session=SESSION, alpha_matting=False)
    output.write_bytes(isolated)
    print(output)
