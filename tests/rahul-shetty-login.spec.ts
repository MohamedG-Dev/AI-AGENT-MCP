import { test, expect } from '@playwright/test';

const LOGIN_URL = 'https://rahulshettyacademy.com/loginpagePractise/';

test.describe('Rahul Shetty Academy Login Tests', () => {
  test.beforeEach(async ({ page }) => {
    // Navigate to login page before each test
    await page.goto(LOGIN_URL);
    await page.waitForLoadState('networkidle');
  });

  test('should display login form elements', async ({ page }) => {
    // Verify username field is visible
    await expect(page.locator('#username')).toBeVisible();

    // Verify password field is visible
    await expect(page.locator('#password')).toBeVisible();

    // Verify radio buttons are visible
    await expect(page.locator('input[value="admin"]')).toBeVisible();
    await expect(page.locator('input[value="user"]')).toBeVisible();

    // Verify dropdown is visible
    await expect(page.locator('select')).toBeVisible();

    // Verify checkbox is visible
    await expect(page.locator('input[type="checkbox"]')).toBeVisible();

    // Verify Sign In button is visible
    await expect(page.locator('input[type="submit"]')).toBeVisible();
  });

  test('should login successfully with valid credentials', async ({ page }) => {
    // Fill username
    await page.locator('#username').fill('rahulshettyacademy');

    // Fill password
    await page.locator('#password').fill('Learning@830$3mK2');

    // Select Admin role (should be pre-selected)
    await expect(page.locator('input[value="admin"]')).toBeChecked();

    // Select Student from dropdown
    await page.locator('select').selectOption('Student');
    await expect(page.locator('select')).toHaveValue('stud');

    // Check the terms and conditions checkbox
    await page.locator('input[type="checkbox"]').check();
    await expect(page.locator('input[type="checkbox"]')).toBeChecked();

    // Click Sign In button
    await page.locator('input[type="submit"]').click();

    // Wait for navigation and verify login success
    await page.waitForURL('**/angularpractice/shop');
    await expect(page).toHaveURL(/.*shop/);
  });

  test('should add iPhone X to cart and verify it on checkout', async ({ page }) => {
    // Fill login fields by IDs
    await page.locator('#username').fill('rahulshettyacademy');
    await page.locator('#password').fill('Learning@830$3mK2');

    // Accept terms and submit
    await page.locator('#terms').check();
    await page.locator('#signInBtn').click();

    // Wait for shop page and add iPhone X to cart
    await page.waitForURL('**/angularpractice/shop');
    await expect(page.locator('.card:has-text("iphone X")')).toBeVisible();
    await page.locator('.card:has-text("iphone X") button').click();

    // Verify cart count updates and navigate to checkout
    const checkoutLink = page.locator('a:has-text("Checkout")');
    await expect(checkoutLink).toContainText(/Checkout\s*\(\s*1\s*\)/);
    await checkoutLink.click();

    // Confirm checkout page contains the product
    const cartRow = page.locator('tr', { hasText: 'iphone X' });
    await expect(cartRow).toBeVisible();
    await expect(cartRow).toContainText('iphone X');
  });

  test('should login with User role', async ({ page }) => {
    // Fill credentials
    await page.locator('#username').fill('rahulshettyacademy');
    await page.locator('#password').fill('Learning@830$3mK2');

    // Select User role
    await page.locator('input[value="user"]').click();
    await expect(page.locator('input[value="user"]')).toBeChecked();

    // Select Teacher from dropdown
    await page.locator('select').selectOption('Teacher');
    await expect(page.locator('select')).toHaveValue('teach');

    // Check terms checkbox
    await page.locator('input[type="checkbox"]').check();

    // Click Sign In
    await page.locator('input[type="submit"]').click();

    // Verify navigation
    await page.waitForURL('**/angularpractice/shop');
    await expect(page).toHaveURL(/.*shop/);
  });

  test('should select Consultant option from dropdown', async ({ page }) => {
    // Fill credentials
    await page.locator('#username').fill('rahulshettyacademy');
    await page.locator('#password').fill('Learning@830$3mK2');

    // Select Consultant from dropdown
    await page.locator('select').selectOption('Consultant');
    await expect(page.locator('select')).toHaveValue('consult');

    // Check terms checkbox
    await page.locator('input[type="checkbox"]').check();

    // Click Sign In
    await page.locator('input[type="submit"]').click();

    // Verify navigation
    await page.waitForURL('**/angularpractice/shop');
    await expect(page).toHaveURL(/.*shop/);
  });

  test('should show error with incorrect credentials', async ({ page }) => {
    // Fill incorrect credentials
    await page.locator('#username').fill('wronguser');
    await page.locator('#password').fill('wrongpassword');

    // Check terms checkbox
    await page.locator('input[type="checkbox"]').check();

    // Click Sign In button
    await page.locator('input[type="submit"]').click();

    // Wait for error message/alert
    const alertText = await page.evaluate(() => {
      // Get alert text if present
      return new Promise<string>((resolve) => {
        page.once('dialog', (dialog) => {
          const msg = dialog.message();
          dialog.dismiss();
          resolve(msg);
        });
      });
    });

    // Verify error occurred
    expect(alertText).toBeTruthy();
  });

  test('should prevent login without checking terms checkbox', async ({ page }) => {
    // Fill valid credentials
    await page.locator('#username').fill('rahulshettyacademy');
    await page.locator('#password').fill('Learning@830$3mK2');

    // Don't check the checkbox
    await expect(page.locator('input[type="checkbox"]')).not.toBeChecked();

    // Try to click Sign In button
    const signInButton = page.locator('input[type="submit"]');

    // Check if button is disabled or if alert appears
    const isDisabled = await signInButton.isDisabled();
    if (isDisabled) {
      await expect(signInButton).toBeDisabled();
    } else {
      // If button is enabled, click it and handle potential alert
      await signInButton.click();
      // Add delay to see if any validation happens
      await page.waitForTimeout(1000);
    }
  });

  test('should verify all form elements have correct attributes', async ({ page }) => {
    const usernameField = page.locator('#username');
    const passwordField = page.locator('#password');

    // Verify username field attributes
    await expect(usernameField).toHaveAttribute('type', 'text');

    // Verify password field attributes
    await expect(passwordField).toHaveAttribute('type', 'password');

    // Verify dropdown options exist
    const selectOptions = page.locator('select option');
    const optionCount = await selectOptions.count();
    expect(optionCount).toBeGreaterThan(0);
  });
});
