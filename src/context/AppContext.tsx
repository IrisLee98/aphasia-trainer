import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import type { UserSettings, ReviewSchedule } from '../types';
import { getSettings, saveSettings, getAllSchedules, DEFAULT_SETTINGS } from '../utils/storage';
import { getReviewStats, getTodayStr } from '../utils/spaced-repetition';

interface AppContextType {
  settings: UserSettings;
  updateSettings: (partial: Partial<UserSettings>) => Promise<void>;
  reviewStats: {
    totalItems: number;
    dueToday: number;
    learning: number;
    reviewing: number;
    mastered: number;
  };
  refreshSchedules: () => Promise<void>;
}

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = useState<UserSettings>(DEFAULT_SETTINGS);
  const [reviewStats, setReviewStats] = useState({
    totalItems: 0, dueToday: 0, learning: 0, reviewing: 0, mastered: 0,
  });

  const refreshSchedules = useCallback(async () => {
    const schedules = await getAllSchedules();
    setReviewStats(getReviewStats(schedules));
  }, []);

  useEffect(() => {
    getSettings().then(setSettings);
    refreshSchedules();
  }, [refreshSchedules]);

  const updateSettings = useCallback(async (partial: Partial<UserSettings>) => {
    await saveSettings(partial);
    setSettings(prev => ({ ...prev, ...partial }));
  }, []);

  return (
    <AppContext.Provider value={{ settings, updateSettings, reviewStats, refreshSchedules }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp(): AppContextType {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
