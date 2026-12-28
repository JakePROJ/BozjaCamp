import type { ReactElement } from 'react';

import { addFood, recentEntries } from '@/domain/journal';
import { useJournal } from '@/features/journal/JournalProvider';
import { useToday } from '@/features/journal/useToday';

import { LogEntryScreen } from './LogEntryScreen';

const CALORIE_RANGE = { min: 1, max: 5000 };
const RECENT_LIMIT = 8;

export function AddFoodScreen(): ReactElement {
  const { journal, replace } = useJournal();
  const date = useToday();
  const recent = recentEntries(journal.foods, RECENT_LIMIT);
  return (
    <LogEntryScreen
      nameLabel="What did you eat or drink?"
      amountLabel="Calories (kcal)"
      unit="kcal"
      range={CALORIE_RANGE}
      recent={recent.map(({ name, calories }) => ({ name, amount: calories }))}
      onSave={({ name, amount }) => {
        replace(addFood(journal, { date, name, calories: amount }));
      }}
    />
  );
}
