/* -------------------------------------------------------------------------- */
/*                             TRANSLATIONS_FR                                */
/* -------------------------------------------------------------------------- */
export const TRANSLATIONS_FR = {
  global: {
    google: 'Google',
    resetSort: 'Réinitialiser le tri',
    showHideColumns: 'Afficher / Masquer les colonnes',
    openWebsiteLink: 'Ouvrir le lien du site web',
    copyUrlWebsite: 'Copier l’URL du site web',
    noAssetsForEvent: 'Aucune ressource pour cet événement',
    assets: 'Ressources'
  },
  errors: {
    errorTitle: 'Erreur',
    successTitle: 'Succès',
    nest: {
      notFound: 'Route non trouvée',
      unauthorized: 'Non autorisé',
      accessDenied: 'Accès refusé, permissions requises',
      validation: 'Erreur de validation',
      unexpectedError:
        "Une erreur inattendue s'est produite. Veuillez réessayer plus tard"
    },
    auth: {
      deleteAccountTokenIsNotExpired:
        "Le jeton de suppression de compte n'a pas encore expiré, réessayez lorsqu'il aura expiré",
      invalidDeleteAccountToken: 'Jeton de suppression de compte invalide',
      deleteAccountTokenIsExpired:
        'Le jeton de suppression de compte a expiré, un nouveau jeton a été généré et envoyé à votre email.',
      wrongCredentials: 'Identifiants incorrects',
      authRequired: 'Autorisation requise',
      authWrongFormat: "L'autorisation doit être au format Bearer <token>",
      emailIsAlreadyUsed: "L'email est déjà utilisé",
      missingRefreshToken: 'Jeton de rafraîchissement manquant',
      invalidRefreshToken: 'Jeton de rafraîchissement invalide',
      accessDenied: 'Accès refusé, permissions requises',
      emailIsAlreadyVerified: "L'email est déjà vérifié",
      pinCodeResendLimit:
        'Veuillez attendre 1 minute avant de demander un nouveau code PIN',
      pinCodeIsExpired:
        'La période de validation du code PIN est expirée, un nouveau code PIN a été généré et envoyé à votre email',
      invalidPinCode: 'Code PIN invalide',
      emailIsNotVerified: "L'email n'est pas vérifié",
      resetPasswordTokenIsNotExpired:
        "Le jeton de réinitialisation du mot de passe n'a pas encore expiré, réessayez lorsqu'il aura expiré",
      invalidResetPasswordToken:
        'Jeton de réinitialisation du mot de passe invalide',
      resetPasswordTokenIsExpired:
        'Le jeton de réinitialisation du mot de passe a expiré, un nouveau jeton a été généré et envoyé à votre email.',
      samePassword: "Le nouveau mot de passe doit être différent de l'ancien",
      // MISSING: Added missing auth errors
      invalidCurrentPassword:
        'Le mot de passe actuel que vous avez saisi est incorrect',
    },
    user: {
      notFound: 'Utilisateur non trouvé',
      // MISSING: Added missing user errors
      updateFailed: "Échec de la mise à jour de l'utilisateur"
    },
    role: {
      notFound: 'Rôle non trouvé',
      establishmentRequired:
        "Un rôle avec une portée d'établissement nécessite un establishmentId",
      // MISSING: Added missing role error
      promoterGroupIdRequired: 'Le rôle PROMOTER nécessite un promoterGroupId'
    },
    userProfile: {
      notFound: 'Profil utilisateur non trouvé'
    }
  }
};
