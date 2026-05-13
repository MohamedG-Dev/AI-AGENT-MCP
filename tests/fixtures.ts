import { test as base } from '@playwright/test';

type TestFixtures = {
  // Add custom fixtures here
  // Example:
  // authenticatedPage: Page;
};

export const test = base.extend<TestFixtures>({
  // Define custom fixtures here
  // Example:
  // authenticatedPage: async ({ page }, use) => {
  //   await page.goto('/login');
  //   await page.fill('input[name="email"]', 'test@example.com');
  //   await page.fill('input[name="password"]', 'password123');
  //   await page.click('button[type="submit"]');
  //   await page.waitForLoadState('networkidle');
  //   await use(page);
  // },
});

export { expect } from '@playwright/test';
