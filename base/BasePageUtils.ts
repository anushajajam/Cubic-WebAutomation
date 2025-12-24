import { LogLevel } from '../utils/commonConstants';
import { Page } from '@playwright/test';

/**
 * Enhanced utility methods for BasePage
 * Provides common functionality across all page objects
 */
export class BasePageUtils {
  private page: Page;
  private logLevel: LogLevel = LogLevel.INFO;

  constructor(page: Page, options?: { logLevel?: LogLevel }) {
    this.page = page;
    if (options?.logLevel !== undefined) {
      this.logLevel = options.logLevel;
    }
  }

  /**
   * Controlled logging based on log level
   * @param message Message to log
   * @param level Log level
   */
  log(message: string, level: LogLevel = LogLevel.INFO): void {
    if (level <= this.logLevel) {
      const prefix =
        level === LogLevel.ERROR
          ? '❌ ERROR: '
          : level === LogLevel.WARN
            ? '⚠️ WARNING: '
            : level === LogLevel.INFO
              ? 'ℹ️ '
              : level === LogLevel.DEBUG
                ? '🔍 '
                : '🔬 ';
      console.log(`${prefix}${message}`);
    }
  }

  /**
   * Wait for page to reload/refresh
   * @param timeout Timeout in milliseconds
   */
  async waitForPageRefresh(timeout: number = 30000): Promise<void> {
    this.log('Waiting for page to refresh...', LogLevel.DEBUG);
    await this.page.waitForTimeout(5000); // Initial pause
  }
}
