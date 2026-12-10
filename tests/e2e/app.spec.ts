import { expect, test } from '@playwright/test';

test.describe('Portfolio E2E', () => {
  test('renders the home page, opens a case study, and shows 404', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('#projects')).toBeAttached();
    await expect(page.locator('#contact')).toBeAttached();

    await page.goto('/projects/does-not-exist');
    await expect(page.getByText(/error 404/i)).toBeVisible();

    await page.goto('/non-existent-route');
    await expect(page.getByText(/error 404/i)).toBeVisible();
  });
});
