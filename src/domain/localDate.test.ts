import { addDays, daysBetween, parseLocalDate } from './localDate';

describe('parseLocalDate', () => {
  it('accepts a calendar day', () => {
    expect(parseLocalDate('2028-02-29')).toBe('2028-02-29');
  });

  it.each(['2026-02-30', '2026-13-01', '28/12/2026', '2026-1-1', ''])(
    'rejects %p',
    (value) => {
      expect(() => parseLocalDate(value)).toThrow(RangeError);
    },
  );
});

describe('addDays', () => {
  it.each([
    ['2026-12-28', 7, '2027-01-04'],
    ['2027-03-27', 2, '2027-03-29'], // UK clocks go forward on the 28th
    ['2027-01-01', -1, '2026-12-31'],
  ])('%s plus %i days is %s', (start, days, expected) => {
    expect(addDays(parseLocalDate(start), days)).toBe(expected);
  });
});

describe('daysBetween', () => {
  it('counts days across a clock change', () => {
    const before = parseLocalDate('2027-03-27');
    expect(daysBetween(before, parseLocalDate('2027-03-29'))).toBe(2);
  });
});
