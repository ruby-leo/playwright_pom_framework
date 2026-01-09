import {type Page, type Locator} from '@playwright/test';
export class CheckoutPageTwo { 
    readonly page: Page;
    readonly checkoutOverviewTitle: Locator;
    readonly itemTotalLabel: Locator;
    readonly taxLabel: Locator;
    readonly totalLabel: Locator;
    readonly finishButton: Locator;
    readonly cancelButton: Locator;

    constructor(page: Page){
        this.page = page;
        this.checkoutOverviewTitle = page.getByText('Checkout: Overview');
        this.itemTotalLabel = page.getByText('Item total:');
        this.taxLabel = page.getByText('Tax:');
        this.totalLabel = page.locator('.summary_total_label');
        this.finishButton = page.getByRole('button', {name: 'Finish'});
        this.cancelButton = page.getByRole('button', {name: 'Cancel'});
    }
    async clickFinish(){
        await this.finishButton.click();
    }
    async clickCancel(){        
        await this.cancelButton.click();
    }
}   