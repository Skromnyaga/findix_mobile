export default class BasePage {
  constructor(driver) {
    this.driver = driver;
  }

  /**
   * Waits for an element to be displayed and returns it.
   * @param {string} selector - The element selector.
   * @param {number} timeout - Timeout in milliseconds (default: 10000).
   * @returns {Promise<WebdriverIO.Element>} The element.
   */
  async waitForElement(selector, timeout = 10000) {
    const element = await this.driver.$(selector);
    await element.waitForDisplayed({ timeout });
    return element;
  }

  /**
   * Clicks on an element after waiting for it.
   * @param {string} selector - The element selector.
   */
  async clickElement(selector) {
    const element = await this.waitForElement(selector);
    await element.click();
  }

  /**
   * Sets text in an input element after clearing it.
   * @param {string} selector - The input element selector.
   * @param {string} text - The text to set.
   */
  async setText(selector, text) {
    const element = await this.waitForElement(selector);
    await element.clearValue();
    await element.setValue(text);
  }

  /**
   * Scrolls to an element with the specified text using W3C Actions for better compatibility.
   * Uses dynamic coordinates based on screen size, limits recursion to avoid infinite loops,
   * and employs a faster Android UiSelector for element lookup.
   * @param {string} text - The text of the element to scroll to.
   * @param {number} maxAttempts - Maximum scroll attempts (default: 5).
   * @param {number} attempt - Current attempt (internal use).
   * @returns {Promise<WebdriverIO.Element>} The found element.
   * @throws {Error} If the element is not found after max attempts.
   */
  async scrollToText(text, maxAttempts = 5, attempt = 1) {
    if (attempt > maxAttempts) {
      throw new Error(`Element with text "${text}" not found after ${maxAttempts} scroll attempts.`);
    }

    // Get dynamic screen coordinates for swipe (center X, swipe from bottom 80% to top 20%)
    const { width, height } = await this.driver.getWindowSize();
    const startX = Math.floor(width / 2);
    const startY = Math.floor(height * 0.8);
    const endY = Math.floor(height * 0.2);

    // Perform swipe using W3C Pointer Actions
    await this.driver.performActions([{
      type: 'pointer',
      id: 'finger1',
      parameters: { pointerType: 'touch' },
      actions: [
        { type: 'pointerMove', duration: 0, x: startX, y: startY },
        { type: 'pointerDown', button: 0 },
        { type: 'pause', duration: 1000 },
        { type: 'pointerMove', duration: 500, x: startX, y: endY },  // Swipe up to scroll down in list
        { type: 'pointerUp', button: 0 }
      ]
    }]);

    // Wait for UI to update after scroll
    await this.driver.pause(2000);

    // Use faster Android UiSelector instead of XPath for better performance
    const element = await this.driver.$(`android=new UiSelector().text("${text}")`);

    // Check if element is displayed (visible on screen in mobile context)
    if (await element.isDisplayed()) {
      return element;
    } else {
      console.log(`Attempt ${attempt}: Element "${text}" not visible. Scrolling again...`);
      // Recurse with incrementing attempt
      return await this.scrollToText(text, maxAttempts, attempt + 1);
    }
  }
}
