import { expect, type Locator, type Page } from '@playwright/test';

export class HomePage {
    readonly page: Page;
    readonly categoriesButton: Locator;
    readonly categoriesDropdown: Locator;
    readonly sortSelect: Locator;

    constructor(page: Page) {
        this.page = page;
        this.categoriesButton = page.getByRole('button', { name: 'Categories' })
        this.categoriesDropdown = page.getByLabel('nav-categories')
        this.sortSelect = page.getByRole('combobox', { name: 'Sort' })
    }

    //Actions
    async openCategories() {
        await this.categoriesButton.click();
        await expect(this.categoriesDropdown).toBeVisible();
    }

    async selectSortOptionWithKeyboard(optionText: string) {
        const selectedOption = this.sortSelect.locator('option:checked');
        const optionCount = await this.sortSelect.locator('option').count();

        for (let i = 0; i < optionCount; i++) {
            if (await selectedOption.textContent() === optionText) {
                return;
            }
            await this.page.keyboard.press('ArrowDown');
        }

        await expect(selectedOption).toHaveText(optionText);
    }
}