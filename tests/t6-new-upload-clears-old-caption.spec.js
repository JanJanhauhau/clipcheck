// T6 — "I uploaded a new video and my old caption was still there"
// Expected: loading a new video clears the caption, clip range and export summary.
const { test, expect } = require('@playwright/test');

test('T6: a new upload clears the old caption and export', async ({ page }) => {
  await page.goto('/');
  await page.getByTestId('sample-button').click();
  await page.getByTestId('caption-input').fill('Old caption');
  await page.getByTestId('export-button').click();
  await expect(page.getByTestId('export-summary')).toBeVisible();
  await page.getByTestId('sample-button').click();
  await expect(page.getByTestId('caption-input')).toHaveValue('');
  await expect(page.getByTestId('export-summary')).toBeHidden();
});
