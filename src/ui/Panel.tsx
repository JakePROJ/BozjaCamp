import type { ReactElement, ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { cornerRadius, spacing, usePalette } from './theme';

export function Panel({ children }: { readonly children: ReactNode }): ReactElement {
  const { surface } = usePalette();
  return <View style={[styles.panel, { backgroundColor: surface }]}>{children}</View>;
}

const styles = StyleSheet.create({
  panel: { padding: spacing.medium, borderRadius: cornerRadius, gap: spacing.medium },
});
