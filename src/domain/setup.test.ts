import { parseLocalDate } from './localDate';
import { createPlan, lowestHealthyKilograms, type SetupAnswers } from './setup';

const today = parseLocalDate('2026-12-28');
const answers: SetupAnswers = {
  sex: 'male',
  ageYears: 35,
  heightCm: 180,
  weightKg: 90,
  goalKg: 75,
};

describe('createPlan', () => {
  it('turns good answers into a plan', () => {
    expect(createPlan(answers, today)).toEqual({
      kind: 'ready',
      plan: {
        startDate: today,
        startWeight: 90_000,
        goal: 75_000,
        sex: 'male',
        dailyCalories: 1750,
      },
    });
  });

  it('lists every answer that is missing or impossible', () => {
    const bad = { ...answers, sex: null, ageYears: null, heightCm: 1.8, goalKg: 7500 };
    expect(createPlan(bad, today)).toEqual({
      kind: 'rejected',
      problem: {
        kind: 'missingOrImpossible',
        fields: ['sex', 'ageYears', 'heightCm', 'goalKg'],
      },
    });
  });

  it('rejects impossible answers even when none are missing', () => {
    expect(createPlan({ ...answers, weightKg: 9 }, today)).toMatchObject({
      problem: { kind: 'missingOrImpossible', fields: ['weightKg'] },
    });
  });

  it('is for adults only', () => {
    expect(createPlan({ ...answers, ageYears: 18 }, today).kind).toBe('ready');
    expect(createPlan({ ...answers, ageYears: 17 }, today)).toMatchObject({
      problem: { kind: 'under18' },
    });
  });

  it('refuses a goal below a healthy weight', () => {
    const lowestGoalKg = lowestHealthyKilograms(180);
    expect(createPlan({ ...answers, goalKg: lowestGoalKg }, today).kind).toBe('ready');
    expect(createPlan({ ...answers, goalKg: lowestGoalKg - 0.1 }, today)).toEqual({
      kind: 'rejected',
      problem: { kind: 'goalUnhealthy', lowestGoalKg: 60 },
    });
  });

  it('refuses a goal that is not lower than the current weight', () => {
    expect(createPlan({ ...answers, goalKg: 90 }, today)).toMatchObject({
      problem: { kind: 'goalNotLower' },
    });
  });
});
