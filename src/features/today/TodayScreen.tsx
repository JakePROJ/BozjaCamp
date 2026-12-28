import type { ReactElement } from 'react';
import { View } from 'react-native';

import { removeExercise, removeFood } from '@/domain/journal';
import { latestWeight, summariseDay } from '@/domain/today';
import { formatKilograms } from '@/domain/weight';
import { BackupLink } from '@/features/backup/BackupLink';
import { useJournal } from '@/features/journal/JournalProvider';
import { SaveFailedNotice } from '@/features/journal/SaveFailedNotice';
import { useToday } from '@/features/journal/useToday';
import { AppText } from '@/ui/AppText';
import { Divider } from '@/ui/Divider';
import { Screen } from '@/ui/Screen';

import { CalorieSummary } from './CalorieSummary';
import { EntryList } from './EntryList';
import { TodayActions } from './TodayActions';
import { WeekPanel } from './WeekPanel';
import { weightText } from './weightText';

export function TodayScreen(): ReactElement {
  const { journal, replace } = useJournal();
  const today = useToday();
  const day = summariseDay(journal, today);
  return (
    <Screen top="scene">
      <SaveFailedNotice />
      <WeekPanel journal={journal} today={today} />
      <CalorieSummary day={day} dailyCalories={journal.plan.dailyCalories} />
      <TodayActions weighedIn={day.weighedIn} />
      <Divider />
      <View>
        <AppText variant="heading">{formatKilograms(latestWeight(journal))}</AppText>
        <AppText colour="mutedText">{weightText(journal)}</AppText>
      </View>
      <EntryList
        title="Food today"
        entries={day.foods.map(({ id, name, calories }) => ({
          id,
          name,
          amount: `${String(calories)} kcal`,
        }))}
        onRemove={(id) => {
          replace(removeFood(journal, id));
        }}
      />
      <EntryList
        title="Exercise today"
        entries={day.exercises.map(({ id, name, minutes }) => ({
          id,
          name,
          amount: `${String(minutes)} min`,
        }))}
        onRemove={(id) => {
          replace(removeExercise(journal, id));
        }}
      />
      <BackupLink label="Back up or restore" />
    </Screen>
  );
}
