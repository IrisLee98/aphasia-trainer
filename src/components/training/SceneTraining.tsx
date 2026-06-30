import { useState } from 'react';
import type { Scene, SceneCard } from '../../types';
import { scenes } from '../../data/scenes';
import { saveRecord, saveSchedule, getScheduleByItem } from '../../utils/storage';
import { getTodayStr, createSchedule } from '../../utils/spaced-repetition';
import ProgressBar from '../ui/ProgressBar';
import FeedbackModal from '../ui/FeedbackModal';
import SpeechButton from '../cues/SpeechButton';

type Phase = 'select' | 'identify' | 'describe' | 'complete';

export default function SceneTraining() {
  const [phase, setPhase] = useState<Phase>('select');
  const [selectedScene, setSelectedScene] = useState<Scene | null>(null);

  // Phase 1: Identify
  const [identifyIdx, setIdentifyIdx] = useState(0);
  const [identifyInput, setIdentifyInput] = useState('');
  const [identifyScore, setIdentifyScore] = useState(0);
  const [identifyResults, setIdentifyResults] = useState<{ card: SceneCard; correct: boolean }[]>([]);
  const [showFeedback, setShowFeedback] = useState(false);
  const [lastCorrect, setLastCorrect] = useState(false);

  // Phase 2: Describe
  const [userDescription, setUserDescription] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [showReference, setShowReference] = useState(false);

  const handleSelectScene = (scene: Scene) => {
    setSelectedScene(scene);
    setPhase('identify');
    setIdentifyIdx(0);
    setIdentifyScore(0);
    setIdentifyResults([]);
    setIdentifyInput('');
  };

  // === Phase 1: Identify handlers ===
  const currentCard: SceneCard | null =
    selectedScene?.cards[identifyIdx] ?? null;

  const handleIdentifySubmit = async () => {
    if (!currentCard || !identifyInput.trim() || !selectedScene) return;
    const answer = identifyInput.trim();
    const expected = currentCard.label;
    const correct =
      answer === expected ||
      expected.includes(answer) ||
      answer.includes(expected.slice(0, 2));
    setLastCorrect(correct);
    setShowFeedback(true);
    if (correct) setIdentifyScore(s => s + 1);
    setIdentifyResults(prev => [...prev, { card: currentCard, correct }]);
    // Save record + schedule
    const sid = `scene:${selectedScene.id}:${currentCard.id}`;
    const existing = await getScheduleByItem(sid);
    const schedule = createSchedule(sid, correct, existing, 'scene');
    await saveSchedule(schedule);
    await saveRecord({
      date: getTodayStr(),
      mode: 'scene',
      correct,
      responseTime: 0,
      cuesUsed: 0,
      sceneId: selectedScene.id,
      cardId: currentCard.id,
    });
  };

  const handleIdentifyNext = () => {
    setShowFeedback(false);
    setIdentifyInput('');
    if (!selectedScene) return;
    if (identifyIdx + 1 >= selectedScene.cards.length) {
      setPhase('describe');
    } else {
      setIdentifyIdx(i => i + 1);
    }
  };

  const handleSkip = () => {
    if (!currentCard) return;
    setLastCorrect(false);
    setShowFeedback(true);
    setIdentifyResults(prev => [...prev, { card: currentCard, correct: false }]);
  };

  // === Phase 2: Describe handlers ===
  const handleDescribeSubmit = () => {
    if (userDescription.trim()) setSubmitted(true);
  };

  // === Restart ===
  const handleRestart = () => {
    setPhase('select');
    setSelectedScene(null);
    setIdentifyIdx(0);
    setIdentifyScore(0);
    setIdentifyResults([]);
    setIdentifyInput('');
    setUserDescription('');
    setSubmitted(false);
    setShowReference(false);
  };

  // ================================================================
  // RENDER: Scene Selection
  // ================================================================
  if (phase === 'select') {
    return (
      <div className="animate-fade-in">
        <div className="card max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-800 mb-2 flex items-center gap-2">
            🖼️ 场景训练
          </h2>
          <p className="text-gray-500 mb-2">
            选择一个场景，先逐个指认场景中的物品和动作，然后用自己的话描述整个场景。
          </p>
          <div className="flex gap-2 mb-6 text-xs text-gray-400">
            <span className="bg-blue-50 text-blue-600 px-2 py-1 rounded">阶段一：物品指认</span>
            <span>→</span>
            <span className="bg-green-50 text-green-600 px-2 py-1 rounded">阶段二：场景描述</span>
          </div>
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

  // ================================================================
  // RENDER: Phase 1 — Item Identification
  // ================================================================
  if (phase === 'identify' && selectedScene) {
    return (
      <div className="animate-fade-in max-w-2xl mx-auto">
        {/* Phase indicator */}
        <div className="flex items-center gap-4 mb-4">
          <button onClick={handleRestart} className="text-gray-400 hover:text-gray-600 text-sm">
            ← 返回列表
          </button>
          <span className="text-xs bg-blue-100 text-blue-700 px-3 py-1 rounded-full font-medium">
            阶段 1/2：物品指认
          </span>
        </div>

        <div className="mb-4">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-gray-600">
              🏷️ {selectedScene.name} · {identifyIdx + 1}/{selectedScene.cards.length}
            </span>
            <span className={`text-xs px-2 py-1 rounded-full font-medium ${
              currentCard?.isAction
                ? 'bg-purple-100 text-purple-600'
                : 'bg-blue-100 text-blue-600'
            }`}>
              {currentCard?.isAction ? '🎬 动作描述' : '📷 物品命名'}
            </span>
          </div>
          <ProgressBar value={identifyIdx} max={selectedScene.cards.length} height="sm" showPercent={false} />
        </div>

        {currentCard && !showFeedback && (
          <>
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

            <div className="flex gap-3 mb-4">
              <input
                type="text"
                value={identifyInput}
                onChange={e => setIdentifyInput(e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter') handleIdentifySubmit(); }}
                placeholder={currentCard.isAction ? '如：在跑步、在做饭' : '输入物品名称...'}
                className="input-primary flex-1"
                autoFocus
              />
              <button onClick={handleIdentifySubmit} className="btn-primary" disabled={!identifyInput.trim()}>
                确认 ✓
              </button>
            </div>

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
          onNext={handleIdentifyNext}
          show={showFeedback}
        />
      </div>
    );
  }

  // ================================================================
  // RENDER: Phase 2 — Scene Description
  // ================================================================
  if (phase === 'describe' && selectedScene) {
    return (
      <div className="animate-fade-in max-w-3xl mx-auto">
        {/* Phase indicator */}
        <div className="flex items-center gap-4 mb-4">
          <button onClick={() => setPhase('identify')} className="text-gray-400 hover:text-gray-600 text-sm">
            ← 返回指认
          </button>
          <span className="text-xs bg-green-100 text-green-700 px-3 py-1 rounded-full font-medium">
            阶段 2/2：场景描述
          </span>
        </div>

        {/* Scene cards grid — all visible */}
        <div className="card mb-6">
          <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
            🖼️ 「{selectedScene.name}」场景卡片
            <SpeechButton text={selectedScene.name} size="sm" />
          </h3>
          <p className="text-sm text-gray-400 mb-4">
            刚才你指认了以下物品和动作。现在请用完整的句子描述这个场景。
          </p>
          <div className="grid grid-cols-3 md:grid-cols-4 gap-3">
            {selectedScene.cards.map(card => (
              <div key={card.id} className="text-center">
                <ItemImage
                  name={card.label}
                  category="nature"
                  size={120}
                  className="mx-auto"
                />
                <p className="text-xs text-gray-400 mt-1 truncate">{card.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Description area */}
        <div className="card mb-6">
          <h3 className="font-semibold text-gray-800 mb-3">
            {submitted ? '📋 你的描述' : '✍️ 请描述你在这个场景中看到了什么'}
          </h3>

          {!submitted ? (
            <>
              <p className="text-sm text-gray-400 mb-3">
                提示：你在哪里？看到了什么物品？有什么人？他们在做什么事情？
              </p>
              <textarea
                value={userDescription}
                onChange={e => setUserDescription(e.target.value)}
                placeholder="我看到..."
                className="input-primary min-h-[120px] resize-y"
                rows={5}
              />
              <button
                onClick={handleDescribeSubmit}
                className="btn-primary mt-4 w-full"
                disabled={!userDescription.trim()}
              >
                提交描述 ✓
              </button>
            </>
          ) : (
            <>
              <div className="bg-blue-50 rounded-xl p-4 mb-4">
                <p className="text-gray-700 whitespace-pre-wrap">{userDescription}</p>
              </div>

              {!showReference ? (
                <button
                  onClick={() => setShowReference(true)}
                  className="btn-secondary w-full"
                >
                  📖 查看参考描述
                </button>
              ) : (
                <div className="bg-green-50 rounded-xl p-4 mt-4 animate-slide-up">
                  <h4 className="font-semibold text-green-800 mb-2">📖 参考描述：</h4>
                  <p className="text-green-700 whitespace-pre-wrap">{selectedScene.description}</p>
                </div>
              )}

              <div className="mt-6 p-4 bg-amber-50 rounded-xl">
                <p className="text-amber-700 text-sm">
                  <strong>💡 自我评估：</strong>你的描述是否包含了物品名称和人物动作？
                  试着对照参考描述，看看遗漏了哪些细节。
                </p>
              </div>

              <button onClick={handleRestart} className="btn-primary w-full">
                ✅ 完成训练，返回列表
              </button>
            </>
          )}
        </div>
      </div>
    );
  }

  // ================================================================
  // RENDER: Fallback (shouldn't reach here)
  // ================================================================
  return null;
}
