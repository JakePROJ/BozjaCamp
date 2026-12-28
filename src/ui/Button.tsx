import type { ReactElement } from 'react';
import { Pressable, StyleSheet } from 'react-native';

import { AppText } from './AppText';
import { cornerRadius, MINIMUM_TOUCH_SIZE, spacing, usePalette } from './theme';

interface ButtonProps {
  readonly label: string;
  readonly onPress: () => void;
  /** Each screen has one main action. Everything else is quiet. */
  readonly kind?: 'main' | 'quiet';
  readonly testID?: string;
}

export function Button({
  label,
  onPress,
  kind = 'main',
  ...props
}: ButtonProps): ReactElement {
  const palette = usePalette();
  const isMain = kind === 'main';
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        { backgroundColor: isMain ? palette.accent : palette.surface },
        pressed && styles.pressed,
      ]}
      {...props}
    >
      <AppText
        variant="strong"
        colour={isMain ? 'onAccent' : 'text'}
        style={styles.label}
      >
        {label}
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: MINIMUM_TOUCH_SIZE + spacing.small,
    paddingHorizontal: spacing.medium,
    paddingVertical: spacing.small,
    borderRadius: cornerRadius,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: { opacity: 0.7 },
  label: { textAlign: 'center' },
});
