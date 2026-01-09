import { type Page, type Locator } from '@playwright/test';

export class InventoryPage {
    readonly page: Page
    readonly burgerMenuButton: Locator;
    readonly logoutLink: Locator;
    readonly appLogo: Locator;
    readonly cartIcon: Locator;
    readonly productsTitle: Locator;
    readonly filterDropdown: Locator;
    readonly backPactHeader: Locator;
    readonly backPackDesc: Locator;
    readonly backPackImage: Locator;
    readonly backPackPrice: Locator;
    readonly backPackAddtoCartBtn: Locator;
    readonly bikeLightAddtoCartBtn: Locator;
    readonly backPackRemoveCartBtn: Locator;
    readonly allItemsLink: Locator;
    readonly aboutLink: Locator;
    readonly resetAppStateLink: Locator;
    readonly burgerMenuCloseButton: Locator;
    readonly twitterIcon: Locator;
    readonly facebookIcon: Locator;
    readonly linkedinIcon: Locator;
    readonly footerText: Locator;
    readonly itemPrices: Locator;
    readonly itemNames: Locator;
    readonly twitterLink: Locator;
    readonly facebookLink: Locator;
    readonly linkedinLink: Locator;

    constructor(page: Page) {
        this.page = page;
        this.burgerMenuButton = page.getByRole('button', { name: 'Open Menu' });
        this.logoutLink = page.getByRole('link', { name: 'Logout' });
        this.appLogo = page.getByText('Swag Labs');
        this.cartIcon = page.locator('.shopping_cart_link');
        this.productsTitle = page.getByText('Products');
        this.filterDropdown = page.locator('.product_sort_container');
        this.backPactHeader = page.getByText('Sauce Labs Backpack');
        this.backPackDesc = page.getByText('carry.allTheThings() with the sleek, streamlined Sly Pack');
        this.backPackImage = page.getByAltText('Sauce Labs Backpack');
        this.backPackPrice = page.getByText('$29.99');
        this.backPackAddtoCartBtn = page.locator("[name='add-to-cart-sauce-labs-backpack']");
        this.bikeLightAddtoCartBtn = page.locator("[name='add-to-cart-sauce-labs-bike-light']");
        this.backPackRemoveCartBtn = page.getByRole('button', { name: 'Remove' });
        this.allItemsLink = page.getByRole('link', { name: 'All Items' });
        this.aboutLink = page.getByRole('link', { name: 'About' });
        this.resetAppStateLink = page.getByRole('link', { name: 'Reset App State' });
        this.burgerMenuCloseButton = page.getByRole('button', { name: 'Close Menu' });
        this.twitterIcon = page.getByRole('link', { name: 'Twitter' });
        this.facebookIcon = page.getByRole('link', { name: 'Facebook' });
        this.linkedinIcon = page.getByRole('link', { name: 'LinkedIn' });
        this.footerText = page.locator('.footer_copy');
        this.itemPrices = page.locator('.inventory_item_price');
        this.itemNames = page.locator('.inventory_item_name');
        this.twitterLink = page.getByRole('link', { name: 'Twitter' });
        this.facebookLink = page.getByRole('link', { name: 'Facebook' });
        this.linkedinLink = page.getByRole('link', { name: 'LinkedIn' });
    }

    async logout() {
        await this.burgerMenuButton.click();
        await this.logoutLink.click();
    }
    async getAllItemPrices() {
        const prices = await this.itemPrices.allTextContents();
        // Convert "$29.99" string to number 29.99
        return prices.map(p => parseFloat(p.replace('$', '')));
    }
    async getAllItemNames() {
        return await this.itemNames.allTextContents();
    }
    async addFirstProductToCart() {
        //const name = await this.backPactHeader.innerText();
        await this.backPackAddtoCartBtn.click();
        //return name; // Return name to verify it later in the cart
    }
    async addSecondProductToCart() {
        await this.bikeLightAddtoCartBtn.click();
    }
    async navigateToCart() {
        await this.cartIcon.click();
    }
}