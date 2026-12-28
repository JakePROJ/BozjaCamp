import type { ReactElement } from 'react';
import { StyleSheet, View } from 'react-native';

import type { DaySummary } from '@/domain/today';
import { AppText } from '@/ui/AppText';
import { Gauge } from '@/ui/Gauge';
import { spacing } from '@/ui/theme';

interface CalorieSummaryProps {
  readonly day: DaySummary;
  readonly dailyCalories: number;
}

export function CalorieSummary({
  day,
  dailyCalories,
}: CalorieSummaryProps): ReactElement {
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
      <Gauge filled={eatenShare} />
      <AppText colour="mutedText">
        {`${String(day.caloriesEaten)} eaten of ${String(dailyCalories)}`}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  summary: { gap: spacing.small },
});
