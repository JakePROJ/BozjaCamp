import { router } from 'expo-router';
import { useState, type ReactElement } from 'react';
import { View, StyleSheet } from 'react-native';

import { parseNumberInRange, type NumberRange } from '@/domain/numberInput';
import { AppText } from '@/ui/AppText';
import { Button } from '@/ui/Button';
import { Screen } from '@/ui/Screen';
import { TextField } from '@/ui/TextField';
import { spacing } from '@/ui/theme';

export interface LoggedAmount {
  readonly name: string;
  readonly amount: number;
}

interface LogEntryScreenProps {
  readonly nameLabel: string;
  readonly amountLabel: string;
  readonly unit: string;
  readonly range: NumberRange;
  readonly recent: readonly LoggedAmount[];
  readonly onSave: (entry: LoggedAmount) => void;
}

interface EntryErrors {
  readonly name?: string;
  readonly amount?: string;
}

/** Shared by food and exercise: a name, a whole number, and one-tap repeats. */
export function LogEntryScreen(props: LogEntryScreenProps): ReactElement {
  const { nameLabel, amountLabel, unit, range, recent, onSave } = props;
  const [name, setName] = useState('');
  const [amount, setAmount] = useState('');
  const [errors, setErrors] = useState<EntryErrors>({});

  const save = (entry: LoggedAmount): void => {
    onSave(entry);
    router.back();
  };

  const saveTyped = (): void => {
    const trimmedName = name.trim();
    const parsed = parseNumberInRange(amount, range);
    if (trimmedName !== '' && parsed !== null) {
      save({ name: trimmedName, amount: Math.round(parsed) });
      return;
    }
    const limits = `${String(range.min)} to ${String(range.max)}`;
    setErrors({
      ...(trimmedName === '' && { name: 'Enter a name.' }),
      ...(parsed === null && { amount: `Enter a number from ${limits}.` }),
    });
  };

  return (
    <Screen top="header">
      <TextField
        testID="name"
        label={nameLabel}
        value={name}
        onChangeText={setName}
        error={errors.name}
        autoFocus
      />
      <TextField
        testID="amount"
        label={amountLabel}
        value={amount}
        onChangeText={setAmount}
        error={errors.amount}
        keyboardType="number-pad"
      />
      <Button testID="save" label="Save" onPress={saveTyped} />
      <RecentEntries recent={recent} unit={unit} onRepeat={save} />
    </Screen>
  );
}

interface RecentEntriesProps {
  readonly recent: readonly LoggedAmount[];
  readonly unit: string;
  readonly onRepeat: (entry: LoggedAmount) => void;
}

function RecentEntries({
  recent,
  unit,
  onRepeat,
}: RecentEntriesProps): ReactElement | null {
  if (recent.length === 0) return null;
  return (
    <View style={styles.recent}>
      <AppText variant="heading">Add again</AppText>
      {recent.map((entry) => (
        <Button
          key={entry.name}
          kind="quiet"
          label={`${entry.name}, ${String(entry.amount)} ${unit}`}
          onPress={() => {
            onRepeat(entry);
          }}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({ recent: { gap: spacing.small } });
