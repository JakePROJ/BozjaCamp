import type { ReactElement } from 'react';

import { AppText } from '@/ui/AppText';
import { Button } from '@/ui/Button';
import { Panel } from '@/ui/Panel';
import { Screen } from '@/ui/Screen';

const STEPS = [
  '1. Open this page in Safari.',
  '2. Tap the Share button, a square with an arrow pointing up. If you cannot see it, tap the three dots first.',
  '3. Scroll down and choose Add to Home Screen, then tap Add.',
  '4. Open BozjaCamp from your Home Screen.',
] as const;

export function InstallScreen({ onSkip }: { readonly onSkip: () => void }): ReactElement {
  return (
    <Screen top="scene">
      <AppText variant="title">Add BozjaCamp to your Home Screen</AppText>
      <AppText>It then opens like any other app and works without a connection.</AppText>
      <Panel>
        {STEPS.map((step) => (
          <AppText key={step}>{step}</AppText>
        ))}
      </Panel>
      <AppText colour="mutedText">
        Do this before you start. Anything you enter here in the browser will not move
        across.
      </AppText>
      <Button
        testID="stay-in-browser"
        kind="quiet"
        label="Stay in the browser"
        onPress={onSkip}
      />
    </Screen>
  );
}
