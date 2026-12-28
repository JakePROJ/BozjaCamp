import type { Sex } from './calories';
import type { Change } from './change';
import type { LocalDate } from './localDate';
import type { Grams, WeighIn } from './weight';

export interface Plan {
  readonly startDate: LocalDate;
  readonly startWeight: Grams;
  readonly goal: Grams;
  readonly sex: Sex;
  readonly dailyCalories: number;
}

export interface FoodEntry {
  readonly id: number;
  readonly date: LocalDate;
  readonly name: string;
  readonly calories: number;
}

export interface ExerciseEntry {
  readonly id: number;
  readonly date: LocalDate;
  readonly name: string;
  readonly minutes: number;
}

/** A finished week the user has seen, and the change they took from it. */
export interface Review {
  readonly weekStart: LocalDate;
  readonly change: Change;
}

/** Everything the app knows. Lists are oldest first. */
export interface Journal {
  readonly plan: Plan;
  readonly weighIns: readonly WeighIn[];
  readonly foods: readonly FoodEntry[];
  readonly exercises: readonly ExerciseEntry[];
  readonly reviews: readonly Review[];
}

export function startJournal(plan: Plan): Journal {
  const firstWeighIn = { date: plan.startDate, weight: plan.startWeight };
  return { plan, weighIns: [firstWeighIn], foods: [], exercises: [], reviews: [] };
}

/** One weigh-in a day: weighing in again replaces the earlier one. */
export function recordWeighIn(journal: Journal, weighIn: WeighIn): Journal {
  const otherDays = journal.weighIns.filter(({ date }) => date !== weighIn.date);
  return { ...journal, weighIns: [...otherDays, weighIn] };
}

export function addFood(journal: Journal, food: Omit<FoodEntry, 'id'>): Journal {
  return {
    ...journal,
    foods: [...journal.foods, { ...food, id: nextId(journal.foods) }],
  };
}

export function removeFood(journal: Journal, id: number): Journal {
  return { ...journal, foods: journal.foods.filter((food) => food.id !== id) };
}

export function addExercise(
  journal: Journal,
  exercise: Omit<ExerciseEntry, 'id'>,
): Journal {
  const added = { ...exercise, id: nextId(journal.exercises) };
  return { ...journal, exercises: [...journal.exercises, added] };
}

export function removeExercise(journal: Journal, id: number): Journal {
  return { ...journal, exercises: journal.exercises.filter((item) => item.id !== id) };
}

export function acceptReview(journal: Journal, review: Review): Journal {
  const { change } = review;
  const plan =
    change.kind === 'setCalories'
      ? { ...journal.plan, dailyCalories: change.dailyCalories }
      : journal.plan;
  return { ...journal, plan, reviews: [...journal.reviews, review] };
}

/** The latest distinct entries, newest first, so they can be repeated in one tap. */
export function recentEntries<Entry extends FoodEntry | ExerciseEntry>(
  entries: readonly Entry[],
  limit: number,
): Entry[] {
  const latestByName = new Map<string, Entry>();
  for (const entry of [...entries].reverse()) {
    const key = entry.name.toLowerCase();
    if (!latestByName.has(key)) latestByName.set(key, entry);
  }
  return [...latestByName.values()].slice(0, limit);
}

function nextId(entries: readonly { readonly id: number }[]): number {
  return entries.reduce((highest, { id }) => Math.max(highest, id), 0) + 1;
}
