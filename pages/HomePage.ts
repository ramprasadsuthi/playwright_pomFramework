import { Page, Locator, expect } from '@playwright/test';

export class HomePage {
    readonly page: Page;
    readonly stockItems: Locator;
    readonly suppliers: Locator;
    readonly customers: Locator;
  
 constructor(page: Page) {
    this.page = page;
    this.stockItems = page.getByRole('link', { name: 'Stock Items' });
    this.suppliers = page.getByRole('link', { name: 'Suppliers' });
    this.customers = page.getByRole('link', { name: 'Customers' });
 }

 async navigateToStockItemsPage() {
    await this.stockItems.click();
 }

 async navigateToSuppliersPage() {
    await this.suppliers.click();
 }

 async navigateToCustomersPage() {
    await this.customers.click();
 }

 async validatePage(pageName: string) {
   let actualPageName = await this.page.locator('#ewPageCaption').textContent();
   await expect(actualPageName?.trim()).toBe(pageName);
   console.log(`Navigated to ${actualPageName} page successfully.`);
 }

}