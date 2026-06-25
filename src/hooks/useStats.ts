import { useState, useEffect, useCallback } from 'react';
import type { DailyStats } from '../types';
import {
  getDailyStats, getAccuracyTrend, getAllSchedules,
} from '../utils/storage';
import { getTodayStr, getReviewStats } from '../utils/spaced-repetition';

export function useStats() {
  const [todayStats, setTodayStats] = useState<DailyStats | null>(null);
  const [trend, setTrend] = useState<{ date: string; accuracy: number }[]>([]);
  const [loading, setLoading] = useState(true);

  const loadStats = useCallback(async () => {
    setLoading(true);
    const today = getTodayStr();
    const [stats, trendData, schedules] = await Promise.all([
      getDailyStats(today),
      getAccuracyTrend(30),
      getAllSchedules(),
    ]);

    const reviewStats = getReviewStats(schedules);
    setTodayStats(stats || {
      date: today,
      totalTrainings: 0,
      totalCorrect: 0,
      totalItems: 0,
      accuracy: 0,
      reviewsCompleted: 0,
      reviewsTotal: reviewStats.dueToday,
      modes: {} as any,
    });
    setTrend(trendData);
    setLoading(false);
  }, []);

  useEffect(() => { loadStats(); }, [loadStats]);

  return { todayStats, trend, loading, refresh: loadStats };
}
