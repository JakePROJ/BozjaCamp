import {
  createContext,
  use,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactElement,
  type ReactNode,
} from 'react';

import { loadJournal, saveJournal, type LoadedJournal } from '@/data/journalStorage';
import type { Journal } from '@/domain/journal';

interface JournalStore {
  readonly state: { readonly kind: 'loading' } | LoadedJournal;
  /** True while the newest journal is on screen but not safely stored. */
  readonly saveFailed: boolean;
  readonly replace: (journal: Journal) => void;
  readonly reload: () => void;
}

const JournalContext = createContext<JournalStore | null>(null);

export function JournalProvider({
  children,
}: {
  readonly children: ReactNode;
}): ReactElement {
  const [state, setState] = useState<JournalStore['state']>({ kind: 'loading' });
  const [saveFailed, setSaveFailed] = useState(false);
  const lastSave = useRef(Promise.resolve());

  const reload = useCallback(() => {
    void loadJournal().then(setState);
  }, []);
  useEffect(reload, [reload]);

  const replace = useCallback((journal: Journal) => {
    setState({ kind: 'found', journal });
    // Saves run one after another so that an older one can never land last.
    lastSave.current = lastSave.current
      .then(() => saveJournal(journal))
      .then(
        () => {
          setSaveFailed(false);
        },
        () => {
          setSaveFailed(true);
        },
      );
  }, []);

  const store = useMemo(
    () => ({ state, saveFailed, replace, reload }),
    [state, saveFailed, replace, reload],
  );
  return <JournalContext value={store}>{children}</JournalContext>;
}

export function useJournalStore(): JournalStore {
  const store = use(JournalContext);
  if (store === null) throw new Error('useJournalStore needs a JournalProvider above it');
  return store;
}

interface OpenJournal {
  readonly journal: Journal;
  readonly replace: (journal: Journal) => void;
}

/** For screens that are only reachable once setup is finished. */
export function useJournal(): OpenJournal {
  const { state, replace } = useJournalStore();
  if (state.kind !== 'found') throw new Error('useJournal needs a finished setup');
  return { journal: state.journal, replace };
}
