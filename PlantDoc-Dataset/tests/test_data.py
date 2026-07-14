from pathlib import Path

from src.data import discover_class_dirs, infer_canonical_label, normalize_label_name


def test_normalize_label_name_handles_common_patterns():
    assert normalize_label_name("Apple___Apple_scab") == "apple apple scab"
    assert normalize_label_name("Bell Pepper Bacterial Spot") == "bell pepper bacterial spot"


def test_infer_canonical_label_matches_known_aliases():
    assert infer_canonical_label("Apple___Apple_scab") == "apple_scab"
    assert infer_canonical_label("Pepper,_bell___Bacterial_spot") == "pepper_bell_bacterial_spot"
    assert infer_canonical_label("Bell_pepper leaf spot") == "pepper_bell_bacterial_spot"


def test_discover_class_dirs_supports_nested_dataset_layout(tmp_path):
    class_dir = tmp_path / "PlantDoc-Dataset-master" / "train" / "Apple Scab Leaf"
    class_dir.mkdir(parents=True)
    (class_dir / "img.jpg").write_bytes(b"fake image")

    found = discover_class_dirs(tmp_path)

    assert len(found) == 1
    assert found[0].name == "Apple Scab Leaf"
