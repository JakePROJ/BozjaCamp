import type { ReactElement } from 'react';
import { StyleSheet, TextInput, View, type TextInputProps } from 'react-native';

import { AppText } from './AppText';
import { fonts } from './fonts';
import { cornerRadius, MINIMUM_TOUCH_SIZE, spacing, usePalette } from './theme';

interface TextFieldProps {
  readonly label: string;
  readonly value: string;
  readonly onChangeText: (text: string) => void;
  readonly error?: string | undefined;
  readonly keyboardType?: TextInputProps['keyboardType'];
  readonly autoFocus?: boolean;
  readonly testID?: string;
}

const MAX_LENGTH = 60;

export function TextField({ label, error, ...input }: TextFieldProps): ReactElement {
  const palette = usePalette();
  const hasError = error !== undefined;
  return (
    <View style={styles.field}>
      <AppText variant="strong">{label}</AppText>
      <TextInput
        accessibilityLabel={hasError ? `${label}. ${error}` : label}
        maxLength={MAX_LENGTH}
        cursorColor={palette.accent}
        selectionColor={palette.accent}
        style={[
          styles.input,
          {
            color: palette.text,
            backgroundColor: palette.surface,
            borderColor: hasError ? palette.error : palette.border,
          },
        ]}
        {...input}
      />
      {hasError && <AppText colour="error">{error}</AppText>}
    </View>
  );
}

const styles = StyleSheet.create({
  field: { gap: spacing.small },
  input: {
    minHeight: MINIMUM_TOUCH_SIZE + spacing.small,
    paddingHorizontal: spacing.medium,
    paddingVertical: spacing.small,
    borderWidth: 1.5,
    borderRadius: cornerRadius,
    fontFamily: fonts.text,
    fontSize: 20,
  },
});
