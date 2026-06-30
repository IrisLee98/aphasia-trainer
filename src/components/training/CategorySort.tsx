import { useState, useMemo, useCallback } from 'react';
import type { Item, Category } from '../../types';
import { items as allItems, CATEGORY_LABELS } from '../../data/items';
import { saveRecord, saveSchedule, getScheduleByItem } from '../../utils/storage';
import { getTodayStr, createSchedule } from '../../utils/spaced-repetition';
import ItemImage from '../ui/ItemImage';
import ProgressBar from '../ui/ProgressBar';
import SpeechButton from '../cues/SpeechButton';

// All 12 categories for sorting
const SORT_CATEGORIES: Category[] = [
  'fruit', 'vegetable', 'animal', 'transport', 'furniture', 'appliance',
  'clothing', 'bodypart', 'nature', 'food', 'toys', 'household',
];

export default function CategorySort() {
  const [started, setStarted] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const [feedback, setFeedback] = useState<{ item: Item; correct: boolean; picked?: Category } | null>(null);

  const items = useMemo(() => {
    // Pick items from ALL categories to ensure good coverage
    const pool = allItems.filter(i => SORT_CATEGORIES.includes(i.category as Category));
    const shuffled = [...pool].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, 20);
  }, []);

  const currentItem = items[currentIndex] || null;

  // Show 4 options: 1 correct + 3 random other categories
  const categoryOptions = useMemo(() => {
    if (!currentItem) return [] as Category[];
    const correct = currentItem.category;
    const others = SORT_CATEGORIES.filter(c => c !== correct);
    const shuffled = [...others].sort(() => Math.random() - 0.5).slice(0, 3);
    const opts = [correct, ...shuffled];
    return opts.sort(() => Math.random() - 0.5);
  }, [currentItem]);

  const handleCategorize = useCallback(async (category: Category) => {
    if (!currentItem) return;
    const correct = currentItem.category === category;
    setFeedback({ item: currentItem, correct, picked: category });
    setScore(prev => prev + (correct ? 1 : 0));
    // Save record + update review schedule
    const existing = await getScheduleByItem(currentItem.id);
    const schedule = createSchedule(currentItem.id, correct, existing, 'item');
    await saveSchedule(schedule);
    await saveRecord({
      date: getTodayStr(),
      mode: 'category-sort',
      itemId: currentItem.id,
      correct,
      responseTime: 0,
      cuesUsed: 0,
      pickedCategory: category,
    });
  }, [currentItem]);

  const handleNext = () => {
    setFeedback(null);
    if (currentIndex + 1 >= items.length) {
      setIsComplete(true);
    } else {
      setCurrentIndex(prev => prev + 1);
    }
  };

  if (isComplete) {
    const accuracy = Math.round((score / items.length) * 100);
    return (
      <div className="animate-slide-up">
        <div className="card max-w-lg mx-auto text-center py-12">
          <div className="text-7xl mb-6">{accuracy >= 80 ? '🎉' : '💪'}</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-4">分类训练完成！</h2>
          <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="bg-green-50 rounded-xl p-4">
              <p className="text-3xl font-bold text-success">{score}</p>
              <p className="text-sm text-gray-500">正确</p>
            </div>
            <div className="bg-blue-50 rounded-xl p-4">
              <p className="text-3xl font-bold text-primary-500">{accuracy}%</p>
              <p className="text-sm text-gray-500">正确率</p>
            </div>
          </div>
          <button onClick={() => { setStarted(false); setCurrentIndex(0); setScore(0); setIsComplete(false); }} className="btn-primary">
            🏠 返回重来
          </button>
        </div>
      </div>
    );
  }

  if (!started) {
    return (
      <div className="animate-fade-in">
        <div className="card max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-800 mb-2 flex items-center gap-2">
            📦 分类排序训练
          </h2>
          <p className="text-gray-500 mb-6">
            看到物品图片后，从下方选择一个正确的分类。训练你对物品类别的认知。
          </p>
          <button onClick={() => setStarted(true)} className="btn-primary">
            开始训练 ▶
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-fade-in max-w-3xl mx-auto">
      <div className="mb-4">
        <ProgressBar value={currentIndex} max={items.length}
          label={`进度: ${currentIndex + 1} / ${items.length}`} />
      </div>

      {currentItem && !feedback && (
        <>
          {/* Item display */}
          <div className="card text-center mb-6">
            <ItemImage
              name={currentItem.name}
              category={currentItem.category}
              size={240}
              className="mx-auto"
              imageFiles={currentItem.imageFiles}
            />
            <div className="mt-3 flex items-center justify-center gap-3">
              <p className="text-gray-500 text-sm">这个物品属于哪个分类？</p>
              <SpeechButton text={currentItem.name} size="sm" />
            </div>
          </div>

          {/* Category selection: 4 options (1 correct + 3 distractors) */}
          <div className="grid grid-cols-2 gap-3">
            {categoryOptions.map(cat => (
              <button
                key={cat}
                onClick={() => handleCategorize(cat)}
                className="btn-secondary py-4 text-base font-medium hover:border-primary-400 hover:bg-primary-50 transition-all"
              >
                {CATEGORY_LABELS[cat]}
              </button>
            ))}
          </div>

          {/* Skip button */}
          <div className="text-center mt-6">
            <button
              onClick={() => {
                setFeedback({ item: currentItem, correct: false, picked: undefined });
              }}
              className="text-sm text-gray-400 hover:text-gray-600"
            >
              不知道，跳过 →
            </button>
          </div>
        </>
      )}

      {/* Feedback */}
      {feedback && (
        <div className={`card text-center py-8 animate-bounce-in border-2 ${
          feedback.correct ? 'border-success bg-green-50' : 'border-danger bg-red-50'
        }`}>
          <div className="text-5xl mb-4">{feedback.correct ? '✅' : '❌'}</div>
          <p className="text-xl font-bold mb-2">
            {feedback.correct ? '正确！' : '不对哦～'}
          </p>
          <p className="text-gray-700 text-lg mb-1">
            「{feedback.item.name}」属于
            <span className="font-bold text-primary-600"> {CATEGORY_LABELS[feedback.item.category]}</span>
          </p>
          {!feedback.correct && feedback.picked && (
            <p className="text-sm text-gray-500">
              你选择了「{CATEGORY_LABELS[feedback.picked]}」，记住正确答案哦～
            </p>
          )}
          <button onClick={handleNext} className="btn-primary mt-4">
            下一题 ▶
          </button>
        </div>
      )}
    </div>
  );
}
