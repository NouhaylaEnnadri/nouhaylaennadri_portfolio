from __future__ import annotations

import json
from pathlib import Path

import matplotlib.pyplot as plt
import numpy as np
import torch
from sklearn.metrics import accuracy_score, confusion_matrix, f1_score
from torch import nn

if __package__ in {None, ""}:
    import sys
    sys.path.append(str(Path(__file__).resolve().parent.parent))

from src.config import DEVICE, FIGURES_DIR, ROOT, SEED
from src.data import build_dataloaders


def load_checkpoint(model_path: str, num_classes: int) -> nn.Module:
    from torchvision import models

    model = models.resnet50(weights=None)
    in_features = model.fc.in_features
    model.fc = nn.Linear(in_features, num_classes)
    state = torch.load(model_path, map_location=DEVICE)
    model.load_state_dict(state["model_state"])
    model.to(DEVICE).eval()
    return model


def evaluate_split(model: nn.Module, loader, classes: list[str]) -> dict:
    all_labels = []
    all_preds = []
    with torch.no_grad():
        for images, labels in loader:
            images = images.to(DEVICE)
            logits = model(images)
            preds = logits.argmax(dim=1).cpu().numpy()
            labels = labels.cpu().numpy()
            all_labels.extend(labels.tolist())
            all_preds.extend(preds.tolist())

    accuracy = accuracy_score(all_labels, all_preds)
    macro_f1 = f1_score(all_labels, all_preds, average="macro")
    cm = confusion_matrix(all_labels, all_preds, labels=list(range(len(classes))))
    return {
        "accuracy": float(accuracy),
        "macro_f1": float(macro_f1),
        "confusion_matrix": cm.tolist(),
        "preds": all_preds,
        "labels": all_labels,
    }


def save_confusion_matrix(cm: np.ndarray, classes: list[str], out_path: Path) -> None:
    fig, ax = plt.subplots(figsize=(8, 7))
    im = ax.imshow(cm, cmap="Blues")
    ax.set_xticks(range(len(classes)))
    ax.set_xticklabels(classes, rotation=45, ha="right")
    ax.set_yticks(range(len(classes)))
    ax.set_yticklabels(classes)
    ax.set_title("Confusion Matrix")
    for row in range(cm.shape[0]):
        for col in range(cm.shape[1]):
            ax.text(col, row, int(cm[row, col]), ha="center", va="center", color="black")
    fig.colorbar(im, ax=ax)
    fig.tight_layout()
    fig.savefig(out_path, dpi=200)
    plt.close(fig)


def save_bar_plot(id_metrics: dict, ood_metrics: dict, out_path: Path) -> None:
    fig, ax = plt.subplots(figsize=(6, 4))
    labels = ["In-distribution", "Out-of-distribution"]
    values = [id_metrics["accuracy"], ood_metrics["accuracy"]]
    ax.bar(labels, values, color=["#4c78a8", "#f58518"])
    ax.set_ylabel("Accuracy")
    ax.set_ylim(0, 1.0)
    ax.set_title("PlantVillage vs PlantDoc accuracy")
    fig.tight_layout()
    fig.savefig(out_path, dpi=200)
    plt.close(fig)


def main() -> None:
    model_path = ROOT / "artifacts" / "plantvillage_resnet50.pt"
    train_loader, test_loader, ood_loader, classes, metadata = build_dataloaders(
        plantdoc_root=Path(__file__).resolve().parent.parent / "data" / "PlantDoc-Dataset",
        plantvillage_root=Path(__file__).resolve().parent.parent / "data" / "PlantVillage",
        batch_size=32,
    )

    model = load_checkpoint(str(model_path), len(classes))
    in_dist = evaluate_split(model, test_loader, classes)
    ood = evaluate_split(model, ood_loader, classes)

    results = {
        "classes": classes,
        "in_distribution": {"accuracy": in_dist["accuracy"], "macro_f1": in_dist["macro_f1"]},
        "out_of_distribution": {"accuracy": ood["accuracy"], "macro_f1": ood["macro_f1"]},
        "metadata": metadata,
    }
    (ROOT / "artifacts" / "results.json").write_text(json.dumps(results, indent=2), encoding="utf-8")

    save_confusion_matrix(np.array(in_dist["confusion_matrix"]), classes, FIGURES_DIR / "plantvillage_confusion_matrix.png")
    save_confusion_matrix(np.array(ood["confusion_matrix"]), classes, FIGURES_DIR / "plantdoc_confusion_matrix.png")
    save_bar_plot(results["in_distribution"], results["out_of_distribution"], FIGURES_DIR / "accuracy_comparison.png")

    print(json.dumps(results, indent=2))


if __name__ == "__main__":
    main()
