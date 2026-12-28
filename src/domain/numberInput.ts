export interface NumberRange {
  readonly min: number;
  readonly max: number;
}

const DECIMAL = /^\d+([.,]\d+)?$/;

/** Reads what someone typed. Accepts a decimal comma. Returns null if it is not a number. */
export function parseNumber(text: string): number | null {
  const trimmed = text.trim();
  return DECIMAL.test(trimmed) ? Number(trimmed.replace(',', '.')) : null;
}

export function parseNumberInRange(text: string, range: NumberRange): number | null {
  const value = parseNumber(text);
  return value !== null && value >= range.min && value <= range.max ? value : null;
}
