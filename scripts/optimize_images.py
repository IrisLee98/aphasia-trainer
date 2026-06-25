# -*- coding: utf-8 -*-
"""Optimize images: resize to max 400px, convert to JPEG quality 80."""
import sys, os
from pathlib import Path
from PIL import Image

if sys.platform == 'win32':
    sys.stdout.reconfigure(encoding='utf-8', errors='replace')

IMG_DIR = Path(r"C:\Users\HUAWEI\aphasia-trainer\public\images")
MAX_SIZE = 400
JPEG_QUALITY = 80

def optimize_file(filepath: Path) -> tuple:
    """Resize and compress image. Returns (original_kb, new_kb)."""
    orig_size = filepath.stat().st_size // 1024

    try:
        img = Image.open(filepath)

        # Convert RGBA to RGB for JPEG
        if img.mode in ('RGBA', 'P', 'LA'):
            bg = Image.new('RGB', img.size, (255, 255, 255))
            if img.mode == 'P':
                img = img.convert('RGBA')
            bg.paste(img, mask=img.split()[-1] if img.mode == 'RGBA' else None)
            img = bg
        elif img.mode != 'RGB':
            img = img.convert('RGB')

        # Resize if needed
        w, h = img.size
        if w > MAX_SIZE or h > MAX_SIZE:
            ratio = MAX_SIZE / max(w, h)
            new_size = (int(w * ratio), int(h * ratio))
            img = img.resize(new_size, Image.LANCZOS)

        # Save as JPEG
        out_path = filepath.with_suffix('.jpg')
        img.save(out_path, 'JPEG', quality=JPEG_QUALITY, optimize=True)

        # If original was different extension, remove it
        if filepath.suffix.lower() != '.jpg' and out_path != filepath:
            filepath.unlink()

        new_size = out_path.stat().st_size // 1024
        return (orig_size, new_size)
    except Exception as e:
        print(f"    ERROR: {e}")
        return (orig_size, 0)


def main():
    total_orig = 0
    total_new = 0
    count = 0

    for cat_dir in IMG_DIR.iterdir():
        if not cat_dir.is_dir():
            continue
        print(f"[{cat_dir.name}]")
        for f in cat_dir.iterdir():
            if f.suffix.lower() in ('.jpg', '.jpeg', '.png', '.webp', '.gif', '.bmp'):
                orig, new = optimize_file(f)
                total_orig += orig
                total_new += new
                count += 1
                print(f"  {f.name}: {orig}KB -> {new}KB ({'-' if new==0 else round((1-new/orig)*100)}%)")

    print(f"\nDone! {count} images optimized.")
    print(f"Before: {total_orig//1024} MB -> After: {total_new//1024} MB")
    print(f"Saved: {(total_orig - total_new)//1024} MB")


if __name__ == "__main__":
    main()
