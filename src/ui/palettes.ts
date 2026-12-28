export interface Palette {
  readonly background: string;
  readonly surface: string;
  /** Outlines that show where a control is. */
  readonly border: string;
  /** Fine decorative lines. Never the only sign of anything. */
  readonly trim: string;
  readonly text: string;
  readonly mutedText: string;
  readonly accent: string;
  readonly onAccent: string;
  readonly gauge: string;
  readonly error: string;
}

export const dusk: Palette = {
  background: '#1B1528',
  surface: '#2A2138',
  border: '#9A87A8',
  trim: '#C79A92',
  text: '#F6EEF3',
  mutedText: '#C9B9CB',
  accent: '#F0BFAE',
  onAccent: '#2B1522',
  gauge: '#8EDAD3',
  error: '#FFACA6',
};

export const daylight: Palette = {
  background: '#FBF7F9',
  surface: '#F2E8EE',
  border: '#8B7387',
  trim: '#B98A80',
  text: '#2C1D33',
  mutedText: '#5F4C66',
  accent: '#7C2F55',
  onAccent: '#FFFFFF',
  gauge: '#1E7B78',
  error: '#A8241F',
};
