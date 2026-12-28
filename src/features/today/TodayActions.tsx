import { router } from 'expo-router';
import type { ReactElement } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button } from '@/ui/Button';
import { spacing } from '@/ui/theme';

export function TodayActions({
  weighedIn,
}: {
  readonly weighedIn: boolean;
}): ReactElement {
  return (
    <View style={styles.actions}>
      <Button
        testID="add-food"
        label="Add food"
        onPress={() => {
          router.push('/add-food');
        }}
      />
      <Button
        testID="add-exercise"
        kind="quiet"
        label="Add exercise"
        onPress={() => {
          router.push('/add-exercise');
        }}
      />
      <Button
        testID="weigh-in"
        kind="quiet"
        label={weighedIn ? 'Change today’s weight' : 'Weigh in'}
        onPress={() => {
          router.push('/weigh-in');
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({ actions: { gap: spacing.small } });
