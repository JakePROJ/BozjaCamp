import { addDays, parseLocalDate } from './localDate';
import { checkWeek, type WeekToCheck } from './weeklyCheck';
import { gramsFromKilograms } from './weight';

const weekStart = parseLocalDate('2026-12-28');

/** One weigh-in a day from the start of the week. The baseline is 90 kg and the goal 75 kg. */
function week(
  dailyKilograms: readonly number[],
  overrides: Partial<WeekToCheck> = {},
): WeekToCheck {
  return {
    weekStart,
    weighIns: dailyKilograms.map((kilograms, day) => ({
      date: addDays(weekStart, day),
      weight: gramsFromKilograms(kilograms),
    })),
    baseline: gramsFromKilograms(90),
    weeksSinceBaseline: 1,
    goal: gramsFromKilograms(75),
    ...overrides,
  };
}

describe('checkWeek', () => {
  it('is on track when the average is lower', () => {
    expect(checkWeek(week([89.8, 89.5, 89.2]))).toEqual({
      kind: 'onTrack',
      average: 89_500,
      changeGrams: -500,
    });
  });

  it('needs a change when the average is higher', () => {
    expect(checkWeek(week([90.2, 90.4, 90.6]))).toEqual({
      kind: 'needsChange',
      average: 90_400,
      changeGrams: 400,
    });
  });

  it('needs a change when the average is the same', () => {
    expect(checkWeek(week([89, 90, 91])).kind).toBe('needsChange');
  });

  it('treats a difference too small to be shown as the same', () => {
    expect(checkWeek(week([89.97, 89.97, 89.97])).kind).toBe('needsChange');
  });

  it('is not fooled by one heavy day at the end of a good week', () => {
    expect(checkWeek(week([89.6, 89.4, 89.2, 89, 90.3])).kind).toBe('onTrack');
  });

  it('allows a loss of exactly 1% and flags anything above it', () => {
    expect(checkWeek(week([89.1, 89.1, 89.1])).kind).toBe('onTrack');
    expect(checkWeek(week([89, 89, 89])).kind).toBe('losingTooFast');
  });

  it('allows more loss when weeks without a result were skipped', () => {
    const twoWeeks = week([88.5, 88.5, 88.5], { weeksSinceBaseline: 2 });
    expect(checkWeek(twoWeeks).kind).toBe('onTrack');
  });

  it('stops asking for loss once the goal is reached', () => {
    const goal = gramsFromKilograms(90);
    expect(checkWeek(week([90, 90, 90], { goal })).kind).toBe('goalReached');
  });

  it('gives no verdict on fewer than three weigh-ins', () => {
    expect(checkWeek(week([89, 88]))).toEqual({
      kind: 'notEnoughWeighIns',
      weighInCount: 2,
    });
  });

  it('ignores weigh-ins from the weeks either side', () => {
    const { weighIns } = week([89.5, 89.5, 89.5]);
    const outside = [-1, 7].map((day) => ({
      date: addDays(weekStart, day),
      weight: gramsFromKilograms(120),
    }));
    const result = checkWeek(week([], { weighIns: [...outside, ...weighIns] }));
    expect(result).toEqual({ kind: 'onTrack', average: 89_500, changeGrams: -500 });
  });
});
