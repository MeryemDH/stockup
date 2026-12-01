/* -------------------------------------------------------------------------- */
/*                             TRANSLATIONS_EN                                */
/* -------------------------------------------------------------------------- */
export const TRANSLATIONS_EN = {
  global: {
    google: 'Google',
    resetSort: 'Reset sort',
    showHideColumns: 'Show / Hide columns',
    openWebsiteLink: 'Open website link',
    copyUrlWebsite: 'Copy url website',
    noAssetsForEvent: 'No assets for this event',
    assets: 'Assets'
  },
  errors: {
    errorTitle: 'Error',
    successTitle: 'Success',
    nest: {
      notFound: 'Route not found',
      unauthorized: 'Unauthorized',
      accessDenied: 'Access denied permissions required',
      validation: 'Validation error',
      unexpectedError: 'An unexpected error occurred. Please try again later'
    },
    auth: {
      deleteAccountTokenIsNotExpired:
        "Delete account token hasn't expired yet, try again when it has expired",
      invalidDeleteAccountToken: 'Invalid delete account token',
      deleteAccountTokenIsExpired:
        'Delete account token has expired, a new token has been generated and sent to your email.',
      wrongCredentials: 'Wrong credentials',
      authRequired: 'Authorization is required',
      authWrongFormat: 'Authorization must be of format Bearer <token>',
      emailIsAlreadyUsed: 'Email is already used',
      missingRefreshToken: 'Missing refresh token',
      invalidRefreshToken: 'Invalid refresh token',
      accessDenied: 'Access denied permissions required',
      emailIsAlreadyVerified: 'Email is already verified',
      pinCodeResendLimit:
        'Please wait 1 minute before requesting a new PIN code',
      pinCodeIsExpired:
        'PIN code validation period is expired, a new PIN code has been generated and sent to your email',
      invalidPinCode: 'Invalid PIN code',
      emailIsNotVerified: 'Email is not verified',
      resetPasswordTokenIsNotExpired:
        "Reset password token hasn't expired yet, try again when it has expired",
      invalidResetPasswordToken: 'Invalid reset password token',
      resetPasswordTokenIsExpired:
        'Reset password token has expired, a new token has been generated and sent to your email.',
      samePassword: 'New password must be different from old password'
    },
    user: {
      notFound: 'User not found',
      // MISSING: Added missing user errors
      updateFailed: 'User update failed'
    },

    userProfile: {
      notFound: 'User profile not found'
    },
    userRole: {
      notFound: 'User role not found'
    }
  }
};
