import type { ReviewSchedule, ReviewStatus, TrainingRecord } from '../types';

// Ebbinghaus forgetting curve intervals (in days)
const WRONG_INTERVALS = [1, 2, 4, 7, 15, 30];
const CORRECT_INTERVALS = [7, 14, 30, 60, 120];

export function getTodayStr(): string {
  return new Date().toISOString().slice(0, 10);
}

export function addDays(dateStr: string, days: number): string {
  const d = new Date(dateStr);
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}

export function daysBetween(d1: string, d2: string): number {
  const a = new Date(d1);
  const b = new Date(d2);
  return Math.round((b.getTime() - a.getTime()) / 86400000);
}

/**
 * Create a new review schedule for an item after training.
 */
export function createSchedule(
  itemId: string,
  correct: boolean,
  existing?: ReviewSchedule,
  contentType: ReviewSchedule['contentType'] = 'item',
): ReviewSchedule {
  if (!existing) {
    // First time learning this item
    if (correct) {
      return {
        itemId,
        contentType,
        nextReviewDate: addDays(getTodayStr(), CORRECT_INTERVALS[0]),
        interval: CORRECT_INTERVALS[0],
        consecutiveCorrect: 1,
        consecutiveWrong: 0,
        status: 'reviewing',
        lastReviewDate: getTodayStr(),
      };
    } else {
      return {
        itemId,
        contentType,
        nextReviewDate: addDays(getTodayStr(), WRONG_INTERVALS[0]),
        interval: WRONG_INTERVALS[0],
        consecutiveCorrect: 0,
        consecutiveWrong: 1,
        status: 'learning',
        lastReviewDate: getTodayStr(),
      };
    }
  }

  const now = existing;

  if (correct) {
    const newConsecutiveCorrect = now.consecutiveCorrect + 1;

    // If learning and got 3 in a row, promote to reviewing
    if (now.status === 'learning' && newConsecutiveCorrect >= 3) {
      return {
        ...now,
        nextReviewDate: addDays(getTodayStr(), CORRECT_INTERVALS[0]),
        interval: CORRECT_INTERVALS[0],
        consecutiveCorrect: newConsecutiveCorrect,
        consecutiveWrong: 0,
        status: 'reviewing',
        lastReviewDate: getTodayStr(),
      };
    }

    if (now.status === 'reviewing') {
      // Advance to next correct interval
      const currentIntervalIdx = CORRECT_INTERVALS.indexOf(now.interval);
      const nextIdx = Math.min(currentIntervalIdx + 1, CORRECT_INTERVALS.length - 1);
      const newInterval = CORRECT_INTERVALS[nextIdx];

      // If past the last interval, mark as mastered
      if (currentIntervalIdx >= CORRECT_INTERVALS.length - 1) {
        return {
          ...now,
          nextReviewDate: addDays(getTodayStr(), CORRECT_INTERVALS[CORRECT_INTERVALS.length - 1]),
          interval: CORRECT_INTERVALS[CORRECT_INTERVALS.length - 1],
          consecutiveCorrect: newConsecutiveCorrect,
          consecutiveWrong: 0,
          status: 'mastered',
          lastReviewDate: getTodayStr(),
        };
      }

      return {
        ...now,
        nextReviewDate: addDays(getTodayStr(), newInterval),
        interval: newInterval,
        consecutiveCorrect: newConsecutiveCorrect,
        consecutiveWrong: 0,
        status: 'reviewing',
        lastReviewDate: getTodayStr(),
      };
    }

    // Already mastered - keep at longest interval
    if (now.status === 'mastered') {
      return {
        ...now,
        nextReviewDate: addDays(getTodayStr(), CORRECT_INTERVALS[CORRECT_INTERVALS.length - 1]),
        interval: CORRECT_INTERVALS[CORRECT_INTERVALS.length - 1],
        consecutiveCorrect: newConsecutiveCorrect,
        consecutiveWrong: 0,
        status: 'mastered',
        lastReviewDate: getTodayStr(),
      };
    }

    // Learning but not yet 3 in a row
    return {
      ...now,
      nextReviewDate: addDays(getTodayStr(), WRONG_INTERVALS[Math.min(now.consecutiveWrong, WRONG_INTERVALS.length - 1)]),
      interval: WRONG_INTERVALS[Math.min(now.consecutiveWrong, WRONG_INTERVALS.length - 1)],
      consecutiveCorrect: newConsecutiveCorrect,
      consecutiveWrong: 0,
      status: 'learning',
      lastReviewDate: getTodayStr(),
    };
  } else {
    // Wrong answer
    const newConsecutiveWrong = now.consecutiveWrong + 1;

    // Demote from mastering/reviewing to reviewing/learning
    let newStatus: ReviewStatus = 'learning';
    if (now.status === 'mastered') {
      newStatus = 'reviewing';
    }

    const wrongIdx = Math.min(newConsecutiveWrong - 1, WRONG_INTERVALS.length - 1);
    return {
      ...now,
      nextReviewDate: addDays(getTodayStr(), WRONG_INTERVALS[wrongIdx]),
      interval: WRONG_INTERVALS[wrongIdx],
      consecutiveCorrect: 0,
      consecutiveWrong: newConsecutiveWrong,
      status: newStatus,
      lastReviewDate: getTodayStr(),
    };
  }
}

/**
 * Get items that need review today based on their schedules.
 */
export function getDueItems(schedules: ReviewSchedule[]): ReviewSchedule[] {
  const today = getTodayStr();
  return schedules.filter(s => s.nextReviewDate <= today);
}

/**
 * Get items due for review, sorted by urgency (wrong items first, then by date).
 */
export function getReviewQueue(schedules: ReviewSchedule[]): ReviewSchedule[] {
  const due = getDueItems(schedules);
  return due.sort((a, b) => {
    // Learning items first (most urgent)
    if (a.status === 'learning' && b.status !== 'learning') return -1;
    if (b.status === 'learning' && a.status !== 'learning') return 1;
    // Then by nextReviewDate (earlier first)
    return a.nextReviewDate.localeCompare(b.nextReviewDate);
  });
}

/**
 * Get statistics about the review queue.
 */
export function getReviewStats(schedules: ReviewSchedule[]) {
  const due = getDueItems(schedules);
  return {
    totalItems: schedules.length,
    dueToday: due.length,
    learning: schedules.filter(s => s.status === 'learning').length,
    reviewing: schedules.filter(s => s.status === 'reviewing').length,
    mastered: schedules.filter(s => s.status === 'mastered').length,
  };
}

/**
 * Calculate accuracy for a set of training records.
 */
export function calcAccuracy(records: TrainingRecord[]): number {
  if (records.length === 0) return 0;
  const correct = records.filter(r => r.correct).length;
  return Math.round((correct / records.length) * 100);
}
