import { startingDailyCalories } from './calories';
import { gramsFromKilograms } from './weight';

describe('startingDailyCalories', () => {
  it('sets a target 500 below what the body uses', () => {
    // 900 + 1125 - 175 + 5 = 1855 at rest, 2226 with daily life, 1726 after the deficit.
    const body = { sex: 'male', ageYears: 35, heightCm: 180 } as const;
    expect(startingDailyCalories({ ...body, weight: gramsFromKilograms(90) })).toBe(1750);
  });

  it.each([
    ['female', 1200],
    ['male', 1500],
  ] as const)('never goes below the safe minimum for %s', (sex, minimum) => {
    const body = { sex, ageYears: 80, heightCm: 150, weight: gramsFromKilograms(50) };
    expect(startingDailyCalories(body)).toBe(minimum);
  });
});
