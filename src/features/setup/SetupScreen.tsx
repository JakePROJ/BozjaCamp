import { useState, type ReactElement } from 'react';

import type { Sex } from '@/domain/calories';
import { startJournal } from '@/domain/journal';
import { parseNumber } from '@/domain/numberInput';
import { createPlan } from '@/domain/setup';
import { BackupLink } from '@/features/backup/BackupLink';
import { useJournalStore } from '@/features/journal/JournalProvider';
import { useToday } from '@/features/journal/useToday';
import { AppText } from '@/ui/AppText';
import { Button } from '@/ui/Button';
import { Screen } from '@/ui/Screen';
import { TextField } from '@/ui/TextField';

import { setupErrors, type SetupErrors } from './problemMessages';
import { SexChoice } from './SexChoice';

const NUMBER_FIELDS = [
  { field: 'ageYears', label: 'Age' },
  { field: 'heightCm', label: 'Height (cm)' },
  { field: 'weightKg', label: 'Weight now (kg)' },
  { field: 'goalKg', label: 'Goal weight (kg)' },
] as const;

const BLANK = { ageYears: '', heightCm: '', weightKg: '', goalKg: '' };

export function SetupScreen(): ReactElement {
  const { replace } = useJournalStore();
  const today = useToday();
  const [sex, setSex] = useState<Sex | null>(null);
  const [typed, setTyped] = useState(BLANK);
  const [errors, setErrors] = useState<SetupErrors>({});

  const start = (): void => {
    const answers = {
      sex,
      ageYears: parseNumber(typed.ageYears),
      heightCm: parseNumber(typed.heightCm),
      weightKg: parseNumber(typed.weightKg),
      goalKg: parseNumber(typed.goalKg),
    };
    const result = createPlan(answers, today);
    if (result.kind === 'ready') replace(startJournal(result.plan));
    else setErrors(setupErrors(result.problem));
  };

  return (
    <Screen top="scene">
      <AppText variant="title">Let’s lose some weight</AppText>
      <AppText>
        These answers set how much you can eat each day. Your age and height are used once
        and not kept. Everything else stays on this phone.
      </AppText>
      <SexChoice value={sex} onChange={setSex} error={errors.sex} />
      {NUMBER_FIELDS.map(({ field, label }) => (
        <TextField
          key={field}
          testID={field}
          label={label}
          value={typed[field]}
          onChangeText={(text) => {
            setTyped({ ...typed, [field]: text });
          }}
          error={errors[field]}
          keyboardType="decimal-pad"
        />
      ))}
      <AppText colour="mutedText">
        Speak to a GP first if you are pregnant, have a health condition, or have ever had
        an eating disorder.
      </AppText>
      <Button testID="start" label="Start" onPress={start} />
      <BackupLink label="Restore a backup" />
    </Screen>
  );
}
