"""Download and extract the PlantDoc classification dataset (train/ + test/)."""
import re
import shutil
import zipfile
from pathlib import Path

import requests

ROOT = Path(__file__).resolve().parent.parent
ZIP_PATH = ROOT / "data" / "plantdoc.zip"
TARGET_DIR = ROOT / "data" / "PlantDoc-Dataset"
URL = "https://codeload.github.com/pratikkayal/PlantDoc-Dataset/zip/refs/heads/master"


def sanitize_component(part: str) -> str:
    part = re.sub(r'[<>:"/\\|?*]', "_", part)
    part = part.rstrip(" .")
    return part or "_"


def download() -> None:
    ZIP_PATH.parent.mkdir(exist_ok=True)
    response = requests.get(URL, stream=True, timeout=600)
    response.raise_for_status()
    with ZIP_PATH.open("wb") as handle:
        for chunk in response.iter_content(chunk_size=1024 * 1024):
            if chunk:
                handle.write(chunk)
    print(f"downloaded {ZIP_PATH} ({ZIP_PATH.stat().st_size} bytes)")


def extract() -> None:
    if TARGET_DIR.exists():
        shutil.rmtree(TARGET_DIR)
    TARGET_DIR.mkdir(parents=True)
    with zipfile.ZipFile(ZIP_PATH) as archive:
        for member in archive.infolist():
            if member.is_dir():
                continue
            parts = Path(member.filename).parts
            if not parts or ".." in parts:
                continue
            safe_parts = [sanitize_component(p) for p in parts]
            target_path = TARGET_DIR / Path(*safe_parts)
            target_path.parent.mkdir(parents=True, exist_ok=True)
            with archive.open(member) as src, target_path.open("wb") as dst:
                shutil.copyfileobj(src, dst)
    print(f"extracted PlantDoc dataset to {TARGET_DIR}")


def main() -> None:
    download()
    extract()
    ZIP_PATH.unlink(missing_ok=True)


if __name__ == "__main__":
    main()
