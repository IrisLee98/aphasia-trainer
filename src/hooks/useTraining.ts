import { useState, useCallback, useRef } from 'react';
import type { Item, TrainingMode, TrainingRecord } from '../types';
import { getTodayStr, createSchedule } from '../utils/spaced-repetition';
import { saveRecord, saveSchedule, getScheduleByItem } from '../utils/storage';
import { useApp } from '../context/AppContext';

interface TrainingState {
  currentIndex: number;
  items: Item[];
  results: TrainingResult[];
  isComplete: boolean;
  cuesUsed: number;
  startTime: number;
}

interface TrainingResult {
  item: Item;
  correct: boolean;
  responseTime: number;
  cuesUsed: number;
}

export function useTraining(mode: TrainingMode, items: Item[]) {
  const { refreshSchedules } = useApp();

  const [state, setState] = useState<TrainingState>({
    currentIndex: 0,
    items,
    results: [],
    isComplete: false,
    cuesUsed: 0,
    startTime: Date.now(),
  });

  const currentItem = state.items[state.currentIndex] || null;
  const progress = state.items.length > 0
    ? Math.round((state.currentIndex / state.items.length) * 100)
    : 0;

  const isLastItem = state.currentIndex >= state.items.length - 1;

  const submitAnswer = useCallback(async (correct: boolean) => {
    if (!currentItem || state.isComplete) return;

    const responseTime = Date.now() - state.startTime;
    const cuesUsed = state.cuesUsed;

    // Record result
    const result: TrainingResult = { item: currentItem, correct, responseTime, cuesUsed };
    const newResults = [...state.results, result];

    // Save training record
    const record: TrainingRecord = {
      itemId: currentItem.id,
      date: getTodayStr(),
      correct,
      responseTime,
      cuesUsed,
      mode,
    };
    await saveRecord(record);

    // Update review schedule
    const existing = await getScheduleByItem(currentItem.id);
    const newSchedule = createSchedule(currentItem.id, correct, existing);
    await saveSchedule(newSchedule);

    // Move to next item or complete
    const nextIndex = state.currentIndex + 1;
    if (nextIndex >= state.items.length) {
      setState(prev => ({
        ...prev,
        results: newResults,
        isComplete: true,
      }));
      await refreshSchedules();
    } else {
      setState(prev => ({
        ...prev,
        currentIndex: nextIndex,
        results: newResults,
        cuesUsed: 0,
        startTime: Date.now(),
      }));
    }
  }, [currentItem, state, mode, refreshSchedules]);

  const useCue = useCallback(() => {
    setState(prev => ({ ...prev, cuesUsed: prev.cuesUsed + 1 }));
  }, []);

  const resetCues = useCallback(() => {
    setState(prev => ({ ...prev, cuesUsed: 0 }));
  }, []);

  const restart = useCallback(() => {
    setState({
      currentIndex: 0,
      items,
      results: [],
      isComplete: false,
      cuesUsed: 0,
      startTime: Date.now(),
    });
  }, [items]);

  // Stats
  const correctCount = state.results.filter(r => r.correct).length;
  const wrongCount = state.results.filter(r => !r.correct).length;
  const accuracy = state.results.length > 0
    ? Math.round((correctCount / state.results.length) * 100)
    : 0;
  const avgTime = state.results.length > 0
    ? Math.round(state.results.reduce((s, r) => s + r.responseTime, 0) / state.results.length)
    : 0;

  return {
    currentItem,
    progress,
    isLastItem,
    currentIndex: state.currentIndex,
    totalItems: state.items.length,
    isComplete: state.isComplete,
    cuesUsed: state.cuesUsed,
    results: state.results,
    correctCount,
    wrongCount,
    accuracy,
    avgTime,
    submitAnswer,
    useCue,
    resetCues,
    restart,
  };
}
