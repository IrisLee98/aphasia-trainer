import { useState } from 'react';

interface PhonemicCueProps {
  cue: string;   // First character of the word, e.g. "苹"
  onUse: () => void;
  used: boolean;
}

export default function PhonemicCue({ cue, onUse, used }: PhonemicCueProps) {
  if (used) {
    return (
      <div className="animate-fade-in">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-50 border border-amber-200 rounded-xl">
          <span className="text-amber-500 text-xs font-medium">首字提示</span>
          <span className="text-2xl font-bold text-amber-700">{cue}</span>
          <span className="text-amber-400 text-lg">...</span>
        </div>
      </div>
    );
  }

  return (
    <button
      onClick={() => { onUse(); }}
      className="px-4 py-2 bg-amber-50 hover:bg-amber-100 border border-amber-200
        rounded-xl text-amber-600 text-sm font-medium transition-all duration-200
        hover:shadow-sm active:scale-95"
    >
      💡 显示首字提示
    </button>
  );
}
