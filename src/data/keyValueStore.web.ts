/** The web build is only for previewing screens during development. */
export const keyValueStore = {
  read: (key: string): Promise<string | null> =>
    Promise.resolve(localStorage.getItem(key)),
  write: (key: string, value: string): Promise<void> => {
    localStorage.setItem(key, value);
    return Promise.resolve();
  },
};
