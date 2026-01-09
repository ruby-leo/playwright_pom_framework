import { expect, test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import usernames from '../data/users.json';

test.describe('Login Page Tests', () => {
    let loginPage: LoginPage;
    let inventoryPage: InventoryPage;

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        await loginPage.navigate();
    });
    test.afterEach(async ({ page }) => {
        await page.close();
    });

    //UI Elements verification
    test('should display login form elements', async () => {
        await expect(loginPage.loginLogo).toBeVisible();
        await expect(loginPage.usernameInput).toBeVisible();
        await expect(loginPage.passwordInput).toBeVisible();
        await expect(loginPage.loginButton).toBeVisible();
    });
    test('should display accepted credentials', async () => {
        await expect(loginPage.acceptedUsernamesTitle).toHaveText('Accepted usernames are:'); 
        const acceptedUsernames = await loginPage.acceptedUserCredentialsText();
        expect(acceptedUsernames).toEqual([
            'standard_user',
            'locked_out_user',
            'problem_user',
            'performance_glitch_user',
            'error_user',
            'visual_user'
        ]);
        await expect(loginPage.passwordTitle).toHaveText('Password for all users:');
        await expect(loginPage.password).toContainText('secret_sauce');
    });
    //Positive scenarios
    test('should login with valid credentials', async ({ page }) => {
        for (const user of usernames) {
            await loginPage.login(user, 'secret_sauce');
            await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
            inventoryPage = new InventoryPage(page);
            await inventoryPage.logout();
        }
    });
    //Negative scenarios
    test('should show error message with invalid credentials', async ({page}) => {
        await loginPage.login('invalidUser', 'invalidPassword');
        await expect(loginPage.invalidCredentialsErrorMessage).toBeVisible();
    });
    test('should show error message when username and password are missing', async () => {
        await loginPage.login('', '');
        await expect(loginPage.usernameErrorMessage).toBeVisible();
    });
    test('should show error message when username is missing', async () => {
        await loginPage.login('', 'secret_sauce');      
        await expect(loginPage.usernameErrorMessage).toBeVisible();
    });
    test('should show error message when password is missing', async () => {
        await loginPage.login('standard_user', '');      
        await expect(loginPage.passwordErrorMessage).toBeVisible();
    });
});