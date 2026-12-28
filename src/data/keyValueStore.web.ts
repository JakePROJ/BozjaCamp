/** Every site under the same GitHub Pages address shares one storage area. */
const PREFIX = 'bozjacamp.';

export const keyValueStore = {
  read: (key: string): Promise<string | null> =>
    Promise.resolve(localStorage.getItem(PREFIX + key)),
  write: (key: string, value: string): Promise<void> => {
    localStorage.setItem(PREFIX + key, value);
    return Promise.resolve();
  },
};
