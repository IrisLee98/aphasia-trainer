import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { useStats } from '../../hooks/useStats';
import { getTodayStr } from '../../utils/spaced-repetition';

export default function Dashboard() {
  const { reviewStats, settings } = useApp();
  const { todayStats } = useStats();

  const trainingModes = [
    {
      path: '/training/picture-naming',
      title: '图片命名',
      icon: '🖼️',
      desc: '看图片说出物品名称',
      color: 'from-blue-500 to-blue-600',
    },
    {
      path: '/training/word-match',
      title: '图文匹配',
      icon: '🔤',
      desc: '根据词语选择图片',
      color: 'from-purple-500 to-purple-600',
    },
    {
      path: '/training/category-sort',
      title: '分类排序',
      icon: '📦',
      desc: '将物品分到正确的类别',
      color: 'from-green-500 to-green-600',
    },
    {
      path: '/training/scene-identify',
      title: '场景指认',
      icon: '🔍',
      desc: '在场景中找出物品',
      color: 'from-orange-500 to-orange-600',
    },
    {
      path: '/training/scene-describe',
      title: '场景描述',
      icon: '📝',
      desc: '描述你看到的场景',
      color: 'from-pink-500 to-pink-600',
    },
    {
      path: '/training/dialog',
      title: '对话训练',
      icon: '💬',
      desc: '场景对话练习',
      color: 'from-teal-500 to-teal-600',
    },
    {
      path: '/training/sentence-order',
      title: '语序排列',
      icon: '📝',
      desc: '排列乱序词语成句',
      color: 'from-cyan-500 to-cyan-600',
    },
    {
      path: '/training/sentence-expand',
      title: '句子扩展',
      icon: '✍️',
      desc: '简单句变复杂句',
      color: 'from-rose-500 to-rose-600',
    },
    {
      path: '/training/math',
      title: '数学计算',
      icon: '🔢',
      desc: '算式+应用题',
      color: 'from-amber-500 to-amber-600',
    },
  ];

  return (
    <div className="animate-fade-in space-y-6">
      {/* Welcome */}
      <div className="card bg-gradient-to-r from-primary-500 to-purple-600 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold mb-1">
              {new Date().getHours() < 12 ? '早上好！' :
               new Date().getHours() < 18 ? '下午好！' : '晚上好！'}
            </h2>
            <p className="text-white/80">
              今天是 {getTodayStr()} · 坚持训练，每天进步一点点 💪
            </p>
          </div>
          <div className="text-6xl">🧠</div>
        </div>
      </div>

      {/* Stats overview */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div className="card text-center py-4">
          <p className="text-2xl font-bold text-primary-500">
            {todayStats?.totalItems || 0}
          </p>
          <p className="text-xs text-gray-500">今日训练</p>
        </div>
        <div className="card text-center py-4">
          <p className="text-2xl font-bold text-success">
            {todayStats ? `${todayStats.accuracy}%` : '-'}
          </p>
          <p className="text-xs text-gray-500">正确率</p>
        </div>
        <div className="card text-center py-4">
          <p className="text-2xl font-bold text-warning">
            {reviewStats.dueToday}
          </p>
          <p className="text-xs text-gray-500">待复习</p>
        </div>
        <div className="card text-center py-4">
          <p className="text-2xl font-bold text-green-600">
            {reviewStats.mastered}
          </p>
          <p className="text-xs text-gray-500">已掌握</p>
        </div>
      </div>

      {/* Review callout */}
      {reviewStats.dueToday > 0 && (
        <Link to="/review" className="block">
          <div className="card bg-amber-50 border-amber-200 hover:shadow-lg transition-all cursor-pointer">
            <div className="flex items-center gap-4">
              <span className="text-4xl">🔔</span>
              <div className="flex-1">
                <h3 className="font-bold text-amber-800">有 {reviewStats.dueToday} 个词汇需要复习</h3>
                <p className="text-sm text-amber-600">
                  根据记忆曲线，今天是最佳复习时间。点击开始复习 →
                </p>
              </div>
            </div>
          </div>
        </Link>
      )}

      {/* Training modes grid */}
      <div>
        <h2 className="text-xl font-bold text-gray-800 mb-4">🎯 开始训练</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {trainingModes.map(mode => (
            <Link key={mode.path} to={mode.path}>
              <div className="card hover:shadow-xl hover:scale-[1.02] transition-all duration-200 cursor-pointer h-full">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${mode.color} flex items-center justify-center text-2xl mb-3`}>
                  {mode.icon}
                </div>
                <h3 className="font-semibold text-gray-800 mb-1">{mode.title}</h3>
                <p className="text-sm text-gray-500">{mode.desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
