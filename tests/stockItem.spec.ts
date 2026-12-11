import{test, expect} from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { HomePage } from '../pages/HomePage';
import { StockItemsPage } from '../pages/StockItemsPage';

test.describe('StockItemsPage Test Scenarios', () => {
  let loginPage: LoginPage; 
  let homePage: HomePage;
  let stockItemsPage: StockItemsPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    homePage = new HomePage(page);
    stockItemsPage = new StockItemsPage(page);
    await loginPage.navigateToLoginPage();
  });

  test('TC-1 Search a required stockItem', async () => {
    await loginPage.login('admin', 'master');
    await homePage.navigateToStockItemsPage();
    await stockItemsPage.clickOnSearchIcon();
    await stockItemsPage.enterSearchTerm('Laptop');
    await stockItemsPage.clickOnSearchButton();
   // await stockItemsPage.page.pause();
    let searthItem = await stockItemsPage.page.locator('td:nth-child(9) > div').first().textContent();
    console.log(`Searched Item is : ${searthItem}`);
    await expect(searthItem?.trim()).toBe('Laptop');  
    //await expect(stockItemsPage.page.getByRole('cell', { name: 'Laptop' })).toBeVisible();  
  });


  
});

