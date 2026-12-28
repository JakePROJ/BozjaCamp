import type { Journal } from '@/domain/journal';
import { latestWeight } from '@/domain/today';
import { formatKilograms, roundToDisplayStep } from '@/domain/weight';

export function weightText(journal: Journal): string {
  const { startWeight, goal } = journal.plan;
  const weight = latestWeight(journal);
  const lost = roundToDisplayStep(startWeight) - roundToDisplayStep(weight);
  const left = roundToDisplayStep(weight) - roundToDisplayStep(goal);
  return [
    ...(lost > 0 ? [`${formatKilograms(lost)} lost so far.`] : []),
    left > 0 ? `${formatKilograms(left)} to go.` : 'You are at your goal.',
  ].join(' ');
}
