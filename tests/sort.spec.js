const { test, expect } = require('@playwright/test');

test('Sort products Z to A', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');

    await page.fill('#user-name', 'standard_user');
    await page.fill('#password', 'secret_sauce');
    await page.click('#login-button');

    await page.selectOption(
        '.product_sort_container',
        'za'
    );

    const firstProduct =
        await page.locator('.inventory_item_name').first().textContent();

    expect(firstProduct).toBe('Test.allTheThings() T-Shirt (Red)');
});