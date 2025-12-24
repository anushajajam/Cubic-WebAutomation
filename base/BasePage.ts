// src/base/BasePage.ts
import { Page, Locator, expect } from '@playwright/test';
import { BasePageUtils } from './BasePageUtils';
import { LogLevel, COMMON_TIMEOUTS } from '../utils/commonConstants';

export class BasePage {
  protected page: Page;
  protected utils: BasePageUtils;
  protected logLevel: LogLevel = LogLevel.INFO;

  constructor(page: Page, options?: { logLevel?: LogLevel }) {
    this.page = page;
    this.logLevel = options?.logLevel || LogLevel.INFO;
    this.utils = new BasePageUtils(page, { logLevel: this.logLevel });
  }

  /**
   * Wait for element to be visible
   * @param locator - The element locator
   * @param timeout - Timeout in milliseconds
   */
  async waitForElementVisible(locator: Locator, timeout: number = 10000): Promise<void> {
    await locator.waitFor({ state: 'visible', timeout });
  }

  /**
   * Wait for element to be hidden
   * @param locator - The element locator
   * @param timeout - Timeout in milliseconds
   */
  async waitForElementHidden(locator: Locator, timeout: number = 10000): Promise<void> {
    await locator.waitFor({ state: 'hidden', timeout });
  }

  /**
   * Click on an element
   * @param locator - The element locator
   */
  async clickElement(locator: Locator): Promise<void> {
    await this.waitForElementVisible(locator);
    await locator.click();
  }

  /**
   * Type text into an input field
   * @param locator - The input field locator
   * @param text - The text to type
   */
  async typeText(locator: Locator, text: string): Promise<void> {
    await this.waitForElementVisible(locator);
    await locator.clear();
    await locator.fill(text);
  }

  /**
   * Clear and enter text into an input field
   * @param locator - The input field locator
   * @param text - The text to enter
   */
  async clearAndEnterText(locator: Locator, text: string): Promise<void> {
    await this.waitForElementVisible(locator);
    await locator.fill('');
    await locator.fill(text);
  }

  /**
   * Check if element is visible
   * @param locator - The element locator
   * @returns True if visible, false otherwise
   */
  async isElementVisible(locator: Locator): Promise<boolean> {
    try {
      await locator.waitFor({ state: 'visible', timeout: 5000 });
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Get page title
   * @returns Page title
   */
  async getPageTitle(): Promise<string> {
    return this.page.title();
  }

  /**
   * Wait for a specified timeout
   * @param timeout - Timeout in milliseconds
   */
  async waitTimeout(_timeout: number): Promise<void> {
    // Prefer waiting for a specific element or load state instead of timeout
    ;
  }

  /**
   * Generic method to select a value from a custom ng-select dropdown by visible text
   * @param dropdownLocator - The dropdown locator
   * @param value - The visible text to select
   * @param optionSelector - The selector for dropdown options (default: .ng-dropdown-panel .ng-option)
   * @param exactMatch - Whether to match the text exactly (default: false)
   */
  async selectDropdownValue(
    dropdownLocator: Locator,
    value: string,
    optionSelector: string = '.ng-dropdown-panel .ng-option',
    exactMatch: boolean = false,
  ): Promise<void> {
    await dropdownLocator.click(); // open the dropdown
    const option = exactMatch
      ? this.page.locator(optionSelector).getByText(value, { exact: true })
      : this.page.locator(optionSelector, { hasText: value });
    await option.waitFor({ state: 'visible' });
    await option.click(); // select the option
    await this.page.locator('body').click(); // Or any stable element
  }

  async selectFirstFilteredDropdownValue(
    dropdownInput: Locator,
    valueToType: string,
    optionsSelector: string = '.ng-dropdown-panel .ng-option, div.ng2-menu-item[role="button"]',
  ): Promise<void> {
    await dropdownInput.click();
    await dropdownInput.fill('');
    await dropdownInput.type(valueToType, { delay: 100 });

    const options = this.page.locator(optionsSelector);
    await expect(options.first()).toBeVisible({ timeout: 10000 });
    await this.page.waitForTimeout(1000);
    await options.first().click();
  }

  async selectFromNgDropdown(dropdown: Locator, value: string): Promise<void> {
    try {
      // Click to open dropdown
      await dropdown.click();
      await this.page.waitForTimeout(500);

      // Type the value to filter options
      await dropdown.pressSequentially(value);
      await this.page.waitForTimeout(1000);

      // Look for the option after typing
      const option = this.page
        .locator('.ng-dropdown-panel .ng-option')
        .getByText(value, { exact: true });

      if ((await option.count()) > 0) {
        await option.click();
        this.log(`Successfully selected: ${value}`);
        return;
      }

      // If exact match fails, try partial match
      const partialOption = this.page
        .locator('.ng-dropdown-panel .ng-option')
        .filter({ hasText: value });
      if ((await partialOption.count()) > 0) {
        await partialOption.first().click();
        this.log(`Successfully selected partial match for: ${value}`);
        return;
      }

      // If still no match, press Enter to select what's typed
      await this.page.keyboard.press('Enter');
      this.log(`Pressed Enter to select typed value: ${value}`);
    } catch (error) {
      console.error(`Error selecting from dropdown: ${error}`);
      // Press Escape to close dropdown
      await this.page.keyboard.press('Escape');
      throw error;
    }
  }

  /**
   * Controlled logging based on log level
   * @param message Message to log
   * @param level Log level
   */
  log(message: string, level: LogLevel = LogLevel.INFO): void {
    this.utils.log(message, level);
  }

  /**
   * Wait for page to reload/refresh
   * @param timeout Timeout in milliseconds
   */
  async waitForPageRefresh(timeout: number = COMMON_TIMEOUTS.DEFAULT): Promise<void> {
    return this.utils.waitForPageRefresh(timeout);
  }

  async clickAndFillDropdown(
    dropdownLocator: Locator,
    valueToSelect: string,
    inputSelector = '.ng-dropdown-panel input',
    optionLabelSelector = '.ng-dropdown-panel .ng-option',
  ): Promise<void> {
    // Open the dropdown
    await dropdownLocator.click();

    const input = this.page.locator(inputSelector);
    const hasInput = await input.count();

    if (hasInput > 0) {
      // Dropdown supports input-based filtering
      await input.first().waitFor({ state: 'visible' });
      await input.fill('');
      await input.type(valueToSelect, { delay: 100 });
    }

    const options = this.page.locator(optionLabelSelector);
    await options.first().waitFor({ state: 'visible' });

    const count = await options.count();
    for (let i = 0; i < count; i++) {
      const option = options.nth(i);
      const label = await option.locator('span.ng-option-label').textContent();
      if (label?.trim().toLowerCase() === valueToSelect.trim().toLowerCase()) {
        await option.click();
        return;
      }
    }

    const visibleOptions = await options.allTextContents();
    throw new Error(`❌ No match for "${valueToSelect}". Found: ${JSON.stringify(visibleOptions)}`);
  }

  async clickPopupIfPresent(timeout = 3000): Promise<void> {
    const okButton = this.page.locator("(//button[normalize-space()='Ok'])[1]");

    try {
      // Wait for button to be attached in DOM and visible
      await okButton.waitFor({ state: 'visible', timeout });

      // Ensure it's in view
      await okButton.scrollIntoViewIfNeeded();

      // Force click to bypass overlay intercepts
      await okButton.click({ force: true });

      this.log('✅ Popup "Ok" button clicked');
    } catch {
      this.log('ℹ️ Popup "Ok" button not present, skipping...');
    }
  }
}
