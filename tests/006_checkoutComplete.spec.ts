import {expect, test} from '@playwright/test';
import {LoginPage} from '../pages/LoginPage';
import {InventoryPage} from '../pages/InventoryPage';
import {CartPage} from '../pages/CartPage';
import {CheckoutPage} from '../pages/CheckoutPage';
import {CheckoutPageTwo} from '../pages/CheckoutPageTwo';
import { CheckoutCompletePage } from '../pages/CheckoutCompletePage';

test.describe('Checkout Complete Page UI and Functional Tests', () => {
    let loginPage: LoginPage;
    let inventoryPage: InventoryPage;
    let cartPage: CartPage;
    let checkoutPage: CheckoutPage;
    let checkoutPageTwo: CheckoutPageTwo;
    let checkoutCompletePage: CheckoutCompletePage;

    test.beforeEach(async ({page}) => {
        loginPage = new LoginPage(page);
        await loginPage.navigate();
        await loginPage.login('standard_user', 'secret_sauce');
        inventoryPage = new InventoryPage(page);
        cartPage = new CartPage(page);
        await inventoryPage.addFirstProductToCart();
        await inventoryPage.navigateToCart();
        await cartPage.proceedToCheckout();
        checkoutPage = new CheckoutPage(page);
        await checkoutPage.enterCheckoutInformation('Nithya', 'Sen', '600129');
        await checkoutPage.clickContinue();
        checkoutPageTwo = new CheckoutPageTwo(page);
        await checkoutPageTwo.clickFinish();
        checkoutCompletePage = new CheckoutCompletePage(page);
    });

    test.afterEach(async ({page}) => {
        await inventoryPage.logout();
        await page.close();
    });

    test('should display checkout complete page elements', async ({page}) => {
        await expect(page).toHaveURL('https://www.saucedemo.com/checkout-complete.html');
        await expect(checkoutCompletePage.checkoutCompleteTitle).toBeVisible();
        await expect(checkoutCompletePage.thankYouMessage).toBeVisible();
        await expect(checkoutCompletePage.checkoutCompleteText).toBeVisible();
        await expect(checkoutCompletePage.backHomeButton).toBeVisible();
    });

    test('should navigate back to home page on clicking Back Home', async ({page}) => {
        await checkoutCompletePage.clickBackHome();
        await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
        //Verify cart is empty
        await expect(inventoryPage.cartIcon).toHaveText('');
    });
});