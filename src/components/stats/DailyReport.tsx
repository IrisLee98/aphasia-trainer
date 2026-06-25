import { useStats } from '../../hooks/useStats';
import { TRAINING_MODE_LABELS } from '../../types';
import type { TrainingMode } from '../../types';
import { generateDailyReport, downloadJSON, downloadCSV, exportJSON } from '../../utils/export';
import { useState } from 'react';

export default function DailyReport() {
  const { todayStats, loading } = useStats();
  const [reportText, setReportText] = useState<string | null>(null);

  const handleGenerateReport = async () => {
    const text = await generateDailyReport();
    setReportText(text);
  };

  const handleExportJSON = async () => {
    const data = await exportJSON();
    downloadJSON(data);
  };

  const handleExportCSV = async () => {
    await downloadCSV();
  };

  if (loading) {
    return (
      <div className="animate-pulse text-center py-12">
        <p className="text-gray-400">加载统计数据...</p>
      </div>
    );
  }

  if (!todayStats || todayStats.totalItems === 0) {
    return (
      <div className="card max-w-lg mx-auto text-center py-12">
        <div className="text-5xl mb-4">📋</div>
        <h2 className="text-xl font-bold text-gray-800 mb-2">今日暂无训练记录</h2>
        <p className="text-gray-500 mb-4">完成一些训练后，这里会显示详细的数据报告。</p>
        <div className="flex gap-3 justify-center">
          <button onClick={handleExportJSON} className="btn-secondary text-sm">
            📦 导出全部数据 (JSON)
          </button>
          <button onClick={handleExportCSV} className="btn-secondary text-sm">
            📊 导出 CSV
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Summary cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="card text-center">
          <p className="text-3xl font-bold text-primary-500">{todayStats.totalItems}</p>
          <p className="text-sm text-gray-500">训练题数</p>
        </div>
        <div className="card text-center">
          <p className="text-3xl font-bold text-success">{todayStats.accuracy}%</p>
          <p className="text-sm text-gray-500">正确率</p>
        </div>
        <div className="card text-center">
          <p className="text-3xl font-bold text-primary-500">{todayStats.totalTrainings}</p>
          <p className="text-sm text-gray-500">训练次数</p>
        </div>
        <div className="card text-center">
          <p className="text-3xl font-bold text-warning">{todayStats.reviewsTotal}</p>
          <p className="text-sm text-gray-500">待复习</p>
        </div>
      </div>

      {/* Mode breakdown */}
      {(Object.keys(todayStats.modes) as TrainingMode[]).length > 0 && (
        <div className="card">
          <h3 className="font-semibold text-gray-700 mb-4">📊 各模式表现</h3>
          <div className="space-y-3">
            {(Object.entries(todayStats.modes) as [TrainingMode, { total: number; correct: number }][]).map(
              ([mode, stats]) => (
                <div key={mode} className="flex items-center gap-3">
                  <span className="text-sm text-gray-600 w-24">{TRAINING_MODE_LABELS[mode]}</span>
                  <div className="flex-1 h-3 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-primary-500 rounded-full transition-all duration-500"
                      style={{ width: `${stats.total > 0 ? Math.round((stats.correct / stats.total) * 100) : 0}%` }}
                    />
                  </div>
                  <span className="text-sm text-gray-400 w-16 text-right">
                    {stats.correct}/{stats.total}
                  </span>
                </div>
              )
            )}
          </div>
        </div>
      )}

      {/* Day report text */}
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-gray-700">📝 每日文字报告</h3>
          <button onClick={handleGenerateReport} className="btn-secondary text-sm">
            {reportText ? '🔄 重新生成' : '📝 生成报告'}
          </button>
        </div>
        {reportText && (
          <pre className="bg-gray-50 rounded-xl p-4 text-sm text-gray-700 whitespace-pre-wrap font-sans animate-fade-in">
            {reportText}
          </pre>
        )}
      </div>

      {/* Export */}
      <div className="card">
        <h3 className="font-semibold text-gray-700 mb-4">💾 数据导出</h3>
        <div className="flex gap-3">
          <button onClick={handleExportJSON} className="btn-secondary flex-1">
            📦 导出 JSON
          </button>
          <button onClick={handleExportCSV} className="btn-secondary flex-1">
            📊 导出 CSV (Excel)
          </button>
        </div>
        <p className="text-xs text-gray-400 mt-3">
          JSON 包含完整训练记录可用于备份恢复；CSV 可用 Excel 打开分析
        </p>
      </div>
    </div>
  );
}
