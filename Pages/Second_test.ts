// pages.ts
import { Page, Locator } from '@playwright/test';
import { CourseraLocators } from '../Locators/Second_Navigate';

export class CourseraHome {
    constructor(private page: Page) {}

    async goto() { 
        await this.page.goto('https://www.coursera.org/'); 
    }

    async search(query: string) {
        const input = this.page.getByPlaceholder(CourseraLocators.home.searchInput);
        await input.fill(query);
        await input.press('Enter');
    }

    async extractAllFilterCounts(filterName: 'Language' | 'Level') {
        await this.page.getByRole('button', { name: filterName, exact: true }).click();
        const options = this.page.locator(CourseraLocators.search.filterLabel);
        const data = await options.allInnerTexts();
        await this.page.keyboard.press('Escape'); //Presses 'Escape' key to close the filter dropdown menu
        return data;
    }

    
}

