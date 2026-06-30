import { useState } from 'react';

interface HintInfo {
  category: string;     // Level 1: "这是一种水果"
  usage: string;        // Level 2: "用来榨汁喝"
  firstChar: string;    // Level 3: "苹"
  pinyinInitial: string;// Level 4: "p"
  fullPinyin: string;   // Level 5: "ping guo"
  answer?: string;      // Level 6: "苹果"
}

interface HintSystemProps {
  hints: HintInfo;
  maxLevel?: number;     // Maximum hint level allowed (0-6), default 6
  onUseHint: () => void; // Called each time a hint is used
  usedCount: number;     // How many hints have been used so far
}

const HINT_LEVELS = [
  { level: 0, label: '不看提示', color: '' },
  { level: 1, label: '类别提示', color: 'bg-green-100 text-green-700 border-green-300', icon: '🏷️' },
  { level: 2, label: '用途提示', color: 'bg-teal-100 text-teal-700 border-teal-300', icon: '💡' },
  { level: 3, label: '首字提示', color: 'bg-amber-100 text-amber-700 border-amber-300', icon: '🔤' },
  { level: 4, label: '拼音首字母', color: 'bg-orange-100 text-orange-700 border-orange-300', icon: '🔠' },
  { level: 5, label: '完整拼音', color: 'bg-red-100 text-red-700 border-red-300', icon: '📝' },
  { level: 6, label: '显示答案', color: 'bg-gray-100 text-gray-700 border-gray-300', icon: '👁️' },
];

export default function HintSystem({ hints, maxLevel = 6, onUseHint, usedCount }: HintSystemProps) {
  const [revealedLevel, setRevealedLevel] = useState(0);

  const handleReveal = () => {
    const next = revealedLevel + 1;
    if (next > maxLevel) return;
    setRevealedLevel(next);
    onUseHint();
  };

  const getHintContent = (level: number): string => {
    switch (level) {
      case 1: return `类别：${hints.category}`;
      case 2: return `用途：${hints.usage}`;
      case 3: return `首字："${hints.firstChar}"`;
      case 4: return `拼音首字母：${hints.pinyinInitial}`;
      case 5: return `拼音：${hints.fullPinyin}`;
      case 6: return hints.answer || '（无答案）';
      default: return '';
    }
  };

  return (
    <div className="space-y-2">
      {/* Revealed hints stack */}
      {Array.from({ length: revealedLevel }, (_, i) => i + 1).map(level => (
        <div
          key={level}
          className={`px-4 py-3 rounded-xl border text-center text-sm animate-fade-in ${HINT_LEVELS[level].color}`}
        >
          <span className="mr-2">{HINT_LEVELS[level].icon}</span>
          {getHintContent(level)}
        </div>
      ))}

      {/* Show next hint button */}
      {revealedLevel < maxLevel && (
        <div className="text-center">
          <button
            onClick={handleReveal}
            className="text-xs text-gray-400 hover:text-primary-500 transition-colors underline"
            title={`已使用 ${usedCount} 个提示`}
          >
            {revealedLevel === 0
              ? '需要提示？点击查看 →'
              : `更多提示 (${revealedLevel}/${maxLevel}) →`}
          </button>
        </div>
      )}

      {revealedLevel >= maxLevel && revealedLevel > 0 && (
        <p className="text-xs text-center text-gray-400">已显示全部提示</p>
      )}
    </div>
  );
}
