import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';

test.describe('Checkout page UI and Functional Tests', () => {
    let loginPage: LoginPage;
    let inventoryPage: InventoryPage;
    let cartPage: CartPage;
    let checkoutPage: CheckoutPage;

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        await loginPage.navigate();
        await loginPage.login('standard_user', 'secret_sauce');
        inventoryPage = new InventoryPage(page);
        cartPage = new CartPage(page);
        await inventoryPage.addFirstProductToCart();
        await inventoryPage.navigateToCart();
        await cartPage.proceedToCheckout();
        checkoutPage = new CheckoutPage(page);
    });

    test.afterEach(async ({ page }) => {
        await inventoryPage.logout();
        await page.close();
    });

    test('should display checkout information page elements', async ({ page }) => {
        await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-one.html');
        await expect(checkoutPage.checkoutInfoTitle).toBeVisible();
        await expect(checkoutPage.firstNameInput).toBeVisible();
        await expect(checkoutPage.lastNameInput).toBeVisible();
        await expect(checkoutPage.postalCodeInput).toBeVisible();
        await expect(checkoutPage.continueButton).toBeVisible();
        await expect(checkoutPage.cancelButton).toBeVisible();
    });

    test('should allow entering checkout information and proceed', async ({ page }) => {
        await checkoutPage.enterCheckoutInformation('Nithya', 'Sen', '600129');
        await checkoutPage.clickContinue();
        await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-two.html');
    });

    test('should cancel checkout and return to cart page', async ({ page }) => {
        await checkoutPage.cancelButton.click();
        await expect(page).toHaveURL('https://www.saucedemo.com/cart.html');
        //Verify items are still in the cart
        await expect(cartPage.cartItems).toHaveCount(1);
    });

    test('should show error message when trying to continue with empty fields', async ({ page }) => {
        await checkoutPage.clickContinue();
        const errorMessage = page.getByText('Error: First Name is required');
        await expect(errorMessage).toBeVisible();
    });

    test('should show error message when postal code is missing', async ({ page }) => {
        await checkoutPage.enterCheckoutInformation('Nithya', 'Sen', '');
        await checkoutPage.clickContinue();
        const errorMessage = page.getByText('Error: Postal Code is required');
        await expect(errorMessage).toBeVisible();
    });     
    
    test('should show error message when last name is missing', async ({ page }) => {
        await checkoutPage.enterCheckoutInformation('Nithya', '', '600129');
        await checkoutPage.clickContinue();
        const errorMessage = page.getByText('Error: Last Name is required');
        await expect(errorMessage).toBeVisible();   
    });
    test('should show error message when first name is missing', async ({ page }) => {
        await checkoutPage.enterCheckoutInformation('', 'Sen', '600129');
        await checkoutPage.clickContinue();
        const errorMessage = page.getByText('Error: First Name is required');
        await expect(errorMessage).toBeVisible();   
    });
}); 