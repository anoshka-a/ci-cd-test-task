import { test, expect } from '@playwright/test';

test.describe('Example E2E Tests', () => {
  test('example test 1 - basic navigation', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle(/Home/);
  });

  test('example test 2 - button interaction', async ({ page }) => {
    await page.goto('/');
    const button = page.locator('button').first();
    await expect(button).toBeVisible();
    await button.click();
  });

  test('example test 3 - page content', async ({ page }) => {
    await page.goto('/');
    const heading = page.locator('h1');
    await expect(heading).toBeVisible();
  });

  test('example test 4 - form submission', async ({ page }) => {
    await page.goto('/');
    const form = page.locator('form');
    await expect(form).toBeVisible();
  });

  test('example test 5 - responsive design', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 720 });
    await page.goto('/');
    const container = page.locator('[data-testid="container"]');
    await expect(container).toBeVisible();
  });
});
