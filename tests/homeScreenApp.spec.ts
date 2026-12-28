/// <reference types="node" />

import { expect, test, type Page } from '@playwright/test';
import { readFile } from 'node:fs/promises';

/** Makes the page believe it was opened from the Home Screen. */
async function openFromHomeScreen(page: Page): Promise<void> {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'standalone', { value: true });
  });
  await page.goto('./');
}

async function setUp(page: Page): Promise<void> {
  await page.getByRole('radio', { name: 'Female', exact: true }).click();
  await page.getByTestId('ageYears').fill('34');
  await page.getByTestId('heightCm').fill('168');
  await page.getByTestId('weightKg').fill('82');
  await page.getByTestId('goalKg').fill('66');
  await page.getByTestId('start').click();
}

async function addPorridge(page: Page): Promise<void> {
  await page.getByTestId('add-food').click();
  await page.getByTestId('name').fill('Porridge');
  await page.getByTestId('amount').fill('350');
  await page.getByTestId('save').click();
  await expect(page.getByText('350 eaten of 1350')).toBeVisible();
}

async function saveBackup(page: Page): Promise<Buffer> {
  // The iPhone share sheet cannot be tested, so this uses the download instead.
  await page.evaluate(() => {
    Object.defineProperty(navigator, 'canShare', { value: () => false });
  });
  await page.getByTestId('open-backup').click();
  const download = page.waitForEvent('download');
  await page.getByTestId('save-backup').click();
  await expect(page.getByText('Backup saved.')).toBeVisible();
  return readFile(await (await download).path());
}

async function chooseBackup(page: Page, buffer: Buffer): Promise<void> {
  const chooser = page.waitForEvent('filechooser');
  await page.getByTestId('restore-backup').click();
  const file = { name: 'backup.json', mimeType: 'application/json', buffer };
  await (await chooser).setFiles(file);
}

test('in the browser, it explains how to add the app to the Home Screen first', async ({
  page,
}) => {
  await page.goto('./');
  await expect(page.getByText('Add BozjaCamp to your Home Screen')).toBeVisible();
  await page.getByTestId('stay-in-browser').click();
  await expect(page.getByTestId('start')).toBeVisible();
});

test('from the Home Screen, it remembers food after a restart', async ({ page }) => {
  await openFromHomeScreen(page);
  await setUp(page);
  await addPorridge(page);
  await page.reload();
  await expect(page.getByText('350 eaten of 1350')).toBeVisible();
});

test('a backup restores everything on a new phone', async ({ page, browser }) => {
  await openFromHomeScreen(page);
  await setUp(page);
  await addPorridge(page);
  const backup = await saveBackup(page);

  const newPhone = await browser.newPage();
  await openFromHomeScreen(newPhone);
  await newPhone.getByTestId('open-backup').click();
  await chooseBackup(newPhone, backup);
  await expect(newPhone.getByText('350 eaten of 1350')).toBeVisible();
});

test('restoring asks before it replaces anything', async ({ page }) => {
  await openFromHomeScreen(page);
  await setUp(page);
  const emptyBackup = await saveBackup(page);
  await page.goBack();
  await addPorridge(page);

  await page.getByTestId('open-backup').click();
  await chooseBackup(page, emptyBackup);
  await expect(page.getByText('Replace what is on this phone?')).toBeVisible();
  await page.getByTestId('confirm-restore').click();
  await expect(page.getByText('0 eaten of 1350', { exact: true })).toBeVisible();
});

test('a file that is not a backup changes nothing', async ({ page }) => {
  await openFromHomeScreen(page);
  await setUp(page);
  await addPorridge(page);
  await page.getByTestId('open-backup').click();
  await chooseBackup(page, Buffer.from('{"version":1}'));
  await expect(page.getByText('not a BozjaCamp backup')).toBeVisible();
  await page.goBack();
  await expect(page.getByText('350 eaten of 1350')).toBeVisible();
});

test('it opens with no connection', async ({ page, context, browserName }) => {
  test.skip(browserName === 'webkit', 'Playwright cannot take WebKit offline this way');
  await openFromHomeScreen(page);
  await setUp(page);
  await addPorridge(page);
  await page.evaluate(() => navigator.serviceWorker.ready.then(() => undefined));
  await context.setOffline(true);
  await page.reload();
  await expect(page.getByText('350 eaten of 1350')).toBeVisible();
});
