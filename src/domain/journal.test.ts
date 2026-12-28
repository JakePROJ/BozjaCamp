import {
  acceptReview,
  addExercise,
  addFood,
  recentEntries,
  recordWeighIn,
  removeExercise,
  removeFood,
  startJournal,
} from './journal';
import { parseLocalDate } from './localDate';
import { gramsFromKilograms } from './weight';

const today = parseLocalDate('2026-12-28');
const journal = startJournal({
  startDate: today,
  startWeight: gramsFromKilograms(90),
  goal: gramsFromKilograms(75),
  sex: 'male',
  dailyCalories: 1900,
});
const toast = { date: today, name: 'Toast', calories: 200 };
const walk = { date: today, name: 'Walk', minutes: 30 };

describe('journal', () => {
  it('counts the starting weight as the first weigh-in', () => {
    expect(journal.weighIns).toEqual([{ date: today, weight: 90_000 }]);
  });

  it('keeps one weigh-in a day', () => {
    const weight = gramsFromKilograms(89);
    const result = recordWeighIn(journal, { date: today, weight });
    expect(result.weighIns).toEqual([{ date: today, weight }]);
  });

  it('adds and removes food', () => {
    const both = addFood(addFood(journal, toast), toast);
    expect(both.foods.map(({ id }) => id)).toEqual([1, 2]);
    expect(removeFood(both, 1).foods.map(({ id }) => id)).toEqual([2]);
  });

  it('adds and removes exercise', () => {
    const both = addExercise(addExercise(journal, walk), walk);
    expect(removeExercise(both, 2).exercises).toEqual([{ ...walk, id: 1 }]);
  });
});

describe('acceptReview', () => {
  it('applies a new calorie target', () => {
    const change = { kind: 'setCalories', dailyCalories: 1800 } as const;
    const result = acceptReview(journal, { weekStart: today, change });
    expect(result.plan.dailyCalories).toBe(1800);
    expect(result.reviews).toEqual([{ weekStart: today, change }]);
  });

  it('leaves the target alone for any other change', () => {
    const change = { kind: 'keepGoing' } as const;
    expect(acceptReview(journal, { weekStart: today, change }).plan).toBe(journal.plan);
  });
});

describe('recentEntries', () => {
  it('lists the newest version of each name first, up to the limit', () => {
    const names = ['Toast', 'Soup', 'Apple', 'toast'];
    const filled = names.reduce(
      (result, name, index) => addFood(result, { ...toast, name, calories: index + 1 }),
      journal,
    );
    const recent = recentEntries(filled.foods, 2);
    expect(recent.map(({ name, calories }) => [name, calories])).toEqual([
      ['toast', 4],
      ['Apple', 3],
    ]);
  });
});
