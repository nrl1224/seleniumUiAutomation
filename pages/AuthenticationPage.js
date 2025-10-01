import { By, until } from 'selenium-webdriver';

// --- Element Locators --- //
const ERROR_MESSAGE = By.css('.irisv-notification__message-body.font-body-2');
const LOGIN_FORM = By.css('.isotope-slide #usernameAndPasswordForm');

export default class AuthenticationPage {
    constructor(driver) {
        this.driver = driver;
    }

    // Get the current URL
    async getCurrentUrl() {
        const url = await this.driver.getCurrentUrl();
        return url.toLowerCase();
    }

    // Check if error message is displayed
    async isErrorMessageVisible(timeout = 50000) {
        const formElement = await this.driver.wait(
            until.elementLocated(LOGIN_FORM),
            timeout,
            'Login form not found on the page'
        );
        await this.driver.wait(
            until.elementIsVisible(formElement),
            timeout,
            'Login form is not visible'
        );
        try {
        const elements = await this.driver.findElements(ERROR_MESSAGE);
        if (elements.length === 0) return false;

            const isDisplayed = await elements[0].isDisplayed();
            return isDisplayed;
        } catch (err) {
            return false;
        }
    }

    // Get the text of the error message
    async getErrorMessageText() {
    }
}