import type { ReactElement } from 'react';
import { StyleSheet, View } from 'react-native';

import { Gem } from './Gem';
import { usePalette } from './theme';

export function Divider(): ReactElement {
  const { trim } = usePalette();
  const line = [styles.line, { backgroundColor: trim }];
  return (
    <View style={styles.divider}>
      <View style={line} />
      <Gem />
      <View style={line} />
    </View>
  );
}

const styles = StyleSheet.create({
  divider: { flexDirection: 'row', alignItems: 'center' },
  line: { flex: 1, height: 1, opacity: 0.6 },
});
