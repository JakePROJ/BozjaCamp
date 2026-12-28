import { useColorScheme } from 'react-native';

import { daylight, dusk, type Palette } from './palettes';

export const spacing = { small: 8, medium: 16, large: 24, extraLarge: 40 } as const;

export const cornerRadius = 16;

export const MINIMUM_TOUCH_SIZE = 48;

export function usePalette(): Palette {
  return useColorScheme() === 'dark' ? dusk : daylight;
}
