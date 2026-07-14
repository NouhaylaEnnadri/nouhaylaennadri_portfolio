# PlantDoc OOD Generalization Study

## Research question

Do plant disease classifiers trained on controlled lab imagery generalize to real-world field imagery?

## Experimental setup

This project trains a ResNet-50 (ImageNet-pretrained, fine-tuned) on PlantVillage and evaluates the same checkpoint on PlantDoc without retraining. The workflow includes class intersection mapping, metrics reporting, confusion matrices, and Grad-CAM visualizations for failure cases.

PlantVillage and PlantDoc use unrelated folder-naming conventions (e.g. `Apple___Apple_scab` vs. `Apple Scab Leaf`), so `src/data.py` normalizes both to a shared canonical label set before anything is trained. The intersection is **27 classes** (disease and healthy, across apple/blueberry/cherry/corn/grape/peach/pepper/potato/raspberry/soybean/squash/strawberry/tomato) — see `build_shared_class_index` and the alias table in `infer_canonical_label`. Training uses PlantVillage's `raw/color` variant specifically (not `segmented`), so the background stays a real, learnable cue — otherwise the Grad-CAM "does it attend to background artifacts" question would be moot by construction.

**Run it:** see `notebooks/demo.ipynb`, intended for Colab with a T4 GPU. One epoch over PlantVillage's ~30k training images takes several hours on CPU and a few minutes on a T4, so this is not meant to be trained locally on CPU-only hardware.

## Results

| Split                          | Accuracy | Macro-F1 |
| ------------------------------ | -------: | -------: |
| PlantVillage (in-distribution) |      TBD |      TBD |
| PlantDoc (out-of-distribution) |      TBD |      TBD |

## Figures

- [figures/accuracy_comparison.png](figures/accuracy_comparison.png)
- [figures/plantvillage_confusion_matrix.png](figures/plantvillage_confusion_matrix.png)
- [figures/plantdoc_confusion_matrix.png](figures/plantdoc_confusion_matrix.png)
- [figures/gradcam\_\*.png](figures/)

## Honest interpretation

The results will be reported exactly as produced by the actual run. This project is designed to be scientifically honest: the experiment only uses the class subset shared by both datasets, and the evaluation is performed without any retraining or fine-tuning on PlantDoc.
