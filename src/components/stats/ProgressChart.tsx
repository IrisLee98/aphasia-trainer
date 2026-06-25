import { useMemo } from 'react';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, Cell,
} from 'recharts';
import { useStats } from '../../hooks/useStats';
import { useApp } from '../../context/AppContext';

export default function ProgressChart() {
  const { trend } = useStats();
  const { reviewStats } = useApp();

  const chartData = useMemo(() => {
    return trend
      .filter(d => d.accuracy >= 0)
      .map(d => ({
        ...d,
        dateLabel: d.date.slice(5), // MM-DD
      }));
  }, [trend]);

  const reviewData = [
    { name: '学习中', value: reviewStats.learning, color: '#f59e0b' },
    { name: '复习中', value: reviewStats.reviewing, color: '#3b82f6' },
    { name: '已掌握', value: reviewStats.mastered, color: '#10b981' },
  ].filter(d => d.value > 0);

  return (
    <div className="space-y-6">
      {/* Accuracy trend */}
      <div className="card">
        <h3 className="font-semibold text-gray-700 mb-4">📈 正确率趋势（近30天）</h3>
        {chartData.length > 0 ? (
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis
                dataKey="dateLabel"
                tick={{ fontSize: 11, fill: '#94a3b8' }}
                interval="preserveStartEnd"
              />
              <YAxis
                domain={[0, 100]}
                tick={{ fontSize: 11, fill: '#94a3b8' }}
                unit="%"
              />
              <Tooltip
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}
                formatter={(value: number) => [`${value}%`, '正确率']}
              />
              <Line
                type="monotone"
                dataKey="accuracy"
                stroke="#3b82f6"
                strokeWidth={3}
                dot={{ r: 3, fill: '#3b82f6' }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        ) : (
          <div className="text-center py-12 text-gray-400">
            <p>还没有训练数据</p>
            <p className="text-sm">开始训练后这里会显示你的进步曲线</p>
          </div>
        )}
      </div>

      {/* Review progress bar chart */}
      {reviewStats.totalItems > 0 && (
        <div className="card">
          <h3 className="font-semibold text-gray-700 mb-4">📊 词汇掌握分布</h3>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={reviewData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis type="number" tick={{ fontSize: 11, fill: '#94a3b8' }} />
              <YAxis
                type="category"
                dataKey="name"
                tick={{ fontSize: 13, fill: '#64748b' }}
                width={60}
              />
              <Tooltip
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}
              />
              <Bar dataKey="value" radius={[0, 8, 8, 0]}>
                {reviewData.map((entry, index) => (
                  <Cell key={index} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Legend */}
      <div className="card">
        <h3 className="font-semibold text-gray-700 mb-3">📖 复习说明</h3>
        <div className="space-y-3 text-sm text-gray-600">
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 rounded-full bg-orange-400" />
            <span><strong>学习中：</strong>正在记忆的新词汇，每天复习直到连续答对3次</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 rounded-full bg-blue-500" />
            <span><strong>复习中：</strong>按记忆曲线间隔复习（7天 → 14天 → 30天）</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 rounded-full bg-green-500" />
            <span><strong>已掌握：</strong>长期记忆巩固，每60天穿插复习一次</span>
          </div>
        </div>
      </div>
    </div>
  );
}
