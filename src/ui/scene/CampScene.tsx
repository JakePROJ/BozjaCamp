import type { ReactElement } from 'react';
import { StyleSheet, useColorScheme, View } from 'react-native';
import Svg, { Circle, Defs, G, LinearGradient, Path, Rect, Stop } from 'react-native-svg';

import { usePalette } from '../theme';
import { Crystal } from './Crystal';
import { Meadow } from './Meadow';
import { Pavilion } from './Pavilion';
import { daylightScene, duskScene, type SceneColours } from './sceneColours';

const WIDTH = 390;
const HEIGHT = 230;

const STARS = [
  { x: 30, y: 62, size: 5 },
  { x: 72, y: 40, size: 3 },
  { x: 160, y: 58, size: 4 },
  { x: 206, y: 30, size: 3 },
  { x: 236, y: 84, size: 3 },
  { x: 362, y: 46, size: 4 },
  { x: 350, y: 112, size: 3 },
] as const;

/** A pavilion in a meadow below a distant citadel. The ground runs into the page below. */
export function CampScene(): ReactElement {
  const colours = useColorScheme() === 'dark' ? duskScene : daylightScene;
  const { background } = usePalette();
  return (
    <View
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={styles.scene}
    >
      <Svg
        width="100%"
        height="100%"
        viewBox={`0 0 ${String(WIDTH)} ${String(HEIGHT)}`}
        preserveAspectRatio="xMidYMax slice"
      >
        <Sky colours={colours} />
        <Citadel colours={colours} />
        <Crystal x={222} y={124} scale={0.7} colours={colours} />
        <Crystal x={250} y={150} scale={1.1} colours={colours} />
        <Crystal x={346} y={148} scale={0.8} colours={colours} />
        <Path
          d="M0 196 C60 184 110 200 180 200 C260 200 320 178 390 186 V230 H0 Z"
          fill={colours.nearHills}
        />
        <Pavilion colours={colours} />
        <Path
          d="M0 212 C70 200 130 212 200 214 C280 216 330 204 390 200 V231 H0 Z"
          fill={background}
        />
        <Meadow colours={colours} />
      </Svg>
    </View>
  );
}

function Sky({ colours }: { readonly colours: SceneColours }): ReactElement {
  return (
    <G>
      <Defs>
        <LinearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor={colours.skyTop} />
          <Stop offset="0.55" stopColor={colours.skyMiddle} />
          <Stop offset="1" stopColor={colours.skyLow} />
        </LinearGradient>
      </Defs>
      <Rect width={WIDTH} height={HEIGHT} fill="url(#sky)" />
      <Circle cx={296} cy={88} r={58} fill={colours.moon} opacity={0.1} />
      <Circle cx={296} cy={88} r={46} fill={colours.moon} opacity={0.16} />
      <Circle cx={296} cy={88} r={34} fill={colours.moon} />
      {STARS.map(({ x, y, size }) => (
        <Path
          key={x}
          d="M0 -1 Q0.15 -0.15 1 0 Q0.15 0.15 0 1 Q-0.15 0.15 -1 0 Q-0.15 -0.15 0 -1 Z"
          fill={colours.star}
          transform={`translate(${String(x)} ${String(y)}) scale(${String(size)})`}
        />
      ))}
    </G>
  );
}

function Citadel({ colours }: { readonly colours: SceneColours }): ReactElement {
  return (
    <G fill={colours.farHills}>
      <Path d="M266 178 V142 L271 126 L276 142 V178 Z" />
      <Path d="M282 178 V122 L289 96 L296 122 V178 Z" />
      <Path d="M302 178 V134 L308 114 L314 134 V178 Z" />
      <Path d="M318 178 V150 L322 138 L326 150 V178 Z" />
      <Path d="M258 178 V158 H334 V178 Z" />
      <Path d="M0 182 C50 156 100 178 160 172 C230 164 270 160 310 166 C350 172 370 160 390 156 V230 H0 Z" />
    </G>
  );
}

const styles = StyleSheet.create({
  scene: { width: '100%', aspectRatio: WIDTH / HEIGHT, maxHeight: 320 },
});
