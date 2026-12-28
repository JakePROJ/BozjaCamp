import { startingDailyCalories, type Sex } from './calories';
import type { Plan } from './journal';
import type { LocalDate } from './localDate';
import type { NumberRange } from './numberInput';
import { gramsFromKilograms } from './weight';

/**
 * The bottom of the healthy range for adults, from NICE.
 * https://www.nice.org.uk/guidance/NG7/chapter/glossary
 */
const LOWEST_HEALTHY_BMI = 18.5;

const MINIMUM_AGE = 18;

export const WEIGHT_RANGE_KG: NumberRange = { min: 35, max: 350 };
const HEIGHT_RANGE_CM: NumberRange = { min: 120, max: 230 };
const AGE_RANGE: NumberRange = { min: 1, max: 110 };

/** What was typed, with null for anything missing or not a number. */
export interface SetupAnswers {
  readonly sex: Sex | null;
  readonly ageYears: number | null;
  readonly heightCm: number | null;
  readonly weightKg: number | null;
  readonly goalKg: number | null;
}

type CompleteAnswers = {
  readonly [Field in keyof SetupAnswers]: NonNullable<SetupAnswers[Field]>;
};

export type SetupProblem =
  | {
      readonly kind: 'missingOrImpossible';
      readonly fields: readonly (keyof SetupAnswers)[];
    }
  | { readonly kind: 'under18' }
  | { readonly kind: 'goalNotLower' }
  | { readonly kind: 'goalUnhealthy'; readonly lowestGoalKg: number };

export type SetupResult =
  | { readonly kind: 'ready'; readonly plan: Plan }
  | { readonly kind: 'rejected'; readonly problem: SetupProblem };

export function createPlan(answers: SetupAnswers, today: LocalDate): SetupResult {
  const fields = unusableFields(answers);
  if (!isComplete(answers) || fields.length > 0) {
    return { kind: 'rejected', problem: { kind: 'missingOrImpossible', fields } };
  }
  const problem = findProblem(answers);
  if (problem !== null) return { kind: 'rejected', problem };

  const { sex, ageYears, heightCm } = answers;
  const weight = gramsFromKilograms(answers.weightKg);
  const plan: Plan = {
    startDate: today,
    startWeight: weight,
    goal: gramsFromKilograms(answers.goalKg),
    sex,
    dailyCalories: startingDailyCalories({ sex, ageYears, heightCm, weight }),
  };
  return { kind: 'ready', plan };
}

/** Rounded up to 0.1 kg so that the suggested goal is itself accepted. */
export function lowestHealthyKilograms(heightCm: number): number {
  const heightMetres = heightCm / 100;
  return Math.ceil(LOWEST_HEALTHY_BMI * heightMetres * heightMetres * 10) / 10;
}

function findProblem(answers: CompleteAnswers): SetupProblem | null {
  if (answers.ageYears < MINIMUM_AGE) return { kind: 'under18' };
  const lowestGoalKg = lowestHealthyKilograms(answers.heightCm);
  if (answers.goalKg < lowestGoalKg) return { kind: 'goalUnhealthy', lowestGoalKg };
  if (answers.goalKg >= answers.weightKg) return { kind: 'goalNotLower' };
  return null;
}

function isComplete(answers: SetupAnswers): answers is CompleteAnswers {
  return Object.values(answers).every((answer) => answer !== null);
}

function unusableFields(answers: SetupAnswers): (keyof SetupAnswers)[] {
  const usable: Record<keyof SetupAnswers, boolean> = {
    sex: answers.sex !== null,
    ageYears: isWithin(answers.ageYears, AGE_RANGE),
    heightCm: isWithin(answers.heightCm, HEIGHT_RANGE_CM),
    weightKg: isWithin(answers.weightKg, WEIGHT_RANGE_KG),
    goalKg: isWithin(answers.goalKg, WEIGHT_RANGE_KG),
  };
  const fields = ['sex', 'ageYears', 'heightCm', 'weightKg', 'goalKg'] as const;
  return fields.filter((field) => !usable[field]);
}

function isWithin(value: number | null, { min, max }: NumberRange): boolean {
  return value !== null && value >= min && value <= max;
}
