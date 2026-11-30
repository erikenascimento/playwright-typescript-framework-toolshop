import { test, expect } from '@playwright/test';
import { HomePage } from '../../../src/pages/home.page';

test('While in the homepage the user can perform basic navigation via the keyboard', async ({ page }) => {
    await page.goto('/');

    //homepage POM objects
    const homePage = new HomePage(page);
    const sortSelect = homePage.sortSelect;

    await test.step('Cycle tab until the sorting dropdown is active', async () => {
        for (let i = 0; i < 20; i++) {
            await page.keyboard.press('Tab');

            if (await sortSelect.evaluate(element => element === document.activeElement)) {
                break;
            }
        }
        await expect(sortSelect).toBeFocused();
    })

    await test.step('Cycle between the options and select to sort reversed Alphabetically', async () => {
        const reversedOptionText = 'Name (Z - A)'
        await homePage.selectSortOptionWithKeyboard(reversedOptionText);
    })

    await test.step('Verify products are listed in reverse alphabetical order', async () => {
        await expect.poll(async () => {
            const productNames = (await page.getByTestId('product-name').allTextContents())
                .map(name => name.trim());

            return productNames.length > 0 && productNames.every((name, index) =>
                index === 0 || productNames[index - 1].localeCompare(name) >= 0
            );
        }).toBe(true);
    })
})