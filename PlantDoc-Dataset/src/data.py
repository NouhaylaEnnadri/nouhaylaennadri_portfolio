from __future__ import annotations

import logging
import re
from pathlib import Path
from typing import Dict, List, Tuple

from PIL import Image
from sklearn.model_selection import train_test_split
from torch.utils.data import DataLoader, Dataset
from torchvision import transforms

from .config import BATCH_SIZE, DEVICE, IMAGE_SIZE, NUM_WORKERS, PLANTDOC_DIR, PLANTVILLAGE_DIR, SEED

logger = logging.getLogger(__name__)

IMG_EXTENSIONS = {".jpg", ".jpeg", ".png", ".bmp", ".webp"}


def discover_class_dirs(root: Path) -> List[Path]:
    if not root.exists():
        raise FileNotFoundError(f"Dataset directory not found: {root}")

    # Exactly one PlantVillage image variant ("color": unsegmented lab photos, so
    # background remains a real cue for the Grad-CAM analysis) and PlantDoc's
    # train+test. No bare-root fallback: `root` also contains raw/grayscale,
    # raw/segmented, a duplicate PlantVillage-Dataset-master clone, and an SVM
    # distribution copy -- all the *same* underlying photos. A recursive
    # bare-root scan would silently pull class folders from every variant,
    # multi-counting each class and leaking near-duplicates (e.g. the color and
    # segmented version of one photo) across the train/test split.
    candidate_roots = [
        root / "raw" / "color",
        root / "PlantDoc-Dataset-master" / "train",
        root / "PlantDoc-Dataset-master" / "test",
    ]

    class_dirs: List[Path] = []
    for candidate in candidate_roots:
        if not candidate.exists():
            continue
        class_dirs.extend(_iter_class_dirs(candidate))

    return class_dirs


def _iter_class_dirs(root: Path) -> List[Path]:
    if not root.exists() or not root.is_dir():
        return []

    candidates: List[Path] = []
    for child in sorted(root.iterdir()):
        if child.name.startswith("."):
            continue
        if child.is_dir():
            if _contains_image_files(child):
                candidates.append(child)
            else:
                candidates.extend(_iter_class_dirs(child))
    return candidates


def _contains_image_files(path: Path) -> bool:
    return any(child.is_file() and child.suffix.lower() in IMG_EXTENSIONS for child in path.iterdir())


class PlantDataset(Dataset):
    def __init__(self, root: Path, transform=None, class_to_idx: Dict[str, int] | None = None, allowed_classes: List[str] | None = None):
        self.root = Path(root)
        self.transform = transform or transforms.ToTensor()
        self.samples: List[Tuple[Path, str]] = []
        self.class_to_idx = class_to_idx or {}

        class_dirs = sorted(discover_class_dirs(self.root))
        if not class_dirs:
            raise ValueError(f"No image folders found under {self.root}")

        for class_dir in class_dirs:
            canonical = infer_canonical_label(class_dir.name)
            if allowed_classes is not None and canonical not in allowed_classes:
                continue
            for image_path in sorted(class_dir.iterdir()):
                if image_path.is_file() and image_path.suffix.lower() in IMG_EXTENSIONS:
                    self.samples.append((image_path, canonical or class_dir.name))

        if not self.samples:
            raise ValueError(f"No images found under {self.root} after filtering")
        if not self.class_to_idx:
            classes = sorted({label for _, label in self.samples})
            self.class_to_idx = {label: idx for idx, label in enumerate(classes)}

    def __len__(self) -> int:
        return len(self.samples)

    def __getitem__(self, index: int):
        image_path, label_name = self.samples[index]
        image = Image.open(image_path).convert("RGB")
        if self.transform is not None:
            image = self.transform(image)
        label = self.class_to_idx[label_name]
        return image, label


def normalize_label_name(name: str) -> str:
    normalized = re.sub(r"[^a-z0-9]+", " ", name.lower()).strip()
    normalized = re.sub(r"\s+", " ", normalized)
    return normalized


def infer_canonical_label(raw_name: str) -> str | None:
    normalized = normalize_label_name(raw_name)
    # PlantVillage folder names use "Species___Condition" (triple underscore), so
    # normalize_label_name turns e.g. "Apple___Apple_scab" into "apple apple scab",
    # not "apple scab" -- keys below are the *actual* normalized folder names found
    # in data/PlantVillage/raw/segmented and data/PlantDoc-Dataset/*/{train,test},
    # not guessed generic labels. Only pairs with a real counterpart in both
    # datasets are listed; PlantVillage-only classes (e.g. grape esca, orange
    # huanglongbing) are intentionally left unmapped so they drop out of the
    # shared-class intersection instead of silently mismatching.
    alias_map = {
        # apple
        "apple apple scab": "apple_scab",
        "apple scab leaf": "apple_scab",
        "apple cedar apple rust": "apple_cedar_rust",
        "apple rust leaf": "apple_cedar_rust",
        "apple healthy": "apple_healthy",
        "apple leaf": "apple_healthy",
        # blueberry
        "blueberry healthy": "blueberry_healthy",
        "blueberry leaf": "blueberry_healthy",
        # cherry
        "cherry including sour healthy": "cherry_healthy",
        "cherry leaf": "cherry_healthy",
        # corn / maize
        "corn maize cercospora leaf spot gray leaf spot": "corn_gray_leaf_spot",
        "corn gray leaf spot": "corn_gray_leaf_spot",
        "corn maize common rust": "corn_common_rust",
        "corn rust leaf": "corn_common_rust",
        "corn maize northern leaf blight": "corn_northern_leaf_blight",
        "corn leaf blight": "corn_northern_leaf_blight",
        # grape
        "grape black rot": "grape_black_rot",
        "grape leaf black rot": "grape_black_rot",
        "grape healthy": "grape_healthy",
        "grape leaf": "grape_healthy",
        # peach
        "peach healthy": "peach_healthy",
        "peach leaf": "peach_healthy",
        # bell pepper
        "pepper bell bacterial spot": "pepper_bell_bacterial_spot",
        "bell pepper leaf spot": "pepper_bell_bacterial_spot",
        "pepper bell healthy": "pepper_bell_healthy",
        "bell pepper leaf": "pepper_bell_healthy",
        # potato
        "potato early blight": "potato_early_blight",
        "potato leaf early blight": "potato_early_blight",
        "potato late blight": "potato_late_blight",
        "potato leaf late blight": "potato_late_blight",
        # raspberry
        "raspberry healthy": "raspberry_healthy",
        "raspberry leaf": "raspberry_healthy",
        # soybean
        "soybean healthy": "soybean_healthy",
        "soyabean leaf": "soybean_healthy",
        # squash
        "squash powdery mildew": "squash_powdery_mildew",
        "squash powdery mildew leaf": "squash_powdery_mildew",
        # strawberry
        "strawberry healthy": "strawberry_healthy",
        "strawberry leaf": "strawberry_healthy",
        # tomato
        "tomato bacterial spot": "tomato_bacterial_spot",
        "tomato leaf bacterial spot": "tomato_bacterial_spot",
        "tomato early blight": "tomato_early_blight",
        "tomato early blight leaf": "tomato_early_blight",
        "tomato healthy": "tomato_healthy",
        "tomato leaf": "tomato_healthy",
        "tomato late blight": "tomato_late_blight",
        "tomato leaf late blight": "tomato_late_blight",
        "tomato leaf mold": "tomato_leaf_mold",
        "tomato mold leaf": "tomato_leaf_mold",
        "tomato septoria leaf spot": "tomato_septoria_leaf_spot",
        "tomato tomato mosaic virus": "tomato_mosaic_virus",
        "tomato leaf mosaic virus": "tomato_mosaic_virus",
        "tomato tomato yellow leaf curl virus": "tomato_yellow_leaf_curl_virus",
        "tomato leaf yellow virus": "tomato_yellow_leaf_curl_virus",
    }
    return alias_map.get(normalized)


def list_dataset_classes(root: Path) -> List[str]:
    if not root.exists():
        raise FileNotFoundError(f"Dataset directory not found: {root}")
    class_dirs = discover_class_dirs(root)
    if not class_dirs:
        raise ValueError(f"No image folders found under {root}")
    return [class_dir.name for class_dir in class_dirs]


def build_shared_class_index(plantdoc_root: Path, plantvillage_root: Path) -> Tuple[List[str], Dict[str, List[str]], Dict[str, List[str]]]:
    plantdoc_classes = list_dataset_classes(plantdoc_root)
    plantvillage_classes = list_dataset_classes(plantvillage_root)

    plantdoc_canonical = {raw: infer_canonical_label(raw) for raw in plantdoc_classes}
    plantvillage_canonical = {raw: infer_canonical_label(raw) for raw in plantvillage_classes}

    shared = sorted({canonical for canonical in plantdoc_canonical.values() if canonical} & {canonical for canonical in plantvillage_canonical.values() if canonical})
    if not shared:
        raise RuntimeError("No shared classes were found after mapping.")

    class_metadata = {
        "plantdoc": [raw for raw, canonical in plantdoc_canonical.items() if canonical in shared],
        "plantvillage": [raw for raw, canonical in plantvillage_canonical.items() if canonical in shared],
    }
    return shared, class_metadata["plantdoc"], class_metadata["plantvillage"]


def make_dataset(root: Path, transform, shared_classes: List[str], split: str = "all") -> Dataset:
    class_to_idx = {label: idx for idx, label in enumerate(shared_classes)}
    samples = []
    class_dirs = sorted(discover_class_dirs(root))
    for class_dir in class_dirs:
        canonical = infer_canonical_label(class_dir.name)
        if canonical not in shared_classes:
            continue
        images = [img for img in class_dir.iterdir() if img.is_file() and img.suffix.lower() in IMG_EXTENSIONS]
        if split == "all":
            chosen = images
        else:
            if len(images) <= 1:
                chosen = images if split == "train" else []
            else:
                train_paths, test_paths = train_test_split(images, test_size=0.2, random_state=SEED)
                chosen = train_paths if split == "train" else test_paths
        for image_path in chosen:
            samples.append((image_path, canonical))
    if not samples:
        raise ValueError(f"No samples found for shared classes under {root}")

    dataset = PlantDataset(root=root, transform=transform, class_to_idx=class_to_idx, allowed_classes=shared_classes)
    dataset.samples = [(path, label) for path, label in samples]
    return dataset


def build_dataloaders(plantdoc_root: Path, plantvillage_root: Path, batch_size: int = BATCH_SIZE):
    shared_classes, plantdoc_class_names, plantvillage_class_names = build_shared_class_index(plantdoc_root, plantvillage_root)
    if len(shared_classes) < 2:
        raise ValueError("At least two shared classes are required for the experiment.")

    transform = transforms.Compose(
        [
            transforms.Resize((IMAGE_SIZE, IMAGE_SIZE)),
            transforms.ToTensor(),
            transforms.Normalize(mean=[0.485, 0.456, 0.406], std=[0.229, 0.224, 0.225]),
        ]
    )

    plantvillage_train = make_dataset(plantvillage_root, transform, shared_classes, split="train")
    plantvillage_test = make_dataset(plantvillage_root, transform, shared_classes, split="test")
    plantdoc_dataset = make_dataset(plantdoc_root, transform, shared_classes, split="all")

    assert plantvillage_train.class_to_idx == plantvillage_test.class_to_idx == plantdoc_dataset.class_to_idx, "Class index order must be identical across datasets."

    train_loader = DataLoader(plantvillage_train, batch_size=batch_size, shuffle=True, num_workers=NUM_WORKERS, pin_memory=DEVICE == "cuda")
    test_loader = DataLoader(plantvillage_test, batch_size=batch_size, shuffle=False, num_workers=NUM_WORKERS, pin_memory=DEVICE == "cuda")
    ood_loader = DataLoader(plantdoc_dataset, batch_size=batch_size, shuffle=False, num_workers=NUM_WORKERS, pin_memory=DEVICE == "cuda")
    metadata = {"plantdoc": plantdoc_class_names, "plantvillage": plantvillage_class_names}
    return train_loader, test_loader, ood_loader, shared_classes, metadata


def count_labels(dataset: Dataset) -> Dict[int, int]:
    counts = {}
    for _, label in dataset:
        counts[label] = counts.get(label, 0) + 1
    return counts


def ensure_datasets_present() -> None:
    if not PLANTDOC_DIR.exists():
        raise FileNotFoundError(f"PlantDoc dataset is expected at {PLANTDOC_DIR}. Download it first.")
    if not PLANTVILLAGE_DIR.exists():
        raise FileNotFoundError(f"PlantVillage dataset is expected at {PLANTVILLAGE_DIR}. Download it first.")
