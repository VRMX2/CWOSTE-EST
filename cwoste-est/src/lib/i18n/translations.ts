// ============================================
// CWOSTE East Algeria — Internationalization
// Arabic (RTL) + French (LTR)
// ============================================

export type Locale = 'ar' | 'fr';

export const defaultLocale: Locale = 'ar';

export const locales: Locale[] = ['ar', 'fr'];

export const localeNames: Record<Locale, string> = {
  ar: 'العربية',
  fr: 'Français',
};

export const localeDirections: Record<Locale, 'rtl' | 'ltr'> = {
  ar: 'rtl',
  fr: 'ltr',
};

// ========== Translation Dictionaries ==========

const translations = {
  ar: {
    // Site Identity
    siteName: 'اللجنة الجهوية للخدمات الاجتماعية لعمال التربية',
    siteRegion: 'شرق الجزائر',
    siteShort: 'CWOSTE شرق',
    ministry: 'وزارة التربية الوطنية',
    directorate: 'مديرية التربية لشرق الجزائر',
    committee: 'اللجنة الجهوية بشرق الجزائر',

    // Navigation
    nav: {
      home: 'الرئيسية',
      services: 'الخدمات',
      portal: 'بوابة الموظف',
      documents: 'المستندات',
      news: 'الأخبار',
      media: 'الوسائط',
      offices: 'المكاتب الجهوية',
      contact: 'اتصل بنا',
      login: 'تسجيل الدخول',
      register: 'التسجيل',
      admin: 'لوحة التحكم',
    },

    // Hero Section
    hero: {
      badge: '✦ منصة الخدمات الاجتماعية',
      title: 'اللجنة الجهوية للخدمات الاجتماعية لعمال التربية',
      subtitle: 'شرق الجزائر',
      description: 'نرحب بكم في الموقع الرسمي للجنة الجهوية للخدمات الاجتماعية لعمال التربية بشرق الجزائر. نقدم أفضل الخدمات الاجتماعية للمنتسبين لقطاع التربية وأسرهم.',
      cta: 'سجّل الآن',
      ctaSecondary: 'تصفح الاستمارات',
    },

    // Welcome
    welcome: {
      title: 'كلمة الرئيس',
      name: 'رئيس اللجنة الجهوية',
      message: 'بسم الله الرحمن الرحيم. يسعدنا أن نرحب بكم في منصتنا الرقمية الجديدة التي تهدف إلى تسهيل وتبسيط الإجراءات الإدارية لعمال قطاع التربية في المنطقة الشرقية. نعمل جاهدين على تقديم خدمات اجتماعية متميزة تلبي تطلعاتكم وتحسّن من ظروفكم المعيشية.',
    },

    // Quick Access
    quickAccess: {
      title: 'خدماتنا',
      subtitle: 'الوصول السريع لأهم الخدمات المقدمة لعمال التربية وعائلاتهم',
      loans: 'السلف الاجتماعية',
      loansDesc: 'طلبات السلف الاستثنائية والزواج والسكن',
      grants: 'المنح والإعانات',
      grantsDesc: 'منح التقاعد والزواج والوفاة والإعاقة',
      tourism: 'الرحلات والعمرة',
      tourismDesc: 'برامج حج وعمرة ورحلات سياحية منظمة',
      health: 'الخدمات الصحية',
      healthDesc: 'تعويضات طبية ومساعدات جراحية',
      documents: 'الاستمارات',
      documentsDesc: 'تحميل الاستمارات والنماذج الرسمية',
      hajj: 'الحج والعمرة',
      hajjDesc: 'برامج الحج والعمرة والقرعة الإلكترونية',
      available: 'متاح',
      comingSoon: 'قريباً',
    },

    // Statistics
    stats: {
      title: 'بالأرقام',
      subtitle: 'إنجازاتنا في خدمة عمال التربية بالمنطقة الشرقية',
      employees: 'موظف مستفيد',
      applications: 'طلب معالج',
      offices: 'مكتب جهوي',
      programs: 'برنامج نشط',
    },

    // Announcements
    announcements: {
      title: 'آخر الإعلانات',
      subtitle: 'تابع أحدث الأخبار والإعلانات الرسمية',
      viewAll: 'عرض الكل',
      readMore: 'اقرأ المزيد',
      new: 'جديد',
      important: 'مهم',
      urgent: 'عاجل',
    },

    // Events
    events: {
      title: 'الأحداث القادمة',
      subtitle: 'المواعيد والفعاليات المهمة',
      viewCalendar: 'عرض التقويم',
    },

    // Testimonials
    testimonials: {
      title: 'آراء المستفيدين',
      subtitle: 'ماذا يقول عمال التربية عن خدماتنا',
    },

    // Partners
    partners: {
      title: 'شركاؤنا',
      subtitle: 'نعمل مع مؤسسات رائدة لخدمتكم بشكل أفضل',
    },

    // Footer
    footer: {
      about: 'عن اللجنة',
      aboutText: 'اللجنة الجهوية للخدمات الاجتماعية لعمال التربية بشرق الجزائر - منصة رقمية متكاملة لخدمة عمال قطاع التربية وأسرهم.',
      quickLinks: 'روابط سريعة',
      services: 'الخدمات',
      contactInfo: 'معلومات الاتصال',
      address: 'قسنطينة، الجزائر',
      phone: '+213 31 XX XX XX',
      email: 'contact@cwoste-est.dz',
      workingHours: 'أوقات العمل',
      workingHoursText: 'الأحد - الخميس: 8:00 - 16:00',
      rights: 'جميع الحقوق محفوظة',
      privacy: 'سياسة الخصوصية',
      terms: 'شروط الاستخدام',
      newsletter: 'النشرة البريدية',
      newsletterText: 'اشترك ليصلك كل جديد',
      subscribe: 'اشتراك',
      emailPlaceholder: 'بريدك الإلكتروني',
    },

    // Portal
    portal: {
      login: {
        title: 'تسجيل الدخول',
        subtitle: 'ادخل إلى بوابة الموظف',
        employeeNumber: 'رقم الموظف',
        password: 'كلمة المرور',
        forgotPassword: 'نسيت كلمة المرور؟',
        loginBtn: 'دخول',
        noAccount: 'ليس لديك حساب؟',
        register: 'تسجيل جديد',
        otp: 'رمز التحقق',
        otpSent: 'تم إرسال رمز التحقق إلى هاتفك',
      },
      dashboard: {
        welcome: 'مرحباً',
        overview: 'نظرة عامة',
        activeApps: 'طلبات نشطة',
        pendingLoans: 'سلف قيد المراجعة',
        notifications: 'إشعارات جديدة',
        recentActivity: 'النشاط الأخير',
        profile: 'الملف الشخصي',
        myApplications: 'طلباتي',
        tracking: 'تتبع الملفات',
        certificates: 'تحميل الشهادات',
        settings: 'الإعدادات',
      },
    },

    // Services
    services: {
      title: 'الخدمات الإلكترونية',
      subtitle: 'جميع الخدمات المتاحة إلكترونياً لعمال التربية',
      applyNow: 'تقديم طلب',
      checkEligibility: 'التحقق من الأهلية',
      trackStatus: 'تتبع الحالة',
      downloadForm: 'تحميل الاستمارة',
      loans: {
        title: 'السلف الاجتماعية',
        housing: 'سلفة شراء السكن',
        construction: 'سلفة بناء السكن',
        vehicle: 'سلفة شراء سيارة',
        marriage: 'سلفة الزواج',
        exceptional: 'السلفة الاستثنائية',
      },
      grants: {
        title: 'المنح والإعانات',
        retirement: 'منحة التقاعد',
        marriage: 'منحة الزواج',
        death: 'منحة الوفاة',
        disability: 'منحة الإعاقة',
        orphan: 'منحة اليتيم',
        widow: 'منحة الأرملة',
        medical: 'المساعدة الطبية',
      },
      health: {
        title: 'الخدمات الصحية',
        reimbursement: 'تعويضات طبية',
        surgery: 'مساعدات جراحية',
        thermal: 'حمامات معدنية',
        special: 'دعم صحي خاص',
      },
      hajj: {
        title: 'الحج والعمرة',
        hajjProgram: 'برنامج الحج',
        omraProgram: 'برنامج العمرة',
        lottery: 'القرعة الإلكترونية',
      },
      tourism: {
        title: 'الرحلات والسياحة',
        internal: 'رحلات داخلية',
        international: 'رحلات خارجية',
        camps: 'مخيمات عائلية',
      },
    },

    // Documents
    documents: {
      title: 'الاستمارات الرسمية',
      subtitle: 'يمكنك تحميل الاستمارات الرسمية مباشرة من هنا. جميع الملفات متاحة بصيغ واضحة وسهلة الاستخدام.',
      search: 'بحث في المستندات...',
      categories: 'الفئات',
      forms: 'استمارات',
      regulations: 'قوانين',
      guides: 'أدلة',
      circulars: 'مناشير',
      admin: 'وثائق إدارية',
      download: 'تحميل',
      preview: 'معاينة',
      listView: 'قائمة',
      gridView: 'بطاقات',
      periodic: 'سلفة دورية',
      seasonal: 'موسمية',
    },

    // News
    news: {
      title: 'الأخبار والإعلانات',
      subtitle: 'آخر الأخبار والمستجدات',
      featured: 'مميز',
      categories: 'التصنيفات',
      search: 'بحث...',
      share: 'مشاركة',
      attachments: 'المرفقات',
    },

    // Media
    media: {
      title: 'المركز الإعلامي',
      subtitle: 'صور وفيديوهات من فعالياتنا',
      photos: 'معرض الصور',
      videos: 'معرض الفيديو',
      events: 'أرشيف الفعاليات',
      albums: 'ألبومات الصور',
    },

    // Offices
    offices: {
      title: 'المكاتب الجهوية',
      subtitle: 'مكاتبنا عبر الولايات الشرقية',
      address: 'العنوان',
      phone: 'الهاتف',
      email: 'البريد الإلكتروني',
      hours: 'أوقات العمل',
      map: 'الخريطة',
      viewOnMap: 'عرض على الخريطة',
    },

    // Admin
    admin: {
      title: 'لوحة التحكم',
      users: 'إدارة المستخدمين',
      content: 'إدارة المحتوى',
      reports: 'التقارير',
      audit: 'سجل المراجعة',
      settings: 'الإعدادات',
      stats: 'الإحصائيات',
    },

    // Common
    common: {
      loading: 'جاري التحميل...',
      error: 'حدث خطأ',
      retry: 'إعادة المحاولة',
      save: 'حفظ',
      cancel: 'إلغاء',
      delete: 'حذف',
      edit: 'تعديل',
      view: 'عرض',
      back: 'رجوع',
      next: 'التالي',
      previous: 'السابق',
      submit: 'إرسال',
      search: 'بحث',
      filter: 'تصفية',
      sort: 'ترتيب',
      all: 'الكل',
      close: 'إغلاق',
      yes: 'نعم',
      no: 'لا',
      or: 'أو',
      darkMode: 'الوضع الداكن',
      lightMode: 'الوضع الفاتح',
      language: 'اللغة',
    },
  },

  fr: {
    // Site Identity
    siteName: 'Commission Régionale des Œuvres Sociales des Travailleurs de l\'Éducation',
    siteRegion: 'Est de l\'Algérie',
    siteShort: 'CWOSTE Est',
    ministry: 'Ministère de l\'Éducation Nationale',
    directorate: 'Direction de l\'Éducation de l\'Est Algérien',
    committee: 'Commission Régionale de l\'Est Algérien',

    // Navigation
    nav: {
      home: 'Accueil',
      services: 'Services',
      portal: 'Portail Employé',
      documents: 'Documents',
      news: 'Actualités',
      media: 'Médias',
      offices: 'Bureaux Régionaux',
      contact: 'Contact',
      login: 'Connexion',
      register: 'Inscription',
      admin: 'Administration',
    },

    // Hero
    hero: {
      badge: '✦ Plateforme de Services Sociaux',
      title: 'Commission Régionale des Œuvres Sociales des Travailleurs de l\'Éducation',
      subtitle: 'Est de l\'Algérie',
      description: 'Bienvenue sur le site officiel de la Commission Régionale des Œuvres Sociales des Travailleurs de l\'Éducation de l\'Est de l\'Algérie. Nous offrons les meilleurs services sociaux aux membres du secteur de l\'éducation et à leurs familles.',
      cta: 'S\'inscrire',
      ctaSecondary: 'Consulter les formulaires',
    },

    // Welcome
    welcome: {
      title: 'Mot du Président',
      name: 'Président de la Commission Régionale',
      message: 'C\'est avec un grand plaisir que nous vous accueillons sur notre nouvelle plateforme numérique, conçue pour faciliter et simplifier les procédures administratives pour les travailleurs du secteur de l\'éducation dans la région Est. Nous œuvrons sans relâche pour offrir des services sociaux de qualité qui répondent à vos attentes.',
    },

    // Quick Access
    quickAccess: {
      title: 'Nos Services',
      subtitle: 'Accès rapide aux services les plus importants pour les travailleurs de l\'éducation',
      loans: 'Prêts Sociaux',
      loansDesc: 'Demandes de prêts exceptionnels, mariage et logement',
      grants: 'Aides et Subventions',
      grantsDesc: 'Aides à la retraite, mariage, décès et handicap',
      tourism: 'Voyages et Omra',
      tourismDesc: 'Programmes de Hadj, Omra et voyages organisés',
      health: 'Services de Santé',
      healthDesc: 'Remboursements médicaux et aides chirurgicales',
      documents: 'Formulaires',
      documentsDesc: 'Téléchargement des formulaires officiels',
      hajj: 'Hadj et Omra',
      hajjDesc: 'Programmes de Hadj, Omra et tirage électronique',
      available: 'Disponible',
      comingSoon: 'Bientôt',
    },

    // Statistics
    stats: {
      title: 'En Chiffres',
      subtitle: 'Nos réalisations au service des travailleurs de l\'éducation',
      employees: 'employés bénéficiaires',
      applications: 'demandes traitées',
      offices: 'bureaux régionaux',
      programs: 'programmes actifs',
    },

    // Announcements
    announcements: {
      title: 'Dernières Annonces',
      subtitle: 'Suivez les dernières nouvelles et annonces officielles',
      viewAll: 'Voir tout',
      readMore: 'Lire la suite',
      new: 'Nouveau',
      important: 'Important',
      urgent: 'Urgent',
    },

    // Events
    events: {
      title: 'Événements à Venir',
      subtitle: 'Dates et événements importants',
      viewCalendar: 'Voir le calendrier',
    },

    // Testimonials
    testimonials: {
      title: 'Témoignages',
      subtitle: 'Ce que disent les travailleurs de l\'éducation de nos services',
    },

    // Partners
    partners: {
      title: 'Nos Partenaires',
      subtitle: 'Nous collaborons avec des institutions de premier plan pour mieux vous servir',
    },

    // Footer
    footer: {
      about: 'À Propos',
      aboutText: 'Commission Régionale des Œuvres Sociales des Travailleurs de l\'Éducation de l\'Est de l\'Algérie - Plateforme numérique intégrée au service des travailleurs de l\'éducation et de leurs familles.',
      quickLinks: 'Liens Rapides',
      services: 'Services',
      contactInfo: 'Informations de Contact',
      address: 'Constantine, Algérie',
      phone: '+213 31 XX XX XX',
      email: 'contact@cwoste-est.dz',
      workingHours: 'Horaires de Travail',
      workingHoursText: 'Dimanche - Jeudi: 8h00 - 16h00',
      rights: 'Tous droits réservés',
      privacy: 'Politique de Confidentialité',
      terms: 'Conditions d\'Utilisation',
      newsletter: 'Newsletter',
      newsletterText: 'Inscrivez-vous pour recevoir les dernières nouvelles',
      subscribe: 'S\'abonner',
      emailPlaceholder: 'Votre email',
    },

    // Portal
    portal: {
      login: {
        title: 'Connexion',
        subtitle: 'Accédez au portail employé',
        employeeNumber: 'Numéro d\'employé',
        password: 'Mot de passe',
        forgotPassword: 'Mot de passe oublié ?',
        loginBtn: 'Se connecter',
        noAccount: 'Pas de compte ?',
        register: 'S\'inscrire',
        otp: 'Code de vérification',
        otpSent: 'Un code de vérification a été envoyé à votre téléphone',
      },
      dashboard: {
        welcome: 'Bienvenue',
        overview: 'Vue d\'ensemble',
        activeApps: 'Demandes actives',
        pendingLoans: 'Prêts en cours',
        notifications: 'Nouvelles notifications',
        recentActivity: 'Activité récente',
        profile: 'Profil',
        myApplications: 'Mes demandes',
        tracking: 'Suivi des dossiers',
        certificates: 'Télécharger les attestations',
        settings: 'Paramètres',
      },
    },

    // Services
    services: {
      title: 'Services en Ligne',
      subtitle: 'Tous les services disponibles en ligne pour les travailleurs de l\'éducation',
      applyNow: 'Faire une demande',
      checkEligibility: 'Vérifier l\'éligibilité',
      trackStatus: 'Suivre le statut',
      downloadForm: 'Télécharger le formulaire',
      loans: {
        title: 'Prêts Sociaux',
        housing: 'Prêt immobilier',
        construction: 'Prêt construction',
        vehicle: 'Prêt véhicule',
        marriage: 'Prêt mariage',
        exceptional: 'Prêt exceptionnel',
      },
      grants: {
        title: 'Aides et Subventions',
        retirement: 'Aide à la retraite',
        marriage: 'Aide au mariage',
        death: 'Aide au décès',
        disability: 'Aide au handicap',
        orphan: 'Aide aux orphelins',
        widow: 'Aide aux veuves',
        medical: 'Aide médicale',
      },
      health: {
        title: 'Services de Santé',
        reimbursement: 'Remboursements médicaux',
        surgery: 'Aides chirurgicales',
        thermal: 'Cures thermales',
        special: 'Soutien santé spécial',
      },
      hajj: {
        title: 'Hadj et Omra',
        hajjProgram: 'Programme Hadj',
        omraProgram: 'Programme Omra',
        lottery: 'Tirage électronique',
      },
      tourism: {
        title: 'Voyages et Tourisme',
        internal: 'Voyages nationaux',
        international: 'Voyages internationaux',
        camps: 'Camps familiaux',
      },
    },

    // Documents
    documents: {
      title: 'Formulaires Officiels',
      subtitle: 'Téléchargez les formulaires officiels directement. Tous les fichiers sont disponibles dans des formats clairs et faciles à utiliser.',
      search: 'Rechercher un document...',
      categories: 'Catégories',
      forms: 'Formulaires',
      regulations: 'Règlements',
      guides: 'Guides',
      circulars: 'Circulaires',
      admin: 'Documents administratifs',
      download: 'Télécharger',
      preview: 'Aperçu',
      listView: 'Liste',
      gridView: 'Cartes',
      periodic: 'Prêt périodique',
      seasonal: 'Saisonnier',
    },

    // News
    news: {
      title: 'Actualités et Annonces',
      subtitle: 'Dernières nouvelles et mises à jour',
      featured: 'À la une',
      categories: 'Catégories',
      search: 'Rechercher...',
      share: 'Partager',
      attachments: 'Pièces jointes',
    },

    // Media
    media: {
      title: 'Centre Médias',
      subtitle: 'Photos et vidéos de nos événements',
      photos: 'Galerie Photos',
      videos: 'Galerie Vidéos',
      events: 'Archives des Événements',
      albums: 'Albums Photos',
    },

    // Offices
    offices: {
      title: 'Bureaux Régionaux',
      subtitle: 'Nos bureaux à travers les wilayas de l\'Est',
      address: 'Adresse',
      phone: 'Téléphone',
      email: 'Email',
      hours: 'Horaires',
      map: 'Carte',
      viewOnMap: 'Voir sur la carte',
    },

    // Admin
    admin: {
      title: 'Tableau de Bord',
      users: 'Gestion des Utilisateurs',
      content: 'Gestion du Contenu',
      reports: 'Rapports',
      audit: 'Journal d\'Audit',
      settings: 'Paramètres',
      stats: 'Statistiques',
    },

    // Common
    common: {
      loading: 'Chargement...',
      error: 'Une erreur s\'est produite',
      retry: 'Réessayer',
      save: 'Enregistrer',
      cancel: 'Annuler',
      delete: 'Supprimer',
      edit: 'Modifier',
      view: 'Voir',
      back: 'Retour',
      next: 'Suivant',
      previous: 'Précédent',
      submit: 'Soumettre',
      search: 'Rechercher',
      filter: 'Filtrer',
      sort: 'Trier',
      all: 'Tout',
      close: 'Fermer',
      yes: 'Oui',
      no: 'Non',
      or: 'ou',
      darkMode: 'Mode Sombre',
      lightMode: 'Mode Clair',
      language: 'Langue',
    },
  },
} as const;

export type TranslationKeys = typeof translations.ar;

export function getTranslations(locale: Locale): TranslationKeys {
  return translations[locale] || translations.ar;
}

export default translations;
