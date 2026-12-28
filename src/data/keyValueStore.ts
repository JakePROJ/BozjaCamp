import { Storage } from 'expo-sqlite/kv-store';

/** Text kept on the device under a key. */
export const keyValueStore = {
  read: (key: string): Promise<string | null> => Storage.getItemAsync(key),
  write: (key: string, value: string): Promise<void> => Storage.setItemAsync(key, value),
};
