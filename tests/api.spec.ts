import { test, expect } from '@playwright/test';

test.describe('API Integration Tests', () => {
  test('api test 1 - status codes', async ({ page }) => {
    const response = await page.request.get('/api/health');
    expect(response.status()).toBe(200);
  });

  test('api test 2 - response structure', async ({ page }) => {
    const response = await page.request.get('/api/users');
    expect(response.ok()).toBeTruthy();
    const data = await response.json();
    expect(Array.isArray(data)).toBeTruthy();
  });

  test('api test 3 - error handling', async ({ page }) => {
    const response = await page.request.get('/api/invalid');
    expect(response.status()).toBe(404);
  });

  test('api test 4 - post request', async ({ page }) => {
    const response = await page.request.post('/api/users', {
      data: { name: 'Test User', email: 'test@example.com' },
    });
    expect(response.status()).toBeGreaterThanOrEqual(200);
    expect(response.status()).toBeLessThan(300);
  });

  test('api test 5 - authentication', async ({ page }) => {
    const response = await page.request.get('/api/protected', {
      headers: { Authorization: 'Bearer token123' },
    });
    expect([200, 401]).toContain(response.status());
  });
});
