import type { Journal } from '../domain/journal';
import { SCHEMA_VERSION, storedJournal } from './journalSchema';
import { keyValueStore } from './keyValueStore';

const JOURNAL_KEY = 'journal';

export type LoadedJournal =
  | { readonly kind: 'empty' }
  | { readonly kind: 'found'; readonly journal: Journal }
  /** Something is stored but cannot be understood. It must not be overwritten. */
  | { readonly kind: 'unreadable' };

export async function loadJournal(): Promise<LoadedJournal> {
  try {
    const text = await keyValueStore.read(JOURNAL_KEY);
    if (text === null) return { kind: 'empty' };
    return { kind: 'found', journal: storedJournal.parse(JSON.parse(text)).journal };
  } catch {
    return { kind: 'unreadable' };
  }
}

export function saveJournal(journal: Journal): Promise<void> {
  const text = JSON.stringify({ version: SCHEMA_VERSION, journal });
  return keyValueStore.write(JOURNAL_KEY, text);
}
