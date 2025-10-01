import { By, until } from 'selenium-webdriver';
import AuthenticationPage from './AuthenticationPage.js';

// --- Element Locators --- //
const LOGIN_MODAL = By.css('.cu-login-form__container')
const USERNAME_TEXTBOX = By.css('input[name="UserName"]');
const PASSWORD_TEXTBOX = By.css('input[name="Password"]');
const SUBMIT_BUTTON = By.css('.c-btn.is-tiny')

export default class LoginModal {
    constructor(driver) {
        this.driver = driver;
    }

    // Checks to see if Login Modal is present and visible
    async loginModalIsVisible() {
        try {
            const modal = await this.driver.wait(
                until.elementLocated(LOGIN_MODAL),
                10000,
                'Login modal did not appear after clicking the Log In button'
            );
            await this.driver.wait(
                until.elementIsVisible(modal),
                5000
            );
            return true;  // modal found & visible
        } catch (err) {
            return false; // modal not found or not visible
        }
    }

    // Enters username in username textbox
    async enterUsername(userName) {
        const userNameTextbox = await this.driver.wait(
            until.elementLocated(USERNAME_TEXTBOX),
            10000,
            'Username textbox is not found'
        );
        await this.driver.wait(
            until.elementIsVisible(userNameTextbox),
            5000,
            'Username textbox is not visible'
        );
        await userNameTextbox.clear();
        await userNameTextbox.sendKeys(userName);
    }

    // Enters password in password textbox
    async enterPassword(password) {
        const passwordTextbox = await this.driver.wait(
            until.elementLocated(PASSWORD_TEXTBOX),
            10000,
            'Password textbox is not found'
        );
        await this.driver.wait(
            until.elementIsVisible(passwordTextbox),
            5000,
            'Password textbox is not visible'
        );
        await passwordTextbox.clear();
        await passwordTextbox.sendKeys(password);
    }

    // Clicks submit button on log in modal
    async clickSubmitButton() {
        const submitButton = await this.driver.wait(
            until.elementLocated(SUBMIT_BUTTON),
            10000,
            'Submit button not found'
        );
        await submitButton.click();

        // Returns a new AuthenticationPage instance
        return new AuthenticationPage(this.driver);
    }
}