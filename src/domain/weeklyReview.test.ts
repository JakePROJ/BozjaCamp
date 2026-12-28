import {
  addExercise,
  addFood,
  recordWeighIn,
  startJournal,
  type Journal,
} from './journal';
import { addDays, parseLocalDate } from './localDate';
import { reviewWeek, weekDueForReview, weekStartFor } from './weeklyReview';
import { gramsFromKilograms } from './weight';

const start = parseLocalDate('2026-12-28');
const weekTwo = addDays(start, 7);
const weekThree = addDays(start, 14);

const newJournal = startJournal({
  startDate: start,
  startWeight: gramsFromKilograms(90),
  goal: gramsFromKilograms(75),
  sex: 'male',
  dailyCalories: 1900,
});

/** Weighs in at the given weight on each day, counted from the start date. */
function weighing(journal: Journal, days: readonly number[], kilograms: number): Journal {
  const weight = gramsFromKilograms(kilograms);
  return days.reduce(
    (result, day) => recordWeighIn(result, { date: addDays(start, day), weight }),
    journal,
  );
}

describe('weekStartFor', () => {
  it('counts weeks from the start date', () => {
    expect(weekStartFor(start, addDays(start, 6))).toBe(start);
    expect(weekStartFor(start, weekTwo)).toBe(weekTwo);
  });
});

describe('weekDueForReview', () => {
  const reviewed = (weekStart = start): Journal => ({
    ...newJournal,
    reviews: [{ weekStart, change: { kind: 'keepGoing' } }],
  });

  it('is nothing until the first week is over', () => {
    expect(weekDueForReview(newJournal, addDays(start, 6))).toBeNull();
  });

  it('is the week that just finished', () => {
    expect(weekDueForReview(newJournal, weekTwo)).toBe(start);
  });

  it('is nothing once that week is reviewed', () => {
    expect(weekDueForReview(reviewed(), weekTwo)).toBeNull();
    expect(weekDueForReview(reviewed(), weekThree)).toBe(weekTwo);
  });

  it('skips older weeks after a break', () => {
    expect(weekDueForReview(newJournal, addDays(start, 30))).toBe(addDays(start, 21));
  });
});

describe('reviewWeek', () => {
  it('compares week one with the starting weight', () => {
    const { result } = reviewWeek(weighing(newJournal, [0, 1, 2], 89.5), start);
    expect(result).toMatchObject({ kind: 'onTrack', changeGrams: -500 });
  });

  it('compares later weeks with the week before', () => {
    const weekOne = weighing(newJournal, [0, 1, 2], 89.5);
    const { result } = reviewWeek(weighing(weekOne, [7, 8, 9], 89.5), weekTwo);
    expect(result).toMatchObject({ kind: 'needsChange', changeGrams: 0 });
  });

  it('looks further back when the week before had too few weigh-ins', () => {
    const weekOne = weighing(newJournal, [0, 1, 2], 89.5);
    const { result } = reviewWeek(weighing(weekOne, [14, 15, 16], 88.2), weekThree);
    expect(result).toMatchObject({ kind: 'onTrack', changeGrams: -1300 });
  });

  it('bases the change on what was eaten and done that week', () => {
    const eating = [0, 0, 1, 2, 3, 4, 7].reduce(
      (result, day) =>
        addFood(result, { date: addDays(start, day), name: 'Meal', calories: 1000 }),
      weighing(newJournal, [0, 1, 2], 90),
    );
    const walk = { date: start, name: 'Walk', minutes: 40 };
    const { change } = reviewWeek(addExercise(eating, walk), start);
    expect(change).toEqual({ kind: 'moveMore', weeklyMinutes: 70 });
  });

  it('asks for food logging when none was logged', () => {
    const { change } = reviewWeek(weighing(newJournal, [0, 1, 2], 90), start);
    expect(change).toEqual({ kind: 'logFoodMore' });
  });
});
