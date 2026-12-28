import type { ReactElement } from 'react';

import { latestWeight } from '@/domain/today';
import { formatKilograms } from '@/domain/weight';
import { AppText } from '@/ui/AppText';
import { Button } from '@/ui/Button';
import { Panel } from '@/ui/Panel';
import { Screen } from '@/ui/Screen';

import { useBackup } from './useBackup';

const MESSAGES = {
  saved: 'Backup saved.',
  failed: 'That did not work. Please try again.',
  notABackup: 'That file is not a BozjaCamp backup. Nothing has changed.',
} as const;

export function BackupScreen(): ReactElement {
  const { journal, progress, save, chooseFile, restore } = useBackup();
  return (
    <Screen top="header">
      <AppText>
        Your data is only on this phone. Deleting the app deletes it too, so save a backup
        now and then. The file contains your weight and everything you have logged.
      </AppText>
      {journal !== null && (
        <Button
          testID="save-backup"
          label="Save a backup"
          onPress={() => {
            void save(journal);
          }}
        />
      )}
      <Button
        testID="restore-backup"
        kind={journal === null ? 'main' : 'quiet'}
        label="Restore a backup"
        onPress={() => {
          void chooseFile();
        }}
      />
      {progress.kind === 'confirming' && (
        <Panel>
          <AppText variant="heading">Replace what is on this phone?</AppText>
          <AppText>
            {`In the backup, your latest weight is ${formatKilograms(latestWeight(progress.backup))}. Everything logged on this phone will be replaced.`}
          </AppText>
          <Button
            testID="confirm-restore"
            label="Replace it"
            onPress={() => {
              restore(progress.backup);
            }}
          />
        </Panel>
      )}
      {progress.kind in MESSAGES && (
        <AppText variant="strong" accessibilityRole="alert">
          {MESSAGES[progress.kind as keyof typeof MESSAGES]}
        </AppText>
      )}
    </Screen>
  );
}
