import { test, expect } from '@playwright/test';
import { BasePage } from '../base/BasePage';

test('has title', async ({ page }) => {
  await page.goto('/');
  await page.waitForLoadState('networkidle');
  await expect(page).toHaveTitle(/Translink/);
});
