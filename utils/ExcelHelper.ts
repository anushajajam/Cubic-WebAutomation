import ExcelJS from 'exceljs';
import path from 'path';
import fs from 'fs';

/**
 * Utility class for working with Excel import files used in test automation.
 */
export default class ExcelUtils {
  /**
   * Returns the absolute path to an import file by filename.
   * Useful for keeping your file paths centralized and consistent.
   *
   * @param fileName - The Excel file name (e.g., 'Automation HC custom fields.xlsx')
   * @returns Absolute file path
   */
  static getImportFilePath(fileName: string): string {
    return path.resolve(__dirname, '../resources/testData/Import_QAHC_files', fileName);
  }

  /**
   * Returns the absolute path to a QA-AG import file by filename.
   *
   * @param fileName - The Excel file name (e.g., 'Automation AG file.xlsx')
   * @returns Absolute file path
   */
  static getImportAGFilePath(fileName: string): string {
    return path.resolve(__dirname, '../resources/testData/Import_QAAG_files', fileName);
  }

  /**
   * Updates and randomizes specific columns in an Excel job import file.
   *
   * What it does:
   * - "Interpretation date" ➝ Random date between today and 1 year from today
   * - "Interpretation time" ➝ Random time between 08:00 and 18:59
   * - "Floor" ➝ Random floor number between 1 and 10
   * - "Est. length" ➝ Random minutes between 15 and 120
   * - "CSN" ➝ Keeps any prefix, appends new random 5-digit number
   *
   * @param filePath Absolute path to the Excel file
   * @returns Same file path after it is updated and saved
   */
  static async updateImportFile(filePath: string): Promise<string> {
    // Check that the file exists
    if (!fs.existsSync(filePath)) {
      throw new Error(`Excel file not found at: ${filePath}`);
    }

    // Load workbook and get the first worksheet
    const workbook = new ExcelJS.Workbook();
    await workbook.xlsx.readFile(filePath);
    const sheet = workbook.getWorksheet(1);
    if (!sheet) {
      throw new Error(`Worksheet not found in file: ${filePath}`);
    }

    const headerRow = sheet.getRow(1);

    // Track column indexes
    let csnColIdx: number | undefined;
    let dateColIdx: number | undefined;
    let timeColIdx: number | undefined;
    let floorColIdx: number | undefined;
    let estLengthColIdx: number | undefined;

    // Map column headers to their indexes
    headerRow.eachCell((cell, colNumber) => {
      const header = String(cell.value).trim().toLowerCase();
      if (header === 'csn') csnColIdx = colNumber;
      if (header === 'interpretation date') dateColIdx = colNumber;
      if (header === 'interpretation time') timeColIdx = colNumber;
      if (header === 'floor') floorColIdx = colNumber;
      if (header === 'est. length') estLengthColIdx = colNumber;
    });

    // Ensure required columns exist
    if (!csnColIdx || !dateColIdx) {
      throw new Error(`Required columns "CSN" or "Interpretation date" not found.`);
    }

    // Iterate and update each row
    sheet.eachRow((row, rowNumber) => {
      if (rowNumber === 1) return; // Skip header row

      // 🎯 Random Interpretation Date
      if (dateColIdx) {
        row.getCell(dateColIdx).value = ExcelUtils.getRandomDate();
      }

      // 🕗 Random Interpretation Time
      if (timeColIdx) {
        const hour = Math.floor(8 + Math.random() * 11); // 8–18
        const minute = Math.floor(Math.random() * 60);
        const timeStr = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
        row.getCell(timeColIdx).value = timeStr;
      }

      // 🏢 Random Floor Number
      if (floorColIdx) {
        row.getCell(floorColIdx).value = `${Math.floor(1 + Math.random() * 10)}`;
      }

      // ⏱️ Random Est. Length
      if (estLengthColIdx) {
        row.getCell(estLengthColIdx).value = `${Math.floor(15 + Math.random() * 106)}`;
      }

      // 🔢 Random CSN (keep prefix, random number)
      if (csnColIdx) {
        const csnValue = String(row.getCell(csnColIdx).value || '');
        const prefix = csnValue.replace(/\d+/g, '');
        const newNumber = Math.floor(10000 + Math.random() * 90000); // Random 5-digit
        row.getCell(csnColIdx).value = `${prefix}${newNumber}`;
      }

      row.commit(); // Save changes to row
    });

    // Overwrite the file with updated values
    await workbook.xlsx.writeFile(filePath);
    return filePath;
  }

  /**
    /**
     * Helper: Generate a random date from today to 1 year from now
     */
    static getRandomDate(): string {
      const today = new Date();
      const futureDate = new Date(today);
      const daysToAdd = Math.floor(Math.random() * 366); // 0–365
      futureDate.setDate(today.getDate() + daysToAdd);

    return `${futureDate.getMonth() + 1}/${futureDate.getDate()}/${futureDate.getFullYear()}`;
  };

  /**
   * Updates only the new columns in a QAAG Excel job import file.
   *
   * What it does:
   * - "Interpretation time" ➝ Random time between 08:00 and 18:59
   * - "Date and Start Time" ➝ Random datetime between today and 1 year from now
   * - "Client Number" ➝ Skipped gracefully if column is missing
   * - "Est. length" ➝ Random minutes between 15 and 120
   *
   * @param filePath Absolute path to the QAAG Excel file
   * @returns Same file path after it is updated and saved
   */
  static async updateQAAGImportFileColumns(filePath: string): Promise<string> {
    if (!fs.existsSync(filePath)) {
      throw new Error(`Excel file not found at: ${filePath}`);
    }

    const workbook = new ExcelJS.Workbook();
    await workbook.xlsx.readFile(filePath);
    const sheet = workbook.getWorksheet(1);
    if (!sheet) throw new Error(`Worksheet not found in file: ${filePath}`);

    const headerRow = sheet.getRow(1);

    // Column index holders
    let timeColIdx: number | undefined;
    let dateTimeColIdx: number | undefined;
    let clientNumberColIdx: number | undefined;
    let estLengthColIdx: number | undefined;

    // Map headers to indexes
    headerRow.eachCell((cell, colNumber) => {
      const header = String(cell.value).trim().toLowerCase();
      if (header === 'interpretation time') timeColIdx = colNumber;
      if (header === 'date and start time') dateTimeColIdx = colNumber;
      if (header === 'client number') clientNumberColIdx = colNumber;
      if (header === 'est. length') estLengthColIdx = colNumber;
    });

    // Helper functions
    const getRandomTime = (): string => {
      const hour = Math.floor(8 + Math.random() * 11); // 08–18
      const minute = Math.floor(Math.random() * 60);
      return `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
    };

    const getRandomDateTime = (): string => {
      const date = new Date();
      date.setDate(date.getDate() + Math.floor(Math.random() * 366));
      date.setHours(Math.floor(8 + Math.random() * 11), Math.floor(Math.random() * 60));
      return date.toLocaleString('en-US', { hour12: false });
    };

    // Update each row
    sheet.eachRow((row, rowNumber) => {
      if (rowNumber === 1) return; // Skip header

      if (timeColIdx) row.getCell(timeColIdx).value = getRandomTime();
      if (dateTimeColIdx) row.getCell(dateTimeColIdx).value = getRandomDateTime();
      if (estLengthColIdx)
        row.getCell(estLengthColIdx).value = `${Math.floor(15 + Math.random() * 106)}`;

      // Client Number: leave as-is (no update), handled gracefully if missing
      if (clientNumberColIdx) {
        const val = row.getCell(clientNumberColIdx).value;
        // You could log or validate it here if needed
      }

      row.commit();
    });

    await workbook.xlsx.writeFile(filePath);
    return filePath;
  }
}
