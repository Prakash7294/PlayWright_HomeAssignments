import { test, expect } from '@playwright/test';

 test('launch BookMyShow and verify the page', async ({ page }) => {
    await page.goto('https://in.bookmyshow.com/', {
        waitUntil: 'domcontentloaded',
    });

    const url = page.url();
    console.log(`Opened URL: ${url}`);

    await expect(page).toHaveURL(/bookmyshow\.com/);
    await expect(page.locator('body')).toBeVisible();
});
