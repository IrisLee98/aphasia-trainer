import { Routes, Route, Link } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Dashboard from './components/home/Dashboard';
import PictureNaming from './components/training/PictureNaming';
import WordMatch from './components/training/WordMatch';
import CategorySort from './components/training/CategorySort';
import SceneIdentify from './components/training/SceneIdentify';
import SceneDescribe from './components/training/SceneDescribe';
import DialogTraining from './components/training/DialogTraining';
import SentenceOrder from './components/training/SentenceOrder';
import SentenceExpand from './components/training/SentenceExpand';
import MathTraining from './components/training/MathTraining';
import ReviewSession from './components/review/ReviewSession';
import ProgressChart from './components/stats/ProgressChart';
import DailyReport from './components/stats/DailyReport';
import SettingsPage from './components/stats/SettingsPage';

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Dashboard />} />

        {/* Training modes */}
        <Route path="/training" element={<TrainingMenu />} />
        <Route path="/training/picture-naming" element={<PictureNaming />} />
        <Route path="/training/word-match" element={<WordMatch />} />
        <Route path="/training/category-sort" element={<CategorySort />} />
        <Route path="/training/scene-identify" element={<SceneIdentify />} />
        <Route path="/training/scene-describe" element={<SceneDescribe />} />
        <Route path="/training/dialog" element={<DialogTraining />} />
        <Route path="/training/sentence-order" element={<SentenceOrder />} />
        <Route path="/training/sentence-expand" element={<SentenceExpand />} />
        <Route path="/training/math" element={<MathTraining />} />

        {/* Review */}
        <Route path="/review" element={<ReviewSession />} />

        {/* Stats */}
        <Route path="/stats" element={<StatsPage />} />

        {/* Settings */}
        <Route path="/settings" element={<SettingsPage />} />
      </Routes>
    </Layout>
  );
}

function TrainingMenu() {
  const modes = [
    { path: '/training/picture-naming', title: '图片命名', icon: '🖼️', desc: '看图片说出物品名称', tags: ['基础', '命名'] },
    { path: '/training/word-match', title: '图文匹配', icon: '🔤', desc: '根据词语选择正确的图片', tags: ['基础', '匹配'] },
    { path: '/training/category-sort', title: '分类排序', icon: '📦', desc: '将物品放入正确的类别中', tags: ['进阶', '分类'] },
    { path: '/training/scene-identify', title: '场景指认', icon: '🔍', desc: '在真实场景中找出物品和人物', tags: ['进阶', '场景'] },
    { path: '/training/scene-describe', title: '场景描述', icon: '📝', desc: '用完整的句子描述你看到的场景', tags: ['高级', '表达'] },
    { path: '/training/dialog', title: '对话训练', icon: '💬', desc: '在日常生活场景中练习灵活对话', tags: ['高级', '交流'] },
    { path: '/training/sentence-order', title: '语序排列', icon: '📝', desc: '将打乱的词语排列成正确语序的句子', tags: ['语法', '排序'] },
    { path: '/training/sentence-expand', title: '句子扩展', icon: '✍️', desc: '把简单句子扩展成丰富的复杂句', tags: ['语法', '表达'] },
    { path: '/training/math', title: '数学计算', icon: '🔢', desc: '每日算式+应用题训练', tags: ['认知', '逻辑'] },
  ];

  return (
    <div className="animate-fade-in space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-800">📚 训练中心</h2>
        <p className="text-gray-500 mt-1">选择一种训练模式开始练习</p>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {modes.map(mode => (
          <Link
            key={mode.path}
            to={mode.path}
            className="card hover:shadow-xl hover:scale-[1.02] transition-all duration-200 cursor-pointer flex gap-4"
          >
            <div className="text-4xl flex-shrink-0">{mode.icon}</div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <h3 className="font-semibold text-gray-800">{mode.title}</h3>
                {mode.tags.map(tag => (
                  <span key={tag} className="text-xs bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full">
                    {tag}
                  </span>
                ))}
              </div>
              <p className="text-sm text-gray-500">{mode.desc}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

function StatsPage() {
  return (
    <div className="space-y-6 animate-fade-in">
      <h2 className="text-2xl font-bold text-gray-800">📊 数据统计</h2>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-gray-200 pb-2">
        <span className="px-4 py-2 text-sm font-medium text-primary-600 border-b-2 border-primary-500 -mb-2">
          📈 趋势图表
        </span>
        <span className="px-4 py-2 text-sm text-gray-500">
          📋 每日报告
        </span>
      </div>

      <ProgressChart />
      <DailyReport />
    </div>
  );
}
