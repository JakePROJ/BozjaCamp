import { useColorScheme } from 'react-native';

export interface Palette {
  readonly background: string;
  readonly surface: string;
  readonly border: string;
  readonly text: string;
  readonly mutedText: string;
  readonly accent: string;
  readonly onAccent: string;
  readonly error: string;
}

const light: Palette = {
  background: '#FFFFFF',
  surface: '#EFF4F1',
  border: '#7C8983',
  text: '#10201A',
  mutedText: '#4C5B54',
  accent: '#0B6B4B',
  onAccent: '#FFFFFF',
  error: '#A8291F',
};

const dark: Palette = {
  background: '#0E1512',
  surface: '#1B2621',
  border: '#7F8F87',
  text: '#EDF4F0',
  mutedText: '#AAB9B1',
  accent: '#67D9AC',
  onAccent: '#06261A',
  error: '#FFA79E',
};

export const spacing = { small: 8, medium: 16, large: 24, extraLarge: 40 } as const;

export const cornerRadius = 14;

export const MINIMUM_TOUCH_SIZE = 48;

export function usePalette(): Palette {
  return useColorScheme() === 'dark' ? dark : light;
}
