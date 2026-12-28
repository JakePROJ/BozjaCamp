import { addExercise, addFood, recordWeighIn, startJournal } from './journal';
import { addDays, parseLocalDate } from './localDate';
import { latestWeight, summariseDay } from './today';
import { gramsFromKilograms } from './weight';

const start = parseLocalDate('2026-12-28');
const tomorrow = addDays(start, 1);
const journal = startJournal({
  startDate: start,
  startWeight: gramsFromKilograms(90),
  goal: gramsFromKilograms(75),
  sex: 'male',
  dailyCalories: 1900,
});

describe('summariseDay', () => {
  it('counts only that day', () => {
    const today = addFood(journal, { date: start, name: 'Pizza', calories: 2000 });
    const both = addFood(today, { date: tomorrow, name: 'Soup', calories: 300 });
    const filled = addExercise(both, { date: tomorrow, name: 'Walk', minutes: 30 });
    expect(summariseDay(filled, start)).toMatchObject({
      caloriesEaten: 2000,
      caloriesLeft: -100,
      exercises: [],
      weighedIn: true,
    });
    expect(summariseDay(filled, tomorrow)).toMatchObject({
      caloriesLeft: 1600,
      weighedIn: false,
    });
  });
});

describe('latestWeight', () => {
  it('goes by date, whatever order weigh-ins were recorded in', () => {
    const later = recordWeighIn(journal, {
      date: tomorrow,
      weight: gramsFromKilograms(89),
    });
    const corrected = recordWeighIn(later, {
      date: start,
      weight: gramsFromKilograms(91),
    });
    expect(latestWeight(corrected)).toBe(89_000);
  });
});
