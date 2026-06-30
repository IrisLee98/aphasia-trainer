import { useState } from 'react';
import { useReview } from '../../hooks/useReview';
import ItemCard from '../ui/ItemCard';
import FeedbackModal from '../ui/FeedbackModal';
import ProgressBar from '../ui/ProgressBar';
import SpeechButton from '../cues/SpeechButton';
import PhonemicCue from '../cues/PhonemicCue';
import SemanticCue from '../cues/SemanticCue';
import { CATEGORY_LABELS } from '../../types';

export default function ReviewSession() {
  const review = useReview();
  const [showFeedback, setShowFeedback] = useState(false);
  const [lastCorrect, setLastCorrect] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [phonemicUsed, setPhonemicUsed] = useState(false);
  const [semanticUsed, setSemanticUsed] = useState(false);

  const handleSubmit = () => {
    const answer = inputValue.trim();
    if (!answer || !review.currentItem) return;

    const correct =
      answer === review.currentItem.name ||
      answer === review.currentItem.name + '儿' ||
      review.currentItem.name.includes(answer);

    setLastCorrect(correct);
    setShowFeedback(true);
  };

  const handleNext = async () => {
    setShowFeedback(false);
    await review.submitAnswer(lastCorrect);
    setInputValue('');
    setPhonemicUsed(false);
    setSemanticUsed(false);
  };

  if (review.loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="animate-pulse text-center">
          <div className="text-6xl mb-4">📚</div>
          <p className="text-gray-500">加载复习内容...</p>
        </div>
      </div>
    );
  }

  if (review.queueLength === 0) {
    return (
      <div className="animate-fade-in">
        <div className="card max-w-lg mx-auto text-center py-12">
          <div className="text-7xl mb-6">📚</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">还没有复习内容</h2>
          <p className="text-gray-500 mb-4">
            完成一些训练后，这里会根据艾宾浩斯记忆曲线自动安排复习计划。
          </p>
          <div className="bg-blue-50 rounded-xl p-4 mb-6 text-left text-sm text-blue-700 space-y-1">
            <p>📌 <strong>复习机制说明：</strong></p>
            <p>• 训练中答错的项目：1天后复习</p>
            <p>• 训练中答对的项目：7天后复习</p>
            <p>• 连续答对3次 → 间隔逐渐延长（7→14→30→60→120天）</p>
          </div>
          <a href="#/training" className="btn-primary inline-block">
            去训练中心 →
          </a>
        </div>
      </div>
    );
  }

  if (review.isComplete) {
    const accuracy = review.queueLength > 0
      ? Math.round((review.correctCount / review.queueLength) * 100)
      : 0;

    return (
      <div className="animate-slide-up">
        <div className="card max-w-lg mx-auto text-center py-12">
          <div className="text-7xl mb-6">
            {accuracy >= 80 ? '🎉' : accuracy >= 50 ? '👍' : '💪'}
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-4">复习完成！</h2>
          <div className="grid grid-cols-3 gap-4 mb-8">
            <div className="bg-green-50 rounded-xl p-4">
              <p className="text-3xl font-bold text-success">{review.correctCount}</p>
              <p className="text-sm text-gray-500">正确</p>
            </div>
            <div className="bg-red-50 rounded-xl p-4">
              <p className="text-3xl font-bold text-danger">{review.wrongCount}</p>
              <p className="text-sm text-gray-500">需再复习</p>
            </div>
            <div className="bg-blue-50 rounded-xl p-4">
              <p className="text-3xl font-bold text-primary-500">{accuracy}%</p>
              <p className="text-sm text-gray-500">正确率</p>
            </div>
          </div>
          <p className="text-sm text-gray-400">
            错误的项目会在明天再次出现，帮助你加强记忆。
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-fade-in max-w-2xl mx-auto">
      <div className="mb-4">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm text-gray-500">
            复习进度: {review.currentIndex + 1} / {review.queueLength}
          </span>
          {review.currentSchedule && (
            <span className={`text-xs px-2 py-1 rounded-full font-medium ${
              review.currentSchedule.status === 'learning'
                ? 'bg-orange-100 text-orange-600'
                : review.currentSchedule.status === 'reviewing'
                ? 'bg-blue-100 text-blue-600'
                : 'bg-green-100 text-green-600'
            }`}>
              {review.currentSchedule.status === 'learning' ? '🆕 学习中' :
               review.currentSchedule.status === 'reviewing' ? '🔄 复习中' : '✅ 已掌握'}
            </span>
          )}
        </div>
        <ProgressBar value={review.currentIndex} max={review.queueLength} />
      </div>

      {review.currentItem && (
        <>
          <div className="flex justify-center mb-4">
            <ItemCard item={review.currentItem} size="lg" highlighted={true} />
          </div>

          <div className="flex justify-center mb-4">
            <SpeechButton text={review.currentItem.name} />
          </div>

          <div className="flex flex-wrap justify-center gap-3 mb-6">
            <SemanticCue
              cue={review.currentItem.cues.semantic}
              onUse={() => { setSemanticUsed(true); review.useCue(); }}
              used={semanticUsed}
            />
            <PhonemicCue
              cue={review.currentItem.cues.phonemic}
              onUse={() => { setPhonemicUsed(true); review.useCue(); }}
              used={phonemicUsed}
            />
          </div>

          <div className="flex gap-3">
            <input
              type="text"
              value={inputValue}
              onChange={e => setInputValue(e.target.value)}
              onKeyDown={e => { if (e.key === 'Enter') handleSubmit(); }}
              placeholder="请输入物品名称..."
              className="input-primary flex-1"
              autoFocus
            />
            <button onClick={handleSubmit} className="btn-primary" disabled={!inputValue.trim()}>
              确认 ✓
            </button>
          </div>

          <div className="text-center mt-4">
            <button
              onClick={() => { review.submitAnswer(false); setInputValue(''); setPhonemicUsed(false); setSemanticUsed(false); }}
              className="text-sm text-gray-400 hover:text-gray-600"
            >
              不记得了，看一下答案 →
            </button>
          </div>
        </>
      )}

      <FeedbackModal
        correct={lastCorrect}
        itemName={review.currentItem?.name || ''}
        onNext={handleNext}
        show={showFeedback}
      />
    </div>
  );
}
