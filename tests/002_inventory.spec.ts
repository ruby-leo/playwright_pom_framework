import {test, expect} from '@playwright/test';
import {LoginPage} from '../pages/LoginPage';
import {InventoryPage} from '../pages/InventoryPage';

test.describe('Inventory Page UI Tests', () => {
    let loginPage: LoginPage;
    let inventoryPage: InventoryPage;
    test.beforeEach(async ({page}) => {
        loginPage = new LoginPage(page);
        await loginPage.navigate();
        await loginPage.login('standard_user', 'secret_sauce');
        inventoryPage = new InventoryPage(page);    
    });
    test.afterEach(async ({page}) => {
        await inventoryPage.logout();
        await page.close();
    });
    //Inventory Page Elements UI Verification
    test('should display inventory page elements after login', async ({page}) => {
        await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
        //Header elements verification
        await expect(inventoryPage.burgerMenuButton).toBeVisible();
        await expect(inventoryPage.appLogo).toBeVisible();
        await expect(inventoryPage.cartIcon).toBeVisible();
        await expect(inventoryPage.productsTitle).toBeVisible();
        await expect(inventoryPage.filterDropdown).toBeVisible();

        //Product list elements verification
        await expect(inventoryPage.backPactHeader).toBeVisible();
        await expect(inventoryPage.backPackDesc).toBeVisible();
        await expect(inventoryPage.backPackImage).toBeVisible();
        await expect(inventoryPage.backPackPrice).toBeVisible();
        await expect(inventoryPage.backPackAddtoCartBtn).toBeVisible();

        //Burger menu elements verification
        await inventoryPage.burgerMenuButton.click();
        await expect(inventoryPage.allItemsLink).toBeVisible();
        await expect(inventoryPage.aboutLink).toBeVisible();
        await expect(inventoryPage.logoutLink).toBeVisible();
        await expect(inventoryPage.resetAppStateLink).toBeVisible(); 
        await inventoryPage.burgerMenuCloseButton.click();   

        //Footer Element verification
        await expect(inventoryPage.twitterIcon).toBeVisible();
        await expect(inventoryPage.facebookIcon).toBeVisible();
        await expect(inventoryPage.linkedinIcon).toBeVisible();
        await expect(inventoryPage.footerText).toBeVisible();
    });
});
test.describe('Inventory Page Functionality Tests', () => {
    let loginPage: LoginPage;
    let inventoryPage: InventoryPage;
    test.beforeEach(async ({page}) => {
        loginPage = new LoginPage(page);
        await loginPage.navigate();
        await loginPage.login('standard_user', 'secret_sauce');
        inventoryPage = new InventoryPage(page);    
    });
    test.afterEach(async ({page}) => {
        await page.close();
    });
    //Inventory Page Functions Verification
    //About Link Verification
    test('should navigate to about page on clicking about link in burger menu', async ({page}) => {
        await inventoryPage.burgerMenuButton.click();
        await inventoryPage.aboutLink.click();
        await expect(page).toHaveURL('https://saucelabs.com/');
    });
    test('should logout successfully from inventory page', async ({page}) => {
        await inventoryPage.logout();
        await expect(page).toHaveURL('https://www.saucedemo.com/');
    });
    test('should add backpack to cart on clicking add to cart button', async ({page}) => {
        await inventoryPage.backPackAddtoCartBtn.click();
        await expect(inventoryPage.cartIcon).toHaveText('1');
    })
    test('should remove backpack from cart on clicking remove button', async ({page}) => {
        await inventoryPage.backPackAddtoCartBtn.click();
        await expect(inventoryPage.cartIcon).toHaveText('1');
        await inventoryPage.backPackRemoveCartBtn.click();
        await expect(inventoryPage.cartIcon).toHaveText('');
    });
    test('should sort items by Price (low to high)', async ({page}) => {
        await inventoryPage.filterDropdown.selectOption('lohi');
        const prices = await inventoryPage.getAllItemPrices();
        const sortedPrices = [...prices].sort((a, b) => a - b);
        expect(prices).toEqual(sortedPrices);
    });
    test('should sort items by Price (high to low)', async ({ page }) => {
        await inventoryPage.filterDropdown.selectOption('hilo');
        const prices = await inventoryPage.getAllItemPrices();
        const sortedPrices = [...prices].sort((a, b) => b - a);
        expect(prices).toEqual(sortedPrices);
    });
    test('should sort items by Name (Z to A)', async ({ page }) => {    
        await inventoryPage.filterDropdown.selectOption('za');
        const names = await inventoryPage.getAllItemNames();
        const sortedNames = [...names].sort().reverse();
        expect(names).toEqual(sortedNames);
    });
    test('should sort items by Name (A to Z)', async ({ page }) => {
         await inventoryPage.filterDropdown.selectOption('az');
        const names = await inventoryPage.getAllItemNames();
        const sortedNames = [...names].sort(); 
        expect(names).toEqual(sortedNames);
    });
    test('should open Twitter profile in a new tab', async ({ page }) => { 
        const pagePromise = page.waitForEvent('popup');
        await inventoryPage.twitterLink.click();
        const twitterTab = await pagePromise;
        await expect(twitterTab).toHaveURL('https://x.com/saucelabs');
        await twitterTab.close();
    });
    test('should open Facebook profile in a new tab', async ({ page }) => {
        const pagePromise = page.waitForEvent('popup');
        await inventoryPage.facebookLink.click();
        const facebookTab = await pagePromise;
        await expect(facebookTab).toHaveURL('https://www.facebook.com/saucelabs');
        await facebookTab.close();
    });

    test('should open LinkedIn profile in a new tab', async ({ page }) => {
        const pagePromise = page.waitForEvent('popup');
        await inventoryPage.linkedinLink.click();
        const linkedinTab = await pagePromise;
        await expect(linkedinTab).toHaveURL('https://www.linkedin.com/company/sauce-labs/');
        await linkedinTab.close();
    });
});