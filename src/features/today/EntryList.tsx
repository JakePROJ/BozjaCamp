import type { ReactElement } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/ui/AppText';
import { MINIMUM_TOUCH_SIZE, spacing } from '@/ui/theme';

interface EntryListProps {
  readonly title: string;
  readonly entries: readonly {
    readonly id: number;
    readonly name: string;
    readonly amount: string;
  }[];
  readonly onRemove: (id: number) => void;
}

export function EntryList({
  title,
  entries,
  onRemove,
}: EntryListProps): ReactElement | null {
  if (entries.length === 0) return null;
  return (
    <View>
      <AppText variant="heading">{title}</AppText>
      {entries.map(({ id, name, amount }) => (
        <View key={id} style={styles.row}>
          <View style={styles.entry}>
            <AppText>{name}</AppText>
            <AppText colour="mutedText">{amount}</AppText>
          </View>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`Remove ${name}`}
            onPress={() => {
              onRemove(id);
            }}
            style={styles.remove}
          >
            <AppText colour="accent">Remove</AppText>
          </Pressable>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: spacing.small },
  entry: { flex: 1 },
  remove: {
    minHeight: MINIMUM_TOUCH_SIZE,
    minWidth: MINIMUM_TOUCH_SIZE,
    paddingLeft: spacing.medium,
    justifyContent: 'center',
  },
});
