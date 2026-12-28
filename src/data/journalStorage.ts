import type { Journal } from '../domain/journal';
import { decodeJournal, encodeJournal } from './journalSchema';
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
    const journal = decodeJournal(text);
    return journal === null ? { kind: 'unreadable' } : { kind: 'found', journal };
  } catch {
    return { kind: 'unreadable' };
  }
}

export function saveJournal(journal: Journal): Promise<void> {
  return keyValueStore.write(JOURNAL_KEY, encodeJournal(journal));
}
