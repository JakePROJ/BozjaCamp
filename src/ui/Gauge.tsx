import type { ReactElement } from 'react';
import { StyleSheet, View } from 'react-native';

import { usePalette } from './theme';

/** How full something is, from 0 to 1. The same number must also be shown as text. */
export function Gauge({ filled }: { readonly filled: number }): ReactElement {
  const { background, gauge, surface, trim } = usePalette();
  return (
    <View style={[styles.track, { backgroundColor: surface, borderColor: trim }]}>
      <View style={[styles.fill, { flex: filled, backgroundColor: gauge }]} />
      <View
        style={[styles.marker, { backgroundColor: gauge, borderColor: background }]}
      />
    </View>
  );
}

const HEIGHT = 14;
const MARKER_SIZE = 20;

const styles = StyleSheet.create({
  track: {
    flexDirection: 'row',
    alignItems: 'center',
    height: HEIGHT,
    marginVertical: (MARKER_SIZE - HEIGHT) / 2 + 2,
    paddingRight: MARKER_SIZE / 2,
    borderWidth: 1,
    borderRadius: HEIGHT / 2,
  },
  fill: { height: '100%', borderRadius: HEIGHT / 2 },
  marker: {
    width: MARKER_SIZE,
    height: MARKER_SIZE,
    marginLeft: -MARKER_SIZE / 2,
    borderWidth: 3,
    transform: [{ rotate: '45deg' }],
  },
});
