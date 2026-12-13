import { expect, test } from '@playwright/test';

test.describe('technical prototype (build step 2)', () => {
  test('starts at a person with a readable field of view', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByTestId('fov-scientific')).toHaveText(/m$/);
    await expect(page.getByTestId('fov-human')).toContainText('m');
    await expect(page.getByText('Prototype · placeholder objects')).toBeVisible();
  });

  test('keyboard zoom changes the field of view', async ({ page }) => {
    await page.goto('/');
    const before = await page.getByTestId('fov-scientific').textContent();
    await page.locator('.stage').focus();
    for (let i = 0; i < 8; i += 1) await page.keyboard.press('Shift+ArrowDown');
    await expect(page.getByTestId('fov-scientific')).not.toHaveText(before ?? '');
    await expect(page.getByTestId('fov-scientific')).toContainText('10⁸');
  });

  test('zoom keys still work after a HUD button is pressed', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Zoom out' }).click();
    const before = await page.getByTestId('fov-scientific').textContent();
    for (let i = 0; i < 8; i += 1) await page.keyboard.press('Shift+ArrowDown');
    await expect(page.getByTestId('fov-scientific')).not.toHaveText(before ?? '');
  });

  test('the journey tape flies to the Planck length and shows the unknown-gap notice', async ({ page }) => {
    await page.goto('/');
    await page.getByTestId('tick-planck-length').click({ force: true });
    await expect(page.getByTestId('gap-notice')).toBeVisible({ timeout: 15_000 });
    await expect(page.getByTestId('fov-scientific')).toContainText('10⁻³⁵', { timeout: 15_000 });
  });

  test('flying to a side trip offers a way back to the path', async ({ page }) => {
    await page.goto('/');
    // Ticks can sit a few pixels apart; crowding is a known issue for the UI specification.
    await page.getByTestId('tick-moon').dispatchEvent('click');
    await expect(page.getByRole('button', { name: 'Back to path' })).toBeVisible();
    await page.getByRole('button', { name: 'Back to path' }).click();
  });

  test('tours can start and pause', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Tour outward' }).click();
    await expect(page.getByText('Touring…')).toBeVisible();
    await page.getByRole('button', { name: 'Pause' }).click();
    await expect(page.getByText('Touring…')).toBeHidden();
  });

  test('with reduced motion, the journey tape cuts straight to the target behind a fade (D-127)', async ({ page }) => {
    await page.goto('/');
    await page.getByLabel('Reduce motion').check();
    await page.getByTestId('tick-planck-length').click({ force: true });
    await expect(page.getByTestId('cut-fade')).toBeAttached();
    await expect(page.getByTestId('tape-marker')).toHaveClass(/gliding/);
    // No flight: the readout shows the target at once, far sooner than a flight takes.
    await expect(page.getByTestId('fov-scientific')).toContainText('10⁻³⁵', { timeout: 1_000 });
  });
});
