// T1 — "Export does nothing when my caption is empty"
// Expected: exporting with an empty caption shows an error and produces no export summary.
const { test, expect } = require('@playwright/test');

test('T1: export with an empty caption shows an error and exports nothing', async ({ page }) => {
  await page.goto('/');
  await page.getByTestId('sample-button').click();
  await page.getByTestId('caption-input').fill('');
  await page.getByTestId('export-button').click();
  await expect(page.getByTestId('export-error')).toContainText('Add a caption before exporting');
  await expect(page.getByTestId('export-summary')).toBeHidden();
});
