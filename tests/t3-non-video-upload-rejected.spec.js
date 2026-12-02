// T3 — "I uploaded a PDF by mistake and it was accepted as a video"
// Expected: a non-video file is rejected with a clear error, and no video loads.
const { test, expect } = require('@playwright/test');

test('T3: uploading a non-video file is rejected', async ({ page }) => {
  await page.goto('/');
  const fileInput = page.getByTestId('upload-input');
  await fileInput.setInputFiles({
    name: 'notes.txt',
    mimeType: 'text/plain',
    buffer: Buffer.from('not a video'),
  });
  await expect(page.getByTestId('upload-error')).toContainText('not a video');
  await expect(page.getByTestId('video-preview')).toBeHidden();
});
