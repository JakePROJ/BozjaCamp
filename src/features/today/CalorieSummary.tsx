import type { ReactElement } from 'react';
import { StyleSheet, View } from 'react-native';

import type { DaySummary } from '@/domain/today';
import { AppText } from '@/ui/AppText';
import { spacing, usePalette } from '@/ui/theme';

interface CalorieSummaryProps {
  readonly day: DaySummary;
  readonly dailyCalories: number;
}

export function CalorieSummary({
  day,
  dailyCalories,
}: CalorieSummaryProps): ReactElement {
  const palette = usePalette();
  const isOver = day.caloriesLeft < 0;
  const eatenShare = Math.min(day.caloriesEaten / dailyCalories, 1);
  return (
    <View style={styles.summary}>
      <View accessible>
        <AppText variant="figure" adjustsFontSizeToFit numberOfLines={1}>
          {Math.abs(day.caloriesLeft)}
        </AppText>
        <AppText variant="heading" accessibilityRole="text">
          {isOver ? 'calories over today' : 'calories left today'}
        </AppText>
      </View>
      <View style={[styles.track, { backgroundColor: palette.surface }]}>
        <View style={[{ flex: eatenShare, backgroundColor: palette.accent }]} />
      </View>
      <AppText colour="mutedText">
        {`${String(day.caloriesEaten)} eaten of ${String(dailyCalories)}`}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  summary: { gap: spacing.small },
  track: { flexDirection: 'row', height: 12, borderRadius: 6, overflow: 'hidden' },
});
