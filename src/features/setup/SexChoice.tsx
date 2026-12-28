import type { ReactElement } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import type { Sex } from '@/domain/calories';
import { AppText } from '@/ui/AppText';
import { cornerRadius, MINIMUM_TOUCH_SIZE, spacing, usePalette } from '@/ui/theme';

interface SexChoiceProps {
  readonly value: Sex | null;
  readonly onChange: (sex: Sex) => void;
  readonly error?: string | undefined;
}

const OPTIONS: readonly { readonly sex: Sex; readonly label: string }[] = [
  { sex: 'female', label: 'Female' },
  { sex: 'male', label: 'Male' },
];

export function SexChoice({ value, onChange, error }: SexChoiceProps): ReactElement {
  const palette = usePalette();
  return (
    <View style={styles.field}>
      <AppText variant="strong">Sex</AppText>
      <View
        accessibilityRole="radiogroup"
        accessibilityLabel="Sex"
        style={styles.options}
      >
        {OPTIONS.map(({ sex, label }) => {
          const isChosen = sex === value;
          return (
            <Pressable
              key={sex}
              accessibilityRole="radio"
              accessibilityState={{ checked: isChosen }}
              accessibilityLabel={label}
              onPress={() => {
                onChange(sex);
              }}
              style={[
                styles.option,
                { borderColor: isChosen ? palette.accent : palette.border },
                isChosen && { backgroundColor: palette.accent },
              ]}
            >
              <AppText variant="strong" colour={isChosen ? 'onAccent' : 'text'}>
                {isChosen ? `✓ ${label}` : label}
              </AppText>
            </Pressable>
          );
        })}
      </View>
      {error !== undefined && <AppText colour="error">{error}</AppText>}
    </View>
  );
}

const styles = StyleSheet.create({
  field: { gap: spacing.small },
  options: { flexDirection: 'row', gap: spacing.small },
  option: {
    flex: 1,
    minHeight: MINIMUM_TOUCH_SIZE + spacing.small,
    padding: spacing.small,
    borderWidth: 1.5,
    borderRadius: cornerRadius,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
