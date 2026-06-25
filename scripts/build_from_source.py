# -*- coding: utf-8 -*-
"""
Scan the ABA image collection, copy images to public/images/,
and generate the items.ts database.
"""
import os, sys, re, shutil, json
from pathlib import Path
from collections import defaultdict

if sys.platform == 'win32':
    sys.stdout.reconfigure(encoding='utf-8', errors='replace')

SOURCE = Path(r"C:\Users\HUAWEI\Desktop\干预教具\ABA认知卡片素材合集\名词1000+")
DEST = Path(r"C:\Users\HUAWEI\aphasia-trainer\public\images")
SRC_ITEMS = Path(r"C:\Users\HUAWEI\aphasia-trainer\src\data\items.ts")

# Folder name → (category_id, category_cn)
CATEGORY_MAP = {
    "水果类":    ("fruit",       "水果"),
    "蔬菜类":    ("vegetable",   "蔬菜"),
    "动物类":    ("animal",      "动物"),
    "交通工具":  ("transport",   "交通工具"),
    "家具":      ("furniture",   "家具"),
    "家用电器":  ("appliance",   "家用电器"),
    "衣物服饰":  ("clothing",    "衣物服饰"),
    "身体部位":  ("bodypart",    "身体部位"),
    "天气":      ("nature",      "自然"),
    "自然":      ("nature",      "自然"),
    "食物":      ("food",        "食物"),
    "饮品":      ("food",        "食物"),
    "玩具":      ("toys",        "玩具"),
    "生活用品":  ("household",   "生活用品"),
}

def strip_number(name):
    """Strip trailing digits from name: '油条1'→'油条', '长颈鹿2'→'长颈鹿'"""
    return re.sub(r'\d+$', '', name.strip())

def main():
    all_items = defaultdict(list)  # category_id → [(name, description, image_files)]

    # Step 1: Scan source
    for folder in SOURCE.iterdir():
        if not folder.is_dir():
            continue

        folder_name = folder.name
        # Clean folder name: "交通工具54张" → "交通工具"
        clean_folder = re.sub(r'\d+张$', '', folder_name).strip()

        if clean_folder not in CATEGORY_MAP:
            print(f"  SKIP unknown folder: {clean_folder}")
            continue

        cat_id, cat_cn = CATEGORY_MAP[clean_folder]
        print(f"\n[{cat_cn}] {folder_name}")

        # Group files by base name
        item_files = defaultdict(list)
        for f in folder.iterdir():
            if f.suffix.lower() in ('.jpg', '.jpeg', '.png', '.webp', '.gif', '.bmp'):
                base = strip_number(f.stem)
                item_files[base].append(f)

        # Create destination category folder
        dest_cat = DEST / cat_id
        dest_cat.mkdir(parents=True, exist_ok=True)

        for name, files in sorted(item_files.items()):
            print(f"  {name}: {len(files)} images")

            # Copy files with numbered names
            copied = []
            for f in files:
                ext = f.suffix.lower()
                # Generate destination name: "油条1.jpg", "油条2.jpg"
                dest_name = f"{name}{len(copied)+1}{ext}"
                dest_path = dest_cat / dest_name

                # Copy if not already there
                if not dest_path.exists():
                    shutil.copy2(f, dest_path)
                copied.append(dest_name)
                print(f"    -> {dest_name}")

            # Build description from category
            desc = f"一种{cat_cn}" if cat_cn.endswith(('类','品','具','饰','位','气','物','品','饮','具')) else f"一种常见的{cat_cn}"
            if name in desc:
                desc = f"一张{name}的图片"

            all_items[cat_id].append({
                "name": name,
                "desc": f"{cat_cn}：{name}",
                "files": copied,
            })

    # Step 2: Generate items.ts
    print(f"\n\nGenerating items.ts...")

    total = sum(len(items) for items in all_items.values())

    ts_lines = []
    ts_lines.append('// Auto-generated from ABA cognitive card collection')
    ts_lines.append(f'// {total} items across {len(all_items)} categories')
    ts_lines.append('')
    ts_lines.append('export type Category =')
    for i, cat_id in enumerate(all_items.keys()):
        comma = ',' if i < len(all_items) - 1 else ';'
        ts_lines.append(f"  | '{cat_id}'{comma}")
    ts_lines.append('')
    ts_lines.append('export interface Item {')
    ts_lines.append('  id: string;')
    ts_lines.append('  name: string;')
    ts_lines.append('  description: string;')
    ts_lines.append('  category: Category;')
    ts_lines.append('  difficulty: 1 | 2 | 3;')
    ts_lines.append('  imageFiles: string[];  // e.g. ["苹果1.jpg", "苹果2.jpg"]')
    ts_lines.append('  cues: { phonemic: string; semantic: string };')
    ts_lines.append('}')
    ts_lines.append('')
    ts_lines.append('export const items: Item[] = [')

    for cat_id, items_data in all_items.items():
        cat_cn = ""
        for orig, (cid, ccn) in CATEGORY_MAP.items():
            if cid == cat_id:
                cat_cn = ccn
                break

        ts_lines.append(f'  // ===== {cat_cn} =====')

        for item in items_data:
            name = item['name']
            safe_id = name  # Use Chinese name as ID
            files_str = json.dumps(item['files'])
            phonemic = name[0]  # First character as phonemic cue
            semantic = f"这是一种{cat_cn.rstrip('类')}" if len(name) <= 2 else f"属于{cat_cn}"

            # Difficulty: 1 for common daily items, 2 for less common, 3 for specialized
            if cat_id in ('fruit', 'vegetable', 'animal', 'bodypart', 'food'):
                diff = 1
            elif cat_id in ('clothing', 'transport', 'furniture', 'household', 'nature'):
                diff = 2
            else:
                diff = 2

            ts_lines.append(f'  {{')
            ts_lines.append(f'    id: {json.dumps(safe_id)},')
            ts_lines.append(f'    name: {json.dumps(name)},')
            ts_lines.append(f'    description: {json.dumps(item["desc"])},')
            ts_lines.append(f'    category: {json.dumps(cat_id)},')
            ts_lines.append(f'    difficulty: {diff},')
            ts_lines.append(f'    imageFiles: {files_str},')
            ts_lines.append(f'    cues: {{ phonemic: {json.dumps(phonemic)}, semantic: {json.dumps(semantic)} }},')
            ts_lines.append(f'  }},')

    ts_lines.append('];')
    ts_lines.append('')

    # Category labels
    cat_labels = {cat_id: CATEGORY_MAP[[k for k,v in CATEGORY_MAP.items() if v[0]==cat_id][0]][1]
                  for cat_id in all_items.keys()}

    ts_lines.append('export const CATEGORIES = [')
    for cat_id in all_items.keys():
        ts_lines.append(f"  '{cat_id}',")
    ts_lines.append('] as const;')
    ts_lines.append('')
    ts_lines.append('export const CATEGORY_LABELS: Record<Category, string> = {')
    for cat_id, cat_cn in cat_labels.items():
        ts_lines.append(f"  '{cat_id}': '{cat_cn}',")
    ts_lines.append('};')
    ts_lines.append('')
    ts_lines.append('export function getItemsByCategory(category: Category): Item[] {')
    ts_lines.append('  return items.filter(item => item.category === category);')
    ts_lines.append('}')
    ts_lines.append('')

    with open(SRC_ITEMS, 'w', encoding='utf-8') as f:
        f.write('\n'.join(ts_lines))

    print(f"\nDone! Generated {total} items in {len(all_items)} categories.")
    print(f"Images copied to: {DEST}")
    print(f"Items written to: {SRC_ITEMS}")


if __name__ == "__main__":
    main()
