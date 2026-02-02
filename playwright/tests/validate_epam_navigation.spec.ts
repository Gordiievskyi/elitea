import { test, expect } from '@playwright/test';

test('Validate EPAM website navigation and content', async ({ page }) => {
  // Step 1: Navigate to EPAM homepage
  await page.goto('https://www.epam.com/');

  // Step 2: Navigate to the Services page
  await page.goto('https://www.epam.com/services');

  // Step 3: Click "Explore Our Client Work" link
  await page.getByRole('link', { name: 'Explore Our Client Work' }).click();

  // Step 4: Validate that the "Client Work" text is visible
  const isVisible = await page.evaluate(() => document.body.innerText.includes('Client Work'));
  expect(isVisible).toBe(true);
});