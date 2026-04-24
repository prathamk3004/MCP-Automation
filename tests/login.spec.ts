import { test, expect } from '@playwright/test';

test('Login to Rahul Shetty Academy', async ({ page }) => {
  // Navigate to the login page
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');

  // Fill in the username
  await page.fill('input[name="username"]', 'rahulshettyacademy');

  // Fill in the password
  await page.fill('input[name="password"]', 'Learning@830$3mK2');

  // Select Admin radio button (already selected by default)
  await page.check('input[value="admin"]');

  // Select Student from dropdown (already selected)
  await page.selectOption('select', 'Student');

  // Check the terms and conditions checkbox
  await page.check('input[type="checkbox"]');

  // Click the Sign In button
  await Promise.all([
    page.waitForURL('**/shop*'),
    page.click('input[value="Sign In"]'),
  ]);

  // Add iPhone X to the cart
  const iphoneCard = page.locator('div[class*="card"]').filter({ hasText: 'iphone X' }).first();
  await expect(iphoneCard).toBeVisible({ timeout: 10000 });
  await iphoneCard.locator('button:has-text("Add")').click();

  // Go to checkout
  const checkoutButton = page.locator('text=Checkout').first();
  await checkoutButton.click();

  // Wait for checkout-specific content to load (e.g., the total or a new section)
  await expect(page.locator('h3:has-text("Total")')).toBeVisible({ timeout: 10000 });

  // Validate iPhone X is displayed in checkout
  await expect(page.locator('text=iphone X')).toBeVisible({ timeout: 10000 });
});