const { test } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { loginData } = require('../data/loginData');

test.describe('SauceDemo Login Tests', () => {

    test('Successful login using valid username and valid password', async ({ page }) => {

        const loginPage = new LoginPage(page);

        await loginPage.navigateToLoginPage();

        await loginPage.login(
            loginData.validLogin.username,
            loginData.validLogin.password
        );

        await loginPage.verifySuccessfulLogin();
    });

    test('Login with valid username and invalid password', async ({ page }) => {

        const loginPage = new LoginPage(page);

        await loginPage.navigateToLoginPage();

        await loginPage.login(
            loginData.invalidPassword.username,
            loginData.invalidPassword.password
        );

        await loginPage.verifyErrorMessage(
            'Username and password do not match'
        );
    });

    test('Login with invalid username and valid password', async ({ page }) => {

        const loginPage = new LoginPage(page);

        await loginPage.navigateToLoginPage();

        await loginPage.login(
            loginData.invalidUsername.username,
            loginData.invalidUsername.password
        );

        await loginPage.verifyErrorMessage(
            'Username and password do not match'
        );
    });

    test('Login with empty username and password', async ({ page }) => {

        const loginPage = new LoginPage(page);

        await loginPage.navigateToLoginPage();

        await loginPage.login('', '');

        await loginPage.verifyErrorMessage(
            'Username is required'
        );
    });

    test('Login with username only', async ({ page }) => {

        const loginPage = new LoginPage(page);

        await loginPage.navigateToLoginPage();

        await loginPage.login(
            loginData.usernameOnly.username,
            loginData.usernameOnly.password
        );

        await loginPage.verifyErrorMessage(
            'Password is required'
        );
    });

    test('Login with password only', async ({ page }) => {

        const loginPage = new LoginPage(page);

        await loginPage.navigateToLoginPage();

        await loginPage.login(
            loginData.passwordOnly.username,
            loginData.passwordOnly.password
        );

        await loginPage.verifyErrorMessage(
            'Username is required'
        );
    });

});