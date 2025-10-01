import { Builder } from 'selenium-webdriver';
import firefox from 'selenium-webdriver/firefox.js';
import { assert } from 'chai';
import BellcoHomePage from '../pages/BellcoHomePage.js';

describe('Bellco.org Homepage Test', function() {
    this.timeout(40000); // 30s timeout

    let driver;
    let homePage;

    before(async function() {
        const options = new firefox.Options({ headless: true });

        driver = await new Builder()
            .forBrowser('firefox')
            .setFirefoxOptions(options)
            .build();

        homePage = new BellcoHomePage(driver);
    });

    after(async function() {
        if (driver) {
            await driver.quit();
        }
    });

    it('should load the homepage and verify the web page title', async function() {
        await homePage.open()
        const title = await driver.getTitle();
        console.log('Page title is:', title);
        assert.include(title, 'Bellco', 'Page title should include Bellco');
    });

    it('validate that clicking login button opens login modal', async function() {
        await homePage.open()
        const loginModal = await homePage.clickLogInButton();
        const isVisible = await loginModal.loginModalIsVisible();
        assert.isTrue(isVisible, 'Login modal should be visible after clicking the login button');
    });

    it('validate that entering invalid login info directs to authentication page displaying errors', async function() {
        await homePage.open()
        const loginModal = await homePage.clickLogInButton();
        await loginModal.loginModalIsVisible();
        const isVisible = await loginModal.loginModalIsVisible();
        assert.isTrue(isVisible, 'Login modal should be visible after clicking the login button');
        await loginModal.enterUsername('test');
        await loginModal.enterPassword('1234');
        const authenticationPage = await loginModal.clickSubmitButton();
        const url = await authenticationPage.getCurrentUrl();
        console.log('URL: ', url)
        assert.include(url, 'authentication');
        const errorMessageConfirmation = await authenticationPage.isErrorMessageVisible();
        assert.isTrue(errorMessageConfirmation, 'Error message should appear after entering invalid credentials');
    });
});
