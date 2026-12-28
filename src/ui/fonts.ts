import { NunitoSans_500Medium } from '@expo-google-fonts/nunito-sans/500Medium';
import { NunitoSans_700Bold } from '@expo-google-fonts/nunito-sans/700Bold';
import { Philosopher_400Regular } from '@expo-google-fonts/philosopher/400Regular';
import { useFonts } from 'expo-font';

/**
 * Philosopher is for headings, buttons and large numbers. Anything longer uses Nunito Sans.
 * Both have digits of even height and a zero that cannot be read as the letter O. Any
 * replacement must too.
 */
export const fonts = {
  display: 'Philosopher_400Regular',
  text: 'NunitoSans_500Medium',
  strongText: 'NunitoSans_700Bold',
} as const;

/** Also true if loading failed: the app is fully usable in the system font. */
export function useFontsSettled(): boolean {
  const [loaded, error] = useFonts({
    [fonts.display]: Philosopher_400Regular,
    [fonts.text]: NunitoSans_500Medium,
    [fonts.strongText]: NunitoSans_700Bold,
  });
  return loaded || error !== null;
}
