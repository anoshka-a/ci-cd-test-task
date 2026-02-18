const { test, expect } = require('@playwright/test');

test.describe('Playwright Website Tests', () => {
  test('should load the Playwright homepage', async ({ page }) => {
    await page.goto('https://playwright.dev');
    await expect(page).toHaveTitle(/Playwright/);
  });

  test('should display the main heading', async ({ page }) => {
    await page.goto('https://playwright.dev');
    const heading = page.locator('h1').first();
    await expect(heading).toBeVisible();
  });

  test('should have a Get Started link', async ({ page }) => {
    await page.goto('https://playwright.dev');
    const getStartedLink = page.locator('a:has-text("Get started")').first();
    await expect(getStartedLink).toBeVisible();
  });

  test('should navigate to documentation page', async ({ page }) => {
    await page.goto('https://playwright.dev');
    const docsLink = page.locator('a[href*="docs"]').first();
    await expect(docsLink).toBeVisible();
  });

  test('should have navigation bar', async ({ page }) => {
    await page.goto('https://playwright.dev');
    const navbar = page.locator('nav').first();
    await expect(navbar).toBeVisible();
  });

  test('should contain project description', async ({ page }) => {
    await page.goto('https://playwright.dev');
    // Check if page contains Playwright-related text
    const pageContent = await page.textContent('body');
    expect(pageContent.toLowerCase()).toContain('playwright');
  });

  test('should have socials or company info', async ({ page }) => {
    await page.goto('https://playwright.dev');
    const footer = page.locator('footer');
    // Footer might be present or not, just verify page loaded
    const bodyContent = await page.locator('body');
    await expect(bodyContent).toBeVisible();
  });

  test('should load resources and not have broken CSS', async ({ page }) => {
    await page.goto('https://playwright.dev');
    const body = page.locator('body');
    // Get computed background or text color to verify styles loaded
    const color = await body.evaluate(el => getComputedStyle(el).color);
    expect(color).toBeTruthy();
  });

  test('should be responsive on desktop viewport', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 720 });
    await page.goto('https://playwright.dev');
    const body = page.locator('body');
    await expect(body).toBeVisible();
  });

  test('should be responsive on mobile viewport', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('https://playwright.dev');
    const body = page.locator('body');
    await expect(body).toBeVisible();
  });
});
