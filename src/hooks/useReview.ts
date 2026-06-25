import { useState, useCallback, useEffect } from 'react';
import type { ReviewSchedule, Item } from '../types';
import { getDueSchedules, saveSchedule, saveRecord, getScheduleByItem } from '../utils/storage';
import { getTodayStr, createSchedule } from '../utils/spaced-repetition';
import { useApp } from '../context/AppContext';
import { items as allItems } from '../data/items';

interface ReviewState {
  queue: ReviewSchedule[];
  currentIndex: number;
  cuesUsed: number;
  isComplete: boolean;
  results: { itemId: string; correct: boolean }[];
}

export function useReview() {
  const { refreshSchedules } = useApp();
  const [state, setState] = useState<ReviewState>({
    queue: [],
    currentIndex: 0,
    cuesUsed: 0,
    isComplete: false,
    results: [],
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getDueSchedules().then(schedules => {
      setState(prev => ({
        ...prev,
        queue: schedules,
        currentIndex: 0,
        isComplete: schedules.length === 0,
        results: [],
        cuesUsed: 0,
      }));
      setLoading(false);
    });
  }, []);

  const currentSchedule = state.queue[state.currentIndex] || null;
  const currentItem: Item | null = currentSchedule
    ? allItems.find(i => i.id === currentSchedule.itemId) || null
    : null;

  const progress = state.queue.length > 0
    ? Math.round((state.currentIndex / state.queue.length) * 100)
    : 0;

  const submitAnswer = useCallback(async (correct: boolean) => {
    if (!currentSchedule || state.isComplete) return;

    // Update schedule
    const existing = await getScheduleByItem(currentSchedule.itemId);
    const newSchedule = createSchedule(currentSchedule.itemId, correct, existing);
    await saveSchedule(newSchedule);

    // Save training record
    await saveRecord({
      itemId: currentSchedule.itemId,
      date: getTodayStr(),
      correct,
      responseTime: 0, // Not timing review
      cuesUsed: state.cuesUsed,
      mode: 'picture-naming', // Review uses naming mode
    });

    const newResults = [...state.results, { itemId: currentSchedule.itemId, correct }];

    const nextIndex = state.currentIndex + 1;
    if (nextIndex >= state.queue.length) {
      setState(prev => ({ ...prev, results: newResults, isComplete: true }));
      await refreshSchedules();
    } else {
      setState(prev => ({
        ...prev,
        currentIndex: nextIndex,
        results: newResults,
        cuesUsed: 0,
      }));
    }
  }, [currentSchedule, state, refreshSchedules]);

  const useCue = useCallback(() => {
    setState(prev => ({ ...prev, cuesUsed: prev.cuesUsed + 1 }));
  }, []);

  const correctCount = state.results.filter(r => r.correct).length;
  const wrongCount = state.results.filter(r => !r.correct).length;

  return {
    loading,
    currentItem,
    currentSchedule,
    progress,
    currentIndex: state.currentIndex,
    queueLength: state.queue.length,
    isComplete: state.isComplete,
    cuesUsed: state.cuesUsed,
    results: state.results,
    correctCount,
    wrongCount,
    submitAnswer,
    useCue,
  };
}
