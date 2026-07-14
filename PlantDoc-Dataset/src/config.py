from pathlib import Path

import torch

ROOT = Path(__file__).resolve().parent.parent
DATA_DIR = ROOT / "data"
PLANTDOC_DIR = DATA_DIR / "PlantDoc-Dataset"
PLANTVILLAGE_DIR = DATA_DIR / "PlantVillage"
FIGURES_DIR = ROOT / "figures"
FIGURES_DIR.mkdir(exist_ok=True)

SEED = 42
BATCH_SIZE = 8
NUM_WORKERS = 0
EPOCHS = 5
LEARNING_RATE = 1e-4
WEIGHT_DECAY = 1e-4
IMAGE_SIZE = 224
DEVICE = "cuda" if torch.cuda.is_available() else "cpu"

DEFAULT_DATASETS = {
    "plantdoc": PLANTDOC_DIR,
    "plantvillage": PLANTVILLAGE_DIR,
}
