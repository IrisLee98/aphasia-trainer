import { useEffect } from 'react';
import { speak } from '../../utils/speech';
import { useApp } from '../../context/AppContext';

interface FeedbackModalProps {
  correct: boolean;
  itemName: string;
  onNext: () => void;
  show: boolean;
}

export default function FeedbackModal({ correct, itemName, onNext, show }: FeedbackModalProps) {
  const { settings } = useApp();

  useEffect(() => {
    if (!show) return;
    if (settings.ttsEnabled) {
      if (correct) {
        speak(`正确！这是${itemName}`, { rate: settings.ttsRate });
      } else {
        speak(`这是${itemName}`, { rate: settings.ttsRate });
      }
    }
  }, [show, correct, itemName, settings.ttsEnabled, settings.ttsRate]);

  if (!show) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 animate-fade-in">
      <div className={`rounded-3xl p-8 max-w-sm w-full text-center shadow-2xl animate-bounce-in
        ${correct ? 'bg-white' : 'bg-white border-2 border-danger'}`}>
        <div className="text-6xl mb-4">
          {correct ? '🎉' : '💪'}
        </div>
        <h2 className={`text-2xl font-bold mb-2 ${correct ? 'text-success' : 'text-danger'}`}>
          {correct ? '回答正确！' : '继续加油！'}
        </h2>
        <p className="text-lg text-gray-700 mb-1">
          {correct ? `这是「${itemName}」` : `正确答案是「${itemName}」`}
        </p>
        <p className="text-sm text-gray-400 mb-6">
          {correct ? '太棒了！你做得很好！' : '没关系，多练习就会记住的。'}
        </p>
        <button
          onClick={onNext}
          className={`btn-primary w-full text-lg ${correct ? '' : 'bg-primary-500 hover:bg-primary-600'}`}
          autoFocus
        >
          {correct ? '继续下一题 ▶' : '我记住了，下一题 ▶'}
        </button>
      </div>
    </div>
  );
}
