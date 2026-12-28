import { formatKilograms, gramsFromKilograms, roundToDisplayStep } from './weight';

describe('gramsFromKilograms', () => {
  it('converts to whole grams', () => {
    expect(gramsFromKilograms(82.4)).toBe(82_400);
  });

  it.each([0, -1, Number.NaN, Number.POSITIVE_INFINITY])('rejects %p', (value) => {
    expect(() => gramsFromKilograms(value)).toThrow(RangeError);
  });
});

describe('roundToDisplayStep', () => {
  it('rounds to the nearest 0.1 kg', () => {
    expect(roundToDisplayStep(82_449)).toBe(82_400);
    expect(roundToDisplayStep(82_450)).toBe(82_500);
  });
});

describe('formatKilograms', () => {
  it('always shows one decimal place', () => {
    expect(formatKilograms(82_000)).toBe('82.0 kg');
  });
});
