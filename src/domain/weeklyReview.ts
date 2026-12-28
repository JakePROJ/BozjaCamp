import { suggestChange, type Change, type WeekHabits } from './change';
import type { Journal } from './journal';
import { addDays, daysBetween, type LocalDate } from './localDate';
import { checkWeek, DAYS_PER_WEEK, type WeeklyResult } from './weeklyCheck';
import type { Grams } from './weight';

export interface WeeklyReview {
  readonly weekStart: LocalDate;
  readonly result: WeeklyResult;
  readonly change: Change;
}

interface Baseline {
  readonly weekStart: LocalDate;
  readonly weight: Grams;
}

/** Weeks run from the day the user started, not from Monday. */
export function weekStartFor(startDate: LocalDate, date: LocalDate): LocalDate {
  const weeks = Math.floor(daysBetween(startDate, date) / DAYS_PER_WEEK);
  return addDays(startDate, weeks * DAYS_PER_WEEK);
}

/** The latest finished week, unless it has been reviewed. Older missed weeks are skipped. */
export function weekDueForReview(journal: Journal, today: LocalDate): LocalDate | null {
  const { startDate } = journal.plan;
  const lastFinished = addDays(weekStartFor(startDate, today), -DAYS_PER_WEEK);
  const reviewed = journal.reviews.some(({ weekStart }) => weekStart >= lastFinished);
  return lastFinished < startDate || reviewed ? null : lastFinished;
}

export function reviewWeek(journal: Journal, weekStart: LocalDate): WeeklyReview {
  const result = resultFor(journal, weekStart);
  return {
    weekStart,
    result,
    change: suggestChange(result, habitsIn(journal, weekStart)),
  };
}

export function exerciseMinutesInWeek(journal: Journal, weekStart: LocalDate): number {
  return sum(inWeek(journal.exercises, weekStart).map(({ minutes }) => minutes));
}

function resultFor(journal: Journal, weekStart: LocalDate): WeeklyResult {
  const baseline = baselineBefore(journal, weekStart);
  const weeksSince = daysBetween(baseline.weekStart, weekStart) / DAYS_PER_WEEK;
  return checkWeek({
    weekStart,
    weighIns: journal.weighIns,
    baseline: baseline.weight,
    weeksSinceBaseline: Math.max(weeksSince, 1),
    goal: journal.plan.goal,
  });
}

function baselineBefore({ plan, weighIns }: Journal, weekStart: LocalDate): Baseline {
  let baseline: Baseline = { weekStart: plan.startDate, weight: plan.startWeight };
  for (let week = plan.startDate; week < weekStart; week = addDays(week, DAYS_PER_WEEK)) {
    const result = checkWeek({
      weekStart: week,
      weighIns,
      baseline: baseline.weight,
      weeksSinceBaseline: 1,
      goal: plan.goal,
    });
    if (result.kind !== 'notEnoughWeighIns') {
      baseline = { weekStart: week, weight: result.average };
    }
  }
  return baseline;
}

function habitsIn(journal: Journal, weekStart: LocalDate): WeekHabits {
  const foods = inWeek(journal.foods, weekStart);
  const daysWithFood = new Set(foods.map(({ date }) => date)).size;
  const totalCalories = sum(foods.map(({ calories }) => calories));
  return {
    sex: journal.plan.sex,
    dailyCalories: journal.plan.dailyCalories,
    daysWithFood,
    averageCalories: daysWithFood === 0 ? 0 : Math.round(totalCalories / daysWithFood),
    exerciseMinutes: exerciseMinutesInWeek(journal, weekStart),
  };
}

function inWeek<Entry extends { readonly date: LocalDate }>(
  entries: readonly Entry[],
  weekStart: LocalDate,
): Entry[] {
  const nextWeekStart = addDays(weekStart, DAYS_PER_WEEK);
  return entries.filter(({ date }) => date >= weekStart && date < nextWeekStart);
}

function sum(values: readonly number[]): number {
  return values.reduce((total, value) => total + value, 0);
}
