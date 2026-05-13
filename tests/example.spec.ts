import { test, expect } from '@playwright/test';

test.describe('Example Tests', () => {
  test('should have a title', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle('Welcome');
  });

  test('example test case', async ({ page }) => {
    // Example test structure
    await page.goto('/');
    
    // Add your test steps here
    const heading = page.locator('h1');
    await expect(heading).toBeVisible();
  });
});
