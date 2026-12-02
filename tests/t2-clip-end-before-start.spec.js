// T2 — "I set clip end before clip start and the app let me"
// Expected: end <= start shows an error and blocks export.
const { test, expect } = require('@playwright/test');

test('T2: clip end before start shows an error and blocks export', async ({ page }) => {
  await page.goto('/');
  await page.getByTestId('sample-button').click();
  await page.getByTestId('caption-input').fill('Test clip');
  await page.getByTestId('start-input').fill('8');
  await page.getByTestId('end-input').fill('3');
  await expect(page.getByTestId('clip-error')).toContainText('Clip end must be after clip start');
  await page.getByTestId('export-button').click();
  await expect(page.getByTestId('export-summary')).toBeHidden();
});
