import { useEffect, useState } from 'react';
import { AppState } from 'react-native';

import { parseLocalDate, type LocalDate } from '@/domain/localDate';

const CHECK_EVERY_MS = 60_000;

function readToday(): LocalDate {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return parseLocalDate(`${String(now.getFullYear())}-${month}-${day}`);
}

/** The current day, kept correct past midnight and after the app was in the background. */
export function useToday(): LocalDate {
  const [today, setToday] = useState(readToday);
  useEffect(() => {
    const refresh = (): void => {
      setToday(readToday());
    };
    const timer = setInterval(refresh, CHECK_EVERY_MS);
    const subscription = AppState.addEventListener('change', refresh);
    return () => {
      clearInterval(timer);
      subscription.remove();
    };
  }, []);
  return today;
}
