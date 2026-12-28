import { acceptReview, addExercise, addFood, startJournal } from '../domain/journal';
import { parseLocalDate } from '../domain/localDate';
import { gramsFromKilograms } from '../domain/weight';
import { loadJournal, saveJournal } from './journalStorage';
import { keyValueStore } from './keyValueStore';

jest.mock('./keyValueStore', () => ({
  keyValueStore: { read: jest.fn(), write: jest.fn() },
}));
const read = jest.mocked(keyValueStore.read);
const write = jest.mocked(keyValueStore.write);

const date = parseLocalDate('2026-12-28');
const emptyJournal = startJournal({
  startDate: date,
  startWeight: gramsFromKilograms(90),
  goal: gramsFromKilograms(75),
  sex: 'male',
  dailyCalories: 1900,
});
const withFood = addFood(emptyJournal, { date, name: 'Toast', calories: 200 });
const withExercise = addExercise(withFood, { date, name: 'Walk', minutes: 30 });
const journal = acceptReview(withExercise, {
  weekStart: date,
  change: { kind: 'moveMore', weeklyMinutes: 60 },
});

async function savedText(): Promise<string> {
  write.mockResolvedValueOnce();
  await saveJournal(journal);
  return write.mock.lastCall?.[1] ?? '';
}

describe('journal storage', () => {
  it('loads back exactly what was saved', async () => {
    read.mockResolvedValueOnce(await savedText());
    await expect(loadJournal()).resolves.toEqual({ kind: 'found', journal });
  });

  it('is empty before anything is saved', async () => {
    read.mockResolvedValueOnce(null);
    await expect(loadJournal()).resolves.toEqual({ kind: 'empty' });
  });

  it.each([
    ['broken text', (): string => '{'],
    ['an unknown version', (text: string) => text.replace('"version":1', '"version":2')],
    ['an impossible date', (text: string) => text.replaceAll('2026-12-28', '2026-02-30')],
    ['an impossible weight', (text: string) => text.replaceAll('90000', '-1')],
  ])('reports %s as unreadable, not empty', async (_name, damage) => {
    read.mockResolvedValueOnce(damage(await savedText()));
    await expect(loadJournal()).resolves.toEqual({ kind: 'unreadable' });
  });

  it('reports a storage failure as unreadable, not empty', async () => {
    read.mockRejectedValueOnce(new Error('disk error'));
    await expect(loadJournal()).resolves.toEqual({ kind: 'unreadable' });
  });

  it('passes on a failed save', async () => {
    write.mockRejectedValueOnce(new Error('disk full'));
    await expect(saveJournal(journal)).rejects.toThrow('disk full');
  });
});
