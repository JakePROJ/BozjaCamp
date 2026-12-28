import type { ReactElement } from 'react';
import { Circle, G, Path } from 'react-native-svg';

import type { SceneColours } from './sceneColours';

const FLOWERS = [
  { x: 24, y: 216, scale: 1.1 },
  { x: 44, y: 210, scale: 0.8 },
  { x: 188, y: 213, scale: 0.8 },
  { x: 214, y: 217, scale: 1 },
  { x: 296, y: 217, scale: 0.8 },
  { x: 334, y: 211, scale: 1.2 },
  { x: 356, y: 208, scale: 0.9 },
  { x: 376, y: 206, scale: 1.1 },
] as const;

const PETAL_ANGLES = [0, 72, 144, 216, 288] as const;

export function Meadow({ colours }: { readonly colours: SceneColours }): ReactElement {
  return (
    <G>
      {FLOWERS.map(({ x, y, scale }) => (
        <G
          key={x}
          transform={`translate(${String(x)} ${String(y)}) scale(${String(scale)})`}
        >
          <Path
            d="M0 -14 C-2 -6 2 2 0 12 M0 0 C5 -2 7 -5 8 -9 M0 4 C-5 2 -7 -1 -8 -5"
            stroke={colours.stem}
            strokeWidth={1.6}
            fill="none"
          />
          {PETAL_ANGLES.map((angle) => (
            <Path
              key={angle}
              d="M0 -14 C-4 -18 -3 -23 0 -24 C3 -23 4 -18 0 -14 Z"
              fill={colours.petal}
              transform={`rotate(${String(angle)} 0 -14)`}
            />
          ))}
          <Circle cx={0} cy={-14} r={2} fill={colours.lantern} />
        </G>
      ))}
    </G>
  );
}
