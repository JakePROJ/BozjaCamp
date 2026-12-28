import type { ReactElement } from 'react';
import { StyleSheet, Text, type TextProps } from 'react-native';

import { fonts } from './fonts';
import type { Palette } from './palettes';
import { usePalette } from './theme';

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
  figure: { fontFamily: fonts.display, fontSize: 84, lineHeight: 96 },
  title: { fontFamily: fonts.display, fontSize: 32, lineHeight: 40 },
  heading: { fontFamily: fonts.display, fontSize: 23, lineHeight: 30 },
  button: { fontFamily: fonts.display, fontSize: 20, lineHeight: 26 },
  strong: { fontFamily: fonts.strongText, fontSize: 17, lineHeight: 25 },
  body: { fontFamily: fonts.text, fontSize: 17, lineHeight: 25 },
});
