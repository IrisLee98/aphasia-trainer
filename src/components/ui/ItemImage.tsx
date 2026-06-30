import { useState, useEffect, useMemo, useRef } from 'react';

const CAT_STYLE: Record<string, { bg: string; text: string; border: string }> = {
  fruit:       { bg: '#FFF8F0', text: '#E67E22', border: '#F5CBA7' },
  vegetable:   { bg: '#F4FBF4', text: '#27AE60', border: '#A9DFBF' },
  animal:      { bg: '#FFF8F4', text: '#D35400', border: '#F0B27A' },
  transport:   { bg: '#F4FCFA', text: '#16A085', border: '#A3E4D7' },
  furniture:   { bg: '#F8F4FC', text: '#8E44AD', border: '#D2B4DE' },
  appliance:   { bg: '#F4F8FC', text: '#2980B9', border: '#A9CCE3' },
  clothing:    { bg: '#F6F4FC', text: '#5B4FB9', border: '#C4BBE8' },
  bodypart:    { bg: '#FFF4F4', text: '#C0392B', border: '#F1948A' },
  nature:      { bg: '#F4FDF8', text: '#1E8449', border: '#A9DFBF' },
  food:        { bg: '#FFF9F4', text: '#E67E22', border: '#FAD7A1' },
  toys:        { bg: '#FDF4FB', text: '#C039A0', border: '#F0B8D8' },
  household:   { bg: '#F4F6F8', text: '#5D6D7E', border: '#CCD1D8' },
};

interface ItemImageProps {
  name: string;
  category: string;
  size?: number;
  className?: string;
  imageFiles?: string[];
}

function hashStr(str: string): number {
  let h = 0;
  for (let i = 0; i < str.length; i++) {
    h = ((h << 5) - h) + str.charCodeAt(i);
    h |= 0;
  }
  return Math.abs(h);
}

function pickTodayImages(itemName: string, total: number, max: number = 2): number[] {
  if (total <= 0) return [];
  if (total <= max) return Array.from({ length: total }, (_, i) => i);
  const today = new Date().toISOString().slice(0, 10);
  const seed = hashStr(today + '|' + itemName);
  const picked: number[] = [];
  let s = seed;
  while (picked.length < max) {
    const idx = s % total;
    if (!picked.includes(idx)) picked.push(idx);
    s = hashStr(String(s + picked.length));
  }
  return picked.sort((a, b) => a - b);
}

export default function ItemImage({ name, category, size = 200, className = '', imageFiles }: ItemImageProps) {
  const style = CAT_STYLE[category] || CAT_STYLE.fruit;
  const [imgSrc, setImgSrc] = useState<string | null>(null);
  const [allFailed, setAllFailed] = useState(false);

  // Build the list of candidate image paths to try
  const candidatePaths = useMemo(() => {
    const paths: string[] = [];

    if (imageFiles && imageFiles.length > 0) {
      const indices = pickTodayImages(name, imageFiles.length, 2);
      // imageFiles already include extensions (e.g. "苹果1.jpg")
      for (const i of indices) {
        const encFile = encodeURIComponent(imageFiles[i]);
        paths.push(`/images/${encodeURIComponent(category)}/${encFile}`);
      }
    }

    // Fallback: try simple name-based paths with common extensions
    const exts = ['jpg', 'png', 'jpeg', 'webp'];
    const encCat = encodeURIComponent(category);
    const encName = encodeURIComponent(name);
    for (const ext of exts) {
      paths.push(`/images/${encCat}/${encName}.${ext}`);
    }

    return paths;
  }, [name, category, imageFiles]);

  const triedRef = useRef(false);

  useEffect(() => {
    // Reset when candidatePaths change
    setImgSrc(null);
    setAllFailed(false);
    triedRef.current = false;

    if (candidatePaths.length === 0) {
      setAllFailed(true);
      return;
    }

    let cancelled = false;
    let idx = 0;

    const tryNext = () => {
      if (cancelled || idx >= candidatePaths.length) {
        if (!cancelled) setAllFailed(true);
        return;
      }
      const img = new Image();
      img.onload = () => {
        if (!cancelled) setImgSrc(candidatePaths[idx]);
      };
      img.onerror = () => {
        idx++;
        tryNext();
      };
      img.src = candidatePaths[idx];
    };

    tryNext();
    return () => { cancelled = true; };
  }, [candidatePaths]);

  const nameSize = Math.max(14, Math.round(size * 0.1));
  const iconSize = Math.round(size * 0.13);

  return (
    <div
      className={`relative overflow-hidden rounded-2xl border ${className}`}
      style={{ width: size, height: size, backgroundColor: style.bg, borderColor: style.border }}
    >
      {/* Real photo */}
      {imgSrc && (
        <img
          src={imgSrc}
          alt={name}
          className="absolute inset-0 w-full h-full object-cover rounded-2xl z-10"
        />
      )}

      {/* Text placeholder (visible until image loads, or if all fail) */}
      {!imgSrc && (
        <div className="absolute inset-0 flex flex-col items-center justify-center p-3"
          style={{ backgroundColor: style.bg }}>
          <div className="rounded-full flex items-center justify-center font-bold mb-2"
            style={{
              width: iconSize, height: iconSize,
              backgroundColor: style.text + '18', color: style.text,
              fontSize: iconSize * 0.5,
            }}>
            {name.charAt(0)}
          </div>
          <span className="font-bold text-center leading-tight px-2"
            style={{ fontSize: nameSize, color: style.text, opacity: 0.85 }}>
            {name}
          </span>
        </div>
      )}
    </div>
  );
}
