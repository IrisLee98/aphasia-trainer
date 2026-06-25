# -*- coding: utf-8 -*-
"""
Image download script - downloads real item photos for aphasia trainer.
Usage: python scripts/download_images.py
"""

import requests
import os
import sys
import time
from pathlib import Path
from urllib.parse import quote

# Fix Windows console encoding
if sys.platform == 'win32':
    sys.stdout.reconfigure(encoding='utf-8', errors='replace')

BASE_DIR = Path(__file__).resolve().parent.parent
IMG_DIR = BASE_DIR / "public" / "images"

# 120 items organized by category
ITEMS = {
    "fruit": [
        ("apple", "apple fruit"), ("banana", "banana fruit"), ("orange", "orange fruit"),
        ("grape", "grape fruit"), ("watermelon", "watermelon"), ("strawberry", "strawberry fruit"),
        ("peach", "peach fruit"), ("pear", "pear fruit"), ("cherry", "cherry fruit"),
        ("kiwi", "kiwi fruit"), ("mango", "mango fruit"), ("pineapple", "pineapple fruit"),
    ],
    "vegetable": [
        ("tomato", "tomato vegetable"), ("cucumber", "cucumber vegetable"), ("carrot", "carrot vegetable"),
        ("potato", "potato vegetable"), ("cabbage", "cabbage vegetable"), ("pepper", "bell pepper vegetable"),
        ("eggplant", "eggplant vegetable"), ("onion", "onion vegetable"), ("corn", "corn vegetable"),
        ("mushroom", "mushroom vegetable"), ("broccoli", "broccoli vegetable"), ("pumpkin", "pumpkin vegetable"),
    ],
    "furniture": [
        ("table", "table furniture"), ("chair", "chair furniture"), ("sofa", "sofa furniture"),
        ("bed", "bed furniture"), ("wardrobe", "wardrobe furniture"), ("bookshelf", "bookshelf furniture"),
        ("lamp", "table lamp"), ("mirror", "mirror"), ("carpet", "carpet rug"),
        ("curtain", "curtain window"), ("clock", "clock"), ("vase", "vase flower"),
    ],
    "kitchen": [
        ("pot", "cooking pot"), ("bowl", "bowl"), ("plate", "plate dish"),
        ("cup", "cup mug"), ("knife", "kitchen knife"), ("cutting-board", "cutting board"),
        ("chopsticks", "chopsticks"), ("spoon", "spoon"), ("kettle", "kettle"),
        ("microwave", "microwave"), ("refrigerator", "refrigerator"), ("oven", "oven"),
    ],
    "supermarket": [
        ("bread", "bread"), ("milk", "milk"), ("egg", "egg"),
        ("rice", "rice"), ("noodles", "noodles"), ("soy-sauce", "soy sauce bottle"),
        ("cooking-oil", "cooking oil bottle"), ("salt", "salt"), ("candy", "candy"),
        ("biscuit", "biscuit cookies"), ("water", "water bottle"), ("tissue", "tissue paper"),
    ],
    "clothing": [
        ("t-shirt", "t-shirt"), ("pants", "pants trousers"), ("skirt", "skirt"),
        ("jacket", "jacket coat"), ("hat", "hat"), ("scarf", "scarf"),
        ("gloves", "gloves"), ("socks", "socks"), ("shoes", "shoes"),
        ("backpack", "backpack bag"), ("glasses", "glasses eyewear"), ("watch", "wristwatch"),
    ],
    "animal": [
        ("dog", "dog"), ("cat", "cat"), ("bird", "bird"),
        ("fish", "fish"), ("rabbit", "rabbit"), ("elephant", "elephant"),
        ("tiger", "tiger"), ("panda", "panda"), ("monkey", "monkey"),
        ("butterfly", "butterfly"), ("horse", "horse"), ("chicken", "chicken"),
    ],
    "transport": [
        ("car", "car"), ("bicycle", "bicycle bike"), ("bus", "bus"),
        ("train", "train"), ("airplane", "airplane plane"), ("ship", "ship boat"),
        ("motorcycle", "motorcycle"), ("helicopter", "helicopter"), ("truck", "truck"),
        ("ambulance", "ambulance"), ("subway", "subway metro"), ("scooter", "scooter"),
    ],
    "bodypart": [
        ("eye", "eye closeup"), ("nose", "nose closeup"), ("mouth", "mouth closeup"),
        ("ear", "ear closeup"), ("hand", "hand closeup"), ("foot", "foot closeup"),
        ("hair", "hair"), ("teeth", "teeth smile"), ("shoulder", "shoulder"),
        ("knee", "knee"), ("finger", "finger hand"), ("tongue", "tongue"),
    ],
    "nature": [
        ("sun", "sun sky"), ("moon", "moon night"), ("star", "stars night sky"),
        ("mountain", "mountain landscape"), ("river", "river landscape"), ("tree", "tree"),
        ("flower", "flower"), ("grass", "grass green"), ("cloud", "cloud sky"),
        ("rain", "rain"), ("snow", "snow winter"), ("beach", "beach ocean"),
    ],
}

HEADERS = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"}


def try_download_image(url: str, filepath: Path, timeout: int = 15) -> bool:
    """Try to download an image from a URL."""
    if filepath.exists():
        size = filepath.stat().st_size
        if size > 1000:
            return True  # Already exists
        else:
            filepath.unlink()  # Corrupt, re-download

    try:
        resp = requests.get(url, headers=HEADERS, timeout=timeout, stream=True)
        resp.raise_for_status()

        ct = resp.headers.get("Content-Type", "")
        if "image" not in ct and len(resp.content) < 500:
            return False

        with open(filepath, "wb") as f:
            for chunk in resp.iter_content(chunk_size=8192):
                f.write(chunk)

        size = filepath.stat().st_size
        if size < 1000:
            filepath.unlink()
            return False
        return True
    except Exception:
        return False


def download_for_item(category: str, item_id: str, query: str, filepath: Path) -> bool:
    """Try multiple sources to download an image."""
    if filepath.exists() and filepath.stat().st_size > 1000:
        return True

    # Strategy 1: Unsplash Source (fast, high quality)
    url = f"https://source.unsplash.com/400x400/?{quote(query)}"
    print(f"    Unsplash: {query}", end="")
    if try_download_image(url, filepath, timeout=10):
        print(f" -> OK ({filepath.stat().st_size // 1024}KB)")
        return True
    print(" -> failed")

    # Strategy 2: Picsum (always works, but generic photos)
    url = f"https://picsum.photos/seed/{item_id}/400/400"
    print(f"    Picsum fallback", end="")
    if try_download_image(url, filepath, timeout=10):
        print(f" -> OK ({filepath.stat().st_size // 1024}KB)")
        return True
    print(" -> failed")

    return False


def main():
    total = sum(len(items) for items in ITEMS.values())
    ok = 0
    fail = 0
    skip = 0

    print(f"Downloading images for {total} items...")
    print(f"Saving to: {IMG_DIR}")
    print()

    for category, items in ITEMS.items():
        cat_dir = IMG_DIR / category
        cat_dir.mkdir(parents=True, exist_ok=True)

        print(f"[{category}] {len(items)} items:")

        for item_id, query in items:
            filepath = cat_dir / f"{item_id}.jpg"
            print(f"  {item_id:20s}", end=" ")

            if filepath.exists() and filepath.stat().st_size > 1000:
                print("(already exists, skip)")
                skip += 1
                continue

            if download_for_item(category, item_id, query, filepath):
                ok += 1
            else:
                print("  -> ALL FAILED")
                fail += 1

            time.sleep(0.15)

        print()

    print("=" * 50)
    print(f"Done! Downloaded: {ok}  Skipped: {skip}  Failed: {fail}  Total: {total}")
    print(f"Failed items will use emoji placeholders instead.")
    print(f"Images saved to: {IMG_DIR}")


if __name__ == "__main__":
    main()
