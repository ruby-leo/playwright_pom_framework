import {expect, test} from '@playwright/test';
import {LoginPage} from '../pages/LoginPage';
import {InventoryPage} from '../pages/InventoryPage';
import {CartPage} from '../pages/CartPage';
import {CheckoutPage} from '../pages/CheckoutPage';
import {CheckoutPageTwo} from '../pages/CheckoutPageTwo';

test.describe('Checkout Step Two Page UI and Functional Tests', () => {
    let loginPage: LoginPage;
    let inventoryPage: InventoryPage;
    let cartPage: CartPage;
    let checkoutPage: CheckoutPage;
    let checkoutPageTwo: CheckoutPageTwo;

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
    });

    test.afterEach(async ({page}) => {
        await inventoryPage.logout();
        await page.close();
    });

    test('should display checkout overview page elements', async ({page}) => {
        await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-two.html');
        await expect(checkoutPageTwo.checkoutOverviewTitle).toBeVisible();
        await expect(checkoutPageTwo.itemTotalLabel).toBeVisible();
        await expect(checkoutPageTwo.taxLabel).toBeVisible();
        await expect(checkoutPageTwo.totalLabel).toBeVisible();
        await expect(checkoutPageTwo.finishButton).toBeVisible();
        await expect(checkoutPageTwo.cancelButton).toBeVisible();
    });

    test('should finish checkout process and navigate to complete page', async ({page}) => {
        await checkoutPageTwo.clickFinish();
        await expect(page).toHaveURL('https://www.saucedemo.com/checkout-complete.html');
    })

    test('should cancel checkout and return to cart page', async ({page}) => {
        await checkoutPageTwo.clickCancel();
        await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
        //Verify items are still in the cart
        await expect(inventoryPage.cartIcon).toHaveText('1');
    });
});