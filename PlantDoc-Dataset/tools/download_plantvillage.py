"""Download the PlantVillage repo and extract only raw/color/** (the single
image variant this project trains on -- see src/data.py:discover_class_dirs).

Only extracting the color variant keeps disk usage bounded: the full repo
zip contains color, grayscale, and segmented copies of the same ~54k photos.
"""
import re
import shutil
import zipfile
from pathlib import Path

import requests

ROOT = Path(__file__).resolve().parent.parent
ZIP_PATH = ROOT / "data" / "plantvillage.zip"
COLOR_DIR = ROOT / "data" / "PlantVillage" / "raw" / "color"
URL = "https://github.com/spMohanty/PlantVillage-Dataset/archive/refs/heads/master.zip"


def sanitize_component(part: str) -> str:
    part = re.sub(r'[<>:"/\\|?*]', "_", part)
    part = part.rstrip(" .")
    return part or "_"


def download() -> None:
    ZIP_PATH.parent.mkdir(exist_ok=True)
    response = requests.get(URL, stream=True, timeout=600)
    response.raise_for_status()
    total = int(response.headers.get("content-length", 0))
    read = 0
    with ZIP_PATH.open("wb") as handle:
        for chunk in response.iter_content(chunk_size=1024 * 1024):
            if chunk:
                handle.write(chunk)
                read += len(chunk)
                if total:
                    print(f"downloaded {read / 1e6:.1f} MB / {total / 1e6:.1f} MB", flush=True)
    print(f"downloaded {ZIP_PATH} ({ZIP_PATH.stat().st_size} bytes)")


def extract_color() -> None:
    if COLOR_DIR.exists():
        shutil.rmtree(COLOR_DIR)
    COLOR_DIR.mkdir(parents=True, exist_ok=True)

    marker = "/raw/color/"
    written = 0
    with zipfile.ZipFile(ZIP_PATH) as archive:
        for member in archive.infolist():
            if member.is_dir():
                continue
            posix_name = member.filename.replace("\\", "/")
            idx = posix_name.find(marker)
            if idx == -1:
                continue
            rel_parts = posix_name[idx + len(marker):].split("/")
            if not rel_parts or any(p in ("", ".", "..") for p in rel_parts):
                continue
            safe_parts = [sanitize_component(p) for p in rel_parts]
            target_path = COLOR_DIR / Path(*safe_parts)
            target_path.parent.mkdir(parents=True, exist_ok=True)
            with archive.open(member) as src, target_path.open("wb") as dst:
                shutil.copyfileobj(src, dst)
            written += 1
    print(f"extracted {written} files to {COLOR_DIR}")


def main() -> None:
    download()
    extract_color()
    ZIP_PATH.unlink(missing_ok=True)


if __name__ == "__main__":
    main()
