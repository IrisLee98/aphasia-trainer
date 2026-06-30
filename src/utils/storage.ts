import Dexie, { Table } from 'dexie';
import type {
  TrainingRecord, ReviewSchedule, TrainingSession, DailyStats, UserSettings,
} from '../types';
import { getTodayStr } from './spaced-repetition';

class AphasiaDB extends Dexie {
  trainingRecords!: Table<TrainingRecord, number>;
  reviewSchedules!: Table<ReviewSchedule, string>; // itemId as primary key
  trainingSessions!: Table<TrainingSession, number>;
  userSettings!: Table<UserSettings, string>;

  constructor() {
    super('aphasia_trainer');
    this.version(1).stores({
      trainingRecords: '++id, itemId, date, mode, correct',
      reviewSchedules: 'itemId, nextReviewDate, status',
      trainingSessions: '++id, date, mode',
      userSettings: 'key',
    });
    this.version(2).stores({
      trainingRecords: '++id, itemId, date, mode, correct, sceneId, dialogId, sentenceId, problemId',
      reviewSchedules: 'itemId, contentType, nextReviewDate, status',
      trainingSessions: '++id, date, mode',
      userSettings: 'key',
    }).upgrade(async tx => {
      // Add contentType to existing reviewSchedules
      const schedules = await tx.table('reviewSchedules').toArray();
      for (const s of schedules) {
        if (!s.contentType) {
          await tx.table('reviewSchedules').update(s.itemId, { contentType: 'item' });
        }
      }
    });
  }
}

export const db = new AphasiaDB();

// ========== Training Records ==========

export async function saveRecord(record: TrainingRecord): Promise<number> {
  return db.trainingRecords.add(record);
}

export async function saveRecords(records: TrainingRecord[]): Promise<number> {
  return db.trainingRecords.bulkAdd(records);
}

export async function getTodayRecords(mode?: string): Promise<TrainingRecord[]> {
  const today = getTodayStr();
  let collection = db.trainingRecords.where('date').equals(today);
  const records = await collection.toArray();
  if (mode) return records.filter(r => r.mode === mode);
  return records;
}

export async function getRecordsByDateRange(
  start: string,
  end: string
): Promise<TrainingRecord[]> {
  return db.trainingRecords
    .where('date')
    .between(start, end, true, true)
    .toArray();
}

export async function getRecordsByItem(itemId: string): Promise<TrainingRecord[]> {
  return db.trainingRecords.where('itemId').equals(itemId).toArray();
}

// ========== Review Schedules ==========

export async function saveSchedule(schedule: ReviewSchedule): Promise<string> {
  return db.reviewSchedules.put(schedule);
}

export async function saveSchedules(schedules: ReviewSchedule[]): Promise<string> {
  return db.reviewSchedules.bulkPut(schedules);
}

export async function getAllSchedules(): Promise<ReviewSchedule[]> {
  return db.reviewSchedules.toArray();
}

export async function getDueSchedules(): Promise<ReviewSchedule[]> {
  const today = getTodayStr();
  return db.reviewSchedules
    .where('nextReviewDate')
    .belowOrEqual(today)
    .toArray();
}

export async function getScheduleByItem(itemId: string): Promise<ReviewSchedule | undefined> {
  return db.reviewSchedules.get(itemId);
}

// ========== Training Sessions ==========

export async function saveSession(session: TrainingSession): Promise<number> {
  return db.trainingSessions.add(session);
}

export async function getSessionsByDate(date: string): Promise<TrainingSession[]> {
  return db.trainingSessions.where('date').equals(date).toArray();
}

export async function getSessionsByDateRange(
  start: string,
  end: string
): Promise<TrainingSession[]> {
  return db.trainingSessions
    .where('date')
    .between(start, end, true, true)
    .toArray();
}

// ========== Settings ==========

export const DEFAULT_SETTINGS: UserSettings = {
  nickname: '',
  ageGroup: 'adult',
  difficultyLevel: 'all',
  trainingGoals: ['命名'],
  dailyTarget: 20,
  showPinyin: false,
  ttsEnabled: true,
  ttsRate: 0.9,
  autoAdvance: true,
  maxCuesPerItem: 3,
  itemsPerSession: 10,
  difficulty: 0,
};

export async function getSettings(): Promise<UserSettings> {
  const settings = await db.userSettings.get('main');
  return settings ? { ...DEFAULT_SETTINGS, ...settings } : DEFAULT_SETTINGS;
}

export async function saveSettings(settings: Partial<UserSettings>): Promise<void> {
  const current = await getSettings();
  await db.userSettings.put({ ...current, ...settings, key: 'main' });
}

// ========== Statistics ==========

export async function getDailyStats(date: string): Promise<DailyStats | null> {
  const records = await db.trainingRecords.where('date').equals(date).toArray();
  const sessions = await db.trainingSessions.where('date').equals(date).toArray();
  const due = await getDueSchedules();

  if (records.length === 0 && sessions.length === 0) return null;

  const totalItems = records.length;
  const totalCorrect = records.filter(r => r.correct).length;

  const modes = {} as DailyStats['modes'];
  for (const r of records) {
    if (!modes[r.mode]) modes[r.mode] = { total: 0, correct: 0 };
    modes[r.mode].total++;
    if (r.correct) modes[r.mode].correct++;
  }

  return {
    date,
    totalTrainings: sessions.length,
    totalCorrect,
    totalItems,
    accuracy: totalItems > 0 ? Math.round((totalCorrect / totalItems) * 100) : 0,
    reviewsCompleted: sessions.filter(s => s.date === date).length,
    reviewsTotal: due.length,
    modes,
  };
}

/** Get accuracy trend for last N days */
export async function getAccuracyTrend(days: number = 30): Promise<{ date: string; accuracy: number }[]> {
  const today = getTodayStr();
  const d = new Date();
  d.setDate(d.getDate() - days + 1);
  const startDate = d.toISOString().slice(0, 10);

  const records = await getRecordsByDateRange(startDate, today);

  // Group by date
  const byDate = new Map<string, TrainingRecord[]>();
  for (const r of records) {
    if (!byDate.has(r.date)) byDate.set(r.date, []);
    byDate.get(r.date)!.push(r);
  }

  // Fill all dates
  const result: { date: string; accuracy: number }[] = [];
  for (let i = 0; i < days; i++) {
    const date = new Date(startDate);
    date.setDate(date.getDate() + i);
    const dateStr = date.toISOString().slice(0, 10);
    const dayRecords = byDate.get(dateStr) || [];
    const accuracy = dayRecords.length > 0
      ? Math.round((dayRecords.filter(r => r.correct).length / dayRecords.length) * 100)
      : -1; // -1 means no data
    result.push({ date: dateStr, accuracy });
  }

  return result;
}
