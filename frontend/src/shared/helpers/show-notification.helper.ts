/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

import i18n from '@i18n/index';
import { useStore } from '@shared/store';

function getAdd() {
  return useStore.getState().addToast;
}

/* -------------------------------------------------------------------------- */
/*                           Notification Helpers                             */
/* -------------------------------------------------------------------------- */

/**
 * Displays a success notification with a given message.
 *
 * @param {string} message - The message to display in the notification.
 */
export function showSuccessNotification(message: string): void {
  getAdd()({
    type: 'success',
    title: i18n.t('errors.successTitle'),
    message
  });
}

export function showErrorNotification(message: string): void {
  getAdd()({
    type: 'error',
    title: i18n.t('errors.errorTitle'),
    message
  });
}

export function showWarningNotification(message: string): void {
  getAdd()({
    type: 'warning',
    title: i18n.t('errors.warningTitle'),
    message
  });
}
