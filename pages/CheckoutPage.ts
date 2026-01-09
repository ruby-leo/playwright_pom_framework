import {type Page, type Locator} from '@playwright/test';
export class CheckoutPage { 
    readonly page: Page;
    readonly checkoutInfoTitle: Locator;
    readonly firstNameInput: Locator;
    readonly lastNameInput: Locator;
    readonly postalCodeInput: Locator;
    readonly continueButton: Locator;
    readonly cancelButton: Locator; 

    readonly firstNameError: Locator;
    readonly lastNameError: Locator;
    readonly postalCodeError: Locator;

    constructor(page: Page){
        this.page = page;
        this.checkoutInfoTitle = page.getByText('Checkout: Your Information');
        this.firstNameInput = page.getByPlaceholder('First Name');
        this.lastNameInput = page.getByPlaceholder('Last Name');
        this.postalCodeInput = page.getByPlaceholder('Zip/Postal Code');
        this.continueButton = page.getByRole('button', {name: 'Continue'});
        this.cancelButton = page.getByRole('button', {name: 'Cancel'});
        this.firstNameError = page.getByText('Error: First Name is required');
        this.lastNameError = page.getByText('Error: Last Name is required');
        this.postalCodeError = page.getByText('Error: Postal Code is required');
    }
    async enterCheckoutInformation(firstName: string, lastName: string, postalCode: string){
        await this.firstNameInput.fill(firstName);
        await this.lastNameInput.fill(lastName);
        await this.postalCodeInput.fill(postalCode);
    }
    async clickContinue(){
        await this.continueButton.click();
    }
}   