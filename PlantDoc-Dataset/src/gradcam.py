from __future__ import annotations

import os
from pathlib import Path

import matplotlib.pyplot as plt
import torch
from pytorch_grad_cam import GradCAM
from pytorch_grad_cam.utils.image import show_cam_on_image
from torchvision import models

if __package__ in {None, ""}:
    import sys
    sys.path.append(str(Path(__file__).resolve().parent.parent))

from src.config import DEVICE, FIGURES_DIR, ROOT
from src.data import build_dataloaders


def save_gradcam_failures(model_path: str, out_dir: Path) -> None:
    out_dir.mkdir(exist_ok=True)
    train_loader, test_loader, ood_loader, classes, metadata = build_dataloaders(
        plantdoc_root=Path(__file__).resolve().parent.parent / "data" / "PlantDoc-Dataset",
        plantvillage_root=Path(__file__).resolve().parent.parent / "data" / "PlantVillage",
        batch_size=8,
    )

    model = models.resnet50(weights=None)
    in_features = model.fc.in_features
    model.fc = torch.nn.Linear(in_features, len(classes))
    checkpoint = torch.load(model_path, map_location=DEVICE)
    model.load_state_dict(checkpoint["model_state"])
    model.to(DEVICE).eval()

    target_layer = model.layer4[-1]
    cam = GradCAM(model=model, target_layers=[target_layer])

    count = 0
    with torch.no_grad():
        for images, labels in ood_loader:
            images = images.to(DEVICE)
            logits = model(images)
            preds = logits.argmax(dim=1)
            misclassified = preds != labels.to(DEVICE)
            if misclassified.any():
                for idx in range(len(images)):
                    if not misclassified[idx]:
                        continue
                    image = images[idx].cpu().permute(1, 2, 0).numpy()
                    image = (image - image.min()) / (image.max() - image.min() + 1e-8)
                    grayscale_cam = cam(input_tensor=images[idx:idx + 1], targets=None)[0, :]
                    visualization = show_cam_on_image(image, grayscale_cam, use_rgb=True)
                    fig, ax = plt.subplots(1, 2, figsize=(8, 4))
                    ax[0].imshow(image)
                    ax[0].set_title(f"True {classes[labels[idx]]}")
                    ax[0].axis("off")
                    ax[1].imshow(visualization)
                    ax[1].set_title(f"Pred {classes[preds[idx]]}")
                    ax[1].axis("off")
                    fig.tight_layout()
                    out_path = out_dir / f"gradcam_{count:02d}_{classes[labels[idx]]}_{classes[preds[idx]]}.png"
                    fig.savefig(out_path, dpi=200)
                    plt.close(fig)
                    count += 1
                    if count >= 6:
                        return


def main() -> None:
    model_path = ROOT / "artifacts" / "plantvillage_resnet50.pt"
    save_gradcam_failures(str(model_path), FIGURES_DIR)


if __name__ == "__main__":
    main()
