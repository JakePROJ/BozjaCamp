/** Adds the parts of the Home Screen app that Expo's web export does not make. */
import { createHash } from 'node:crypto';
import { copyFile, readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const OUTPUT = 'dist/BozjaCamp';
const BASE_URL = '/BozjaCamp';
const NOT_CACHED = new Set(['404.html', 'metadata.json', 'service-worker.js']);

const entries = await readdir(OUTPUT, { recursive: true, withFileTypes: true });
const files = entries
  .filter((entry) => entry.isFile())
  .map((entry) => path.relative(OUTPUT, path.join(entry.parentPath, entry.name)))
  .filter((file) => !NOT_CACHED.has(file))
  .sort();

const hash = createHash('sha256');
for (const file of files)
  hash.update(file).update(await readFile(path.join(OUTPUT, file)));

const template = await readFile('web/service-worker.js', 'utf8');
const urls = files.map((file) => encodeURI(`${BASE_URL}/${file}`));
const serviceWorker = template
  .replace('__VERSION__', hash.digest('hex').slice(0, 12))
  .replace('__FILES__', JSON.stringify(urls));
await writeFile(path.join(OUTPUT, 'service-worker.js'), serviceWorker);

// GitHub Pages serves this for addresses such as /add-food, which only exist inside the app.
await copyFile(path.join(OUTPUT, 'index.html'), path.join(OUTPUT, '404.html'));
