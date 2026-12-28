import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import type { ReactElement } from 'react';

import { JournalProvider, useJournalStore } from '@/features/journal/JournalProvider';
import { UnreadableScreen } from '@/features/journal/UnreadableScreen';
import { usePalette } from '@/ui/theme';

export default function RootLayout(): ReactElement {
  return (
    <JournalProvider>
      <StatusBar style="auto" />
      <Screens />
    </JournalProvider>
  );
}

function Screens(): ReactElement | null {
  const { state } = useJournalStore();
  const palette = usePalette();
  if (state.kind === 'loading') return null;
  if (state.kind === 'unreadable') return <UnreadableScreen />;

  const isSetUp = state.kind === 'found';
  return (
    <Stack
      screenOptions={{
        contentStyle: { backgroundColor: palette.background },
        headerStyle: { backgroundColor: palette.background },
        headerTintColor: palette.text,
        headerShadowVisible: false,
      }}
    >
      <Stack.Protected guard={!isSetUp}>
        <Stack.Screen name="setup" options={{ headerShown: false }} />
      </Stack.Protected>
      <Stack.Protected guard={isSetUp}>
        <Stack.Screen name="index" options={{ headerShown: false, title: 'Today' }} />
        <Stack.Screen name="add-food" options={{ title: 'Add food' }} />
        <Stack.Screen name="add-exercise" options={{ title: 'Add exercise' }} />
        <Stack.Screen name="weigh-in" options={{ title: 'Weigh in' }} />
        <Stack.Screen name="review" options={{ title: 'Your week' }} />
      </Stack.Protected>
    </Stack>
  );
}
