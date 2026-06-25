import { useState } from 'react';
import type { Scene, SceneCard } from '../../types';
import { scenes } from '../../data/scenes';
import ItemImage from '../ui/ItemImage';
import ProgressBar from '../ui/ProgressBar';
import FeedbackModal from '../ui/FeedbackModal';
import SpeechButton from '../cues/SpeechButton';

export default function SceneIdentify() {
  const [selectedScene, setSelectedScene] = useState<Scene | null>(null);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [inputValue, setInputValue] = useState('');
  const [score, setScore] = useState(0);
  const [showFeedback, setShowFeedback] = useState(false);
  const [lastCorrect, setLastCorrect] = useState(false);
  const [completed, setCompleted] = useState(false);

  const currentCard: SceneCard | null =
    selectedScene?.cards[currentIdx] ?? null;

  const handleSubmit = () => {
    if (!currentCard || !inputValue.trim()) return;
    const answer = inputValue.trim();
    const expected = currentCard.label;
    const correct =
      answer === expected ||
      expected.includes(answer) ||
      answer.includes(expected.slice(0, 2));
    setLastCorrect(correct);
    setShowFeedback(true);
    if (correct) setScore(s => s + 1);
  };

  const handleNext = () => {
    setShowFeedback(false);
    setInputValue('');
    if (!selectedScene) return;
    if (currentIdx + 1 >= selectedScene.cards.length) {
      setCompleted(true);
    } else {
      setCurrentIdx(i => i + 1);
    }
  };

  const handleSkip = () => {
    setLastCorrect(false);
    setShowFeedback(true);
  };

  const handleRestart = () => {
    setSelectedScene(null);
    setCurrentIdx(0);
    setInputValue('');
    setScore(0);
    setCompleted(false);
  };

  const handleSelectScene = (scene: Scene) => {
    setSelectedScene(scene);
    setCurrentIdx(0);
    setScore(0);
    setCompleted(false);
    setInputValue('');
  };

  // ---- Scene Selection ----
  if (!selectedScene) {
    return (
      <div className="animate-fade-in">
        <div className="card max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-800 mb-2 flex items-center gap-2">
            🔍 场景指认训练
          </h2>
          <p className="text-gray-500 mb-6">
            选择一个场景，依次说出每个卡片中展示的物品或人物动作。
          </p>
          <div className="grid md:grid-cols-2 gap-4">
            {scenes.map(scene => (
              <button
                key={scene.id}
                onClick={() => handleSelectScene(scene)}
                className="card text-left hover:shadow-lg hover:border-primary-300 transition-all p-5"
              >
                <h3 className="font-semibold text-gray-800 text-lg mb-1">
                  {scene.name}
                </h3>
                <p className="text-sm text-gray-500 line-clamp-2 mb-2">
                  {scene.description.slice(0, 60)}...
                </p>
                <span className="text-xs bg-primary-50 text-primary-600 px-2 py-1 rounded-full">
                  {scene.cards.length} 题 · 物品 {scene.cards.filter(c => !c.isAction).length} + 动作 {scene.cards.filter(c => c.isAction).length}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // ---- Completion ----
  if (completed) {
    const total = selectedScene.cards.length;
    const accuracy = Math.round((score / total) * 100);
    return (
      <div className="animate-slide-up">
        <div className="card max-w-lg mx-auto text-center py-12">
          <div className="text-7xl mb-6">{accuracy >= 80 ? '🎉' : '💪'}</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">场景训练完成！</h2>
          <p className="text-gray-500 mb-6">「{selectedScene.name}」· {total} 题</p>
          <div className="grid grid-cols-3 gap-4 mb-8">
            <div className="bg-green-50 rounded-xl p-4">
              <p className="text-3xl font-bold text-success">{score}</p>
              <p className="text-sm text-gray-500">正确</p>
            </div>
            <div className="bg-red-50 rounded-xl p-4">
              <p className="text-3xl font-bold text-danger">{total - score}</p>
              <p className="text-sm text-gray-500">需复习</p>
            </div>
            <div className="bg-blue-50 rounded-xl p-4">
              <p className="text-3xl font-bold text-primary-500">{accuracy}%</p>
              <p className="text-sm text-gray-500">正确率</p>
            </div>
          </div>
          <div className="flex gap-3 justify-center">
            <button onClick={() => { setCurrentIdx(0); setScore(0); setCompleted(false); setInputValue(''); }} className="btn-secondary">
              🔄 再来一次
            </button>
            <button onClick={handleRestart} className="btn-primary">
              🏠 换场景
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ---- Training ----
  return (
    <div className="animate-fade-in max-w-2xl mx-auto">
      <button onClick={handleRestart} className="text-gray-400 hover:text-gray-600 mb-3 flex items-center gap-1 text-sm">
        ← 返回场景列表
      </button>

      <div className="mb-4">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium text-gray-600">
            🏷️ {selectedScene.name} · {currentIdx + 1}/{selectedScene.cards.length}
          </span>
          <span className={`text-xs px-2 py-1 rounded-full font-medium ${
            currentCard?.isAction
              ? 'bg-purple-100 text-purple-600'
              : 'bg-blue-100 text-blue-600'
          }`}>
            {currentCard?.isAction ? '🎬 动作描述' : '📷 物品命名'}
          </span>
        </div>
        <ProgressBar value={currentIdx} max={selectedScene.cards.length} height="sm" showPercent={false} />
      </div>

      {currentCard && !showFeedback && (
        <>
          {/* Emoji card image */}
          <div className="card flex flex-col items-center mb-6">
            <ItemImage
              name={currentCard.label}
              category="nature"
              size={240}
              className="mx-auto"
            />
            <div className="mt-3 flex items-center gap-3">
              <span className="text-sm text-gray-400">
                {currentCard.isAction ? '图中的人在做什么？' : '图中的物品是什么？'}
              </span>
              <SpeechButton text={currentCard.label} size="sm" />
            </div>
          </div>

          {/* Input */}
          <div className="flex gap-3 mb-4">
            <input
              type="text"
              value={inputValue}
              onChange={e => setInputValue(e.target.value)}
              onKeyDown={e => { if (e.key === 'Enter') handleSubmit(); }}
              placeholder={currentCard.isAction ? '如：在跑步、在做饭' : '输入物品名称...'}
              className="input-primary flex-1"
              autoFocus
            />
            <button onClick={handleSubmit} className="btn-primary" disabled={!inputValue.trim()}>
              确认 ✓
            </button>
          </div>

          {/* Optional hint */}
          {currentCard.itemHint && (
            <p className="text-center text-sm text-amber-600 mb-4">
              💡 {currentCard.itemHint}
            </p>
          )}

          <div className="text-center">
            <button onClick={handleSkip} className="text-sm text-gray-400 hover:text-gray-600">
              不知道，看答案 →
            </button>
          </div>
        </>
      )}

      <FeedbackModal
        correct={lastCorrect}
        itemName={currentCard?.label || ''}
        onNext={handleNext}
        show={showFeedback}
      />
    </div>
  );
}
