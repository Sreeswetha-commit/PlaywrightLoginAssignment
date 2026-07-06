const { expect } = require('@playwright/test');

class LoginPage {

    constructor(page) {
        this.page = page;

        this.usernameInput = '#user-name';
        this.passwordInput = '#password';
        this.loginButton = '#login-button';
        this.errorMessage = '[data-test="error"]';
    }

    async navigateToLoginPage() {
        console.log('Opening SauceDemo Login Page');

        await this.page.goto('https://www.saucedemo.com/');
        await this.page.waitForLoadState('networkidle');
    }

    async login(username, password) {

        console.log(`Logging in with username: ${username}`);

        await this.page.waitForSelector(this.usernameInput);
        await this.page.fill(this.usernameInput, username);

        await this.page.waitForSelector(this.passwordInput);
        await this.page.fill(this.passwordInput, password);

        await this.page.click(this.loginButton);
    }

    async verifySuccessfulLogin() {

        await this.page.waitForURL('**/inventory.html');

        await expect(this.page).toHaveURL(/inventory/);
    }

    async verifyErrorMessage(expectedMessage) {

        await expect(this.page.locator(this.errorMessage))
            .toContainText(expectedMessage);
    }
}

module.exports = { LoginPage };