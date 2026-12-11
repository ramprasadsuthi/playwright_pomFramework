import { Page, Locator, expect } from '@playwright/test';

export class StockItemsPage {
    readonly page: Page;
    readonly searchIcon: Locator;
    readonly searchBox: Locator;
    readonly searchButton: Locator;
  
 constructor(page: Page) {
    this.page = page;
    this.searchIcon = page.locator("//span[@data-caption='Search']");
    this.searchBox = page.getByRole('textbox', { name: 'Search' });
    this.searchButton = page.getByRole('button', { name: 'Search' });
 }

 async clickOnSearchIcon() {
    await this.searchIcon.click();
 }

 async enterSearchTerm(term: string) {
    await this.searchBox.fill(term);
 }

 async clickOnSearchButton() {
    await this.searchButton.click();
    // updating from GITHUB Server
 }
}

 
