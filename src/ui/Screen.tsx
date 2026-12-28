import type { ReactElement, ReactNode } from 'react';
import { KeyboardAvoidingView, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView, type Edge } from 'react-native-safe-area-context';

import { spacing, usePalette } from './theme';

interface ScreenProps {
  readonly children: ReactNode;
  /** Screens under a header bar already clear the top of the display. */
  readonly hasHeader?: boolean;
}

const BELOW_HEADER: readonly Edge[] = ['left', 'right', 'bottom'];
const FULL_SCREEN: readonly Edge[] = ['top', ...BELOW_HEADER];

export function Screen({ children, hasHeader = false }: ScreenProps): ReactElement {
  const palette = usePalette();
  return (
    <SafeAreaView
      edges={hasHeader ? BELOW_HEADER : FULL_SCREEN}
      style={[styles.fill, { backgroundColor: palette.background }]}
    >
      <KeyboardAvoidingView behavior="padding" style={styles.fill}>
        <ScrollView
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.content}
        >
          {children}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  content: { padding: spacing.large, gap: spacing.large },
});
