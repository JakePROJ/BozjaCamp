/** A calendar day in the user's own time zone, as YYYY-MM-DD. Sorts chronologically. */
export type LocalDate = string & { readonly __brand: 'LocalDate' };

const MS_PER_DAY = 86_400_000;
const FORMAT = /^\d{4}-\d{2}-\d{2}$/;

const toLocalDate = (utcMidnight: Date): LocalDate =>
  utcMidnight.toISOString().slice(0, 10) as LocalDate;

export function isLocalDate(value: string): value is LocalDate {
  const time = FORMAT.test(value) ? Date.parse(value) : Number.NaN;
  // Some engines roll impossible days such as 30 February forward, so compare back.
  return !Number.isNaN(time) && toLocalDate(new Date(time)) === value;
}

export function parseLocalDate(value: string): LocalDate {
  if (!isLocalDate(value)) {
    throw new RangeError(`Not a valid YYYY-MM-DD date: ${value}`);
  }
  return value;
}

/** Works in UTC so that daylight saving changes never add or drop a day. */
export function addDays(date: LocalDate, days: number): LocalDate {
  return toLocalDate(new Date(Date.parse(date) + days * MS_PER_DAY));
}

export function daysBetween(earlier: LocalDate, later: LocalDate): number {
  return (Date.parse(later) - Date.parse(earlier)) / MS_PER_DAY;
}
