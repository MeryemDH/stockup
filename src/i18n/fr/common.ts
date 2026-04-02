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
    genericError: 'Une erreur s’est produite',
    backHome: 'Retour au tableau de bord',
    somethingWentWrong:
      'Quelque chose s’est mal passé. Veuillez réessayer plus tard.',
    refresh: 'Rafraîchir',
    loading: 'Chargement',
    loadingDescription:
      'Veuillez patienter pendant que nous chargeons le contenu.',
    nest: {
      notFound: 'Route non trouvée',
      pageNotFound: 'Page non trouvée',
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
      signOut: 'Se déconnecter',
      invalidCredentials: 'Identifiants invalides',
      invalidResetCredentials: 'Identifiants de réinitialisation invalides',
      accountInactive: 'Le compte est inactif',
      invalidTokenPayload: 'Le contenu du jeton est invalide',
      accessTokenExpired: 'Le jeton d’accès a expiré',
      jwtAccessSecretMissing:
        'Missing required environment variable: JWT_ACCESS_SECRET',
      jwtRefreshSecretMissing:
        'Missing required environment variable: JWT_REFRESH_SECRET'
    },
    user: {
      userNotFound: 'Utilisateur non trouvé',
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
    },
    product: {
      productAlreadyExists: 'Un produit avec ce nom existe déjà',
      productNotFound: 'Produit non trouvé',
      productIdsNotFound: "Certains identifiants de produits n'existent pas"
    },

    category: {
      categoryNotFound: 'Catégorie non trouvée',
      categoryNameAlreadyUsed: 'Le nom de la catégorie est déjà utilisé',
      categoryIdsNotFound: "Certains identifiants de catégories n'existent pas"
    }
  },

  auth: {
    signIn: {
      validation: {
        password: {
          valid:
            'Le mot de passe doit faire au moins 8 caractères, inclure au moins une majuscule, un caractère spécial et un chiffre',
          required: 'Le champ mot de passe est requis'
        },
        email: {
          valid: 'Adresse e-mail invalide',
          required: 'Le champ e-mail est requis'
        }
      },
      form: {
        welcome: 'Bienvenue !',
        welcomeSub: 'Connectez-vous à votre tableau de bord StockUp',
        email: 'Adresse e-mail',
        emailPlaceholder: 'admin@stockup.fr',
        password: 'Mot de passe',
        passwordPlaceholder: '••••••••',
        signin: 'Se connecter',
        signing: 'Connexion en cours…',
        forgotPassword: 'Mot de passe oublié ?'
      }
    },
    forgotPassword: {
      forgotPasswordTitle: 'Mot de passe oublié ?',
      forgotPasswordSubtitle: 'Saisissez votre email pour recevoir un lien.',
      sendLink: 'Envoyer le lien',
      sending: 'Envoi en cours...'
    },

    resetPassword: {
      resetPasswordTitle: 'Réinitialiser le mot de passe',
      resetPasswordSubtitle: 'Choisissez un mot de passe sécurisé.',
      newPassword: 'Nouveau mot de passe',
      placeholder: '••••••••',
      resetButton: 'Réinitialiser le mot de passe',
      resetting: 'Réinitialisation...',
      resetSuccess: 'Mot de passe réinitialisé !',
      resetSuccessDesc: 'Votre mot de passe a été modifié avec succès.'
    },
    backToLogin: '← Retour à la connexion',
    emailSent: 'Email envoyé !',
    emailSentDesc: 'Un lien a été envoyé à',
    checkSpam: 'Vérifiez votre boîte et vos spams.',
    resendEmail: "Renvoyer l'email",
    resendIn: 'Renvoyer dans {{count}}s',
    redirectIn: 'Redirection dans {{count}}s',
    goToLogin: 'Se connecter',
    invalidToken: 'Lien invalide ou expiré',
    invalidTokenDesc: "Ce lien n'est plus valide. Demandez-en un nouveau.",
    requestNewLink: 'Demander un nouveau lien',
    passwordStrength: {
      minLength: '8 caractères min.',
      uppercase: 'Majuscule',
      number: 'Chiffre',
      special: 'Caractère spécial'
    }
  },

  toast: {
    successTitle: 'Connexion réussie',
    successDesc: 'Bienvenue sur StockUp ! Redirection en cours…'
  },
  nav: {
    overview: 'Aperçu',
    dashboard: 'Tableau de bord',
    commerce: 'Commerce',
    orders: 'Commandes',
    products: 'Produits',
    categories: 'Catégories',
    users: 'Utilisateurs',
    customers: 'Clients',
    internalUsers: 'Utilisateurs internes',
    analytics: 'Analytique',
    reports: 'Rapports',
    logout: 'Déconnexion',
    calendar: 'Calendrier'
  },
  common: {
    search: 'Rechercher…',
    create: 'Créer',
    edit: 'Modifier',
    delete: 'Supprimer',
    cancel: 'Annuler',
    save: 'Enregistrer',
    confirm: 'Confirmer',
    actions: 'Actions',
    status: 'Statut',
    active: 'Actif',
    inactive: 'Inactif',
    blocked: 'Bloqué',
    loading: 'Chargement…',
    noResults: 'Aucun résultat trouvé',
    export: 'Exporter CSV',
    showing: 'Affichage de',
    of: 'sur',
    results: 'résultats',
    previous: 'Précédent',
    next: 'Suivant'
  },
  logout: {
    title: 'Déconnexion',
    confirm: 'Êtes-vous sûr de vouloir vous déconnecter ?',
    button: 'Se déconnecter',
    goodbye: 'À bientôt !'
  },
  theme: {
    light: 'Clair',
    dark: 'Sombre',
    toggle: 'Changer le thème'
  }
};
