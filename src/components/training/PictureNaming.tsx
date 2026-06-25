import { useState, useMemo } from 'react';
import type { Item, Category } from '../../types';
import { useTraining } from '../../hooks/useTraining';
import { useApp } from '../../context/AppContext';
import { items as allItems, getItemsByCategory, CATEGORY_LABELS } from '../../data/items';
import ItemCard from '../ui/ItemCard';
import FeedbackModal from '../ui/FeedbackModal';
import ProgressBar from '../ui/ProgressBar';
import SpeechButton from '../cues/SpeechButton';
import PhonemicCue from '../cues/PhonemicCue';
import SemanticCue from '../cues/SemanticCue';

export default function PictureNaming() {
  const { settings } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<Category | 'all'>('all');
  const [started, setStarted] = useState(false);
  const [showFeedback, setShowFeedback] = useState(false);
  const [lastCorrect, setLastCorrect] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [phonemicUsed, setPhonemicUsed] = useState(false);
  const [semanticUsed, setSemanticUsed] = useState(false);

  const filteredItems = useMemo(() => {
    let pool = selectedCategory === 'all' ? allItems : getItemsByCategory(selectedCategory);
    if (settings.difficulty > 0) {
      pool = pool.filter(i => i.difficulty === settings.difficulty);
    }
    // Shuffle and limit
    const shuffled = [...pool].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, settings.itemsPerSession);
  }, [selectedCategory, settings.difficulty, settings.itemsPerSession]);

  const training = useTraining('picture-naming', filteredItems);

  const handleSubmit = () => {
    const answer = inputValue.trim();
    if (!answer || !training.currentItem) return;

    // Simple matching: exact match or contains
    const correct =
      answer === training.currentItem.name ||
      answer === training.currentItem.name + '儿' ||
      training.currentItem.name.includes(answer);

    setLastCorrect(correct);
    setShowFeedback(true);
  };

  const handleNext = async () => {
    setShowFeedback(false);
    await training.submitAnswer(lastCorrect);
    setInputValue('');
    setPhonemicUsed(false);
    setSemanticUsed(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleSubmit();
  };

  const handleCueUsed = () => {
    const totalCues = (phonemicUsed ? 1 : 0) + (semanticUsed ? 1 : 0);
    if (training.cuesUsed < totalCues) training.useCue();
  };

  // Completion screen
  if (training.isComplete) {
    return (
      <div className="animate-slide-up">
        <div className="card max-w-lg mx-auto text-center py-12">
          <div className="text-7xl mb-6">🎉</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-4">训练完成！</h2>
          <div className="grid grid-cols-3 gap-4 mb-8">
            <div className="bg-green-50 rounded-xl p-4">
              <p className="text-3xl font-bold text-success">{training.correctCount}</p>
              <p className="text-sm text-gray-500">正确</p>
            </div>
            <div className="bg-red-50 rounded-xl p-4">
              <p className="text-3xl font-bold text-danger">{training.wrongCount}</p>
              <p className="text-sm text-gray-500">需复习</p>
            </div>
            <div className="bg-blue-50 rounded-xl p-4">
              <p className="text-3xl font-bold text-primary-500">{training.accuracy}%</p>
              <p className="text-sm text-gray-500">正确率</p>
            </div>
          </div>
          <div className="flex gap-3 justify-center">
            <button onClick={training.restart} className="btn-secondary">
              🔄 再来一次
            </button>
            <button onClick={() => { training.restart(); setStarted(false); }} className="btn-primary">
              🏠 返回选择
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Selection screen
  if (!started) {
    return (
      <div className="animate-fade-in">
        <div className="card max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-800 mb-2 flex items-center gap-2">
            🖼️ 图片命名训练
          </h2>
          <p className="text-gray-500 mb-6">
            看到图片后，说出或输入物品的名称。你可以使用提示按钮来获得帮助。
          </p>

          <div className="mb-6">
            <h3 className="font-semibold text-gray-700 mb-3">选择分类：</h3>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setSelectedCategory('all')}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all
                  ${selectedCategory === 'all'
                    ? 'bg-primary-500 text-white shadow-md'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
              >
                全部
              </button>
              {(Object.entries(CATEGORY_LABELS) as [Category, string][]).map(([key, label]) => (
                <button
                  key={key}
                  onClick={() => setSelectedCategory(key)}
                  className={`px-4 py-2 rounded-xl text-sm font-medium transition-all
                    ${selectedCategory === key
                      ? 'bg-primary-500 text-white shadow-md'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex justify-between items-center">
            <p className="text-sm text-gray-400">
              共 {filteredItems.length} 个物品
            </p>
            <button onClick={() => setStarted(true)} className="btn-primary">
              开始训练 ▶
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Training screen
  return (
    <div className="animate-fade-in max-w-2xl mx-auto">
      {/* Progress */}
      <div className="mb-4">
        <ProgressBar
          value={training.currentIndex}
          max={training.totalItems}
          label={`进度: ${training.currentIndex + 1} / ${training.totalItems}`}
        />
      </div>

      {/* Image display */}
      {training.currentItem && (
        <>
          <div className="flex justify-center mb-4">
            <ItemCard
              item={training.currentItem}
              size="lg"
              highlighted={true}
            />
          </div>

          {/* Speech button */}
          <div className="flex justify-center mb-4">
            <SpeechButton text={training.currentItem.name} />
          </div>

          {/* Cue system */}
          <div className="flex flex-wrap justify-center gap-3 mb-6">
            <SemanticCue
              cue={training.currentItem.cues.semantic}
              onUse={() => { setSemanticUsed(true); handleCueUsed(); }}
              used={semanticUsed}
            />
            <PhonemicCue
              cue={training.currentItem.cues.phonemic}
              onUse={() => { setPhonemicUsed(true); handleCueUsed(); }}
              used={phonemicUsed}
            />
          </div>

          {/* Input area */}
          <div className="flex gap-3">
            <input
              type="text"
              value={inputValue}
              onChange={e => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="请输入物品名称..."
              className="input-primary flex-1"
              autoFocus
            />
            <button
              onClick={handleSubmit}
              className="btn-primary"
              disabled={!inputValue.trim()}
            >
              确认 ✓
            </button>
          </div>

          {/* Skip button */}
          <div className="text-center mt-4">
            <button
              onClick={() => { training.submitAnswer(false); setInputValue(''); setPhonemicUsed(false); setSemanticUsed(false); }}
              className="text-sm text-gray-400 hover:text-gray-600"
            >
              不知道，跳过 →
            </button>
          </div>
        </>
      )}

      {/* Feedback modal */}
      <FeedbackModal
        correct={lastCorrect}
        itemName={training.currentItem?.name || ''}
        onNext={handleNext}
        show={showFeedback}
      />
    </div>
  );
}
