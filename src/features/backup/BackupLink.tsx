import { router } from 'expo-router';
import type { ReactElement } from 'react';

import { backupFiles } from '@/data/backupFiles';
import { Button } from '@/ui/Button';

export function BackupLink({ label }: { readonly label: string }): ReactElement | null {
  if (backupFiles === null) return null;
  return (
    <Button
      testID="open-backup"
      kind="quiet"
      label={label}
      onPress={() => {
        router.push('/backup');
      }}
    />
  );
}
