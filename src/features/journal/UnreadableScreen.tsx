import type { ReactElement } from 'react';

import { AppText } from '@/ui/AppText';
import { Button } from '@/ui/Button';
import { Screen } from '@/ui/Screen';

import { useJournalStore } from './JournalProvider';

export function UnreadableScreen(): ReactElement {
  const { reload } = useJournalStore();
  return (
    <Screen>
      <AppText variant="title">Your data could not be opened</AppText>
      <AppText>
        Nothing has been deleted. Try again, or update the app if you can.
      </AppText>
      <Button label="Try again" onPress={reload} />
    </Screen>
  );
}
