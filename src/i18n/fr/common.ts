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
    warningTitle: 'Attention',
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
      productIdsNotFound: "Certains identifiants de produits n'existent pas",
      productHasActiveOrders:
        'Impossible de supprimer un produit lié à des commandes en attente, confirmées ou expédiées'
    },

    category: {
      categoryNotFound: 'Catégorie non trouvée',
      categoryNameAlreadyUsed: 'Le nom de la catégorie est déjà utilisé',
      categoryIdsNotFound: "Certains identifiants de catégories n'existent pas",
      categoryHasProducts:
        'Impossible de supprimer une catégorie avec des produits associés',
      categoryHasProductsdesactivated:
        'Impossible de désactiver une catégorie avec des produits associés'
    },
    internalUser: {
      notFound: 'Utilisateur interne introuvable',
      alreadyExists:
        "Un utilisateur existe déjà avec cet email ou nom d'utilisateur",
      idsNotFound: 'Un ou plusieurs identifiants utilisateur sont introuvables',
      invalidRole: 'Rôle utilisateur invalide',
      invalidStatus: 'Statut du compte invalide',
      adminModificationForbidden:
        'Impossible de modifier ou supprimer un utilisateur ADMIN'
    },
    discount: {
      invalidPercentage: 'Le pourcentage doit être compris entre 0 et 100',
      invalidAmount: 'Le montant de la réduction doit être positif',
      invalidDates: 'La date de début doit être antérieure à la date de fin',
      productsNotFound: 'Un ou plusieurs produits sont introuvables',
      productsConflict: 'Ces produits ont déjà une remise active ou planifiée',
      notFound: 'Remise introuvable',
      alreadyExists: 'Une remise avec ce nom existe déjà',
      productsOutOfStock: 'Un ou plusieurs produits sont en rupture de stock',
      invalidStartDate:
        "La date de début doit être aujourd'hui ou dans le futur",
      discountExceedsPrice:
        'Le montant de la remise dépasse le prix du produit',
      productsConflictDetails:
        'Un ou plusieurs produits sont déjà assignés à une remise qui se chevauche',
      invalidEndDate: "La date de fin doit être aujourd'hui ou dans le futur"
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
        welcome: 'Bienvenue',
        welcomeSub: 'Connectez-vous à votre tableau de bord StockUp',
        email: 'Adresse e-mail',
        emailPlaceholder: 'admin@stockup.fr',
        password: 'Mot de passe',
        passwordPlaceholder: '••••••••',
        signin: 'Se connecter',
        signing: 'Connexion en cours…',
        forgotPassword: 'Mot de passe oublié ?'
      },
      feature: {
        orders: 'Gérez vos commandes en temps réel',
        products: 'Suivez votre catalogue produits',
        analytics: 'Analysez vos performances'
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
    tracking: 'Tracking Analytics',
    logout: 'Déconnexion',
    promos: 'Promotions',
    marketing: 'Marketing',
    customNotifications: 'Notifications custom',
    homeBanners: "Bannières d'accueil",
    suggestedProducts: 'Suggestions produits',
    calendar: 'Calendrier'
  },
  common: {
    search: 'Rechercher…',
    create: 'Créer',
    view: 'Voir les détails',
    edit: 'Modifier',
    delete: 'Supprimer',
    cancel: 'Annuler',
    close: 'Fermer',
    save: 'Enregistrer',
    confirm: 'Confirmer',
    desactiver: 'Désactiver',
    'deactivate-account': 'Désactiver le compte',
    'deactivate-confirm': ' sera désactivé. Confirmer ?',
    actions: 'Actions',
    status: 'Statut',
    active: 'Actif',
    inactive: 'Inactif',
    verified: 'Vérifié',
    unverified: 'Non vérifié',
    blocked: 'Bloqué',
    loading: 'Chargement…',
    noResults: 'Aucun résultat trouvé',
    export: 'Exporter CSV',
    showing: 'Affichage de',
    of: 'sur',
    results: 'résultats',
    previous: 'Précédent',
    next: 'Suivant',
    deleteBlocked: 'Impossible de supprimer : {{count}} {{label}}.',
    back: 'Retour',
    deselect: 'Désélectionner',
    deleteSelected: 'Supprimer sélectionnés',
    selected: 'élément(s) sélectionné(s)',
    statusTitle: 'Statut',
    statusHint: 'Activez cette option pour la rendre visible et utilisable',
    popularTitle: 'Populaires',
    legalStatus: 'Statut Légal'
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
  },
  categories: {
    title: 'Catégories',
    name: 'Nom',
    description: 'Description',
    productCount: 'Produits',
    products: 'produit(s)',
    createCategory: 'Nouvelle catégorie',
    editCategory: 'Modifier la catégorie',
    cannotDelete: 'Impossible de supprimer une catégorie liée à des produits',
    linkedProducts: 'Produits liés',
    noLinkedProducts: 'Aucun produit dans cette catégorie',
    noDescription: 'Aucune description',
    noResults: 'Aucun résultat',
    noResultsDesc: 'Essayez de modifier vos filtres',
    noCategories: 'Aucune donnée pour le moment',
    noCategoriesDesc: 'Créez votre première catégorie',
    clickToActivate: 'Cliquer pour activer',
    clickToDeactivate: 'Cliquer pour désactiver',
    deleteDescription: 'La catégorie {name} sera définitivement supprimée.',
    icon: 'Icône de la catégorie',
    popular: 'Catégorie populaire',
    popularHint: 'Mettez en évidence cette catégorie sur la page d’accueil',
    new: 'Nouvelle catégorie',
    newHint:
      'Afficher les produits de cette catégorie dans la section "Nouveautés"'
  },
  pagination: {
    show: 'Afficher',
    results: 'résultats',
    of: 'sur',
    perPage: 'par page'
  },
  filters: {
    search: 'Rechercher...',
    reset: 'Réinitialiser les filtres',
    active: 'Actif',
    inactive: 'Inactif',
    allStatuses: 'Tous les statuts',
    allCategories: 'Toutes les catégories',
    popular: 'Populaire',
    notPopular: 'Non populaire',
    new: 'Nouveautés',
    isNew: 'Nouvelle',
    notNew: 'Non nouvelle',
    stockStatus: {
      all: 'Tous les stocks',
      inStock: 'En stock',
      lowStock: 'Stock faible',
      outOfStock: 'Rupture'
    }
  },
  forms: {
    save: 'Enregistrer',
    cancel: 'Annuler',
    create: 'Créer',
    delete: 'Supprimer',
    edit: 'Modifier',
    confirm: 'Confirmer',
    validation: {
      required: 'Ce champ est requis',
      maxChars: 'Ne doit pas dépasser {{max}} caractères',
      mustBeNumber: 'Doit être un nombre',
      mustBeGreaterThan: 'Doit être supérieur à {{value}}'
    },
    unsavedTitle: 'Modifications non sauvegardées',
    unsavedBody:
      'Vous avez des modifications non enregistrées. Voulez-vous vraiment fermer ?',
    stayButton: 'Rester',
    discardButton: 'Fermer sans sauvegarder',
    deleteConfirmTitle: 'Confirmer la suppression',
    irreversible: 'Cette action est irréversible.',
    success: {
      created: 'Créé avec succès',
      updated: 'Mis à jour avec succès',
      deleted: 'Supprimé avec succès'
    }
  },
  languages: {
    fr: 'Français',
    en: 'Anglais',
    ar: 'العربية',
    fillCount: '{{n}} / 3 langues',
    atLeastOne: 'Remplissez au moins FR ou EN'
  },
  editor: {
    bold: 'Gras',
    italic: 'Italique',
    underline: 'Souligné',
    h2: 'Titre 2',
    h3: 'Titre 3',
    bulletList: 'Liste à puces',
    orderedList: 'Liste numérotée',
    blockquote: 'Citation',
    undo: 'Annuler',
    redo: 'Rétablir'
  },
  products: {
    title: 'Produits',
    name: 'Nom',
    category: 'Catégorie',
    price: 'Prix',
    stock: 'Stock',
    image: 'Image',
    description: 'Description',
    createProduct: 'Nouveau produit',
    editProduct: 'Modifier le produit',
    deleteDescription: 'Le produit {name} sera définitivement supprimé.',
    deleteSelectedDescription:
      'Les produits sélectionnés seront définitivement supprimés.',
    archivedNotice:
      "{{count}} produit(s) ont été archivés au lieu d'être supprimés car ils sont liés à des commandes existantes.",
    stockWarning: 'Attention : ce produit a encore {{count}} en stock.',
    inStock: 'En stock',
    lowStock: 'Stock bas',
    outOfStock: 'Rupture de stock',
    stockStatusHint: 'Définit manuellement le statut affiché aux clients.',
    saleUnit: 'Vendu par',
    saleUnitPiece: 'Par pièce',
    saleUnitBox: 'Par carton',
    saleUnitHint: "Indique si ce produit est vendu à l'unité ou par carton.",
    details: 'Détails du produit',
    active: 'Produit actif',
    inactive: 'Produit inactif',
    info: 'Informations sur le produit',
    thresholds: {
      section: 'Seuils & limites',
      stockStatus: 'Statut du stock',
      stockPreviewHint: 'Aperçu du badge affiché en boutique.',
      lowStockThreshold: 'Seuil de stock faible',
      lowStockHint:
        'Une alerte sera déclenchée quand le stock atteint ce seuil.',
      lowStockWarning:
        'Attention : le stock actuel ({{stock}}) est inférieur ou égal au seuil ({{threshold}}).',
      maxQty: 'Quantité max par commande',
      maxQtyHint: 'Laissez vide pour ne pas limiter la quantité par commande.',
      unitLabel: 'unités'
    },
    steps: {
      info: 'Informations',
      config: 'Média & Seuils'
    }
  },
  images: {
    dropZone: 'Glissez vos images ici',
    choose: 'Choisir des images',
    formats: 'PNG, JPG, WEBP',
    max: 'Max {{n}} images',
    added: 'image(s) ajoutée(s)',
    limitWarning: 'Seulement {{n}} image(s) ajoutée(s). Maximum {{max}}.',
    principal: 'Principal',
    dragToReorder: 'Glissez pour réorganiser'
  },
  profile: {
    title: 'Mon Profil',
    username: 'Nom d’utilisateur',
    usernamePlaceholder: "Votre nom d'utilisateur",
    email: 'Adresse e-mail',
    emailPlaceholder: 'Votre adresse e-mail',
    personalInfo: 'Informations personnelles',
    security: 'Sécurité',
    preferences: 'Préférences',
    changePassword: 'Changer le mot de passe',
    currentPassword: 'Mot de passe actuel',
    newPassword: 'Nouveau mot de passe',
    confirmPassword: 'Confirmer le mot de passe',
    confirmPasswordRequired:
      'Le champ de confirmation du mot de passe est requis',
    passwordMismatch:
      'Le nouveau mot de passe et la confirmation ne correspondent pas',
    passwordUpdated: 'Mot de passe mis à jour avec succès',
    usernameRequired: 'Le champ du nom d’utilisateur est requis',
    usernameMinLength: 'Le nom d’utilisateur doit faire au moins 3 caractères',
    memberSince: 'Membre depuis',
    lastUpdated: 'Dernière mise à jour',
    language: 'Langue',

    activity: {
      empty: {
        title: 'Aucune activité récente',
        sub: 'Votre activité récente apparaîtra ici.'
      }
    }
  },
  password: {
    generate: 'Générer',
    generateTooltip: 'Génère un mot de passe sécurisé de 12 caractères',
    generated: 'Mot de passe généré',
    generatedDesc: 'Pensez à le copier avant de fermer.',
    copy: 'Copier le mot de passe',
    copied: 'Copié !',
    copiedDesc: 'Mot de passe copié dans le presse-papiers.',
    placeholder: 'Minimum 8 caractères...',
    confirmPlaceholder: 'Répétez le mot de passe...'
  },
  users: {
    title: 'Utilisateurs internes',
    username: 'Nom',
    email: 'E-mail',
    role: 'Rôle',
    createdAt: 'Créé le',
    verified: 'Vérification',
    deleteSelectedDescription:
      'Les utilisateurs sélectionnés seront définitivement supprimés.',
    createUser: 'Nouvel utilisateur',
    clickToView: 'Cliquer pour voir le profil',
    profileInfo: 'Informations du profil',
    deleteDescription: 'L’utilisateur {name} sera définitivement supprimé.',
    roleOptions: {
      admin: 'Admin',
      support: 'Support',
      supportDescription: 'Accès Limité aux fonctionnalités ',
      adminDescription: 'Accès complet à toutes les fonctionnalités'
    },
    profile: {
      title: 'Profil utilisateur interne',
      accountInfo: 'Informations du compte',
      recentActivity: 'Activité récente',
      activitySoon: 'Historique disponible prochainement'
    }
  },
  customers: {
    title: 'Clients',
    customer: 'CLIENT',
    name: 'Nom',
    email: 'E-mail',
    username: "Nom d'utilisateur",
    phone: 'Téléphone',
    location: 'Localisation',
    city: 'Ville',
    address: 'Adresse',
    postalCode: 'Code postal',
    shopName: 'Nom de la boutique',
    shop: 'Boutique',
    account: 'Compte',
    mapsUrl: 'Lien Google Maps',
    openMap: 'Voir sur la carte',
    openInMaps: 'Ouvrir dans Maps',
    verified: 'Vérifié',
    unverified: 'Non vérifié',
    verifiedFilter: 'Vérification',
    accountVerified: 'Compte vérifié',
    accountUnverified: 'Compte non vérifié',
    verificationDesc: 'Statut de vérification du compte',
    role: 'Rôle',
    status: 'Statut',
    activeStatus: 'Compte actif',
    activeDesc: "Le client peut accéder à l'app",
    inactiveDesc: 'Le client est bloqué',
    ordersCount: 'Commandes',
    orders: 'Commandes',
    noOrders: 'Aucune commande',
    block: 'Bloquer',
    unblock: 'Débloquer',
    profile: 'Profil client',
    orderHistory: 'Historique des commandes',
    memberSince: 'Membre depuis',
    updatedAt: 'Mis à jour le',
    createdAt: 'Créé le',
    viewProfile: 'Voir le profil',
    updated: 'Client modifié',
    searchPlaceholder: 'Username, téléphone, boutique...',
    noMapUrl: 'Aucune localisation disponible',
    legalStatus: 'Statut de vérification légale',
    legalDocuments: 'Documents légaux',
    legalDocument: 'Document légal',
    cinImage: "Carte d'identité (CIN)",
    notSubmitted: 'Non soumis',
    pending: 'En attente',
    approved: 'Approuvé',
    rejected: 'Rejeté',
    noDocuments: 'Aucun document',
    tabInfos: 'Informations du profil',
    tabDocs: 'Documents légaux'
  },
  orders: {
    title: 'Commandes',
    id: 'N° commande',
    customer: 'Client',
    date: 'Date',
    total: 'Total',
    status: 'Statut',
    payment: 'Paiement',
    items: 'Articles',
    shippingAddress: 'Adresse de livraison',
    updateStatus: 'Mettre à jour le statut',
    lifecycle: 'Cycle de vie',
    pending: 'En attente',
    confirmed: 'Confirmée',
    shipped: 'Expédiée',
    delivered: 'Livrée',
    cancelled: 'Annulée',
    refunded: 'Remboursée',
    orderNumber: 'N° de commande',
    searchPlaceholder: 'N° commande, client...',
    allStatuses: 'Tous les statuts',
    view: 'Voir la commande',
    currentStatus: 'Statut actuel',
    newStatus: 'Nouveau statut',
    current: 'actuel',
    statusUpdated: 'Statut de la commande mis à jour',
    internalNote: 'Note interne',
    notePlaceholder: 'Ex : Expédié via DHL, suivi : XXXX...',
    desc: {
      pending: 'Commande reçue, en attente de traitement',
      confirmed: 'Commande validée et en préparation',
      shipped: 'Commande remise au transporteur',
      delivered: 'Commande remise au client',
      cancelled: 'Commande annulée',
      refunded: 'Remboursement effectué'
    },
    qty: 'Qté',
    subtotal: 'Sous-total',
    discount: 'Remise',
    viewOnMaps: 'Voir sur Maps',
    dates: 'Dates',
    createdAt: 'Créé le',
    updatedAt: 'Mis à jour le',
    customerInfo: 'Client',
    shippingInfo: 'Livraison',
    noAddress: 'Aucune adresse renseignée',
    noMapsUrl: 'Aucune localisation disponible',
    print: 'Imprimer',
    printA4: 'Imprimer A4',
    printThermal: 'Imprimer ticket',
    unitPrice: 'Prix unitaire',
    thresholds: {
      setting: 'Définir les seuils',
      title: 'Seuil globale de prix par commande',
      subtitle:
        "S'appliquent si le produit n'a pas de seuil spécifique défini.",
      defaultMinPrice: 'Prix minimum par commande (défaut)',
      minOrderAmount: 'Montant minimum de commande',
      hint: 'Laisser vide pour désactiver le montant minimum.',
      saveButton: 'Enregistrer les seuils',
      saved: 'Seuils enregistrés'
    }
  },
  orderErrors: {
    maxQtyExceeded: 'Quantité max autorisée : {{max}} unités',
    minPriceNotReached: 'Montant minimum requis : {{min}}',
    thresholdsBlocking: 'Un ou plusieurs seuils ne sont pas respectés.'
  },
  kpi: {
    total: 'Total',
    active: 'Actifs',
    inStock: 'En stock',
    lowStock: 'Stock faible',
    outOfStock: 'Rupture de stock',
    verified: 'Vérifiés',
    pendingLegal: 'En attente de validation',
    admins: 'Administrateurs',
    support: 'Agents support',
    scheduled: 'Planifiés',
    expired: 'Expirés',
    popular: 'Populaires',
    withProducts: 'Avec produits'
  },
  promos: {
    title: 'Promotions',
    new: 'Nouvelle promotion',
    name: 'Nom de la promo',
    description: 'Description',
    edit: 'Modifier la promotion',
    discount: 'Réduction',
    discountType: 'Type de réduction',
    percentage: 'Pourcentage',
    fixed: 'Montant fixe',
    discountValue: 'Valeur',
    period: 'Période',
    startDate: 'Date de début',
    endDate: 'Date de fin',
    duration: 'Durée',
    days: 'jours',
    products: 'Produits',
    applicableProducts: 'Produits concernés',
    allProductsOption: 'Tous les produits actifs',
    allProductsWarning: "S'applique à tous les produits actifs du catalogue.",
    allProductsDesc: "Cette promotion s'applique à tous les produits actifs.",
    productsCount: 'produit(s)',
    productsSelected: 'produit(s) sélectionné(s)',
    allProducts: 'Tous les produits',
    activeStatus: 'Promotion active',
    activeDesc: 'La promotion est visible et appliquée.',
    inactiveDesc: 'La promotion est désactivée.',
    status: {
      ACTIVE: 'Active',
      SCHEDULED: 'Planifiée',
      EXPIRED: 'Expirée',
      DISABLED: 'Désactivée'
    },
    activate: 'Activer',
    deactivate: 'Désactiver',
    activated: 'Promotion activée',
    deactivated: 'Promotion désactivée',
    created: 'Promotion créée',
    createdDesc: 'La promotion est maintenant disponible.',
    updated: 'Promotion modifiée',
    deleted: 'Promotion supprimée',
    createError: 'Impossible de créer la promotion.',
    updateError: 'Impossible de modifier la promotion.',
    deleteDescription: 'La promotion {name} sera définitivement supprimée.',
    deleteSelectedDescription:
      'Les promotions sélectionnées seront définitivement supprimées.',
    deleteActiveWarning:
      'Cette promotion est actuellement active et affecte des produits.',
    viewProducts: 'Voir les produits',
    searchPlaceholder: 'Nom de promo...',
    allStatuses: 'Tous les statuts',
    allTypes: 'Tous les types',
    createdAt: 'Créé le',
    noPromos: 'Aucune promotion',
    noPromosDesc: 'Créez votre première promotion',
    noResults: 'Aucun résultat',
    noResultsDesc: 'Essayez de modifier vos filtres',
    categoriesAndProducts: 'Catégories & Produits',
    selectCategories: 'Sélectionner des catégories',
    allCategories: 'Toutes les catégories',
    productsInCategories: 'Produits disponibles',
    selectedProducts: 'Produits sélectionnés',
    noProductsInCategories: 'Aucun produit dans ces catégories',
    selectAll: 'Tout sélectionner',
    deselectAll: 'Tout désélectionner',
    clearProducts: 'Tout effacer',
    searchProducts: 'Rechercher un produit...',
    productsRequired: 'Veuillez sélectionner au moins un produit'
  },
  dashboard: {
    title: 'Tableau de bord',
    recentActivity: 'Activité récente',
    noActivity: 'Aucune activité récente',
    noActivityDesc: "Les actions apparaîtront ici dès qu'elles se produisent",
    customerActivity: 'Client',
    staffActivity: 'Support',
    adminActivity: 'Admin',
    viewDetails: 'Voir tout',
    newOrder: 'a passé une nouvelle commande',
    newCustomer: 'a rejoint en tant que nouveau client',
    orderStatusChanged: 'Statut de commande mis à jour :',
    createdProduct: 'Produit créé',
    updatedProduct: 'Produit modifié',
    createdCategory: 'Catégorie créée',
    updatedCategory: 'Catégorie modifiée',
    createdDiscount: 'Promotion créée',
    updatedDiscount: 'Promotion modifiée'
  },
  notifications: {
    title: 'Notifications',
    markAllRead: 'Tout marquer lu',
    unread: 'Non lues',
    all: 'Toutes',
    empty: 'Aucune notification',
    loadMore: 'Charger plus',
    select: 'Sélectionner',
    cancel: 'Annuler',
    deleteSelected: 'Supprimer ({{count}})',
    deleteOne: 'Supprimer'
  },
  customNotifications: {
    pageTitle: 'Notifications personnalisées',
    title: 'Titre',
    body: 'Message',
    scheduledAt: 'Planifiée le',
    sentAt: 'Envoyée le',
    recipients: 'Destinataires',
    searchPlaceholder: 'Rechercher une notification...',
    allStatuses: 'Tous les statuts',
    status: {
      SCHEDULED: 'Planifiée',
      SENT: 'Envoyée',
      FAILED: 'Échouée'
    },
    new: 'Nouvelle notification',
    create: 'Créer la notification',
    edit: 'Modifier la notification',
    repeat: 'Répéter la notification',
    scheduleRepeat: 'Planifier la répétition',
    view: 'Voir la notification',
    notification: 'Notification',
    titleField: 'Titre',
    descriptionField: 'Description',
    description: 'Description',
    image: 'Image',
    dropImageHere: 'Glissez votre image ici',
    dropImageHint: 'PNG, JPG, WEBP · 1 image maximum',
    chooseImage: 'Choisir une image',
    changeImage: 'Changer',
    removeImage: 'Supprimer',
    reach: 'Destinataires',
    notSentYet: 'Pas encore envoyée',
    sendNow: 'Envoyer',
    sendPreview: 'Envoi prévu',
    preview: 'Aperçu',
    previewNote: "L'apparence peut varier selon l'appareil.",
    now: 'maintenant',
    titlePlaceholder: 'Titre de la notification',
    descriptionPlaceholder: 'Description de la notification',
    created: 'Notification créée',
    createdDesc: 'La notification est planifiée.',
    updated: 'Notification modifiée',
    deleted: 'Notification supprimée',
    deleteDescription: 'La notification {name} sera définitivement supprimée.',
    deleteSelectedDescription:
      'Les notifications sélectionnées seront définitivement supprimées.',
    sent: 'Notification envoyée !',
    sentDesc: 'La notification a été envoyée avec succès.',
    sendError: "Échec de l'envoi",
    deleteSentWarning:
      'Cette notification a déjà été envoyée et sera supprimée des archives.',
    confirmSend: 'Envoyer la notification maintenant ?',
    confirmSendBody:
      'La notification sera envoyée immédiatement à tous les utilisateurs actifs.',
    cannotUndo: 'Cette action ne peut pas être annulée.',
    statuses: {
      DRAFT: 'Brouillon',
      SCHEDULED: 'Planifiée',
      SENT: 'Envoyée',
      FAILED: 'Échouée'
    },
    kpi: {
      total: 'Total',
      drafts: 'Brouillons',
      scheduled: 'Planifiées',
      sent: 'Envoyées',
      failed: 'Échouées',
      totalReach: 'Destinataires total'
    }
  },
  homeBanners: {
    pageTitle: "Bannières d'accueil",
    banner: 'Bannière',
    title: 'Titre interne',
    titlePlaceholder: 'Promotion été, annonce livraison...',
    image: 'Image de la bannière',
    imageRequired: 'Veuillez ajouter une image de bannière.',
    new: 'Nouvelle bannière',
    edit: 'Modifier la bannière',
    active: 'Bannière active',
    inactive: 'Bannière inactive',
    activeHint:
      "Seules les bannières actives dans leur période apparaissent dans l'app.",
    displayOrder: "Ordre d'affichage",
    schedule: 'Planification',
    startAt: 'Date de début',
    endAt: 'Date de fin',
    noStart: 'Pas de date de début',
    noEnd: 'Pas de date de fin',
    target: 'Cible au clic',
    targetType: 'Type de cible',
    targetValue: 'Valeur cible',
    targetPlaceholder: 'ID produit, ID catégorie ou URL',
    searchPlaceholder: 'Rechercher une bannière...',
    allStatuses: 'Tous les statuts',
    invalidDates: 'La date de début doit précéder la date de fin.',
    targetValueRequired:
      'Saisissez une valeur cible pour le type de cible sélectionné.',
    invalidTargetUrl: 'Saisissez une URL http(s) valide.',
    uploadFailed:
      "Le téléversement de l'image de bannière a échoué. Veuillez réessayer.",
    uploadErrors: {
      CLOUDINARY_SIGNATURE_FAILED:
        'Impossible de préparer le téléversement Cloudinary. Veuillez réessayer.',
      CLOUDINARY_UPLOAD_FAILED:
        "Le téléversement de l'image de bannière a échoué. Veuillez réessayer.",
      CLOUDINARY_INVALID_CLOUD_NAME:
        'Configuration Cloudinary invalide : vérifiez le cloud name configuré pour le dashboard.',
      CLOUDINARY_UNEXPECTED_ERROR:
        "Erreur inattendue lors du téléversement de l'image. Veuillez réessayer."
    },
    saveFailed:
      'Impossible d’enregistrer la bannière. Vérifiez les détails puis réessayez.',
    created: 'Bannière créée',
    updated: 'Bannière modifiée',
    deleted: 'Bannière supprimée',
    deleteDescription: 'La bannière sera définitivement supprimée.',
    deleteSelectedDescription:
      'Les bannières sélectionnées seront définitivement supprimées.',
    targets: {
      PRODUCT: 'Produit',
      CATEGORY: 'Catégorie',
      URL: 'URL',
      NONE: 'Aucune'
    }
  },
  suggestedProducts: {
    title: 'Suggestions de produits',
    suggestions: 'suggestion(s)',
    searchPlaceholder: 'Rechercher par marque, description ou client…',
    noSuggestions: 'Aucune suggestion pour le moment',
    noSuggestionsDesc: 'Les suggestions des clients apparaîtront ici',
    read: 'Lu',
    unread: 'Non lu',
    done: 'Terminé',
    open: 'Ouvert',
    statusUpdated: 'Statut de la suggestion mis à jour',
    statusUpdateFailed: 'Impossible de modifier le statut'
  },
  datePicker: {
    date: 'Date',
    time: 'Heure',
    today: "Aujourd'hui",
    clear: 'Effacer',
    noDate: 'Aucune date sélectionnée',
    at: 'à',
    hour: 'Heure',
    minutes: 'Minutes'
  },
  calendar: {
    title: 'Calendrier',
    newEvent: 'Nouvel événement',
    today: "Aujourd'hui",
    views: { month: 'Mois', week: 'Semaine', day: 'Jour', agenda: 'Agenda' },
    types: {
      ORDER: 'Commande',
      PROMOTION: 'Promotion',
      NOTIFICATION: 'Notifications'
    },
    statuses: {
      PLANNED: 'Planifié',
      IN_PROGRESS: 'En cours',
      COMPLETED: 'Terminé',
      CANCELLED: 'Annulé'
    },
    form: {
      title: 'Titre',
      type: 'Type',
      description: 'Description',
      startDate: 'Date de début',
      endDate: 'Date de fin',
      allDay: 'Toute la journée',
      linkedOrder: 'Commande liée',
      promoCode: 'Code promo',
      discount: 'Remise %',
      linkedProduct: 'Produit concerné',
      targetStock: 'Stock cible'
    },
    eventCreated: 'Événement créé avec succès',
    eventUpdated: 'Événement mis à jour',
    eventDeleted: 'Événement supprimé',
    confirmDelete: 'Supprimer cet événement ?',
    noEvents: 'Aucun événement à venir',
    upcomingEvents: 'Événements à venir',
    event: 'événement',
    events: 'événements',
    more: 'de plus',
    meta: {
      order: 'Commande',
      customer: 'Client',
      shop: 'Boutique',
      location: 'Localisation',
      promo: 'Promotion',
      discount: 'Réduction',
      products: 'Produits',
      allProducts: 'Tous les produits',
      productsCount: 'produit(s)',
      until: "Jusqu'au",
      product: 'Produit',
      targetStock: 'Stock cible',
      currentStock: 'Stock actuel',
      units: 'unité(s)',
      category: 'Catégorie',
      scheduledAt: 'Planifiée le',
      orderStatus: 'Statut commande',
      promotionStatus: 'Statut promo',
      notificationStatus: 'Statut notif.'
    }
  },
  tracking: {
    title: 'Tracking mobile',
    activeUsers: 'Utilisateurs actifs',
    online: 'en ligne',
    overview: 'Aperçu global',
    noActiveUsers: 'Aucun utilisateur connecté',
    realtimeFeed: 'Activité en temps réel',
    last50Actions: '50 dernières actions',
    noActions: 'Aucune activité récente',
    deviceBreakdown: 'Répartition des appareils',
    orders: 'Commandes',
    kpi: {
      onlineNow: 'En ligne maintenant',
      sessionsToday: "Sessions aujourd'hui",
      ordersToday: "Commandes aujourd'hui",
      avgSession: 'Durée moy. session'
    },
    analytics: {
      title: 'Analytiques',
      totalSessions: 'Sessions totales',
      totalUsers: 'Utilisateurs totaux',
      avgDuration: 'Durée moy. session',
      newUsers: 'Nouveaux utilisateurs',
      returningUsers: 'Utilisateurs récurrents',
      rushHours: 'Heures de pointe',
      sessions: 'Sessions',
      conversionFunnel: 'Entonnoir de conversion',
      funnelViewed: 'Produits vus',
      funnelCart: 'Ajout au panier',
      funnelCheckout: 'Checkout',
      funnelPurchased: 'Achetés',
      topCategories: 'Top catégories',
      categories: 'catégories',
      clicks: 'clics',
      topViewed: 'Plus vus',
      topCart: 'Ajoutés au panier',
      topPurchased: 'Les plus achetés',
      viewedNotPurchased: 'Vus mais pas achetés',
      views: 'vues',
      addedToCart: 'au panier',
      popularSearches: 'Termes populaires',
      zeroResults: 'Sans résultat',
      results: 'résultat(s)',
      zeroResultBadge: '0 résultat',
      eventsOverview: 'Aperçu des événements',
      events: 'événements',
      users: 'utilisateurs',
      activeUsersSessions: 'Utilisateurs actifs & sessions',
      days: 'jours',
      products: 'produits',
      date: 'Date',
      noData: 'Aucune donnée disponible',
      noDataDesc: 'Aucun événement enregistré pour cette période'
    }
  }
};
