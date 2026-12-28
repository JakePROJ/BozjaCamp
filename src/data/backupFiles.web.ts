import type { BackupFiles } from './backupFiles';

const FILE_TYPE = 'application/json';

async function save(name: string, text: string): Promise<boolean> {
  const file = new File([text], name, { type: FILE_TYPE });
  const shared = { files: [file] };
  // iPhones save files through the share sheet. Other browsers download them.
  if ('canShare' in navigator && navigator.canShare(shared)) {
    try {
      await navigator.share(shared);
      return true;
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') return false;
      throw error;
    }
  }
  download(file);
  return true;
}

function download(file: File): void {
  const link = document.createElement('a');
  link.href = URL.createObjectURL(file);
  link.download = file.name;
  link.click();
  URL.revokeObjectURL(link.href);
}

function open(): Promise<string | null> {
  return new Promise((resolve, reject) => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = `.json,${FILE_TYPE}`;
    input.addEventListener('cancel', () => {
      resolve(null);
    });
    input.addEventListener('change', () => {
      const file = input.files?.[0];
      if (file === undefined) resolve(null);
      else file.text().then(resolve, reject);
    });
    input.click();
  });
}

export const backupFiles: BackupFiles | null = { save, open };
