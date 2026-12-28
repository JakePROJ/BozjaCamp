import type { ExerciseEntry, FoodEntry, Journal } from './journal';
import type { LocalDate } from './localDate';
import type { Grams, WeighIn } from './weight';

export interface DaySummary {
  readonly foods: readonly FoodEntry[];
  readonly exercises: readonly ExerciseEntry[];
  readonly caloriesEaten: number;
  /** Negative once the user has eaten more than their target. */
  readonly caloriesLeft: number;
  readonly weighedIn: boolean;
}

export function summariseDay(journal: Journal, date: LocalDate): DaySummary {
  const foods = journal.foods.filter((food) => food.date === date);
  const caloriesEaten = foods.reduce((total, { calories }) => total + calories, 0);
  return {
    foods,
    exercises: journal.exercises.filter((exercise) => exercise.date === date),
    caloriesEaten,
    caloriesLeft: journal.plan.dailyCalories - caloriesEaten,
    weighedIn: journal.weighIns.some((weighIn) => weighIn.date === date),
  };
}

export function latestWeight({ plan, weighIns }: Journal): Grams {
  const first: WeighIn = { date: plan.startDate, weight: plan.startWeight };
  return weighIns.reduce((last, next) => (next.date >= last.date ? next : last), first)
    .weight;
}
