import type { ReactElement } from 'react';
import { StyleSheet, View } from 'react-native';

import { usePalette } from './theme';

/** A small cut stone set into trim. Decoration only. */
export function Gem(): ReactElement {
  const { background, trim } = usePalette();
  return (
    <View style={[styles.gem, { backgroundColor: trim, borderColor: background }]} />
  );
}

const styles = StyleSheet.create({
  gem: { width: 12, height: 12, borderWidth: 2, transform: [{ rotate: '45deg' }] },
});
