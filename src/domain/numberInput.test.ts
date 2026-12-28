import { parseNumber, parseNumberInRange } from './numberInput';

describe('parseNumber', () => {
  it.each([
    ['82', 82],
    [' 82.4 ', 82.4],
    ['82,4', 82.4],
  ])('reads %p as %p', (text, expected) => {
    expect(parseNumber(text)).toBe(expected);
  });

  it.each(['', 'abc', '-5', '1.2.3', '8e3', '1,000.5'])('rejects %p', (text) => {
    expect(parseNumber(text)).toBeNull();
  });
});

describe('parseNumberInRange', () => {
  const range = { min: 1, max: 600 };

  it('accepts both ends of the range', () => {
    expect(parseNumberInRange('1', range)).toBe(1);
    expect(parseNumberInRange('600', range)).toBe(600);
  });

  it.each(['0', '601', 'ten'])('rejects %p', (text) => {
    expect(parseNumberInRange(text, range)).toBeNull();
  });
});
