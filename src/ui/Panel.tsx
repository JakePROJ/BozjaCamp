import type { ReactElement, ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { Gem } from './Gem';
import { cornerRadius, spacing, usePalette } from './theme';

export function Panel({ children }: { readonly children: ReactNode }): ReactElement {
  const { surface, trim } = usePalette();
  return (
    <View style={[styles.panel, { backgroundColor: surface, borderColor: trim }]}>
      <View style={styles.crest}>
        <Gem />
      </View>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  panel: {
    padding: spacing.medium,
    paddingTop: spacing.large,
    borderWidth: 1,
    borderRadius: cornerRadius,
    gap: spacing.medium,
  },
  crest: { position: 'absolute', top: -6, left: 0, right: 0, alignItems: 'center' },
});
