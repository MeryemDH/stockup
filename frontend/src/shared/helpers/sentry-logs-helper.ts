/**
 * Logs a message to the console with a timestamp and standardized format for StockUp.
 * @param level - The log level (e.g., INFO, WARN, ERROR, DEBUG, ENV).
 * @param message - The message to log.
 */
function logStockUp(level: string, message: string): void {
  const now: string = new Date().toISOString();
  console.log(`StockUp [${level}] ${now} ${message}`);
}

export default logStockUp;
