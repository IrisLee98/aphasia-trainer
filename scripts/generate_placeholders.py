# -*- coding: utf-8 -*-
"""
Generate SVG placeholder images for items without real photos.
No network required. No external dependencies.
Usage: python scripts/generate_placeholders.py
"""
import os
import sys
from pathlib import Path

if sys.platform == 'win32':
    sys.stdout.reconfigure(encoding='utf-8', errors='replace')

BASE_DIR = Path(__file__).resolve().parent.parent
IMG_DIR = BASE_DIR / "public" / "images"

# Emoji and color for each item
ITEMS_DATA = {
    "fruit": [
        ("apple", "🍎", "#FEF3C7"), ("banana", "🍌", "#FEF9C3"), ("orange", "🍊", "#FFF7ED"),
        ("grape", "🍇", "#F3E8FF"), ("watermelon", "🍉", "#ECFCCB"), ("strawberry", "🍓", "#FFE4E6"),
        ("peach", "🍑", "#FFF1F2"), ("pear", "🍐", "#F0FDF4"), ("cherry", "🍒", "#FEE2E2"),
        ("kiwi", "🥝", "#ECFCCB"), ("mango", "🥭", "#FEF9C3"), ("pineapple", "🍍", "#FEF3C7"),
    ],
    "vegetable": [
        ("tomato", "🍅", "#FEE2E2"), ("cucumber", "🥒", "#ECFCCB"), ("carrot", "🥕", "#FFF7ED"),
        ("potato", "🥔", "#FEF3C7"), ("cabbage", "🥬", "#F0FDF4"), ("pepper", "🫑", "#ECFCCB"),
        ("eggplant", "🍆", "#F3E8FF"), ("onion", "🧅", "#FEF9C3"), ("corn", "🌽", "#FEF9C3"),
        ("mushroom", "🍄", "#FEF3C7"), ("broccoli", "🥦", "#D1FAE5"), ("pumpkin", "🎃", "#FFF7ED"),
    ],
    "furniture": [
        ("table", "🪑", "#FEF3C7"), ("chair", "💺", "#DBEAFE"), ("sofa", "🛋️", "#F3E8FF"),
        ("bed", "🛏️", "#E0E7FF"), ("wardrobe", "🗄️", "#F3E8FF"), ("bookshelf", "📚", "#FEF3C7"),
        ("lamp", "💡", "#FEF9C3"), ("mirror", "🪞", "#DBEAFE"), ("carpet", "🧶", "#FFE4E6"),
        ("curtain", "🪟", "#E0E7FF"), ("clock", "⏰", "#F3F4F6"), ("vase", "🏺", "#F0FDF4"),
    ],
    "kitchen": [
        ("pot", "🍲", "#FED7AA"), ("bowl", "🥣", "#F3F4F6"), ("plate", "🍽️", "#F3F4F6"),
        ("cup", "☕", "#FEF3C7"), ("knife", "🔪", "#F3F4F6"), ("cutting-board", "🪓", "#FEF3C7"),
        ("chopsticks", "🥢", "#FEF3C7"), ("spoon", "🥄", "#F3F4F6"), ("kettle", "🫖", "#DBEAFE"),
        ("microwave", "📡", "#F3F4F6"), ("refrigerator", "🧊", "#DBEAFE"), ("oven", "🔥", "#FED7AA"),
    ],
    "supermarket": [
        ("bread", "🍞", "#FEF3C7"), ("milk", "🥛", "#F3F4F6"), ("egg", "🥚", "#FFF7ED"),
        ("rice", "🍚", "#F3F4F6"), ("noodles", "🍜", "#FEF9C3"), ("soy-sauce", "🫗", "#FEF3C7"),
        ("cooking-oil", "🫒", "#ECFCCB"), ("salt", "🧂", "#F3F4F6"), ("candy", "🍬", "#FFE4E6"),
        ("biscuit", "🍪", "#FEF3C7"), ("water", "💧", "#DBEAFE"), ("tissue", "🧻", "#F3F4F6"),
    ],
    "clothing": [
        ("t-shirt", "👕", "#DBEAFE"), ("pants", "👖", "#E0E7FF"), ("skirt", "👗", "#FFE4E6"),
        ("jacket", "🧥", "#FEF3C7"), ("hat", "🧢", "#DBEAFE"), ("scarf", "🧣", "#FFE4E6"),
        ("gloves", "🧤", "#FEE2E2"), ("socks", "🧦", "#F3F4F6"), ("shoes", "👟", "#FEF3C7"),
        ("backpack", "🎒", "#ECFCCB"), ("glasses", "👓", "#F3F4F6"), ("watch", "⌚", "#FEF9C3"),
    ],
    "animal": [
        ("dog", "🐕", "#FEF3C7"), ("cat", "🐈", "#FED7AA"), ("bird", "🐦", "#DBEAFE"),
        ("fish", "🐟", "#DBEAFE"), ("rabbit", "🐰", "#F3F4F6"), ("elephant", "🐘", "#F3F4F6"),
        ("tiger", "🐅", "#FEE2E2"), ("panda", "🐼", "#F3F4F6"), ("monkey", "🐒", "#FEF3C7"),
        ("butterfly", "🦋", "#F3E8FF"), ("horse", "🐎", "#FEF3C7"), ("chicken", "🐔", "#FEE2E2"),
    ],
    "transport": [
        ("car", "🚗", "#FEE2E2"), ("bicycle", "🚲", "#ECFCCB"), ("bus", "🚌", "#FEF9C3"),
        ("train", "🚂", "#DBEAFE"), ("airplane", "✈️", "#DBEAFE"), ("ship", "🚢", "#DBEAFE"),
        ("motorcycle", "🏍️", "#FED7AA"), ("helicopter", "🚁", "#E0E7FF"), ("truck", "🚛", "#FED7AA"),
        ("ambulance", "🚑", "#FEE2E2"), ("subway", "🚇", "#E0E7FF"), ("scooter", "🛴", "#ECFCCB"),
    ],
    "bodypart": [
        ("eye", "👁️", "#FEE2E2"), ("nose", "👃", "#FFF1F2"), ("mouth", "👄", "#FFE4E6"),
        ("ear", "👂", "#FFF1F2"), ("hand", "✋", "#FFF1F2"), ("foot", "🦶", "#FFF1F2"),
        ("hair", "💇", "#FEF3C7"), ("teeth", "🦷", "#F3F4F6"), ("shoulder", "💪", "#FFF1F2"),
        ("knee", "🦵", "#FFF1F2"), ("finger", "☝️", "#FFF1F2"), ("tongue", "👅", "#FFE4E6"),
    ],
    "nature": [
        ("sun", "☀️", "#FEF9C3"), ("moon", "🌙", "#F3E8FF"), ("star", "⭐", "#FEF9C3"),
        ("mountain", "⛰️", "#ECFCCB"), ("river", "🏞️", "#DBEAFE"), ("tree", "🌳", "#D1FAE5"),
        ("flower", "🌸", "#FFE4E6"), ("grass", "🌿", "#ECFCCB"), ("cloud", "☁️", "#DBEAFE"),
        ("rain", "🌧️", "#DBEAFE"), ("snow", "❄️", "#F3F4F6"), ("beach", "🏖️", "#FEF9C3"),
    ],
}

SVG_TEMPLATE = '''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
  <defs>
    <radialGradient id="g" cx="50%" cy="35%" r="65%">
      <stop offset="0%" stop-color="white" stop-opacity="0.7"/>
      <stop offset="100%" stop-color="{bg}" stop-opacity="0.2"/>
    </radialGradient>
  </defs>
  <rect fill="{bg}" width="400" height="400" rx="24"/>
  <rect fill="url(#g)" width="400" height="400" rx="24"/>
  <circle cx="200" cy="175" r="90" fill="white" opacity="0.5"/>
  <text x="200" y="200" text-anchor="middle" font-size="110" dominant-baseline="central">{emoji}</text>
  <text x="200" y="320" text-anchor="middle" font-family="PingFang SC, Microsoft YaHei, sans-serif"
    font-size="36" font-weight="bold" fill="#374151">{name}</text>
</svg>'''


def generate_svg(item_id: str, emoji: str, bg: str, name: str, filepath: Path) -> None:
    svg_content = SVG_TEMPLATE.format(emoji=emoji, bg=bg, name=name)
    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(svg_content)


def main():
    total = 0
    generated = 0

    for category, items in ITEMS_DATA.items():
        cat_dir = IMG_DIR / category
        cat_dir.mkdir(parents=True, exist_ok=True)

        for item_id, emoji, bg in items:
            total += 1
            # Check if jpg already exists
            jpg_path = cat_dir / f"{item_id}.jpg"
            svg_path = cat_dir / f"{item_id}.svg"

            if jpg_path.exists() and jpg_path.stat().st_size > 1000:
                continue  # Already have a real photo

            # Generate SVG placeholder
            # Get Chinese name from the item_id (simple mapping)
            name_map = {
                "apple": "苹果", "banana": "香蕉", "orange": "橙子", "grape": "葡萄",
                "watermelon": "西瓜", "strawberry": "草莓", "peach": "桃子", "pear": "梨",
                "cherry": "樱桃", "kiwi": "猕猴桃", "mango": "芒果", "pineapple": "菠萝",
                "tomato": "西红柿", "cucumber": "黄瓜", "carrot": "胡萝卜", "potato": "土豆",
                "cabbage": "白菜", "pepper": "青椒", "eggplant": "茄子", "onion": "洋葱",
                "corn": "玉米", "mushroom": "蘑菇", "broccoli": "西兰花", "pumpkin": "南瓜",
                "table": "桌子", "chair": "椅子", "sofa": "沙发", "bed": "床",
                "wardrobe": "衣柜", "bookshelf": "书架", "lamp": "台灯", "mirror": "镜子",
                "carpet": "地毯", "curtain": "窗帘", "clock": "闹钟", "vase": "花瓶",
                "pot": "锅", "bowl": "碗", "plate": "盘子", "cup": "杯子",
                "knife": "刀", "cutting-board": "砧板", "chopsticks": "筷子", "spoon": "勺子",
                "kettle": "水壶", "microwave": "微波炉", "refrigerator": "冰箱", "oven": "烤箱",
                "bread": "面包", "milk": "牛奶", "egg": "鸡蛋", "rice": "大米",
                "noodles": "面条", "soy-sauce": "酱油", "cooking-oil": "食用油", "salt": "盐",
                "candy": "糖果", "biscuit": "饼干", "water": "矿泉水", "tissue": "纸巾",
                "t-shirt": "T恤", "pants": "裤子", "skirt": "裙子", "jacket": "外套",
                "hat": "帽子", "scarf": "围巾", "gloves": "手套", "socks": "袜子",
                "shoes": "鞋子", "backpack": "背包", "glasses": "眼镜", "watch": "手表",
                "dog": "狗", "cat": "猫", "bird": "鸟", "fish": "鱼", "rabbit": "兔子",
                "elephant": "大象", "tiger": "老虎", "panda": "熊猫", "monkey": "猴子",
                "butterfly": "蝴蝶", "horse": "马", "chicken": "鸡",
                "car": "汽车", "bicycle": "自行车", "bus": "公交车", "train": "火车",
                "airplane": "飞机", "ship": "轮船", "motorcycle": "摩托车", "helicopter": "直升飞机",
                "truck": "卡车", "ambulance": "救护车", "subway": "地铁", "scooter": "滑板车",
                "eye": "眼睛", "nose": "鼻子", "mouth": "嘴巴", "ear": "耳朵",
                "hand": "手", "foot": "脚", "hair": "头发", "teeth": "牙齿",
                "shoulder": "肩膀", "knee": "膝盖", "finger": "手指", "tongue": "舌头",
                "sun": "太阳", "moon": "月亮", "star": "星星", "mountain": "山",
                "river": "河流", "tree": "树", "flower": "花", "grass": "草",
                "cloud": "云", "rain": "雨", "snow": "雪", "beach": "海滩",
            }
            name = name_map.get(item_id, item_id)

            generate_svg(item_id, emoji, bg, name, svg_path)
            generated += 1

    print(f"Generated {generated} SVG placeholders for {total} total items")
    print(f"SVGs saved to: {IMG_DIR}")


if __name__ == "__main__":
    main()
