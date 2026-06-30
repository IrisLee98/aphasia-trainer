import { useState, useMemo } from 'react';
import type { SentenceExpandItem } from '../../data/sentences';
import { sentenceExpands } from '../../data/sentences';
import { saveRecord, saveSchedule, getScheduleByItem } from '../../utils/storage';
import { getTodayStr, createSchedule } from '../../utils/spaced-repetition';
import ProgressBar from '../ui/ProgressBar';
import SpeechButton from '../cues/SpeechButton';

export default function SentenceExpand() {
  const [started, setStarted] = useState(false);
  const [difficulty, setDifficulty] = useState<number>(0);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [userInput, setUserInput] = useState('');
  const [showFeedback, setShowFeedback] = useState(false);
  const [keywordMatch, setKeywordMatch] = useState<{ matched: string[]; missed: string[] }>({ matched: [], missed: [] });
  const [score, setScore] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  const filteredItems = useMemo(() => {
    let items = difficulty === 0
      ? sentenceExpands
      : sentenceExpands.filter(s => s.difficulty === difficulty);
    return [...items].sort(() => Math.random() - 0.5).slice(0, 10);
  }, [difficulty]);

  const currentItem: SentenceExpandItem | null = filteredItems[currentIdx] || null;

  const handleStart = () => {
    setStarted(true);
    setCurrentIdx(0);
    setScore(0);
    setIsComplete(false);
    setUserInput('');
    setShowFeedback(false);
  };

  const handleSubmit = async () => {
    if (!currentItem || !userInput.trim()) return;

    // Check which keywords are present
    const answer = userInput.trim();
    const matched: string[] = [];
    const missed: string[] = [];

    for (const kw of currentItem.keywords) {
      if (answer.includes(kw)) {
        matched.push(kw);
      } else {
        missed.push(kw);
      }
    }

    // User passes if at least one keyword present AND they added something beyond the base
    const hasExpanded = answer.length > currentItem.base.length * 0.8;
    const allKeywords = missed.length === 0;
    const passed = matched.length > 0 && hasExpanded;

    setKeywordMatch({ matched, missed });
    if (passed) setScore(s => s + 1);
    setShowFeedback(true);
    // Save record + schedule
    const sid = `sent-expand:${currentItem.id}`;
    const existing = await getScheduleByItem(sid);
    const schedule = createSchedule(sid, passed, existing, 'sentence');
    await saveSchedule(schedule);
    await saveRecord({
      date: getTodayStr(),
      mode: 'sentence-expand',
      correct: passed,
      responseTime: 0,
      cuesUsed: 0,
      sentenceId: currentItem.id,
      keywordsMatched: matched,
      textContent: answer,
      selfScore: passed ? 1 : 0,
    });
  };

  const handleNext = () => {
    setShowFeedback(false);
    setUserInput('');
    const nextIdx = currentIdx + 1;
    if (nextIdx >= filteredItems.length) {
      setIsComplete(true);
    } else {
      setCurrentIdx(nextIdx);
    }
  };

  // ---- Difficulty select ----
  if (!started) {
    return (
      <div className="animate-fade-in max-w-2xl mx-auto">
        <div className="card">
          <h2 className="text-2xl font-bold text-gray-800 mb-2 flex items-center gap-2">
            ✍️ 句子扩展训练
          </h2>
          <p className="text-gray-500 mb-6">
            根据给出的简单句子，添加时间、地点、形容词等细节，把它扩展成更丰富的复杂句。
          </p>
          <div className="mb-6">
            <h3 className="font-semibold text-gray-700 mb-3">选择难度：</h3>
            <div className="flex gap-2">
              {[
                { v: 0, label: '全部', desc: '混合难度' },
                { v: 1, label: '⭐ 简单', desc: '加一个细节即可' },
                { v: 2, label: '⭐⭐ 中等', desc: '需要两个以上细节' },
                { v: 3, label: '⭐⭐⭐ 困难', desc: '复杂的修饰和描写' },
              ].map(opt => (
                <button
                  key={opt.v}
                  onClick={() => setDifficulty(opt.v)}
                  className={`flex-1 p-3 rounded-xl text-sm transition-all text-center ${
                    difficulty === opt.v
                      ? 'bg-primary-500 text-white shadow-md'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  <div className="font-medium">{opt.label}</div>
                  <div className="text-xs opacity-70 mt-0.5">{opt.desc}</div>
                </button>
              ))}
            </div>
          </div>
          <button onClick={handleStart} className="btn-primary w-full">
            {filteredItems.length} 道题 · 开始训练 ▶
          </button>
        </div>
      </div>
    );
  }

  // ---- Completion ----
  if (isComplete) {
    const total = filteredItems.length;
    const accuracy = Math.round((score / total) * 100);
    return (
      <div className="animate-slide-up">
        <div className="card max-w-lg mx-auto text-center py-12">
          <div className="text-7xl mb-6">{accuracy >= 70 ? '🌟' : '💪'}</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-4">扩展训练完成！</h2>
          <div className="grid grid-cols-3 gap-4 mb-8">
            <div className="bg-green-50 rounded-xl p-4">
              <p className="text-3xl font-bold text-success">{score}</p>
              <p className="text-sm text-gray-500">通过</p>
            </div>
            <div className="bg-orange-50 rounded-xl p-4">
              <p className="text-3xl font-bold text-warning">{total - score}</p>
              <p className="text-sm text-gray-500">需练习</p>
            </div>
            <div className="bg-blue-50 rounded-xl p-4">
              <p className="text-3xl font-bold text-primary-500">{accuracy}%</p>
              <p className="text-sm text-gray-500">通过率</p>
            </div>
          </div>
          <button onClick={() => { setStarted(false); }} className="btn-primary">
            🏠 返回选择
          </button>
        </div>
      </div>
    );
  }

  // ---- Training ----
  return (
    <div className="animate-fade-in max-w-2xl mx-auto">
      <button onClick={() => setStarted(false)} className="text-gray-400 hover:text-gray-600 mb-3 flex items-center gap-1 text-sm">
        ← 返回
      </button>

      <div className="mb-4">
        <ProgressBar value={currentIdx} max={filteredItems.length}
          label={`进度: ${currentIdx + 1} / ${filteredItems.length}`} />
      </div>

      {currentItem && !showFeedback && (
        <>
          {/* Base sentence */}
          <div className="card mb-6">
            <p className="text-xs text-gray-400 mb-2">📌 简单句子（请扩展它）：</p>
            <div className="bg-amber-50 border-2 border-amber-200 rounded-xl p-5 text-center">
              <p className="text-2xl font-bold text-amber-800">{currentItem.base}</p>
            </div>
            <div className="flex justify-center mt-3">
              <SpeechButton text={currentItem.base} size="sm" />
            </div>
          </div>

          {/* Hint */}
          {currentItem.hint && (
            <div className="bg-blue-50 rounded-xl p-4 mb-6">
              <p className="text-sm text-blue-700">
                💡 想一想：{currentItem.hint}
              </p>
            </div>
          )}

          {/* Keywords to include */}
          <div className="mb-6">
            <p className="text-xs text-gray-400 mb-2">🔑 请务必包含这些关键词：</p>
            <div className="flex flex-wrap gap-2">
              {currentItem.keywords.map(kw => (
                <span key={kw} className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">
                  {kw}
                </span>
              ))}
            </div>
          </div>

          {/* Input */}
          <div className="mb-6">
            <textarea
              value={userInput}
              onChange={e => setUserInput(e.target.value)}
              placeholder="请写出扩展后的句子..."
              className="input-primary min-h-[100px] resize-y"
              rows={4}
              autoFocus
            />
          </div>

          <button
            onClick={handleSubmit}
            className="btn-primary w-full"
            disabled={!userInput.trim()}
          >
            提交 ✓
          </button>
        </>
      )}

      {/* Feedback */}
      {showFeedback && currentItem && (
        <div className={`card text-center py-8 animate-bounce-in border-2 ${
          keywordMatch.missed.length === 0 ? 'border-success bg-green-50' : 'border-primary-300 bg-blue-50'
        }`}>
          <div className="text-5xl mb-4">
            {keywordMatch.missed.length === 0 ? '🌟' : '👍'}
          </div>
          <p className="text-xl font-bold mb-4 text-gray-800">
            {keywordMatch.missed.length === 0 ? '很棒的扩展！' : '不错的尝试！'}
          </p>

          {/* Your answer */}
          <div className="bg-white rounded-xl p-4 mb-4 text-left">
            <p className="text-xs text-gray-400 mb-1">你的句子：</p>
            <p className="text-gray-700">{userInput}</p>
          </div>

          {/* Keyword check */}
          <div className="flex flex-wrap justify-center gap-2 mb-4">
            {keywordMatch.matched.map(kw => (
              <span key={kw} className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm">✅ {kw}</span>
            ))}
            {keywordMatch.missed.map(kw => (
              <span key={kw} className="px-3 py-1 bg-red-100 text-red-500 rounded-full text-sm">❌ {kw}</span>
            ))}
          </div>

          {/* Reference answer */}
          <div className="bg-green-50 rounded-xl p-4 mb-4 text-left">
            <p className="text-xs text-green-600 mb-1">📖 参考扩展：</p>
            <p className="text-green-800">{currentItem.expanded}</p>
          </div>

          <div className="flex items-center justify-center gap-2 mb-4">
            <SpeechButton text={currentItem.expanded} size="sm" />
            <span className="text-xs text-gray-400">朗读参考扩展</span>
          </div>

          <button onClick={handleNext} className="btn-primary">
            下一题 ▶
          </button>
        </div>
      )}
    </div>
  );
}
