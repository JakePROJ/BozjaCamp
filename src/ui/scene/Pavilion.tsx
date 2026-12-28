import type { ReactElement } from 'react';
import { Circle, Defs, G, Path, RadialGradient, Stop } from 'react-native-svg';

import type { SceneColours } from './sceneColours';

/** A tall silk pavilion with a lantern lit inside and ribbons at its peak. */
export function Pavilion({ colours }: { readonly colours: SceneColours }): ReactElement {
  const { canvas, canvasShade, crystalDark, crystalLight, lantern, petal } = colours;
  return (
    <G>
      <Defs>
        <RadialGradient id="glow" cx="0.5" cy="0.5" r="0.5">
          <Stop offset="0" stopColor={lantern} stopOpacity={0.75} />
          <Stop offset="1" stopColor={lantern} stopOpacity={0} />
        </RadialGradient>
      </Defs>
      <Circle cx={112} cy={172} r={88} fill="url(#glow)" />
      <Path d="M84 152 H140 V210 H84 Z" fill={lantern} />
      <Path d="M112 150 C110 176 98 196 64 212 L78 152 Z" fill={canvas} />
      <Path d="M112 150 C114 176 126 196 160 212 L146 152 Z" fill={canvasShade} />
      <Path d="M112 72 C110 112 96 136 62 150 Q88 160 112 160 Z" fill={canvas} />
      <Path d="M112 72 C114 112 128 136 162 150 Q136 160 112 160 Z" fill={canvasShade} />
      <Path
        d="M112 78 C110 114 102 142 88 157 M112 78 C114 114 122 142 136 157"
        stroke={petal}
        strokeWidth={1}
        fill="none"
        opacity={0.8}
      />
      <Path
        d="M62 150 Q112 170 162 150"
        stroke={petal}
        strokeWidth={2.5}
        strokeLinecap="round"
        fill="none"
      />
      <Path
        d="M112 66 C126 58 134 72 150 62 M112 68 C124 68 130 82 142 76"
        stroke={petal}
        strokeWidth={2}
        strokeLinecap="round"
        fill="none"
      />
      <Path d="M112 54 L107 64 L112 76 Z" fill={crystalLight} />
      <Path d="M112 54 L117 64 L112 76 Z" fill={crystalDark} />
    </G>
  );
}
