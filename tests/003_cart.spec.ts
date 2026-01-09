import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';

test.describe('Shopping Cart Functional Tests', () => {
    let loginPage: LoginPage;
    let inventoryPage: InventoryPage;
    let cartPage: CartPage
    let checkoutPage: CheckoutPage;
    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        await loginPage.navigate();
        await loginPage.login('standard_user', 'secret_sauce');
        inventoryPage = new InventoryPage(page);
        cartPage = new CartPage(page);
        await inventoryPage.addFirstProductToCart();
        await inventoryPage.addSecondProductToCart();
        await inventoryPage.navigateToCart();
    });
    test.afterEach(async ({ page }) => {
        await inventoryPage.logout();
        await page.close();
    });
    //Cart Page UI verification
    test('should display cart page elements after navigating to cart', async ({ page }) => {
        await expect(page).toHaveURL('https://www.saucedemo.com/cart.html');
        await expect(inventoryPage.burgerMenuButton).toBeVisible();
        await expect(inventoryPage.appLogo).toBeVisible();
        await expect(inventoryPage.cartIcon).toBeVisible();
        await expect(cartPage.yourCartText).toBeVisible();
        await expect(cartPage.qtyText).toBeVisible();
        await expect(cartPage.descriptionText).toBeVisible();
        await expect(cartPage.checkoutButton).toBeVisible();
        await expect(cartPage.continueShoppingButton).toBeVisible();
    });
    test('should display added products in the cart page', async ({ page }) => {
        await expect(cartPage.cartItems).toHaveCount(2);
        await expect(cartPage.firstItemName).toHaveText('Sauce Labs Backpack');
        await expect(cartPage.firstItemPrice).toHaveText('$29.99');
        await expect(cartPage.firstItemRemoveBtn).toBeVisible();
        await expect(cartPage.secondItemName).toHaveText('Sauce Labs Bike Light');
        await expect(cartPage.secondItemPrice).toHaveText('$9.99');
        await expect(cartPage.secondItemRemoveBtn).toBeVisible();
    });

    test('should remove a product from the cart', async ({ page }) => {
        //Verify item is there initially
        await expect(cartPage.cartItems).toHaveCount(2);
        await cartPage.clickRemoveFirstItem();
        await expect(cartPage.cartItems).toHaveCount(1);
        //Verify the remaining item is the second one added
        await expect(cartPage.firstItemName).toHaveText('Sauce Labs Bike Light');
    });

    test('should navigate back to inventory page when clicking Continue Shopping', async ({ page }) => {
        await cartPage.clickContinueShopping();
        await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
        await expect(inventoryPage.productsTitle).toBeVisible();
    });

    test('should navigate to the checkout information page', async ({ page }) => {
        await cartPage.proceedToCheckout();
        await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-one.html');
        checkoutPage = new CheckoutPage(page);
        await expect(checkoutPage.checkoutInfoTitle).toHaveText('Checkout: Your Information');
    });
});