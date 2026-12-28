import { z } from 'zod';

import { isLocalDate, type LocalDate } from '../domain/localDate';
import type { Journal } from '../domain/journal';
import type { Grams } from '../domain/weight';

export const SCHEMA_VERSION = 1;

const localDate = z.custom<LocalDate>(
  (value) => typeof value === 'string' && isLocalDate(value),
);
const grams = z.custom<Grams>((value) => Number.isInteger(value) && Number(value) > 0);
const wholeNumber = z.int().nonnegative();
const entry = { id: wholeNumber, date: localDate, name: z.string() };

const change = z.discriminatedUnion('kind', [
  z.object({ kind: z.literal('keepGoing') }),
  z.object({ kind: z.literal('weighInMore') }),
  z.object({ kind: z.literal('logFoodMore') }),
  z.object({ kind: z.literal('meetTarget') }),
  z.object({ kind: z.literal('eatUpToTarget') }),
  z.object({ kind: z.literal('moveMore'), weeklyMinutes: wholeNumber }),
  z.object({ kind: z.literal('setCalories'), dailyCalories: wholeNumber }),
]);

const journal: z.ZodType<Journal> = z.object({
  plan: z.object({
    startDate: localDate,
    startWeight: grams,
    goal: grams,
    sex: z.enum(['female', 'male']),
    dailyCalories: wholeNumber,
  }),
  weighIns: z.array(z.object({ date: localDate, weight: grams })),
  foods: z.array(z.object({ ...entry, calories: wholeNumber })),
  exercises: z.array(z.object({ ...entry, minutes: wholeNumber })),
  reviews: z.array(z.object({ weekStart: localDate, change })),
});

export const storedJournal = z.object({ version: z.literal(SCHEMA_VERSION), journal });
