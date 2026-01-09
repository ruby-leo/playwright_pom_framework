import {type Page, type Locator} from '@playwright/test';
export class LoginPage {
    readonly page: Page;
    readonly loginLogo: Locator;
    readonly usernameInput: Locator;
    readonly passwordInput: Locator;
    readonly loginButton: Locator;
    readonly acceptedUsernamesTitle: Locator;
    readonly passwordTitle: Locator;
    readonly acceptedUsernames: Locator;
    readonly password: Locator;
    readonly invalidCredentialsErrorMessage: Locator;
    readonly usernameErrorMessage: Locator;
    readonly passwordErrorMessage: Locator;

    constructor(page: Page){
        this.page = page;
        this.loginLogo = page.getByText('Swag Labs');
        this.usernameInput = page.getByPlaceholder('Username');
        this.passwordInput = page.getByPlaceholder('Password');
        this.loginButton = page.getByRole('button', {name: 'Login'});
        this.acceptedUsernamesTitle = page.getByText('Accepted usernames are:');
        this.passwordTitle = page.locator('.login_password > h4');
        this.acceptedUsernames = page.locator('#login_credentials');
        this.password = page.locator('.login_password');
        this.invalidCredentialsErrorMessage = page.getByText('Epic sadface: Username and password do not match any user in this service');
        this.usernameErrorMessage = page.getByText('Epic sadface: Username is required');
        this.passwordErrorMessage = page.getByText('Epic sadface: Password is required');
    }
    async navigate() {
        await this.page.goto('https://www.saucedemo.com/');
    }
    async login(username: string, password: string){
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }
    async acceptedUserCredentialsText(){
        const items = (await this.acceptedUsernames.innerText()).split('\n').map(item => item.trim()).filter(item => item.length > 0).slice(1);
        return items;
    }
} 