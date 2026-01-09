import {type Page, type Locator} from '@playwright/test';
export class CheckoutCompletePage { 
    readonly page: Page;
    readonly checkoutCompleteTitle: Locator;
    readonly thankYouMessage: Locator;
    readonly checkoutCompleteText: Locator;
    readonly backHomeButton: Locator;

    constructor(page: Page){
        this.page = page;
        this.checkoutCompleteTitle = page.getByText('Checkout: Complete!');
        this.thankYouMessage = page.getByText('Thank you for your order!');
        this.checkoutCompleteText = page.getByText('Your order has been dispatched, and will arrive just as fast as the pony can get there!');
        this.backHomeButton = page.getByRole('button', {name: 'Back Home'});
    }
    async clickBackHome(){
        await this.backHomeButton.click();
    }
}