import type { SetupAnswers, SetupProblem } from '@/domain/setup';

export type SetupErrors = Partial<Record<keyof SetupAnswers, string>>;

const FIELD_ERRORS: Readonly<Record<keyof SetupAnswers, string>> = {
  sex: 'Choose one.',
  ageYears: 'Enter your age in years.',
  heightCm: 'Enter your height in cm, such as 175.',
  weightKg: 'Enter your weight in kg, such as 82.4.',
  goalKg: 'Enter your goal in kg, such as 75.',
};

export function setupErrors(problem: SetupProblem): SetupErrors {
  switch (problem.kind) {
    case 'missingOrImpossible':
      return Object.fromEntries(
        problem.fields.map((field) => [field, FIELD_ERRORS[field]]),
      );
    case 'under18':
      return {
        ageYears: 'This app is for adults only. Speak to a GP about your weight.',
      };
    case 'goalNotLower':
      return { goalKg: 'Your goal needs to be lower than your weight now.' };
    case 'goalUnhealthy':
      return {
        goalKg: `For your height, the lowest healthy goal is ${problem.lowestGoalKg.toFixed(1)} kg.`,
      };
  }
}
