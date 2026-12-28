import { test, expect } from '@playwright/test';

test('homepage loads successfully', async ({ page }) => {
  const response = await page.goto('/');
  expect(response, 'Response should exist').not.toBeNull();
  expect(response!.status(), 'HTTP status should be < 400').toBeLessThan(400);
  await expect(page.locator('body')).toBeVisible();
});

test('homepage has a non-empty title', async ({ page }) => {
  await page.goto('/');
  const title = await page.title();
  expect(title.trim().length).toBeGreaterThan(0);
});
