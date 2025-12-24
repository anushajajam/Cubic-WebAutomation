/**
 * Common constants used across the test framework
 */

export enum LogLevel {
  DEBUG = 'debug',
  INFO = 'info',
  WARN = 'warn',
  ERROR = 'error',
}

export const COMMON_TIMEOUTS = {
  DEFAULT: 30000,
  SHORT: 5000,
  MEDIUM: 15000,
  LONG: 60000,
  VERY_LONG: 120000,
  NAVIGATION: 30000,
  ELEMENT_WAIT: 10000,
  PAGE_LOAD: 30000,
  NETWORK_IDLE: 30000,
} as const;

export const DEFAULT_RETRY_OPTIONS = {
  retries: 3,
  timeout: COMMON_TIMEOUTS.DEFAULT,
} as const;



