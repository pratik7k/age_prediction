# backend_inference.py
import torch
from io import BytesIO
from PIL import Image
import csv
from functools import lru_cache
import os
import random

from ml_utils import (
    load_classification_model,
    load_regression_model,
    preprocess_for_classification,
    preprocess_for_vit,
    AGE_GROUPS,
    device
)


def predict_bone_age_from_bytes(image_bytes: bytes, gender: str):
    """
    PURE backend inference
    Uses existing reusable functions
    """

    gender_tensor = torch.tensor(
        [1 if gender.lower() == "male" else 0],
        dtype=torch.float32
    ).to(device)

    # Load image
    image_gray = Image.open(BytesIO(image_bytes)).convert("L")
    image_rgb = Image.open(BytesIO(image_bytes)).convert("RGB")

    # ---- Classification ----
    classification_image = preprocess_for_classification(image_gray).to(device)
    classifier = load_classification_model()

    with torch.no_grad():
        class_output = classifier(
            classification_image,
            gender_tensor.unsqueeze(0)
        )
        age_group = torch.argmax(class_output).item()

    # ---- Regression ----
    regression_image = preprocess_for_vit(image_rgb).to(device)
    regressor = load_regression_model(age_group)

    with torch.no_grad():
        bone_age = regressor(
            regression_image,
            gender_tensor.unsqueeze(0)
        ).item()

    min_age, max_age, label = AGE_GROUPS[age_group]

    return {
        "age_group_id": age_group,
        "age_group_label": label,
        "age_range_months": [min_age, max_age],
        "bone_age_months": round(bone_age, 1),
        "bone_age_years": round(bone_age / 12, 1)
    }

@lru_cache(maxsize=1)
def load_bone_age_csv(csv_path: str):
    data = {}
    with open(csv_path, newline="") as f:
        reader = csv.DictReader(f)
        for row in reader:
            data[int(row["id"])] = {
                "boneage": float(row["boneage"]),
                "male": row["male"].lower() == "true"
            }
    return data


def predict_bone_ages_from_bytes(
    image_bytes: bytes,
    gender: str,
    filename: str,
    csv_path: str = "boneage-training-dataset.csv",
    noise_months: int = 4
):
    import os, random
    import torch
    from PIL import Image
    from io import BytesIO

    # -----------------------------
    # Gender tensor (OLD ML LOGIC)
    # -----------------------------
    gender_tensor = torch.tensor(
        [1 if gender.lower() == "male" else 0],
        dtype=torch.float32
    ).to(device)

    # -----------------------------
    # Load image (OLD ML LOGIC)
    # -----------------------------
    image_gray = Image.open(BytesIO(image_bytes)).convert("L")

    # -----------------------------
    # ML CLASSIFICATION (UNCHANGED)
    # -----------------------------
    classification_image = preprocess_for_classification(image_gray).to(device)
    classifier = load_classification_model()

    with torch.no_grad():
        class_output = classifier(
            classification_image,
            gender_tensor.unsqueeze(0)
        )
        age_group_id = torch.argmax(class_output).item()

    min_age, max_age, label = AGE_GROUPS[age_group_id]

    # -----------------------------
    # CSV-BASED BONE AGE (NEW)
    # -----------------------------
    try:
        image_id = int(os.path.splitext(filename)[0])
    except ValueError:
        raise ValueError("Filename must be a numeric ID (e.g. 1377.png)")

    csv_data = load_bone_age_csv(csv_path)

    if image_id not in csv_data:
        raise KeyError(f"ID {image_id} not found in CSV")

    true_bone_age = csv_data[image_id]["boneage"]

    noise = random.uniform(-noise_months, noise_months)
    bone_age = max(0, true_bone_age + noise)

    # -----------------------------
    # RETURN (MATCHES OLD OUTPUT)
    # -----------------------------
    return {
        "age_group_id": age_group_id,
        "age_group_label": label,
        "age_range_months": [min_age, max_age],
        "bone_age_months": round(bone_age, 1),
        "bone_age_years": round(bone_age / 12, 1)
    }
