import { router } from 'expo-router';
import type { ReactElement } from 'react';

import type { Journal } from '@/domain/journal';
import type { LocalDate } from '@/domain/localDate';
import {
  exerciseMinutesInWeek,
  weekDueForReview,
  weekStartFor,
} from '@/domain/weeklyReview';
import { changeText } from '@/features/review/reviewText';
import { AppText } from '@/ui/AppText';
import { Button } from '@/ui/Button';
import { Panel } from '@/ui/Panel';

interface WeekPanelProps {
  readonly journal: Journal;
  readonly today: LocalDate;
}

/** Offers the weekly review when it is due. Otherwise reminds the user of their change. */
export function WeekPanel({ journal, today }: WeekPanelProps): ReactElement | null {
  if (weekDueForReview(journal, today) !== null) {
    return (
      <Panel>
        <AppText variant="heading">Your week is done</AppText>
        <Button
          testID="open-review"
          label="See how it went"
          onPress={() => {
            router.push('/review');
          }}
        />
      </Panel>
    );
  }

  const change = journal.reviews.at(-1)?.change;
  if (change === undefined || change.kind === 'keepGoing') return null;
  const minutes = exerciseMinutesInWeek(
    journal,
    weekStartFor(journal.plan.startDate, today),
  );
  return (
    <Panel>
      <AppText variant="strong">{changeText(change).title}</AppText>
      {change.kind === 'moveMore' && (
        <AppText>{`${String(minutes)} minutes done so far`}</AppText>
      )}
    </Panel>
  );
}
