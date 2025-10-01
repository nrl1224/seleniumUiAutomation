import { By, until } from 'selenium-webdriver';
import LoginModal from './LoginModal.js';

// --- Element Locators --- //
const LOGIN_BUTTON = By.css('.c-btn.is-small.is-outline-reverse');

export default class BellcoHomePage {
    constructor(driver) {
        this.driver = driver;
        this.url = 'https://www.bellco.org';
    }

    // Opens Bellco homepage
    async open() {
        await this.driver.get(this.url);
    }

    // Get title of homepage
    async getTitle() {
        return await this.driver.getTitle();
    }
    
    // Get current URL
    async getCurrentUrl() {
        return await this.driver.getCurrentUrl();
    }

    // Click Log In button
    async clickLogInButton() {
        const logInButton = await this.driver.wait(
            until.elementLocated(LOGIN_BUTTON),
            10000,
            'Login button not found'
        );
        await logInButton.click();
        return new LoginModal(this.driver);
    }

    // Searches for a specific keyword
    async searchFor(keyword) {
    }
}