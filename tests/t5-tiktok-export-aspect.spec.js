// T5 — "I exported for TikTok and got a wide 16:9 video"
// Expected: TikTok export is 9:16 (1080x1920), not 16:9.
const { test, expect } = require('@playwright/test');

test('T5: TikTok export is 9:16 (1080x1920)', async ({ page }) => {
  await page.goto('/');
  await page.getByTestId('sample-button').click();
  await page.getByTestId('caption-input').fill('TikTok test');
  await page.getByTestId('format-select').selectOption('tiktok');
  await page.getByTestId('export-button').click();
  await expect(page.getByTestId('export-summary')).toContainText('TikTok 9:16');
  await expect(page.getByTestId('export-summary')).toContainText('1080 × 1920');
  await expect(page.getByTestId('export-summary')).not.toContainText('1920 × 1080');
});
