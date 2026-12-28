import { daylight, dusk, type Palette } from './palettes';

type Pair = readonly [front: keyof Palette, behind: keyof Palette];

const TEXT_PAIRS: readonly Pair[] = [
  ['text', 'background'],
  ['text', 'surface'],
  ['mutedText', 'background'],
  ['mutedText', 'surface'],
  ['accent', 'background'],
  ['onAccent', 'accent'],
  ['error', 'background'],
  ['error', 'surface'],
];
const CONTROL_PAIRS: readonly Pair[] = [
  ['border', 'background'],
  ['accent', 'background'],
  ['gauge', 'surface'],
];

/** WCAG 2.2 relative luminance. https://www.w3.org/TR/WCAG22/#dfn-relative-luminance */
function luminance(hex: string): number {
  const channel = (start: number): number => {
    const value = Number.parseInt(hex.slice(start, start + 2), 16) / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * channel(1) + 0.7152 * channel(3) + 0.0722 * channel(5);
}

function contrast(palette: Palette, [front, behind]: Pair): number {
  const a = luminance(palette[front]);
  const b = luminance(palette[behind]);
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}

describe.each([
  ['dusk', dusk],
  ['daylight', daylight],
])('%s palette', (_name, palette) => {
  it.each(TEXT_PAIRS)('%s is readable on %s', (...pair) => {
    expect(contrast(palette, pair)).toBeGreaterThanOrEqual(4.5);
  });

  it.each(CONTROL_PAIRS)('%s stands out on %s', (...pair) => {
    expect(contrast(palette, pair)).toBeGreaterThanOrEqual(3);
  });
});
