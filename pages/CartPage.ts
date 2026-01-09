import {type Page, type Locator} from '@playwright/test';
export class CartPage { 
    readonly page: Page;
    readonly yourCartText: Locator;
    readonly qtyText: Locator;
    readonly descriptionText: Locator;
    readonly cartItems: Locator;
    readonly firstItemName: Locator;
    readonly firstItemPrice: Locator;
    readonly firstItemRemoveBtn: Locator;
    readonly secondItemName: Locator;
    readonly secondItemPrice: Locator;
    readonly secondItemRemoveBtn: Locator;
    readonly checkoutButton: Locator;
    readonly continueShoppingButton: Locator;

    constructor(page: Page){
        this.page = page;
        this.yourCartText = page.getByText('Your Cart');
        this.qtyText = page.getByText('QTY');
        this.descriptionText = page.getByText('Description');
        this.cartItems = page.locator('.cart_item');
        this.firstItemName = this.cartItems.nth(0).locator('.inventory_item_name');
        this.firstItemPrice = this.cartItems.nth(0).locator('.inventory_item_price');
        this.firstItemRemoveBtn = this.cartItems.nth(0).locator('button');
        this.secondItemName = this.cartItems.nth(1).locator('.inventory_item_name');
        this.secondItemPrice = this.cartItems.nth(1).locator('.inventory_item_price');
        this.secondItemRemoveBtn = this.cartItems.nth(1).locator('button');
        this.checkoutButton = page.getByRole('button', {name: 'Checkout'});
        this.continueShoppingButton = page.getByRole('button', {name: 'Continue Shopping'});
    }
    async clickRemoveFirstItem() {
        await this.firstItemRemoveBtn.click();
    }
    async clickContinueShopping() {
        await this.continueShoppingButton.click();
    }
    async proceedToCheckout(){
        await this.checkoutButton.click();
    }
}   