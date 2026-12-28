import type { ReactElement } from 'react';

import { AppText } from '@/ui/AppText';
import { Button } from '@/ui/Button';
import { Panel } from '@/ui/Panel';

import { useJournal, useJournalStore } from './JournalProvider';

export function SaveFailedNotice(): ReactElement | null {
  const { saveFailed } = useJournalStore();
  const { journal, replace } = useJournal();
  if (!saveFailed) return null;
  return (
    <Panel>
      <AppText variant="strong" colour="error" accessibilityRole="alert">
        Your last change is not saved.
      </AppText>
      <AppText>
        Free up some space on your phone, then try again before closing the app.
      </AppText>
      <Button
        kind="quiet"
        label="Try saving again"
        onPress={() => {
          replace(journal);
        }}
      />
    </Panel>
  );
}
