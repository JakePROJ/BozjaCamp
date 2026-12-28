export interface BackupFiles {
  /** Lets the user choose where a file goes. Resolves to false if they changed their mind. */
  readonly save: (name: string, text: string) => Promise<boolean>;
  /** Lets the user pick a file. Resolves to null if they changed their mind. */
  readonly open: () => Promise<string | null>;
}

/** Only the Home Screen app has backups so far. */
export const backupFiles: BackupFiles | null = null;
