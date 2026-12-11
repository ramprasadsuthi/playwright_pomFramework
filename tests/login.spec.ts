import{test, expect} from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test.describe('Login Tests', () => {
  let loginPage: LoginPage; 
  
  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.navigateToLoginPage();
  });

  test('TC-1 Valid Login', async () => {
    await loginPage.login('admin', 'master');
    await loginPage.validateDashboardPage();
  });

  test('TC-2 Invalid Login', async () => {
    await loginPage.login('admin123', 'invalidPass');
    await loginPage.validateErrorMessage();
  });
});

