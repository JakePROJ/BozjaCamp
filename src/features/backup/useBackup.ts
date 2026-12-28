import { router } from 'expo-router';
import { useState } from 'react';

import { backupFiles } from '@/data/backupFiles';
import { decodeJournal, encodeJournal } from '@/data/journalSchema';
import type { Journal } from '@/domain/journal';
import { useJournalStore } from '@/features/journal/JournalProvider';
import { useToday } from '@/features/journal/useToday';

type Progress =
  | { readonly kind: 'idle' }
  | { readonly kind: 'saved' }
  | { readonly kind: 'failed' }
  | { readonly kind: 'notABackup' }
  /** Waiting for the user to agree to lose what is on the phone now. */
  | { readonly kind: 'confirming'; readonly backup: Journal };

interface Backup {
  readonly journal: Journal | null;
  readonly progress: Progress;
  readonly save: (journal: Journal) => Promise<void>;
  readonly chooseFile: () => Promise<void>;
  readonly restore: (backup: Journal) => void;
}

export function useBackup(): Backup {
  const { state, replace } = useJournalStore();
  const today = useToday();
  const [progress, setProgress] = useState<Progress>({ kind: 'idle' });
  const journal = state.kind === 'found' ? state.journal : null;

  const save = async (toSave: Journal): Promise<void> => {
    try {
      const name = `bozjacamp-backup-${today}.json`;
      const isSaved = await backupFiles?.save(name, encodeJournal(toSave));
      setProgress({ kind: isSaved === true ? 'saved' : 'idle' });
    } catch {
      setProgress({ kind: 'failed' });
    }
  };

  const restore = (backup: Journal): void => {
    replace(backup);
    router.dismissTo('/');
  };

  const chooseFile = async (): Promise<void> => {
    try {
      const text = (await backupFiles?.open()) ?? null;
      if (text === null) return;
      const backup = decodeJournal(text);
      if (backup === null) setProgress({ kind: 'notABackup' });
      else if (journal === null) restore(backup);
      else setProgress({ kind: 'confirming', backup });
    } catch {
      setProgress({ kind: 'failed' });
    }
  };

  return { journal, progress, save, chooseFile, restore };
}
