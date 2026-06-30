import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { exportJSON, downloadJSON, importJSON } from '../../utils/export';
import type { ExportData } from '../../utils/export';

export default function SettingsPage() {
  const { settings, updateSettings, reviewStats } = useApp();
  const [importMsg, setImportMsg] = useState('');
  const [importSuccess, setImportSuccess] = useState(false);

  const handleExport = async () => {
    const data = await exportJSON();
    downloadJSON(data);
  };

  const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const text = await file.text();
      const data: ExportData = JSON.parse(text);

      if (!data.version || !data.trainingRecords) {
        setImportMsg('文件格式不正确');
        setImportSuccess(false);
        return;
      }

      if (!confirm(`即将导入 ${data.trainingRecords.length} 条训练记录和 ${data.reviewSchedules.length} 个复习计划。当前数据将被替换。确定继续？`)) {
        return;
      }

      await importJSON(data);
      setImportMsg(`成功导入 ${data.trainingRecords.length} 条记录`);
      setImportSuccess(true);
      window.location.reload();
    } catch {
      setImportMsg('导入失败，请检查文件格式');
      setImportSuccess(false);
    }
  };

  return (
    <div className="animate-fade-in max-w-2xl mx-auto space-y-6">
      <h2 className="text-2xl font-bold text-gray-800">⚙️ 设置</h2>

      {/* User profile */}
      <div className="card">
        <h3 className="font-semibold text-gray-700 mb-4">👤 用户档案</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-gray-700">昵称</p>
              <p className="text-sm text-gray-400">用于区分不同使用者</p>
            </div>
            <input
              type="text"
              value={settings.nickname}
              onChange={e => updateSettings({ nickname: e.target.value })}
              placeholder="输入你的名字"
              className="input-primary w-40 text-center"
            />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-gray-700">年龄段</p>
              <p className="text-sm text-gray-400">匹配适合的训练内容</p>
            </div>
            <select
              value={settings.ageGroup}
              onChange={e => updateSettings({ ageGroup: e.target.value as 'child' | 'adult' | 'elderly' })}
              className="input-primary w-32 text-center"
            >
              <option value="child">🧒 儿童</option>
              <option value="adult">🧑 成人</option>
              <option value="elderly">👴 老年</option>
            </select>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-gray-700">每日训练目标</p>
              <p className="text-sm text-gray-400">每天计划练习的题目数</p>
            </div>
            <select
              value={settings.dailyTarget}
              onChange={e => updateSettings({ dailyTarget: Number(e.target.value) })}
              className="input-primary w-32 text-center"
            >
              {[10, 15, 20, 30, 50].map(n => (
                <option key={n} value={n}>{n} 题/天</option>
              ))}
            </select>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-gray-700">显示拼音</p>
              <p className="text-sm text-gray-400">在物品名称旁显示拼音</p>
            </div>
            <button
              onClick={() => updateSettings({ showPinyin: !settings.showPinyin })}
              className={`w-14 h-7 rounded-full transition-colors duration-200 ${
                settings.showPinyin ? 'bg-primary-500' : 'bg-gray-300'
              } relative`}
            >
              <div className={`w-5 h-5 bg-white rounded-full absolute top-1 transition-transform duration-200 shadow ${
                settings.showPinyin ? 'translate-x-8' : 'translate-x-1'
              }`} />
            </button>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-gray-700">训练难度</p>
              <p className="text-sm text-gray-400">筛选适合当前水平的题目</p>
            </div>
            <select
              value={settings.difficultyLevel}
              onChange={e => updateSettings({ difficultyLevel: e.target.value as 'easy' | 'medium' | 'hard' | 'all' })}
              className="input-primary w-32 text-center"
            >
              <option value="all">全部</option>
              <option value="easy">⭐ 简单</option>
              <option value="medium">⭐⭐ 中等</option>
              <option value="hard">⭐⭐⭐ 困难</option>
            </select>
          </div>
        </div>
      </div>

      {/* Training settings */}
      <div className="card">
        <h3 className="font-semibold text-gray-700 mb-4">🎯 训练设置</h3>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-gray-700">每次训练题数</p>
              <p className="text-sm text-gray-400">每次训练出现的题目数量</p>
            </div>
            <select
              value={settings.itemsPerSession}
              onChange={e => updateSettings({ itemsPerSession: Number(e.target.value) })}
              className="input-primary w-32 text-center"
            >
              {[5, 10, 15, 20, 30].map(n => (
                <option key={n} value={n}>{n} 题</option>
              ))}
            </select>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-gray-700">难度等级</p>
              <p className="text-sm text-gray-400">筛选特定难度的训练内容</p>
            </div>
            <select
              value={settings.difficulty}
              onChange={e => updateSettings({ difficulty: Number(e.target.value) as 1 | 2 | 3 | 0 })}
              className="input-primary w-32 text-center"
            >
              <option value={0}>全部</option>
              <option value={1}>⭐ 简单</option>
              <option value={2}>⭐⭐ 中等</option>
              <option value={3}>⭐⭐⭐ 困难</option>
            </select>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-gray-700">每题提示次数上限</p>
              <p className="text-sm text-gray-400">每道题可以使用的最多提示次数</p>
            </div>
            <select
              value={settings.maxCuesPerItem}
              onChange={e => updateSettings({ maxCuesPerItem: Number(e.target.value) })}
              className="input-primary w-32 text-center"
            >
              {[1, 2, 3, 5].map(n => (
                <option key={n} value={n}>{n} 次</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Speech settings */}
      <div className="card">
        <h3 className="font-semibold text-gray-700 mb-4">🔊 语音设置</h3>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-gray-700">语音朗读</p>
              <p className="text-sm text-gray-400">正确回答后自动朗读物品名称</p>
            </div>
            <button
              onClick={() => updateSettings({ ttsEnabled: !settings.ttsEnabled })}
              className={`w-14 h-7 rounded-full transition-colors duration-200 ${
                settings.ttsEnabled ? 'bg-primary-500' : 'bg-gray-300'
              } relative`}
            >
              <div className={`w-5 h-5 bg-white rounded-full absolute top-1 transition-transform duration-200 shadow ${
                settings.ttsEnabled ? 'translate-x-8' : 'translate-x-1'
              }`} />
            </button>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-gray-700">朗读速度</p>
              <p className="text-sm text-gray-400">
                {settings.ttsRate < 0.7 ? '较慢，适合初学者' :
                 settings.ttsRate < 1.0 ? '适中' : '正常语速'}
              </p>
            </div>
            <input
              type="range"
              min="0.5"
              max="1.5"
              step="0.1"
              value={settings.ttsRate}
              onChange={e => updateSettings({ ttsRate: Number(e.target.value) })}
              className="w-32 accent-primary-500"
            />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-gray-700">答对自动下一题</p>
              <p className="text-sm text-gray-400">反馈后自动跳转到下一题</p>
            </div>
            <button
              onClick={() => updateSettings({ autoAdvance: !settings.autoAdvance })}
              className={`w-14 h-7 rounded-full transition-colors duration-200 ${
                settings.autoAdvance ? 'bg-primary-500' : 'bg-gray-300'
              } relative`}
            >
              <div className={`w-5 h-5 bg-white rounded-full absolute top-1 transition-transform duration-200 shadow ${
                settings.autoAdvance ? 'translate-x-8' : 'translate-x-1'
              }`} />
            </button>
          </div>
        </div>
      </div>

      {/* Data management */}
      <div className="card">
        <h3 className="font-semibold text-gray-700 mb-4">💾 数据管理</h3>

        <div className="space-y-4">
          <div>
            <p className="font-medium text-gray-700 mb-2">备份数据</p>
            <p className="text-sm text-gray-400 mb-3">导出所有训练记录和复习计划为 JSON 文件</p>
            <button onClick={handleExport} className="btn-secondary">
              📦 导出备份
            </button>
          </div>

          <div>
            <p className="font-medium text-gray-700 mb-2">恢复数据</p>
            <p className="text-sm text-gray-400 mb-3">从 JSON 备份文件导入数据。注意：会覆盖当前数据！</p>
            <label className="btn-secondary cursor-pointer inline-block">
              📥 选择备份文件
              <input
                type="file"
                accept=".json"
                onChange={handleImport}
                className="hidden"
              />
            </label>
            {importMsg && (
              <p className={`mt-2 text-sm ${importSuccess ? 'text-green-600' : 'text-red-500'}`}>
                {importMsg}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Review stats summary */}
      <div className="card">
        <h3 className="font-semibold text-gray-700 mb-4">📊 学习统计</h3>
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <p className="text-2xl font-bold text-orange-500">{reviewStats.learning}</p>
            <p className="text-sm text-gray-500">学习中</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-blue-500">{reviewStats.reviewing}</p>
            <p className="text-sm text-gray-500">复习中</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-green-500">{reviewStats.mastered}</p>
            <p className="text-sm text-gray-500">已掌握</p>
          </div>
        </div>
      </div>

      {/* About */}
      <div className="card">
        <h3 className="font-semibold text-gray-700 mb-2">ℹ️ 关于</h3>
        <p className="text-sm text-gray-500">
          命名性失语康复训练工具 v1.0<br />
          本工具基于认知神经科学原理设计，采用艾宾浩斯记忆曲线进行复习调度。<br />
          请在专业言语治疗师指导下使用。
        </p>
      </div>
    </div>
  );
}
