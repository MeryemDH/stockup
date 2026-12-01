/* -------------------------------------------------------------------------- */
/*                           Strip HTML helper                                */
/* -------------------------------------------------------------------------- */

/**
 * Strip HTML tags from a string and truncate it to the given maximum length.
 * If the resulting string is longer than the maximum length, it will be truncated and
 * an ellipsis will be appended.
 *
 * @param {string} html - The string to strip HTML tags from.
 * @param {number} [maxLength=80] - The maximum length of the resulting string.
 * @returns {string} - The stripped and truncated string.
 */
export const stripHtml = (html: string, maxLength = 80): string => {
  const text = html
    .replace(/<[^>]*>/g, '')
    .replace(/&nbsp;/g, ' ')
    .trim();
  return text.length > maxLength ? text.slice(0, maxLength) + '...' : text;
};


/**
 * Strip all HTML tags from a string and trim the result.
 *
 * This function is similar to `stripHtml`, but it does not truncate the result to a maximum length.
 *
 * @param {string} html - The string to strip HTML tags from.
 * @returns {string} - The stripped string.
 */
export const stripHtmlAll = (html: string): string => {
  return (html ?? '')
    .replace(/<[^>]*>/g, '')
    .replace(/&nbsp;/g, ' ')
    .trim();
};
