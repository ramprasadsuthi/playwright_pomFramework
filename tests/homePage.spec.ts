import{test, expect} from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { HomePage } from '../pages/HomePage';

test.describe('HomePage Test Scenarios', () => {
  let loginPage: LoginPage; 
  let homePage: HomePage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    homePage = new HomePage(page);
    await loginPage.navigateToLoginPage();
  });

  test('TC-1 navigateToCustomersPage', async () => {
    await loginPage.login('admin', 'master');
    await homePage.navigateToCustomersPage();
    await homePage.validatePage('Customers');
  });

  test('TC-2 navigateToStockItemsPage', async () => {
    await loginPage.login('admin', 'master');
    await homePage.navigateToStockItemsPage();
    await homePage.validatePage('Stock Items');
  });

  test('TC-3 navigateToSuppliersPage', async () => {
    await loginPage.login('admin', 'master');
    await homePage.navigateToSuppliersPage();
    await homePage.validatePage('Suppliers');
  });
  
});

