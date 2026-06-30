import type { Category, Item } from '../types';

/** Derive 6-level hint info from an Item's existing cues + name + description */
export function getHintInfo(item: Item) {
  return {
    category: item.cues.semantic,
    usage: item.description.replace(/^.+：/, '') || item.description,
    firstChar: item.cues.phonemic,
    pinyinInitial: item.cues.phonemic,
    fullPinyin: item.name,
    answer: item.name,
  };
}

// Color palette for each category
const CATEGORY_COLORS: Record<Category, { bg: string; accent: string }> = {
  fruit:       { bg: '#FEF3C7', accent: '#F59E0B' },
  vegetable:   { bg: '#ECFCCB', accent: '#84CC16' },
  animal:      { bg: '#FCE7F3', accent: '#EC4899' },
  transport:   { bg: '#CCFBF1', accent: '#14B8A6' },
  furniture:   { bg: '#F3E8FF', accent: '#A855F7' },
  appliance:   { bg: '#DBEAFE', accent: '#3B82F6' },
  clothing:    { bg: '#E0E7FF', accent: '#6366F1' },
  bodypart:    { bg: '#FEE2E2', accent: '#EF4444' },
  nature:      { bg: '#D1FAE5', accent: '#10B981' },
  food:        { bg: '#FFF7ED', accent: '#F97316' },
  toys:        { bg: '#FDF2F8', accent: '#DB2777' },
  household:   { bg: '#F1F5F9', accent: '#64748B' },
};

// Emoji map for every item (itemId -> emoji)
const ITEM_EMOJIS: Record<string, string> = {
  // Fruit
  apple: '🍎', banana: '🍌', orange: '🍊', grape: '🍇', watermelon: '🍉',
  strawberry: '🍓', peach: '🍑', pear: '🍐', cherry: '🍒', kiwi: '🥝',
  mango: '🥭', pineapple: '🍍',
  // Vegetable
  tomato: '🍅', cucumber: '🥒', carrot: '🥕', potato: '🥔', cabbage: '🥬',
  pepper: '🫑', eggplant: '🍆', onion: '🧅', corn: '🌽', mushroom: '🍄',
  broccoli: '🥦', pumpkin: '🎃',
  // Furniture
  table: '🪑', chair: '💺', sofa: '🛋️', bed: '🛏️', wardrobe: '🗄️',
  bookshelf: '📚', lamp: '💡', mirror: '🪞', carpet: '🧶', curtain: '🪟',
  clock: '⏰', vase: '🏺',
  // Kitchen
  pot: '🍲', bowl: '🥣', plate: '🍽️', cup: '☕', knife: '🔪',
  'cutting-board': '🪓', chopsticks: '🥢', spoon: '🥄', kettle: '🫖',
  microwave: '📡', refrigerator: '🧊', oven: '🔥',
  // Supermarket
  bread: '🍞', milk: '🥛', egg: '🥚', rice: '🍚', noodles: '🍜',
  'soy-sauce': '🫗', 'cooking-oil': '🫒', salt: '🧂', candy: '🍬',
  biscuit: '🍪', water: '💧', tissue: '🧻',
  // Clothing
  't-shirt': '👕', pants: '👖', skirt: '👗', jacket: '🧥', hat: '🧢',
  scarf: '🧣', gloves: '🧤', socks: '🧦', shoes: '👟', backpack: '🎒',
  glasses: '👓', watch: '⌚',
  // Animal
  dog: '🐕', cat: '🐈', bird: '🐦', fish: '🐟', rabbit: '🐰',
  elephant: '🐘', tiger: '🐅', panda: '🐼', monkey: '🐒', butterfly: '🦋',
  horse: '🐎', chicken: '🐔',
  // Transport
  car: '🚗', bicycle: '🚲', bus: '🚌', train: '🚂', airplane: '✈️',
  ship: '🚢', motorcycle: '🏍️', helicopter: '🚁', truck: '🚛',
  ambulance: '🚑', subway: '🚇', scooter: '🛴',
  // Bodypart
  eye: '👁️', nose: '👃', mouth: '👄', ear: '👂', hand: '✋',
  foot: '🦶', hair: '💇', teeth: '🦷', shoulder: '💪', knee: '🦵',
  finger: '☝️', tongue: '👅',
  // Nature
  sun: '☀️', moon: '🌙', star: '⭐', mountain: '⛰️', river: '🏞️',
  tree: '🌳', flower: '🌸', grass: '🌿', cloud: '☁️', rain: '🌧️',
  snow: '❄️', beach: '🏖️',
};

export function getItemEmoji(itemId: string): string {
  return ITEM_EMOJIS[itemId] || '📷';
}

export function getCategoryColors(category: Category): { bg: string; accent: string } {
  return CATEGORY_COLORS[category] || { bg: '#F3F4F6', accent: '#6B7280' };
}

/**
 * Generate a beautiful inline SVG data URI as a placeholder image for any item.
 * These render instantly, work offline, and never break.
 */
export function generateItemImageUrl(
  itemName: string,
  category: Category,
  itemId: string,
  size: number = 400
): string {
  const emoji = getItemEmoji(itemId);
  const colors = getCategoryColors(category);
  const fontSize = Math.round(size * 0.28);
  const nameFontSize = Math.round(size * 0.09);
  const catFontSize = Math.round(size * 0.05);

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}">
  <defs>
    <radialGradient id="g" cx="50%" cy="40%" r="60%">
      <stop offset="0%" stop-color="white" stop-opacity="0.6"/>
      <stop offset="100%" stop-color="${colors.bg}" stop-opacity="0.3"/>
    </radialGradient>
  </defs>
  <rect fill="${colors.bg}" width="${size}" height="${size}" rx="${Math.round(size * 0.06)}"/>
  <rect fill="url(#g)" width="${size}" height="${size}" rx="${Math.round(size * 0.06)}"/>
  <circle cx="${Math.round(size * 0.5)}" cy="${Math.round(size * 0.42)}" r="${Math.round(size * 0.22)}"
    fill="white" opacity="0.7"/>
  <text x="${Math.round(size / 2)}" y="${Math.round(size * 0.48)}"
    text-anchor="middle" font-size="${fontSize}px" dominant-baseline="central">${emoji}</text>
  <text x="${Math.round(size / 2)}" y="${Math.round(size * 0.78)}"
    text-anchor="middle" font-family="PingFang SC, Microsoft YaHei, Noto Sans SC, sans-serif"
    font-size="${nameFontSize}px" font-weight="bold" fill="#374151">${itemName}</text>
  <text x="${Math.round(size / 2)}" y="${Math.round(size * 0.90)}"
    text-anchor="middle" font-family="PingFang SC, Microsoft YaHei, Noto Sans SC, sans-serif"
    font-size="${catFontSize}px" fill="#9CA3AF">${getCategoryLabel(category)}</text>
</svg>`;

  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

function getCategoryLabel(category: Category): string {
  const labels: Record<Category, string> = {
    fruit: '水果', vegetable: '蔬菜', animal: '动物', transport: '交通工具',
    furniture: '家具', appliance: '家用电器', clothing: '衣物', bodypart: '身体部位',
    nature: '自然', food: '食物', toys: '玩具', household: '生活用品',
  };
  return labels[category];
}
