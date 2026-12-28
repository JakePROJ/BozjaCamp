import type { ReactElement } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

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
        {
          backgroundColor: isMain ? palette.accent : palette.surface,
          borderColor: isMain ? palette.accent : palette.trim,
        },
        pressed && styles.pressed,
      ]}
      {...props}
    >
      {isMain && <View style={[styles.inset, { borderColor: palette.onAccent }]} />}
      <AppText
        variant="button"
        colour={isMain ? 'onAccent' : 'text'}
        style={styles.label}
      >
        {label}
      </AppText>
    </Pressable>
  );
}

const INSET = 4;

const styles = StyleSheet.create({
  button: {
    minHeight: MINIMUM_TOUCH_SIZE + spacing.small,
    paddingHorizontal: spacing.medium,
    paddingVertical: spacing.small,
    borderWidth: 1,
    borderRadius: cornerRadius,
    alignItems: 'center',
    justifyContent: 'center',
  },
  inset: {
    position: 'absolute',
    top: INSET,
    right: INSET,
    bottom: INSET,
    left: INSET,
    borderWidth: 1,
    borderRadius: cornerRadius - INSET,
    opacity: 0.35,
    pointerEvents: 'none',
  },
  pressed: { opacity: 0.7 },
  label: { textAlign: 'center' },
});
