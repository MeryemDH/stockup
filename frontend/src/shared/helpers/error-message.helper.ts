/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

// Constants
import GLOBAL_ERRORS from '@shared/constants/global-errors';

// Types
import { ApiErrorResponseBody } from '@shared/types/api';

// Helpers
import { showErrorNotification } from './show-notification.helper';

/* -------------------------------------------------------------------------- */
/*                                  Helper                                    */
/* -------------------------------------------------------------------------- */
/**
 * Function for handling API error codes dynamically.
 *
 * This function maps API error codes to user-friendly messages and returns the message.
 *
 * @param {number} code - The error code received from the API response.
 * @returns {string} The error message corresponding to the error code.
 */
export const getErrorMessage = (code: number): string => {
  // Retrieve the predefined error message based on the error code
  const errorEntry = GLOBAL_ERRORS.find((error) => error.code === code);
  return errorEntry ? errorEntry.message() : 'Unknown error';
};

/**
 * Handles API errors by extracting error codes and displaying user-friendly notifications.
 *
 * This function takes an Error object,
 * converts it to the expected API error response format, extracts the error code,
 * translates it to a user-friendly message using getErrorMessage(), and displays
 * a notification to the user. For validation errors (code 1003), it prioritizes
 * the first issue's message if available.
 *
 * @param {Error} error - The error object received from a failed API request
 */
export function handleApiError(error: Error) {
  const errorResponse = error as unknown as ApiErrorResponseBody;
  if (errorResponse.error) {
    const { code, issues } = errorResponse.error;
    let message: string;

    if (code === 1003 && issues && issues.length > 0) {
      message = issues[0].field + ' ' + issues[0].message; // Use the first issue's message for validation errors
    } else {
      message = getErrorMessage(code); // Fallback to predefined message
    }

    showErrorNotification(message);
  }
}
