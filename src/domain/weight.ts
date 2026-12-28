import type { LocalDate } from './localDate';

/** Body weight in whole grams. Integers keep comparisons exact. */
export type Grams = number & { readonly __brand: 'Grams' };

export interface WeighIn {
  readonly date: LocalDate;
  readonly weight: Grams;
}

/** Weights are shown to 0.1 kg, so they are compared at 0.1 kg too. */
const DISPLAY_STEP_GRAMS = 100;

export function gramsFromKilograms(kilograms: number): Grams {
  if (!Number.isFinite(kilograms) || kilograms <= 0) {
    throw new RangeError(
      `Weight must be a positive number of kilograms: ${String(kilograms)}`,
    );
  }
  return Math.round(kilograms * 1000) as Grams;
}

export function roundToDisplayStep(grams: number): Grams {
  return (Math.round(grams / DISPLAY_STEP_GRAMS) * DISPLAY_STEP_GRAMS) as Grams;
}

export function formatKilograms(grams: number): string {
  return `${(roundToDisplayStep(grams) / 1000).toFixed(1)} kg`;
}
