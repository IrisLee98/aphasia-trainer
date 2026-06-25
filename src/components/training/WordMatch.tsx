import { useState, useMemo } from 'react';
import type { Item, Category } from '../../types';
import { useTraining } from '../../hooks/useTraining';
import { useApp } from '../../context/AppContext';
import { items as allItems, getItemsByCategory, CATEGORY_LABELS } from '../../data/items';
import ItemCard from '../ui/ItemCard';
import FeedbackModal from '../ui/FeedbackModal';
import ProgressBar from '../ui/ProgressBar';

function getRandomOptions(correct: Item, pool: Item[], count: number): Item[] {
  const others = pool.filter(i => i.id !== correct.id);
  const shuffled = [...others].sort(() => Math.random() - 0.5);
  const options = [correct, ...shuffled.slice(0, count - 1)];
  return options.sort(() => Math.random() - 0.5);
}

export default function WordMatch() {
  const { settings } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<Category | 'all'>('all');
  const [started, setStarted] = useState(false);
  const [showFeedback, setShowFeedback] = useState(false);
  const [lastCorrect, setLastCorrect] = useState(false);

  const filteredItems = useMemo(() => {
    let pool = selectedCategory === 'all' ? allItems : getItemsByCategory(selectedCategory);
    if (settings.difficulty > 0) pool = pool.filter(i => i.difficulty === settings.difficulty);
    const shuffled = [...pool].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, settings.itemsPerSession);
  }, [selectedCategory, settings.difficulty, settings.itemsPerSession]);

  const training = useTraining('word-match', filteredItems);

  const options = useMemo(() => {
    if (!training.currentItem) return [];
    const pool = selectedCategory === 'all' ? allItems : getItemsByCategory(selectedCategory as Category);
    return getRandomOptions(training.currentItem, pool, 4);
  }, [training.currentItem, selectedCategory]);

  const handleSelect = async (item: Item) => {
    const correct = item.id === training.currentItem?.id;
    setLastCorrect(correct);
    setShowFeedback(true);
  };

  const handleNext = async () => {
    setShowFeedback(false);
    await training.submitAnswer(lastCorrect);
  };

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
            <button onClick={training.restart} className="btn-secondary">🔄 再来一次</button>
            <button onClick={() => { training.restart(); setStarted(false); }} className="btn-primary">🏠 返回选择</button>
          </div>
        </div>
      </div>
    );
  }

  if (!started) {
    return (
      <div className="animate-fade-in">
        <div className="card max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-800 mb-2 flex items-center gap-2">
            🔤 图文匹配训练
          </h2>
          <p className="text-gray-500 mb-6">
            看到词语后，从四个图片中选择正确的一个。
          </p>
          <div className="mb-6">
            <h3 className="font-semibold text-gray-700 mb-3">选择分类：</h3>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setSelectedCategory('all')}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${selectedCategory === 'all' ? 'bg-primary-500 text-white shadow-md' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
              >全部</button>
              {(Object.entries(CATEGORY_LABELS) as [Category, string][]).map(([key, label]) => (
                <button key={key} onClick={() => setSelectedCategory(key)}
                  className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${selectedCategory === key ? 'bg-primary-500 text-white shadow-md' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                >{label}</button>
              ))}
            </div>
          </div>
          <div className="flex justify-between items-center">
            <p className="text-sm text-gray-400">共 {filteredItems.length} 题</p>
            <button onClick={() => setStarted(true)} className="btn-primary">开始训练 ▶</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-fade-in max-w-3xl mx-auto">
      <div className="mb-4">
        <ProgressBar value={training.currentIndex} max={training.totalItems}
          label={`进度: ${training.currentIndex + 1} / ${training.totalItems}`} />
      </div>

      {training.currentItem && (
        <>
          <div className="card text-center mb-6">
            <p className="text-4xl font-bold text-primary-700 py-8">
              {training.currentItem.name}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 max-w-lg mx-auto">
            {options.map(item => (
              <ItemCard
                key={item.id}
                item={item}
                size="md"
                onClick={() => handleSelect(item)}
              />
            ))}
          </div>
        </>
      )}

      <FeedbackModal
        correct={lastCorrect}
        itemName={training.currentItem?.name || ''}
        onNext={handleNext}
        show={showFeedback}
      />
    </div>
  );
}
