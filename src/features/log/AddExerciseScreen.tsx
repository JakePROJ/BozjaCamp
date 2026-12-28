import type { ReactElement } from 'react';

import { addExercise, recentEntries } from '@/domain/journal';
import { useJournal } from '@/features/journal/JournalProvider';
import { useToday } from '@/features/journal/useToday';

import { LogEntryScreen } from './LogEntryScreen';

const MINUTE_RANGE = { min: 1, max: 600 };
const RECENT_LIMIT = 8;

export function AddExerciseScreen(): ReactElement {
  const { journal, replace } = useJournal();
  const date = useToday();
  const recent = recentEntries(journal.exercises, RECENT_LIMIT);
  return (
    <LogEntryScreen
      nameLabel="What did you do?"
      amountLabel="Minutes"
      unit="min"
      range={MINUTE_RANGE}
      recent={recent.map(({ name, minutes }) => ({ name, amount: minutes }))}
      onSave={({ name, amount }) => {
        replace(addExercise(journal, { date, name, minutes: amount }));
      }}
    />
  );
}
