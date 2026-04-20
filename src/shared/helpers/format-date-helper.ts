/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { format, parseISO } from 'date-fns';
import { fr, enUS } from 'date-fns/locale';
/**
 * Format a date string according to a given pattern and language
 * @param {string} dateStr - The date string to format
 * @param {string} [pattern='dd MMM yyyy'] - The pattern to use for formatting
 * @param {string} [lang='fr'] - The language to use for formatting
 * @returns {string} The formatted date string
 */

export function formatDate(
  dateStr: string,
  pattern = 'dd MMM yyyy' ,
  lang = 'fr'
): string {
  const locale = lang === 'fr' ? fr : enUS;
  return format(parseISO(dateStr), pattern, { locale });
}

/**
 * Format a date string according to the pattern 'dd MMM yyyy HH:mm' and the given language
 * @param {string} dateStr - The date string to format
 * @param {string} [lang='fr'] - The language to use for formatting
 * @returns {string} The formatted date string
 */
export function formatDateTime(dateStr: string, lang = 'fr'): string {
  return formatDate(dateStr, 'dd MMM yyyy HH:mm', lang);
}
