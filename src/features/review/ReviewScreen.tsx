import { router } from 'expo-router';
import type { ReactElement } from 'react';

import { acceptReview } from '@/domain/journal';
import { reviewWeek, weekDueForReview } from '@/domain/weeklyReview';
import { useJournal } from '@/features/journal/JournalProvider';
import { useToday } from '@/features/journal/useToday';
import { AppText } from '@/ui/AppText';
import { Button } from '@/ui/Button';
import { Panel } from '@/ui/Panel';
import { Screen } from '@/ui/Screen';

import { changeText, resultText } from './reviewText';

export function ReviewScreen(): ReactElement | null {
  const { journal, replace } = useJournal();
  const weekStart = weekDueForReview(journal, useToday());
  if (weekStart === null) return null;

  const { result, change } = reviewWeek(journal, weekStart);
  const outcome = resultText(result);
  const next = changeText(change);
  return (
    <Screen top="header">
      <AppText variant="title">{outcome.title}</AppText>
      <AppText>{outcome.detail}</AppText>
      <Panel>
        <AppText colour="mutedText">This week</AppText>
        <AppText variant="heading">{next.title}</AppText>
        <AppText>{next.detail}</AppText>
      </Panel>
      <Button
        testID="accept"
        label={change.kind === 'keepGoing' ? 'Carry on' : 'I’ll do this'}
        onPress={() => {
          replace(acceptReview(journal, { weekStart, change }));
          router.back();
        }}
      />
    </Screen>
  );
}
