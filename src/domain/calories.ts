import type { Grams } from './weight';

export type Sex = 'female' | 'male';

/**
 * The lowest daily target the app will ever set: the bottom of the range the US National
 * Heart, Lung, and Blood Institute gives for losing weight safely.
 * https://www.nhlbi.nih.gov/health/educational/lose_wt/eat/calories
 */
export const MINIMUM_DAILY_CALORIES: Readonly<Record<Sex, number>> = {
  female: 1200,
  male: 1500,
};

/** From the same NHLBI page: 500 to 750 fewer a day loses about 0.5 kg a week. */
const DAILY_DEFICIT = 500;

/** Assumes little exercise. What the user logs is a bonus, not already counted. */
const SEDENTARY_FACTOR = 1.2;

const TARGET_STEP = 50;

const SEX_ADJUSTMENT: Readonly<Record<Sex, number>> = { female: -161, male: 5 };

export interface BodyDetails {
  readonly sex: Sex;
  readonly ageYears: number;
  readonly heightCm: number;
  readonly weight: Grams;
}

/** Mifflin-St Jeor resting energy. https://doi.org/10.1093/ajcn/51.2.241 */
function restingCalories({ sex, ageYears, heightCm, weight }: BodyDetails): number {
  return (weight / 1000) * 10 + heightCm * 6.25 - ageYears * 5 + SEX_ADJUSTMENT[sex];
}

export function startingDailyCalories(body: BodyDetails): number {
  const target = restingCalories(body) * SEDENTARY_FACTOR - DAILY_DEFICIT;
  const rounded = Math.round(target / TARGET_STEP) * TARGET_STEP;
  return Math.max(rounded, MINIMUM_DAILY_CALORIES[body.sex]);
}
