import { suggestChange, type WeekHabits } from './change';
import { gramsFromKilograms } from './weight';

const average = gramsFromKilograms(90);
const needsChange = { kind: 'needsChange', average, changeGrams: 0 } as const;
const losingTooFast = { kind: 'losingTooFast', average, changeGrams: -1500 } as const;

/** Someone doing everything asked of them. */
const goodWeek: WeekHabits = {
  sex: 'male',
  dailyCalories: 1900,
  daysWithFood: 7,
  averageCalories: 1900,
  exerciseMinutes: 150,
};

describe('suggestChange when the week was not lighter', () => {
  it('asks for better food logging first', () => {
    const habits = { ...goodWeek, daysWithFood: 4, averageCalories: 2500 };
    expect(suggestChange(needsChange, habits)).toEqual({ kind: 'logFoodMore' });
  });

  it('then asks to meet the current target', () => {
    const habits = { ...goodWeek, averageCalories: 1901, exerciseMinutes: 0 };
    expect(suggestChange(needsChange, habits)).toEqual({ kind: 'meetTarget' });
  });

  it('then asks for more movement', () => {
    const habits = { ...goodWeek, exerciseMinutes: 60 };
    const change = { kind: 'moveMore', weeklyMinutes: 90 };
    expect(suggestChange(needsChange, habits)).toEqual(change);
  });

  it('only then lowers the calorie target', () => {
    const change = { kind: 'setCalories', dailyCalories: 1800 };
    expect(suggestChange(needsChange, goodWeek)).toEqual(change);
  });

  it('never lowers the target past the safe minimum', () => {
    const habits = { ...goodWeek, dailyCalories: 1550, averageCalories: 1550 };
    const change = { kind: 'setCalories', dailyCalories: 1500 };
    expect(suggestChange(needsChange, habits)).toEqual(change);
  });

  it('asks for more movement at the safe minimum', () => {
    const habits = { ...goodWeek, dailyCalories: 1500, averageCalories: 1500 };
    const change = { kind: 'moveMore', weeklyMinutes: 180 };
    expect(suggestChange(needsChange, habits)).toEqual(change);
  });
});

describe('suggestChange when losing too fast', () => {
  it('asks to eat up to the target when eating below it', () => {
    const habits = { ...goodWeek, averageCalories: 1400 };
    expect(suggestChange(losingTooFast, habits)).toEqual({ kind: 'eatUpToTarget' });
  });

  it.each([
    ['the target was met', goodWeek],
    [
      'too little food was logged to tell',
      { ...goodWeek, daysWithFood: 0, averageCalories: 0 },
    ],
  ])('raises the target when %s', (_reason, habits) => {
    const change = { kind: 'setCalories', dailyCalories: 2000 };
    expect(suggestChange(losingTooFast, habits)).toEqual(change);
  });
});

describe('suggestChange otherwise', () => {
  it('changes nothing when on track', () => {
    const onTrack = { kind: 'onTrack', average, changeGrams: -500 } as const;
    expect(suggestChange(onTrack, goodWeek)).toEqual({ kind: 'keepGoing' });
  });

  it('asks for weigh-ins when there are too few', () => {
    const result = { kind: 'notEnoughWeighIns', weighInCount: 1 } as const;
    expect(suggestChange(result, goodWeek)).toEqual({ kind: 'weighInMore' });
  });

  it('eats more at the goal until weight holds steady', () => {
    const losing = { kind: 'goalReached', average, changeGrams: -300 } as const;
    const steady = { ...losing, changeGrams: 0 };
    const eatMore = { kind: 'setCalories', dailyCalories: 2000 };
    expect(suggestChange(losing, goodWeek)).toEqual(eatMore);
    expect(suggestChange(steady, goodWeek)).toEqual({ kind: 'keepGoing' });
  });
});
