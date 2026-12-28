import { MINIMUM_DAILY_CALORIES, type Sex } from './calories';
import type { WeeklyResult } from './weeklyCheck';

/** The one thing to do differently next week. */
export type Change =
  | { readonly kind: 'keepGoing' }
  | { readonly kind: 'weighInMore' }
  | { readonly kind: 'logFoodMore' }
  | { readonly kind: 'meetTarget' }
  | { readonly kind: 'eatUpToTarget' }
  | { readonly kind: 'moveMore'; readonly weeklyMinutes: number }
  | { readonly kind: 'setCalories'; readonly dailyCalories: number };

export interface WeekHabits {
  readonly sex: Sex;
  readonly dailyCalories: number;
  readonly daysWithFood: number;
  /** Across the days with food logged. Zero if there were none. */
  readonly averageCalories: number;
  readonly exerciseMinutes: number;
}

/** With fewer logged days than this, the calorie average says little about the week. */
export const MIN_FOOD_DAYS = 5;

/**
 * NHS advice for losing weight.
 * https://www.nhs.uk/live-well/healthy-weight/managing-your-weight/12-tips-to-help-you-lose-weight/
 */
export const ACTIVE_MINUTES_PER_WEEK = 150;

const EXTRA_MINUTES = 30;
const CALORIE_STEP = 100;

export function suggestChange(result: WeeklyResult, habits: WeekHabits): Change {
  switch (result.kind) {
    case 'notEnoughWeighIns':
      return { kind: 'weighInMore' };
    case 'onTrack':
      return { kind: 'keepGoing' };
    case 'needsChange':
      return changeToLoseWeight(habits);
    case 'losingTooFast':
      return changeToSlowDown(habits);
    case 'goalReached':
      return result.changeGrams < 0 ? changeToSlowDown(habits) : { kind: 'keepGoing' };
  }
}

/** Fixes the biggest unknown first, and only cuts calories once the basics are in place. */
function changeToLoseWeight(habits: WeekHabits): Change {
  if (habits.daysWithFood < MIN_FOOD_DAYS) return { kind: 'logFoodMore' };
  if (habits.averageCalories > habits.dailyCalories) return { kind: 'meetTarget' };

  const minimum = MINIMUM_DAILY_CALORIES[habits.sex];
  const canEatLess = habits.dailyCalories > minimum;
  if (canEatLess && habits.exerciseMinutes >= ACTIVE_MINUTES_PER_WEEK) {
    const dailyCalories = Math.max(habits.dailyCalories - CALORIE_STEP, minimum);
    return { kind: 'setCalories', dailyCalories };
  }
  return { kind: 'moveMore', weeklyMinutes: habits.exerciseMinutes + EXTRA_MINUTES };
}

function changeToSlowDown(habits: WeekHabits): Change {
  const ateBelowTarget =
    habits.daysWithFood >= MIN_FOOD_DAYS && habits.averageCalories < habits.dailyCalories;
  return ateBelowTarget
    ? { kind: 'eatUpToTarget' }
    : { kind: 'setCalories', dailyCalories: habits.dailyCalories + CALORIE_STEP };
}
