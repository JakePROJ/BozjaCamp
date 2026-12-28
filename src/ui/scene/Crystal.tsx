import type { ReactElement } from 'react';
import { G, Path } from 'react-native-svg';

import type { SceneColours } from './sceneColours';

interface CrystalProps {
  readonly x: number;
  readonly y: number;
  readonly scale: number;
  readonly colours: SceneColours;
}

/** A slim floating crystal, 12 wide and 36 tall before scaling, centred on x and y. */
export function Crystal({ x, y, scale, colours }: CrystalProps): ReactElement {
  return (
    <G transform={`translate(${String(x)} ${String(y)}) scale(${String(scale)})`}>
      <Path d="M0 -18 L-6 -5 L0 18 Z" fill={colours.crystalLight} />
      <Path d="M0 -18 L6 -5 L0 18 Z" fill={colours.crystalDark} />
      <Path d="M0 -18 L-2 -4 L0 18 L2 -4 Z" fill={colours.moon} opacity={0.55} />
    </G>
  );
}
