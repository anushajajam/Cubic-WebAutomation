import fs from 'fs';
import path from 'path';

/**
 * Custom logger that bypasses the global console.log disable
 * Writes to both console and log file with CI-friendly output
 */
export class TestLogger {
  private static logFilePath: string;
  private static isInitialized = false;

  /**
   * Initialize the logger with a log file path
   */
  static initialize(logDir: string = './logs', fileName?: string): void {
    if (this.isInitialized) return;

    // Ensure log directory exists
    if (!fs.existsSync(logDir)) {
      fs.mkdirSync(logDir, { recursive: true });
    }

    // Generate log file name with timestamp if not provided
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const logFileName = fileName || `test-run-${timestamp}.log`;
    this.logFilePath = path.join(logDir, logFileName);

    this.isInitialized = true;

    // Write initial log entry
    this.writeToFile(`=== Test Run Started at ${new Date().toISOString()} ===\n`);
  }

  /**
   * Log a message to both console and file
   */
  static log(message: string, level: 'INFO' | 'SUCCESS' | 'WARNING' | 'ERROR' = 'INFO'): void {
    if (!this.isInitialized) {
      this.initialize();
    }

    const timestamp = new Date().toISOString();
    const logMessage = `[${timestamp}] [${level}] ${message}`;

    // Always use console.log for CI compatibility
    // Log to console without level prefix
    console.log(message);

    // Write to file with full timestamp and level info
    this.writeToFile(logMessage + '\n');
  }

  /**
   * Log test start
   */
  static logTestStart(testTitle: string, workerIndex: number, retryCount: number = 0): void {
    const retryInfo = retryCount > 0 ? ` (retry #${retryCount})` : '';
    this.log(`▶ [worker-${workerIndex}] Running: ${testTitle}${retryInfo}`, 'INFO');
  }

  /**
   * Log test completion
   */
  static logTestEnd(
    testTitle: string,
    workerIndex: number,
    status: 'passed' | 'failed' | 'skipped' | 'timedOut',
    retryCount: number = 0,
  ): void {
    const retryInfo = retryCount > 0 ? ` after retry #${retryCount}` : '';

    switch (status) {
      case 'passed':
        this.log(`✔ [worker-${workerIndex}] Success: ${testTitle}${retryInfo}`, 'SUCCESS');
        break;
      case 'failed':
        this.log(`✘ [worker-${workerIndex}] Failed: ${testTitle}`, 'ERROR');
        break;
      case 'skipped':
        this.log(`⏭ [worker-${workerIndex}] Skipped: ${testTitle}`, 'WARNING');
        break;
      case 'timedOut':
        this.log(`⏰ [worker-${workerIndex}] Timeout: ${testTitle}`, 'ERROR');
        break;
      default:
        this.log(
          `⚠ [worker-${workerIndex}] ${String(status).toUpperCase()}: ${testTitle}`,
          'WARNING',
        );
    }
  }

  /**
   * Log test suite start/end
   */
  static logSuiteStart(suiteTitle: string): void {
    this.log(`\n🚀 Starting test suite: ${suiteTitle}`, 'INFO');
  }

  static logSuiteEnd(suiteTitle: string, passed: number, failed: number, skipped: number): void {
    const total = passed + failed + skipped;
    this.log(`\n📊 Test suite completed: ${suiteTitle}`, 'INFO');
    this.log(
      `   Results: ${passed} passed, ${failed} failed, ${skipped} skipped (${total} total)`,
      'INFO',
    );
  }

  /**
   * Log summary
   */
  static logSummary(
    totalTests: number,
    passed: number,
    failed: number,
    skipped: number,
    duration: number,
  ): void {
    this.log(`\n📈 Test Run Summary:`, 'INFO');
    this.log(`   Total: ${totalTests} tests`, 'INFO');
    this.log(`   Passed: ${passed}`, 'SUCCESS');
    this.log(`   Failed: ${failed}`, failed > 0 ? 'ERROR' : 'INFO');
    this.log(`   Skipped: ${skipped}`, skipped > 0 ? 'WARNING' : 'INFO');
    this.log(`   Duration: ${(duration / 1000).toFixed(2)}s`, 'INFO');
    this.log(
      `   Success Rate: ${((passed / totalTests) * 100).toFixed(1)}%`,
      passed === totalTests ? 'SUCCESS' : 'WARNING',
    );
  }

  /**
   * Write directly to file (internal method)
   */
  private static writeToFile(message: string): void {
    if (this.logFilePath) {
      try {
        fs.appendFileSync(this.logFilePath, message);
      } catch (error) {
        // Silently fail if we can't write to file
      }
    }
  }

  /**
   * Get the current log file path
   */
  static getLogFilePath(): string | null {
    return this.logFilePath || null;
  }

  /**
   * Clean up old log files (keep only the latest N files)
   */
  static cleanOldLogs(logDir: string = './logs', keepCount: number = 10): void {
    if (!fs.existsSync(logDir)) {
      return;
    }

    try {
      const files = fs
        .readdirSync(logDir, { withFileTypes: true })
        .filter(
          (dirent: fs.Dirent) =>
            dirent.isFile() && dirent.name.startsWith('test-run-') && dirent.name.endsWith('.log'),
        )
        .map((dirent: fs.Dirent) => ({
          name: dirent.name,
          path: path.join(logDir, dirent.name),
          time: fs.statSync(path.join(logDir, dirent.name)).mtime.getTime(),
        }))
        .sort((a: any, b: any) => b.time - a.time); // Sort by time, newest first

      // Delete older log files beyond keepCount
      if (files.length > keepCount) {
        files.slice(keepCount).forEach((file: any) => {
          fs.unlinkSync(file.path);
          this.log(`Deleted old log file: ${file.name}`, 'INFO');
        });
      }
    } catch (error) {
      // Silently fail if we can't clean up
    }
  }
}
