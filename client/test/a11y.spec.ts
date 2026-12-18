import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const APP_URL = process.env.APP_URL || 'http://localhost:8080';

test.describe('Accessibility & Keyboard Compliance Gate', () => {
  test('should have zero WCAG 2.1 AA violations on the main listing page', async ({ page }) => {
    await page.goto(APP_URL, { waitUntil: 'networkidle' });
    await expect(page.locator('article').first()).toBeVisible();

    const accessibilityScanResults = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze();

    expect(accessibilityScanResults.violations).toEqual([]);
  });

  test('should allow keyboard navigation across filters, sponsor banner, and property cards', async ({ page }) => {
    await page.goto(APP_URL, { waitUntil: 'networkidle' });
    await expect(page.locator('article').first()).toBeVisible();

    await page.keyboard.press('Tab');
    await expect(page.locator('#filter-min-price')).toBeFocused();

    await page.keyboard.press('Tab');
    await expect(page.locator('#filter-property-type')).toBeFocused();

    await page.keyboard.press('Tab');
    await expect(page.getByRole('button', { name: /apply filters/i })).toBeFocused();

    await page.keyboard.press('Tab');
    await expect(page.locator('aside a').first()).toBeFocused();
  });
});
