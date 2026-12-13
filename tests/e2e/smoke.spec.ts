import { expect, test } from '@playwright/test';
import { CONTENT_SECURITY_POLICY } from '../../vite.config';

test('the app loads with a strict content security policy and no console errors', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text());
  });
  await page.goto('/');
  await expect(page).toHaveTitle('Cosmic Scale');
  const csp = await page.locator('meta[http-equiv="Content-Security-Policy"]').getAttribute('content');
  expect(csp).toBe(CONTENT_SECURITY_POLICY);
  expect(errors).toEqual([]);
});
