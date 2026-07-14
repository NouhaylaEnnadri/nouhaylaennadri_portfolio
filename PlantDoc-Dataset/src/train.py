from __future__ import annotations

import argparse
import json
import logging
import os
from pathlib import Path

os.environ.setdefault("OMP_NUM_THREADS", "1")
os.environ.setdefault("OPENBLAS_NUM_THREADS", "1")
os.environ.setdefault("MKL_NUM_THREADS", "1")

import torch
from torch import nn
from torchvision import models

if __package__ in {None, ""}:
    import sys
    sys.path.append(str(Path(__file__).resolve().parent.parent))

from src.config import DEVICE, EPOCHS, FIGURES_DIR, LEARNING_RATE, ROOT, SEED, WEIGHT_DECAY
from src.data import build_dataloaders

logging.basicConfig(level=logging.INFO, format="%(levelname)s %(message)s")
logger = logging.getLogger(__name__)


def set_seed(seed: int) -> None:
    import random
    import numpy as np

    random.seed(seed)
    np.random.seed(seed)
    torch.manual_seed(seed)
    torch.set_num_threads(1)
    try:
        torch.set_num_interop_threads(1)
    except RuntimeError:
        pass
    torch.cuda.manual_seed_all(seed)
    torch.backends.cudnn.deterministic = True
    torch.backends.cudnn.benchmark = False


def build_model(num_classes: int) -> nn.Module:
    model = models.resnet50(weights=None)
    in_features = model.fc.in_features
    model.fc = nn.Linear(in_features, num_classes)
    return model.to(DEVICE)


def train_model(args: argparse.Namespace) -> None:
    set_seed(SEED)
    train_loader, test_loader, ood_loader, classes, metadata = build_dataloaders(
        plantdoc_root=Path(args.plantdoc_root),
        plantvillage_root=Path(args.plantvillage_root),
        batch_size=args.batch_size,
    )
    model = build_model(len(classes))
    criterion = nn.CrossEntropyLoss()
    optimizer = torch.optim.AdamW(model.parameters(), lr=args.lr, weight_decay=args.weight_decay)
    save_dir = ROOT / "artifacts"
    save_dir.mkdir(exist_ok=True)

    for epoch in range(args.epochs):
        model.train()
        running_loss = 0.0
        for images, labels in train_loader:
            images, labels = images.to(DEVICE), labels.to(DEVICE)
            optimizer.zero_grad()
            outputs = model(images)
            loss = criterion(outputs, labels)
            loss.backward()
            optimizer.step()
            running_loss += loss.item() * images.size(0)
        logger.info("epoch=%d loss=%.4f", epoch + 1, running_loss / len(train_loader.dataset))

    checkpoint_path = save_dir / "plantvillage_resnet50.pt"
    torch.save({"model_state": model.state_dict(), "classes": classes, "hyperparams": vars(args)}, checkpoint_path)
    logger.info("Saved checkpoint to %s", checkpoint_path)

    with (save_dir / "hyperparams.json").open("w", encoding="utf-8") as handle:
        json.dump(vars(args), handle, indent=2)


def main() -> None:
    parser = argparse.ArgumentParser(description="Train a ResNet-50 on PlantVillage and save a checkpoint")
    parser.add_argument("--plantdoc-root", default=str(Path(__file__).resolve().parent.parent / "data" / "PlantDoc-Dataset"))
    parser.add_argument("--plantvillage-root", default=str(Path(__file__).resolve().parent.parent / "data" / "PlantVillage"))
    parser.add_argument("--batch-size", type=int, default=32)
    parser.add_argument("--epochs", type=int, default=EPOCHS)
    parser.add_argument("--lr", type=float, default=LEARNING_RATE)
    parser.add_argument("--weight-decay", type=float, default=WEIGHT_DECAY)
    args = parser.parse_args()
    train_model(args)


if __name__ == "__main__":
    main()
