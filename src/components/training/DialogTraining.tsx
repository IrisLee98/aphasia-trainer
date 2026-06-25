import { useState } from 'react';
import type { DialogScenario } from '../../types';
import { dialogs } from '../../data/dialogs';
import SpeechButton from '../cues/SpeechButton';

/**
 * Extract keywords from a sentence by removing common stop words.
 * Used to check if the user's answer captures the semantic intent.
 */
function extractKeywords(text: string): string[] {
  const stopWords = ['我', '你', '他', '她', '的', '了', '是', '在', '和', '就', '也', '都', '要', '会', '吗', '吧', '呢', '啊', '哦', '嗯', '好', '这', '那', '什么', '怎么', '一个', '一下', '一些', '这个', '那个'];
  // Remove punctuation and split
  const cleaned = text.replace(/[，,。.！!？?～~]/g, ' ').trim();
  const words = cleaned.split(/\s+/).filter(w => w.length > 0);
  // Filter out stop words and short words
  return words.filter(w => !stopWords.includes(w) && w.length >= 1);
}

function checkMatch(userText: string, referenceText: string): { matched: string[]; missed: string[] } {
  const refKeywords = extractKeywords(referenceText);
  const userCleaned = userText.replace(/[，,。.！!？?～~]/g, '').trim();

  const matched: string[] = [];
  const missed: string[] = [];

  for (const kw of refKeywords) {
    if (userCleaned.includes(kw)) {
      matched.push(kw);
    } else {
      missed.push(kw);
    }
  }

  return { matched, missed };
}

export default function DialogTraining() {
  const [selected, setSelected] = useState<DialogScenario | null>(null);
  const [currentLineIdx, setCurrentLineIdx] = useState(0);
  const [userInput, setUserInput] = useState('');
  const [feedback, setFeedback] = useState<'none' | 'submitted'>('none');
  const [matchResult, setMatchResult] = useState<{ matched: string[]; missed: string[] }>({ matched: [], missed: [] });
  const [isComplete, setIsComplete] = useState(false);
  const [showAll, setShowAll] = useState(false);
  const [userAnswers, setUserAnswers] = useState<Map<number, string>>(new Map());

  const handleSelect = (dialog: DialogScenario) => {
    setSelected(dialog);
    setCurrentLineIdx(0);
    setUserInput('');
    setFeedback('none');
    setMatchResult({ matched: [], missed: [] });
    setIsComplete(false);
    setShowAll(false);
    setUserAnswers(new Map());
  };

  const handleNext = () => {
    setFeedback('none');
    setUserInput('');
    setMatchResult({ matched: [], missed: [] });

    if (currentLineIdx + 1 >= selected!.lines.length) {
      setIsComplete(true);
    } else {
      setCurrentLineIdx(prev => prev + 1);
    }
  };

  const handleSubmit = () => {
    if (!selected || !userInput.trim()) return;
    const currentLine = selected.lines[currentLineIdx];

    // Save user's answer
    setUserAnswers(prev => new Map(prev).set(currentLineIdx, userInput.trim()));

    // Check keyword match
    const result = checkMatch(userInput.trim(), currentLine.text);
    setMatchResult(result);
    setFeedback('submitted');
  };

  const matchQuality = matchResult.missed.length === 0
    ? 'good'
    : matchResult.matched.length > 0
      ? 'partial'
      : 'poor';

  // ---- Selection screen ----
  if (!selected) {
    return (
      <div className="animate-fade-in">
        <div className="card max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-800 mb-2 flex items-center gap-2">
            💬 对话训练
          </h2>
          <p className="text-gray-500 mb-6">
            在不同生活场景中进行对话练习。用你自己的话来回应，不需要和参考答案一模一样——意思对就行！
          </p>

          <div className="grid gap-4">
            {dialogs.map(dialog => (
              <button
                key={dialog.id}
                onClick={() => handleSelect(dialog)}
                className="card text-left hover:shadow-lg transition-all duration-200
                  hover:border-primary-300 p-5 cursor-pointer"
              >
                <h3 className="font-semibold text-gray-800 text-lg mb-1">{dialog.title}</h3>
                <p className="text-sm text-gray-500">{dialog.context}</p>
                <p className="text-xs text-gray-400 mt-2">
                  🎭 你扮演角色 {dialog.targetRole} · {dialog.lines.length} 轮对话
                </p>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // ---- Completion ----
  if (isComplete) {
    return (
      <div className="animate-slide-up">
        <div className="card max-w-lg mx-auto text-center py-12">
          <div className="text-7xl mb-6">🌟</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-4">对话练习完成！</h2>
          <p className="text-gray-500 mb-6">你完成了「{selected.title}」的对话练习</p>

          {/* Review: compare user answers with reference */}
          <div className="bg-blue-50 rounded-xl p-4 mb-6 text-left">
            <h3 className="font-semibold text-blue-800 mb-3">📖 对话回顾：</h3>
            {selected.lines.map((line, i) => {
              const userAnswer = userAnswers.get(i);
              const isUserTurn = line.speaker === selected.targetRole;
              return (
                <div key={i} className="mb-3 pb-3 border-b border-blue-100 last:border-0">
                  <p className={`text-sm font-medium ${isUserTurn ? 'text-primary-600' : 'text-gray-500'}`}>
                    {isUserTurn ? '🧑 你' : '💬 对方'}：
                  </p>
                  {isUserTurn && userAnswer ? (
                    <>
                      <p className="text-sm text-gray-700 ml-5">你说：「{userAnswer}」</p>
                      <p className="text-xs text-gray-400 ml-5 mt-0.5">参考：「{line.text}」</p>
                    </>
                  ) : (
                    <p className="text-sm text-gray-700 ml-5">「{line.text}」</p>
                  )}
                </div>
              );
            })}
          </div>

          <div className="flex gap-3 justify-center">
            <button onClick={() => handleSelect(selected)} className="btn-secondary">
              🔄 再练一次
            </button>
            <button onClick={() => setSelected(null)} className="btn-primary">
              🏠 选择其他对话
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ---- Training screen ----
  const currentLine = selected.lines[currentLineIdx];
  const isUserTurn = currentLine.speaker === selected.targetRole;

  return (
    <div className="animate-fade-in max-w-2xl mx-auto">
      <button onClick={() => setSelected(null)} className="text-gray-400 hover:text-gray-600 mb-4 flex items-center gap-1 text-sm">
        ← 返回选择
      </button>

      <div className="card mb-6">
        {/* Header */}
        <div className="flex items-center gap-2 mb-4">
          <span className="bg-primary-100 text-primary-700 px-3 py-1 rounded-full text-sm font-medium">
            {selected.title}
          </span>
          <span className="text-sm text-gray-400">
            第 {currentLineIdx + 1}/{selected.lines.length} 轮
          </span>
        </div>

        {/* Chat history */}
        <div className="space-y-3 mb-6 max-h-64 overflow-y-auto">
          {selected.lines.slice(0, currentLineIdx).map((line, i) => (
            <div
              key={i}
              className={`flex ${line.speaker === selected.targetRole ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`max-w-[75%] rounded-2xl px-4 py-3 ${
                line.speaker === selected.targetRole
                  ? 'bg-primary-500 text-white rounded-br-md'
                  : 'bg-gray-100 text-gray-700 rounded-bl-md'
              }`}>
                <p className="text-sm">{userAnswers.get(i) || line.text}</p>
                {line.speaker === selected.targetRole && userAnswers.get(i) && userAnswers.get(i) !== line.text && (
                  <p className="text-xs text-white/60 mt-1">参考: {line.text}</p>
                )}
              </div>
            </div>
          ))}

          {/* Current line from the other speaker */}
          {!isUserTurn && (
            <div className="flex justify-start animate-slide-up">
              <div className="max-w-[75%] bg-gray-100 text-gray-700 rounded-2xl rounded-bl-md px-4 py-3">
                <p className="text-sm">{currentLine.text}</p>
              </div>
            </div>
          )}
        </div>

        {/* User's turn */}
        {isUserTurn && (
          <div className="animate-slide-up">
            {currentLine.hint && (
              <p className="text-sm text-amber-600 mb-3 flex items-center gap-1">
                💡 {currentLine.hint}
              </p>
            )}

            {feedback === 'none' && (
              <>
                <div className="flex gap-3">
                  <input
                    type="text"
                    value={userInput}
                    onChange={e => setUserInput(e.target.value)}
                    placeholder="用你自己的话回答..."
                    className="input-primary flex-1 text-base"
                    autoFocus
                    onKeyDown={e => {
                      if (e.key === 'Enter') handleSubmit();
                    }}
                  />
                  <button
                    onClick={handleSubmit}
                    className="btn-primary"
                    disabled={!userInput.trim()}
                  >
                    发送
                  </button>
                </div>
                <p className="text-xs text-gray-400 mt-2">
                  💬 自然对话即可，不需要和参考回答一模一样
                </p>
              </>
            )}

            {/* Feedback after submitting */}
            {feedback === 'submitted' && (
              <div className={`border-2 rounded-xl p-5 animate-bounce-in ${
                matchQuality === 'good' ? 'border-success bg-green-50' :
                matchQuality === 'partial' ? 'border-primary-300 bg-blue-50' :
                'border-amber-300 bg-amber-50'
              }`}>
                <p className="font-bold mb-2 text-lg">
                  {matchQuality === 'good' ? '✅ 说得很好！' :
                   matchQuality === 'partial' ? '👍 意思到了！' :
                   '💡 可以参考下面的说法'}
                </p>

                {/* User's answer */}
                <div className="bg-white rounded-xl p-3 mb-3">
                  <p className="text-sm text-gray-400 mb-1">你说：</p>
                  <p className="text-gray-700">{userInput}</p>
                </div>

                {/* Keyword match visualization */}
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {matchResult.matched.map(kw => (
                    <span key={kw} className="px-2 py-0.5 bg-green-100 text-green-700 rounded-full text-xs">✅ {kw}</span>
                  ))}
                  {matchResult.missed.map(kw => (
                    <span key={kw} className="px-2 py-0.5 bg-gray-100 text-gray-400 rounded-full text-xs">○ {kw}</span>
                  ))}
                </div>
                <p className="text-xs text-gray-400 mb-3">
                  绿色 = 你用到的关键词 · 灰色 = 参考答案还包含的关键词
                </p>

                {/* Reference answer */}
                <div className="bg-blue-50 rounded-xl p-3 mb-3">
                  <p className="text-xs text-blue-500 mb-1">📖 参考回答：</p>
                  <p className="text-blue-800 text-sm">「{currentLine.text}」</p>
                </div>

                <div className="flex items-center gap-2 mb-3">
                  <SpeechButton text={currentLine.text} size="sm" />
                  <span className="text-xs text-gray-400">听听参考回答</span>
                </div>

                <button onClick={handleNext} className="btn-primary w-full">
                  继续 ▶
                </button>
              </div>
            )}
          </div>
        )}

        {/* Other speaker's turn - auto advance */}
        {!isUserTurn && (
          <div className="flex items-center gap-3">
            <SpeechButton text={currentLine.text} size="sm" />
            <button onClick={handleNext} className="btn-primary flex-1">
              继续听下一句 ▶
            </button>
          </div>
        )}
      </div>

      {/* View full script */}
      <button
        onClick={() => setShowAll(!showAll)}
        className="text-sm text-gray-400 hover:text-gray-600"
      >
        {showAll ? '收起' : '查看'}完整对话脚本
      </button>
      {showAll && (
        <div className="card mt-2 bg-gray-50 animate-fade-in max-h-60 overflow-y-auto">
          {selected.lines.map((line, i) => (
            <div key={i} className={`mb-2 text-sm ${i === currentLineIdx ? 'font-bold text-primary-600 bg-white rounded p-1' : 'text-gray-600'}`}>
              {line.speaker === selected.targetRole ? '🧑 你' : '💬 对方'}：「{line.text}」
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
