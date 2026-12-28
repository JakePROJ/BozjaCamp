import type { ReactElement } from 'react';
import { StyleSheet, Text, type TextProps } from 'react-native';

import { usePalette, type Palette } from './theme';

interface AppTextProps extends TextProps {
  readonly variant?: keyof typeof variants;
  readonly colour?: keyof Palette;
}

export function AppText({
  variant = 'body',
  colour = 'text',
  style,
  ...props
}: AppTextProps): ReactElement {
  const palette = usePalette();
  const isHeading = variant === 'title' || variant === 'heading';
  return (
    <Text
      {...(isHeading && { accessibilityRole: 'header' })}
      style={[variants[variant], { color: palette[colour] }, style]}
      {...props}
    />
  );
}

const variants = StyleSheet.create({
  figure: { fontSize: 72, fontWeight: '800', fontVariant: ['tabular-nums'] },
  title: { fontSize: 30, fontWeight: '800' },
  heading: { fontSize: 20, fontWeight: '700' },
  strong: { fontSize: 17, fontWeight: '700' },
  body: { fontSize: 17, lineHeight: 24 },
});
