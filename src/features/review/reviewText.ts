import { ACTIVE_MINUTES_PER_WEEK, type Change } from '@/domain/change';
import { MIN_WEIGH_INS_PER_WEEK, type WeeklyResult } from '@/domain/weeklyCheck';
import { formatKilograms } from '@/domain/weight';

interface ReviewText {
  readonly title: string;
  readonly detail: string;
}

export function resultText(result: WeeklyResult): ReviewText {
  if (result.kind === 'notEnoughWeighIns') {
    return {
      title: 'We can’t tell how this week went',
      detail: `It takes ${String(MIN_WEIGH_INS_PER_WEEK)} weigh-ins to be sure. This week had ${String(result.weighInCount)}.`,
    };
  }
  const detail = `Your average was ${formatKilograms(result.average)}, ${describeDifference(result.changeGrams)}.`;
  switch (result.kind) {
    case 'onTrack':
      return { title: 'You’re losing weight', detail };
    case 'needsChange':
      return { title: 'Something needs to change', detail };
    case 'losingTooFast':
      return {
        title: 'Slow down a little',
        detail: `${detail} That is faster than is healthy.`,
      };
    case 'goalReached':
      return { title: 'You’ve reached your goal', detail };
  }
}

/** Written to make sense both as advice and, for the week after, as a reminder. */
export function changeText(change: Change): ReviewText {
  switch (change.kind) {
    case 'keepGoing':
      return { title: 'Keep going', detail: 'What you are doing is working.' };
    case 'weighInMore':
      return {
        title: `Weigh in at least ${String(MIN_WEIGH_INS_PER_WEEK)} times`,
        detail: 'Pick the same time each day, such as before breakfast.',
      };
    case 'logFoodMore':
      return {
        title: 'Log everything you eat, every day',
        detail: 'Too many days had no food logged to know what to change.',
      };
    case 'meetTarget':
      return {
        title: 'Stay within your calories',
        detail: 'You went over on average. Meeting the target comes before lowering it.',
      };
    case 'eatUpToTarget':
      return {
        title: 'Eat all of your calories',
        detail: 'You ate less than your target. Going too low is hard to keep up.',
      };
    case 'moveMore':
      return {
        title: `Exercise for ${String(change.weeklyMinutes)} minutes this week`,
        detail: `A little more than last week. ${String(ACTIVE_MINUTES_PER_WEEK)} minutes a week is a good aim. Walking counts.`,
      };
    case 'setCalories':
      return {
        title: `Eat ${String(change.dailyCalories)} calories a day`,
        detail: 'This is your new daily target.',
      };
  }
}

function describeDifference(changeGrams: number): string {
  if (changeGrams === 0) return 'the same as before';
  const amount = formatKilograms(Math.abs(changeGrams));
  return changeGrams < 0 ? `down ${amount}` : `up ${amount}`;
}
