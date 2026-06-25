import { useState } from 'react';
import type { Scene } from '../../types';
import { scenes } from '../../data/scenes';
import ItemImage from '../ui/ItemImage';
import SpeechButton from '../cues/SpeechButton';

export default function SceneDescribe() {
  const [selectedScene, setSelectedScene] = useState<Scene | null>(null);
  const [userDescription, setUserDescription] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [showAnswer, setShowAnswer] = useState(false);

  const handleSubmit = () => {
    if (userDescription.trim()) setSubmitted(true);
  };

  const handleReset = () => {
    setSelectedScene(null);
    setUserDescription('');
    setSubmitted(false);
    setShowAnswer(false);
  };

  if (!selectedScene) {
    return (
      <div className="animate-fade-in">
        <div className="card max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-800 mb-2 flex items-center gap-2">
            📝 场景描述训练
          </h2>
          <p className="text-gray-500 mb-6">
            选择一个场景，观察下面展示的所有卡片，然后用完整的句子描述这个场景中有什么、人们在做什么。
          </p>

          <div className="grid gap-4">
            {scenes.map(scene => (
              <button
                key={scene.id}
                onClick={() => setSelectedScene(scene)}
                className="card text-left hover:shadow-lg hover:border-primary-300 transition-all p-5 flex gap-4"
              >
                <div className="text-3xl flex-shrink-0">
                  {scene.category === 'kitchen' ? '🍳' :
                   scene.category === 'nature' ? '🌳' :
                   scene.category === 'supermarket' ? '🛒' :
                   scene.category === 'bodypart' ? '🏥' :
                   scene.category === 'furniture' ? '🛋️' : '📍'}
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800 text-lg">{scene.name}</h3>
                  <p className="text-sm text-gray-500">{scene.description.slice(0, 80)}...</p>
                  <p className="text-xs text-gray-400 mt-1">{scene.cards.length} 个参考卡片</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-fade-in max-w-3xl mx-auto">
      <button onClick={handleReset} className="text-gray-400 hover:text-gray-600 mb-4 flex items-center gap-1">
        ← 返回场景列表
      </button>

      {/* Scene cards grid - all visible */}
      <div className="card mb-6">
        <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
          🖼️ 「{selectedScene.name}」场景卡片
          <SpeechButton text={selectedScene.name} size="sm" />
        </h3>
        <p className="text-sm text-gray-400 mb-4">
          以下图片展示了这个场景中的各种物品和人物活动。请观察并描述。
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
              onClick={handleSubmit}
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

            {!showAnswer ? (
              <button
                onClick={() => setShowAnswer(true)}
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

            <div className="flex gap-3 mt-4">
              <button onClick={handleReset} className="btn-secondary flex-1">
                🔄 换一个场景
              </button>
              <button
                onClick={() => { setSubmitted(false); setShowAnswer(false); }}
                className="btn-primary flex-1"
              >
                重新描述
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
