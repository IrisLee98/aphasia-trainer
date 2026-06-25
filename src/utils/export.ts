import { db } from './storage';
import { getTodayStr } from './spaced-repetition';
import type { TrainingRecord, ReviewSchedule } from '../types';

export interface ExportData {
  exportedAt: string;
  version: string;
  trainingRecords: TrainingRecord[];
  reviewSchedules: ReviewSchedule[];
}

/**
 * Export all training data as JSON.
 */
export async function exportJSON(): Promise<ExportData> {
  const trainingRecords = await db.trainingRecords.toArray();
  const reviewSchedules = await db.reviewSchedules.toArray();

  return {
    exportedAt: new Date().toISOString(),
    version: '1.0',
    trainingRecords,
    reviewSchedules,
  };
}

/**
 * Download data as a JSON file.
 */
export function downloadJSON(data: ExportData): void {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  downloadBlob(blob, `aphasia-training-${getTodayStr()}.json`);
}

/**
 * Export training records as CSV (for Excel analysis).
 */
export async function exportCSV(): Promise<string> {
  const records = await db.trainingRecords.toArray();

  const headers = ['日期', '物品ID', '正确', '响应时间(ms)', '提示次数', '训练模式'];
  const rows = records.map(r => [
    r.date,
    r.itemId,
    r.correct ? '是' : '否',
    r.responseTime.toString(),
    r.cuesUsed.toString(),
    r.mode,
  ]);

  const csv = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');

  // Add BOM for Excel Chinese support
  return '﻿' + csv;
}

/**
 * Download CSV file.
 */
export async function downloadCSV(): Promise<void> {
  const csv = await exportCSV();
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
  downloadBlob(blob, `aphasia-training-${getTodayStr()}.csv`);
}

/**
 * Generate a daily summary report as text.
 */
export async function generateDailyReport(): Promise<string> {
  const today = getTodayStr();
  const records = await db.trainingRecords.where('date').equals(today).toArray();
  const schedules = await db.reviewSchedules.toArray();

  const total = records.length;
  const correct = records.filter(r => r.correct).length;
  const accuracy = total > 0 ? Math.round((correct / total) * 100) : 0;
  const avgTime = total > 0
    ? Math.round(records.reduce((sum, r) => sum + r.responseTime, 0) / total)
    : 0;
  const avgCues = total > 0
    ? (records.reduce((sum, r) => sum + r.cuesUsed, 0) / total).toFixed(1)
    : '0';

  const learning = schedules.filter(s => s.status === 'learning').length;
  const reviewing = schedules.filter(s => s.status === 'reviewing').length;
  const mastered = schedules.filter(s => s.status === 'mastered').length;

  return [
    `===== 命名性失语康复训练 - 每日报告 =====`,
    `日期: ${today}`,
    ``,
    `--- 今日训练 ---`,
    `训练总量: ${total} 题`,
    `正确数: ${correct}`,
    `正确率: ${accuracy}%`,
    `平均响应时间: ${avgTime}ms`,
    `平均提示次数: ${avgCues}`,
    ``,
    `--- 复习进度 ---`,
    `学习中: ${learning}`,
    `复习中: ${reviewing}`,
    `已掌握: ${mastered}`,
    `总词汇量: ${schedules.length}`,
    ``,
    `--- 分类正确率 ---`,
    ...getCategoryBreakdown(records),
    ``,
    `===== 报告结束 =====`,
  ].join('\n');
}

function getCategoryBreakdown(records: TrainingRecord[]): string[] {
  // Simplified - actual categories would need item lookup
  // This is a placeholder showing total stats
  const modes = new Map<string, { total: number; correct: number }>();
  for (const r of records) {
    if (!modes.has(r.mode)) modes.set(r.mode, { total: 0, correct: 0 });
    const m = modes.get(r.mode)!;
    m.total++;
    if (r.correct) m.correct++;
  }

  return Array.from(modes.entries()).map(([mode, stats]) => {
    const pct = Math.round((stats.correct / stats.total) * 100);
    return `  ${mode}: ${stats.correct}/${stats.total} (${pct}%)`;
  });
}

// ========== Import ==========

export async function importJSON(data: ExportData): Promise<void> {
  // Clear existing data
  await db.trainingRecords.clear();
  await db.reviewSchedules.clear();

  // Import
  if (data.trainingRecords.length > 0) {
    await db.trainingRecords.bulkAdd(data.trainingRecords);
  }
  if (data.reviewSchedules.length > 0) {
    await db.reviewSchedules.bulkPut(data.reviewSchedules);
  }
}

// ========== Helpers ==========

function downloadBlob(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
