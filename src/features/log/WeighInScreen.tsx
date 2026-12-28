import { router } from 'expo-router';
import { useState, type ReactElement } from 'react';

import { recordWeighIn } from '@/domain/journal';
import { parseNumberInRange } from '@/domain/numberInput';
import { WEIGHT_RANGE_KG } from '@/domain/setup';
import { gramsFromKilograms } from '@/domain/weight';
import { useJournal } from '@/features/journal/JournalProvider';
import { useToday } from '@/features/journal/useToday';
import { AppText } from '@/ui/AppText';
import { Button } from '@/ui/Button';
import { Screen } from '@/ui/Screen';
import { TextField } from '@/ui/TextField';

export function WeighInScreen(): ReactElement {
  const { journal, replace } = useJournal();
  const date = useToday();
  const [typed, setTyped] = useState('');
  const [error, setError] = useState<string>();

  const save = (): void => {
    const kilograms = parseNumberInRange(typed, WEIGHT_RANGE_KG);
    if (kilograms === null) {
      setError('Enter your weight in kg, such as 82.4.');
      return;
    }
    replace(recordWeighIn(journal, { date, weight: gramsFromKilograms(kilograms) }));
    router.back();
  };

  return (
    <Screen top="header">
      <TextField
        testID="weight"
        label="Weight today (kg)"
        value={typed}
        onChangeText={setTyped}
        error={error}
        keyboardType="decimal-pad"
        autoFocus
      />
      <Button testID="save" label="Save" onPress={save} />
      <AppText colour="mutedText">
        Weight moves up and down every day, so one high reading means little. Your weekly
        average is what counts. Weigh in at the same time of day, at least three times a
        week.
      </AppText>
    </Screen>
  );
}
