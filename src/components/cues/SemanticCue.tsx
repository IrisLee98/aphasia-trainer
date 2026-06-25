import { useState } from 'react';

interface SemanticCueProps {
  cue: string;   // e.g. "这是一种水果"
  onUse: () => void;
  used: boolean;
}

export default function SemanticCue({ cue, onUse, used }: SemanticCueProps) {
  if (used) {
    return (
      <div className="animate-fade-in">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-50 border border-green-200 rounded-xl">
          <span className="text-green-500 text-xs font-medium">类别提示</span>
          <span className="text-base text-green-700">{cue}</span>
        </div>
      </div>
    );
  }

  return (
    <button
      onClick={() => { onUse(); }}
      className="px-4 py-2 bg-green-50 hover:bg-green-100 border border-green-200
        rounded-xl text-green-600 text-sm font-medium transition-all duration-200
        hover:shadow-sm active:scale-95"
    >
      🏷️ 显示类别提示
    </button>
  );
}
