import { useState, useMemo } from 'react';
import type { SentenceOrderItem } from '../../data/sentences';
import { sentenceOrders } from '../../data/sentences';
import { saveRecord, saveSchedule, getScheduleByItem } from '../../utils/storage';
import { getTodayStr, createSchedule } from '../../utils/spaced-repetition';
import ProgressBar from '../ui/ProgressBar';
import SpeechButton from '../cues/SpeechButton';

export default function SentenceOrder() {
  const [started, setStarted] = useState(false);
  const [difficulty, setDifficulty] = useState<number>(0);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedWords, setSelectedWords] = useState<string[]>([]);
  const [availableWords, setAvailableWords] = useState<string[]>([]);
  const [showFeedback, setShowFeedback] = useState(false);
  const [correct, setCorrect] = useState(false);
  const [score, setScore] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  const filteredItems = useMemo(() => {
    let items = difficulty === 0
      ? sentenceOrders
      : sentenceOrders.filter(s => s.difficulty === difficulty);
    return [...items].sort(() => Math.random() - 0.5).slice(0, 15);
  }, [difficulty]);

  const currentItem: SentenceOrderItem | null = filteredItems[currentIdx] || null;

  const initRound = (item: SentenceOrderItem) => {
    setAvailableWords([...item.scrambled]);
    setSelectedWords([]);
    setShowFeedback(false);
  };

  const handleStart = () => {
    setStarted(true);
    setCurrentIdx(0);
    setScore(0);
    setIsComplete(false);
    if (filteredItems.length > 0) {
      initRound(filteredItems[0]);
    }
  };

  const selectWord = (word: string, index: number) => {
    setSelectedWords(prev => [...prev, word]);
    setAvailableWords(prev => prev.filter((_, i) => i !== index));
  };

  const unselectWord = (index: number) => {
    const word = selectedWords[index];
    setSelectedWords(prev => prev.filter((_, i) => i !== index));
    setAvailableWords(prev => [...prev, word]);
  };

  const handleSubmit = async () => {
    if (!currentItem) return;
    const userSentence = selectedWords.join('');
    const correctSentence = currentItem.correct;
    const isCorrect = userSentence === correctSentence;
    setCorrect(isCorrect);
    setShowFeedback(true);
    if (isCorrect) setScore(s => s + 1);
    // Save record + schedule
    const sid = `sent-order:${currentItem.id}`;
    const existing = await getScheduleByItem(sid);
    const schedule = createSchedule(sid, isCorrect, existing, 'sentence');
    await saveSchedule(schedule);
    await saveRecord({
      date: getTodayStr(),
      mode: 'sentence-order',
      correct: isCorrect,
      responseTime: 0,
      cuesUsed: 0,
      sentenceId: currentItem.id,
      attempts: 1,
    });
  };

  const handleNext = () => {
    const nextIdx = currentIdx + 1;
    if (nextIdx >= filteredItems.length) {
      setIsComplete(true);
    } else {
      setCurrentIdx(nextIdx);
      initRound(filteredItems[nextIdx]);
    }
  };

  const handleSkip = () => {
    setCorrect(false);
    setShowFeedback(true);
  };

  // ---- Difficulty select ----
  if (!started) {
    return (
      <div className="animate-fade-in max-w-2xl mx-auto">
        <div className="card">
          <h2 className="text-2xl font-bold text-gray-800 mb-2 flex items-center gap-2">
            📝 语序排列训练
          </h2>
          <p className="text-gray-500 mb-6">
            将打乱的词语按正确顺序排列成完整的句子。训练你对中文语序的感知能力。
          </p>
          <div className="mb-6">
            <h3 className="font-semibold text-gray-700 mb-3">选择难度：</h3>
            <div className="flex gap-2">
              {[
                { v: 0, label: '全部', desc: '混合难度' },
                { v: 1, label: '⭐ 简单', desc: '主谓宾短句' },
                { v: 2, label: '⭐⭐ 中等', desc: '带修饰的句子' },
                { v: 3, label: '⭐⭐⭐ 困难', desc: '复合句/把字句/被字句' },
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
          <div className="text-7xl mb-6">{accuracy >= 80 ? '🎉' : '💪'}</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-4">语序训练完成！</h2>
          <div className="grid grid-cols-3 gap-4 mb-8">
            <div className="bg-green-50 rounded-xl p-4">
              <p className="text-3xl font-bold text-success">{score}</p>
              <p className="text-sm text-gray-500">正确</p>
            </div>
            <div className="bg-red-50 rounded-xl p-4">
              <p className="text-3xl font-bold text-danger">{total - score}</p>
              <p className="text-sm text-gray-500">需练习</p>
            </div>
            <div className="bg-blue-50 rounded-xl p-4">
              <p className="text-3xl font-bold text-primary-500">{accuracy}%</p>
              <p className="text-sm text-gray-500">正确率</p>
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
          {/* Selected words - the sentence being built */}
          <div className="card mb-6 min-h-[80px]">
            <p className="text-xs text-gray-400 mb-3">📋 你的句子（点击下方词语添加，点击已选词语移除）：</p>
            <div className="flex flex-wrap gap-2 min-h-[44px] items-center p-3 bg-blue-50 rounded-xl border-2 border-dashed border-blue-200">
              {selectedWords.length === 0 ? (
                <span className="text-gray-400 text-sm">点击下方词语来排列句子...</span>
              ) : (
                selectedWords.map((word, i) => (
                  <button
                    key={i}
                    onClick={() => unselectWord(i)}
                    className="px-3 py-2 bg-white border-2 border-primary-300 rounded-lg text-gray-800 font-medium
                      hover:bg-red-50 hover:border-red-300 transition-all cursor-pointer shadow-sm"
                    title="点击移除"
                  >
                    {word}
                  </button>
                ))
              )}
            </div>
          </div>

          {/* Available words to pick from */}
          <div className="card mb-6">
            <p className="text-xs text-gray-400 mb-3">🔤 可选词语（按正确顺序点击）：</p>
            <div className="flex flex-wrap gap-2">
              {availableWords.map((word, i) => (
                <button
                  key={i}
                  onClick={() => selectWord(word, i)}
                  className="px-4 py-2 bg-white border-2 border-gray-200 hover:border-primary-400 hover:bg-primary-50
                    rounded-lg text-gray-700 font-medium transition-all shadow-sm active:scale-95"
                >
                  {word}
                </button>
              ))}
            </div>
          </div>

          {/* Hint */}
          {currentItem.hint && (
            <p className="text-center text-sm text-amber-600 mb-4">💡 提示：{currentItem.hint}</p>
          )}

          {/* Speech & Actions */}
          <div className="flex items-center justify-center gap-3 mb-4">
            <SpeechButton text={currentItem.correct} size="sm" />
          </div>

          <div className="flex gap-3">
            <button onClick={handleSkip} className="btn-secondary flex-1">
              跳过
            </button>
            <button
              onClick={handleSubmit}
              disabled={selectedWords.length === 0}
              className="btn-primary flex-1"
            >
              确认排列 ✓
            </button>
          </div>
        </>
      )}

      {/* Feedback */}
      {showFeedback && currentItem && (
        <div className={`card text-center py-8 animate-bounce-in border-2 ${
          correct ? 'border-success bg-green-50' : 'border-danger bg-red-50'
        }`}>
          <div className="text-5xl mb-4">{correct ? '✅' : '❌'}</div>
          <p className="text-xl font-bold mb-3">
            {correct ? '排列正确！' : '顺序不对哦～'}
          </p>
          <div className="bg-white rounded-xl p-4 mb-4 inline-block">
            <p className="text-lg text-gray-800 font-medium">
              正确答案：<span className="text-primary-600">{currentItem.correct}</span>
            </p>
          </div>
          {!correct && (
            <p className="text-sm text-gray-500 mb-3">
              你排的是：{selectedWords.join('') || '（未完成）'}
            </p>
          )}
          <div className="flex items-center justify-center gap-2 mb-4">
            <SpeechButton text={currentItem.correct} size="sm" />
            <span className="text-xs text-gray-400">点击朗读正确句子</span>
          </div>
          <button onClick={handleNext} className="btn-primary">
            下一题 ▶
          </button>
        </div>
      )}
    </div>
  );
}
