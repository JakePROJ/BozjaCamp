import { addDays, type LocalDate } from './localDate';
import { roundToDisplayStep, type Grams, type WeighIn } from './weight';

export const DAYS_PER_WEEK = 7;

/** Fewer weigh-ins than this and one odd day can decide the week. */
export const MIN_WEIGH_INS_PER_WEEK = 3;

/** Losing more than this share of body weight in a week is flagged as too fast. */
export const MAX_WEEKLY_LOSS_RATIO = 0.01;

export interface WeekToCheck {
  readonly weekStart: LocalDate;
  readonly weighIns: readonly WeighIn[];
  /** The last week with a result, or the starting weight if there is none. */
  readonly baseline: Grams;
  /** More than one when the weeks in between had too few weigh-ins. */
  readonly weeksSinceBaseline: number;
  readonly goal: Grams;
}

interface MeasuredWeek {
  readonly average: Grams;
  /** Negative means weight was lost. */
  readonly changeGrams: number;
}

export type WeeklyResult =
  | { readonly kind: 'notEnoughWeighIns'; readonly weighInCount: number }
  | ({ readonly kind: 'goalReached' } & MeasuredWeek)
  | ({ readonly kind: 'needsChange' } & MeasuredWeek)
  | ({ readonly kind: 'losingTooFast' } & MeasuredWeek)
  | ({ readonly kind: 'onTrack' } & MeasuredWeek);

/**
 * The rule the app is built on: if the week did not end lighter, something changes.
 * Compares averages, because day-to-day water weight can hide or fake a week's progress.
 */
export function checkWeek(week: WeekToCheck): WeeklyResult {
  const weights = weightsInWeek(week);
  if (weights.length < MIN_WEIGH_INS_PER_WEEK) {
    return { kind: 'notEnoughWeighIns', weighInCount: weights.length };
  }

  const average = roundToDisplayStep(mean(weights));
  const changeGrams = average - roundToDisplayStep(week.baseline);
  const measured: MeasuredWeek = { average, changeGrams };

  if (average <= week.goal) return { kind: 'goalReached', ...measured };
  if (changeGrams >= 0) return { kind: 'needsChange', ...measured };
  const maxLoss = week.baseline * MAX_WEEKLY_LOSS_RATIO * week.weeksSinceBaseline;
  if (-changeGrams > maxLoss) {
    return { kind: 'losingTooFast', ...measured };
  }
  return { kind: 'onTrack', ...measured };
}

function weightsInWeek({ weekStart, weighIns }: WeekToCheck): Grams[] {
  const nextWeekStart = addDays(weekStart, DAYS_PER_WEEK);
  return weighIns
    .filter(({ date }) => date >= weekStart && date < nextWeekStart)
    .map(({ weight }) => weight);
}

function mean(values: readonly number[]): number {
  return values.reduce((total, value) => total + value, 0) / values.length;
}
