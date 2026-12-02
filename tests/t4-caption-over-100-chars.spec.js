// T4 — "My long caption broke the layout"
// Expected: captions are capped at 100 characters; the counter stops at 100.
const { test, expect } = require('@playwright/test');

test('T4: caption is capped at 100 characters', async ({ page }) => {
  await page.goto('/');
  await page.getByTestId('caption-input').fill('a'.repeat(150));
  await expect(page.getByTestId('caption-input')).toHaveValue('a'.repeat(100));
  await expect(page.getByTestId('caption-count')).toHaveText('100');
});
