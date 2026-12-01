/* -------------------------------------------------------------------------- */
/*                                csv export                                  */
/* -------------------------------------------------------------------------- */

export type CsvRow = Record<string, unknown>;

/**
 * Escapes a value for inclusion in a CSV file.
 * Replaces newlines with a space, trims the value, and
 * surrounds the value with double quotes. If the value contains
 * double quotes, they are replaced with two double quotes.
 * @param {unknown} value - The value to be escaped.
 * @returns {string} - The escaped value.
 */
export function csvEscape(value: unknown): string {
  const raw = value == null ? '' : String(value);
  const normalized = raw.replace(/\r?\n/g, ' ').trim();
  return `"${normalized.replace(/"/g, '""')}"`;
}


/**
 * Converts an array of CSV headers and rows to a CSV string.
 * The output string can be used to download a CSV file.
 * @param {string[]} headers - The headers of the CSV file.
 * @param {CsvRow[]} rows - The rows of the CSV file.
 * @param {string} [delimiter=';'] - The delimiter to use in the CSV file.
 * @param {boolean} [includeBom=true] - Whether to include a BOM in the CSV string.
 * @returns {string} - The CSV string.
 */

export function toCsv(
  headers: string[],
  rows: CsvRow[],
  delimiter = ';',
  includeBom = true
): string {
  const headerLine = headers.map(csvEscape).join(delimiter);
  const lines = rows.map((row) =>
    headers.map((h) => csvEscape(row[h])).join(delimiter)
  );

  const body = `${headerLine}\n${lines.join('\n')}`;
  return includeBom ? `\uFEFF${body}` : body;
}

/**
 * Downloads a text file with the given filename and content.
 * The file is downloaded immediately after this function is called.
 * @param {string} filename - The name of the file to be downloaded.
 * @param {string} content - The content of the file to be downloaded.
 * @param {string} mimeType - The MIME type of the file to be downloaded.
 */

export function downloadTextFile(
  filename: string,
  content: string,
  mimeType: string
) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

/**
 * Converts a value to an ISO 8601 string.
 * If the value is a Date instance and not NaN, it is converted to an ISO string.
 * If the value is a string or a number, it is attempted to be converted to a Date instance, and if successful, it is converted to an ISO string.
 * @param {unknown} value - The value to be converted to an ISO string.
 * @returns {string} - The ISO 8601 string representation of the value, or an empty string if the value cannot be converted.
 */
export function toIsoString(value: unknown): string {
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    return value.toISOString();
  }

  if (typeof value === 'string' || typeof value === 'number') {
    const d = new Date(value);
    if (!Number.isNaN(d.getTime())) return d.toISOString();
  }

  return '';
}

/**
 * Downloads a CSV file with the given filename and content.
 * The file is downloaded immediately after this function is called.
 * @param {Object} options - An object with the following properties:
 *   - `filename`: The name of the file to be downloaded.
 *   - `headers`: An array of strings representing the headers of the CSV file.
 *   - `rows`: An array of objects representing the rows of the CSV file.
 *   - `delimiter`: The delimiter to use for the CSV file (default is ';').
 */
export function downloadCsvFile({
  filename,
  headers,
  rows,
  delimiter = ';'
}: {
  filename: string;
  headers: string[];
  rows: CsvRow[];
  delimiter?: string;
}) {
  const csv = toCsv(headers, rows, delimiter, true);
  downloadTextFile(filename, csv, 'text/csv;charset=utf-8;');
}
