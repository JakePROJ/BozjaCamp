import type { ReactElement, ReactNode } from 'react';
import { KeyboardAvoidingView, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView, type Edge } from 'react-native-safe-area-context';

import { CampScene } from './scene/CampScene';
import { spacing, usePalette } from './theme';

interface ScreenProps {
  readonly children: ReactNode;
  /** What sits above the content: the camp artwork, a header bar, or nothing. */
  readonly top?: 'scene' | 'header' | 'nothing';
}

const BELOW_TOP: readonly Edge[] = ['left', 'right', 'bottom'];
const FULL_SCREEN: readonly Edge[] = ['top', ...BELOW_TOP];

export function Screen({ children, top = 'nothing' }: ScreenProps): ReactElement {
  const palette = usePalette();
  return (
    <SafeAreaView
      edges={top === 'nothing' ? FULL_SCREEN : BELOW_TOP}
      style={[styles.fill, { backgroundColor: palette.background }]}
    >
      <KeyboardAvoidingView behavior="padding" style={styles.fill}>
        <ScrollView keyboardDismissMode="on-drag" keyboardShouldPersistTaps="handled">
          {top === 'scene' && <CampScene />}
          <View style={styles.content}>{children}</View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  content: { padding: spacing.large, gap: spacing.large },
});
