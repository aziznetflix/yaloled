const API_BASE = "";
const PREF_KEY = "cf-preferences";
const DAY_IN_MS = 24 * 60 * 60 * 1000;
const HOUR_IN_MS = 60 * 60 * 1000;

const translations = {
  ar: {
    title: "لوحة تحكم",
    controlPanel: "لوحة التحكم",
    nightMode: "وضع الليل",
    dayMode: "وضع النهار",
    switchToEnglish: "English",
    switchToArabic: "العربية",
    totalAccounts: "إجمالي الحسابات",
    activeAccounts: "نشط",
    inactiveAccounts: "غير نشط",
    trialAccounts: "تجريبي",
    forgottenAccounts: "منسي",
    pendingPayments: "غير مدفوع",
    addNewAccount: "إضافة حساب جديد",
    currentTypeLabel: "الوضع الحالي:",
    currentTypeSubscription: "حساب مدفوع",
    currentTypeTrial: "حساب تجريبي",
    addSubscriptionTab: "إضافة حساب",
    addTrialTab: "إضافة حساب تجريبي",
    nameLabel: "اسم العميل",
    namePlaceholder: "الاسم الكامل",
    emailLabel: "البريد الإلكتروني",
    emailPlaceholder: "example@email.com",
    serviceLabel: "نوع الخدمة",
    serviceEmailLabel: "إيميل الخدمة",
    serviceEmailPlaceholder: "example@netflix.com",
    servicePlaceholder: "أدخل أي خدمة (مثل: Netflix، Spotify، koki، إلخ)",
    paymentMethodLabel: "وسيلة الدفع",
    paymentMethodPlaceholder: "أدخل أي طريقة دفع (مثل: PayPal، رصيد اوريدو، إلخ)",
    serviceHint: "اختر من القائمة أو أضف خدمة جديدة",
    serviceEmailHint: "يمكنك إدخال إيميل الخدمة مع كلمة المرور (اختياري)",
    paymentMethodHint: "اختر من القائمة أو أضف وسيلة دفع جديدة",
    priceLabel: "السعر (DT)",
    pricePlaceholder: "0.0",
    paymentStatusLabel: "حالة الدفع",
    paymentStatusPaid: "مدفوع",
    paymentStatusPending: "غير مدفوع",
    paymentStatusCompensation: "تعويض",
    compensationAmountLabel: "مبلغ التعويض الإضافي (DT)",
    compensationAmountPlaceholder: "0.0",
    compensationAmountHint: "سيتم إضافة هذا المبلغ إلى السعر الحالي",
    statusLabel: "حالة الحساب",
    statusActive: "نشط",
    statusInactive: "غير نشط",
    statusCompensation: "تعويض",
    btnEnd: "إنهاء",
    btnReactivate: "تفعيل",
    paymentDueDaysLabel: "مدة حتى الدفع (أيام)",
    paymentDueDaysPlaceholder: "7",
    paymentDueHint: "اكتب عدد الأيام المتاحة للدفع، وسيتم حساب التاريخ تلقائياً.",
    startLabel: "تاريخ البداية",
    durationLabel: "مدة الاشتراك (أيام)",
    durationPlaceholder: "30",
    durationHint: "اكتب عدد الأيام وسيتم حساب النهاية تلقائياً.",
    trialDurationLabel: "مدة التجربة (ساعات)",
    trialDurationPlaceholder: "24",
    trialDurationHint: "عدد الساعات المتاحة للتجربة المجانية.",
    expiryLabel: "تاريخ الانتهاء",
    expiryAutoHint: "سيتم حسابه تلقائياً بناءً على المدة.",
    notesLabel: "ملاحظات",
    notesPlaceholder: "ملاحظات أو وعود العميل...",
    saveAccount: "حفظ الحساب",
    updateAccount: "تحديث الحساب",
    cancelEdit: "إلغاء التعديل",
    downloadData: "تحميل البيانات (JSON)",
    clearAll: "حذف الكل",
    deleteAllData: "حذف البيانات",
    accountsBoard: "سجل الحسابات",
    searchPlaceholder: "ابحث بالاسم أو البريد أو الخدمة أو التاريخ",
    statusFilterAll: "الكل",
    statusFilterActive: "نشط",
    statusFilterInactive: "غير نشط",
    statusFilterExpired: "منتهي",
    statusFilterForgotten: "منسي",
    statusFilterTrial: "تجريبي",
    statusFilterPaid: "مدفوع",
    statusFilterUnpaid: "غير مدفوع",
    serviceFilterLabel: "الخدمة:",
    serviceFilterAll: "كل الخدمات",
    serviceUnknown: "بدون خدمة",
    trialBoardTitle: "لوحة الحسابات التجريبية",
    colClient: "العميل",
    colService: "الخدمة",
    colPrice: "السعر (DT)",
    colStatus: "الحالة",
    colType: "النوع",
    colPayment: "الدفع",
    colStart: "البداية",
    colExpiry: "النهاية",
    colDuration: "المدة",
    colUrl: "رابط",
    colNotes: "ملاحظات",
    colActions: "خيارات",
    emptyState: "لا توجد بيانات هنا بعد.",
    urlLabel: "رابط الملف الشخصي",
    urlPlaceholder: "https://facebook.com/username أو https://example.com",
    urlHint: "يمكنك إضافة رابط صفحة فيسبوك أو أي موقع آخر للمساعدة في التعرف على العميل",
    urlLinkText: "رابط",
    urlCopied: "تم نسخ الرابط",
    urlClickToCopy: "انقر مرة للنسخ، مرتين للفتح",
    trialBadge: "تجربة",
    trialFreeBadge: "تجربة مجانية",
    subscriptionBadge: "مشترك",
    paymentPaidBadge: "مدفوع",
    paymentPendingBadge: "غير مدفوع",
    paymentFreeBadge: "مجاني",
    paymentDueBadge: "متأخر {{days}} يوم",
    paymentDueSoonBadge: "متبقي {{days}} يوم",
    noExpiry: "بدون تاريخ",
    expiresToday: "ينتهي اليوم",
    expired: "منتهي",
    forgottenBadge: "منسي",
    serviceText: "الخدمة",
    emailText: "البريد",
    startOn: "بدأ في",
    expiresOn: "ينتهي في",
    createdAt: "تاريخ الإضافة",
    durationDaysText: "{{days}} يوم",
    trialDaysText: "{{hours}} ساعة تجربة",
    daysLeft: "باقي {{days}} يوم",
    overdueBy: "متأخر {{days}} يوم",
    promptExtendDays: "كم عدد الأيام التي تريد إضافتها؟",
    extendInvalid: "يرجى إدخال رقم صحيح أكبر من صفر.",
    confirmDelete: "هل أنت متأكد من حذف هذا الحساب؟",
    confirmClear: "سيتم حذف جميع الحسابات. هل أنت متأكد؟",
    confirmEnd: "هل تريد إنهاء هذا الحساب؟",
    toastEnded: "تم إنهاء الحساب",
    toastSaved: "تم حفظ الحساب.",
    toastUpdated: "تم التحديث.",
    toastDeleted: "تم الحذف.",
    toastCleared: "تم حذف جميع الحسابات.",
    toastDownloaded: "تم تجهيز ملف JSON للاحتفاظ به.",
    toastLoadError: "تعذر تحميل البيانات من الخادم.",
    toastSaveError: "تعذر حفظ التغييرات، حاول مرة أخرى.",
    toastMarkedPaid: "تم تحديث حالة الدفع.",
    toastStatusChanged: "تم تحديث الحالة.",
    btnExtend7: "+7 أيام",
    btnExtendCustom: "تعديل المدة",
    btnEdit: "تعديل",
    btnDelete: "حذف",
    btnMarkPaid: "تم الدفع",
    btnMarkUnpaid: "تعيين كغير مدفوع",
    btnToggleInactive: "تعطيل",
    btnToggleActive: "تفعيل",
    btnEnd: "إنهاء",
    btnReactivate: "تفعيل",
    confirmReactivate: "هل تريد إعادة تفعيل هذا الحساب؟",
    toastReactivated: "تم إعادة تفعيل الحساب",
    totalDebt: "غير مدفوعين",
    totalProfit: "إجمالي الأرباح",
    periodAll: "كل المدة",
    periodMonth: "شهر",
    periodYear: "سنة",
    selectYear: "اختر السنة",
    selectMonth: "اختر الشهر",
    monthOption1: "1 - يناير",
    monthOption2: "2 - فبراير",
    monthOption3: "3 - مارس",
    monthOption4: "4 - أبريل",
    monthOption5: "5 - مايو",
    monthOption6: "6 - يونيو",
    monthOption7: "7 - يوليو",
    monthOption8: "8 - أغسطس",
    monthOption9: "9 - سبتمبر",
    monthOption10: "10 - أكتوبر",
    monthOption11: "11 - نوفمبر",
    monthOption12: "12 - ديسمبر",
    exportExcel: "تصدير Excel",
    importExcel: "استيراد Excel",
    excelExportSuccess: "تم تصدير البيانات بنجاح",
    excelImportSuccess: "تم استيراد البيانات بنجاح",
    excelImportSuccessCount: "تم استيراد {{count}} حساب بنجاح.",
    excelImportError: "خطأ في استيراد الملف. تأكد من أن الملف صحيح",
    excelInvalidFormat: "تنسيق الملف غير صحيح. يرجى استخدام ملف تم تصديره من هذا الموقع",
    exportExcelTitle: "تصدير البيانات إلى ملف Excel",
    importExcelTitle: "استيراد البيانات من ملف Excel",
    deleteAllDataTitle: "حذف جميع البيانات المحفوظة",
    excelLibraryUnavailable: "مكتبة Excel غير متاحة. يرجى التأكد من الاتصال بالإنترنت.",
    excelFileEmpty: "الملف فارغ",
    excelNoValidData: "لا توجد بيانات صحيحة في الملف",
    excelImportSummary: "تم استيراد {{imported}} حساب. فشل استيراد {{failed}} حساب.",
    detailsLabel: "التفاصيل",
    deleteDataError: "حدث خطأ أثناء حذف البيانات: {{error}}. يرجى المحاولة مرة أخرى.",
    paginationInfo: "عرض {{start}} - {{end}} من {{total}}",
    paginationPrev: "السابق",
    paginationNext: "التالي",
    priceRequired: "السعر إجباري للحسابات المدفوعة. يرجى إدخال سعر صحيح."
  },
  en: {
    title: "Control Panel",
    nightMode: "Night mode",
    dayMode: "Day mode",
    switchToEnglish: "English",
    switchToArabic: "العربية",
    controlPanel: "Control Panel",
    totalAccounts: "Total accounts",
    activeAccounts: "Active",
    inactiveAccounts: "Inactive",
    trialAccounts: "Trial",
    forgottenAccounts: "Forgotten",
    pendingPayments: "Unpaid",
    addNewAccount: "Add New Account",
    currentTypeLabel: "Currently adding:",
    currentTypeSubscription: "Paid account",
    currentTypeTrial: "Trial account",
    addSubscriptionTab: "Add account",
    addTrialTab: "Add trial account",
    nameLabel: "Client Name",
    namePlaceholder: "Full name",
    emailLabel: "Email",
    emailPlaceholder: "example@email.com",
    serviceLabel: "Service",
    serviceEmailLabel: "Service Email",
    serviceEmailPlaceholder: "example@netflix.com",
    servicePlaceholder: "Enter any service (e.g., Netflix, Spotify, koki, etc.)",
    paymentMethodLabel: "Payment method",
    paymentMethodPlaceholder: "Enter any payment method (e.g., PayPal, Ooredoo credit, etc.)",
    serviceHint: "Pick from the list or add a new service",
    serviceEmailHint: "You can add the service email (optional)",
    paymentMethodHint: "Pick from the list or add a new payment method",
    priceLabel: "Price (DT)",
    pricePlaceholder: "0.0",
    paymentStatusLabel: "Payment status",
    paymentStatusPaid: "Paid",
    paymentStatusPending: "Unpaid",
    paymentStatusCompensation: "Compensation",
    compensationAmountLabel: "Additional Compensation Amount (DT)",
    compensationAmountHint: "This amount will be added to the current price",
    statusLabel: "Account Status",
    statusActive: "Active",
    statusInactive: "Inactive",
    statusCompensation: "Compensation",
    compensationAmountPlaceholder: "0.0",
    btnEnd: "End",
    paymentDueDaysLabel: "Payment due in (days)",
    paymentDueDaysPlaceholder: "7",
    paymentDueHint: "Enter the number of days allowed before payment is overdue.",
    startLabel: "Start date",
    durationLabel: "Subscription duration (days)",
    durationPlaceholder: "30",
    durationHint: "Enter the number of days to calculate the end date automatically.",
    trialDurationLabel: "Trial duration (hours)",
    trialDurationPlaceholder: "24",
    trialDurationHint: "Number of hours included in the free trial.",
    expiryLabel: "Expiry date",
    expiryAutoHint: "Calculated automatically based on the duration.",
    notesLabel: "Notes",
    notesPlaceholder: "Notes or reminders from the client...",
    saveAccount: "Save account",
    updateAccount: "Update account",
    cancelEdit: "Cancel edit",
    downloadData: "Download data (JSON)",
    clearAll: "Clear all",
    accountsBoard: "Accounts Board",
    searchPlaceholder: "Search by name, email, service, or date",
    statusFilterAll: "All",
    statusFilterActive: "Active",
    statusFilterInactive: "Inactive",
    statusFilterExpired: "Expired",
    statusFilterForgotten: "Forgotten",
    statusFilterTrial: "Trial",
    statusFilterPaid: "Paid",
    statusFilterUnpaid: "Unpaid",
    serviceFilterLabel: "Service:",
    serviceFilterAll: "All services",
    serviceUnknown: "No service",
    trialBoardTitle: "Trial Accounts Board",
    colClient: "Client",
    colService: "Service",
    colPrice: "Price (DT)",
    colStatus: "Status",
    colType: "Type",
    colPayment: "Payment",
    colStart: "Start",
    colExpiry: "Expiry",
    colDuration: "Duration",
    colUrl: "URL",
    colNotes: "Notes",
    colActions: "Actions",
    emptyState: "No accounts yet.",
    urlLabel: "Profile Link",
    urlPlaceholder: "https://facebook.com/username or https://example.com",
    urlHint: "Add a Facebook page or website link to help identify the client",
    urlLinkText: "LINK URL",
    urlCopied: "Link copied",
    urlClickToCopy: "Click once to copy, twice to open",
    trialBadge: "Trial",
    trialFreeBadge: "Free trial",
    subscriptionBadge: "Subscription",
    paymentPaidBadge: "Paid",
    paymentPendingBadge: "Unpaid",
    paymentFreeBadge: "Free",
    paymentDueBadge: "Overdue {{days}} day(s)",
    paymentDueSoonBadge: "{{days}} day(s) left",
    noExpiry: "No expiry",
    expiresToday: "Expires today",
    expired: "Expired",
    forgottenBadge: "Forgotten",
    serviceText: "Service",
    emailText: "Email",
    startOn: "Started on",
    expiresOn: "Expires on",
    createdAt: "Created on",
    durationDaysText: "{{days}} day(s)",
    trialDaysText: "{{hours}} trial hour(s)",
    daysLeft: "{{days}} day(s) left",
    overdueBy: "Overdue {{days}} day(s)",
    promptExtendDays: "How many days would you like to add?",
    extendInvalid: "Enter a valid number greater than zero.",
    confirmDelete: "Delete this account?",
    confirmClear: "This will remove all accounts. Continue?",
    confirmEnd: "Do you want to end this account?",
    toastEnded: "Account ended",
    toastSaved: "Account saved.",
    toastUpdated: "Updated successfully.",
    toastDeleted: "Account deleted.",
    toastCleared: "All accounts cleared.",
    toastDownloaded: "JSON file is ready.",
    toastLoadError: "Failed to load data from the server.",
    toastSaveError: "Failed to save changes. Try again.",
    toastMarkedPaid: "Payment status updated.",
    toastStatusChanged: "Status updated.",
    btnExtend7: "+7 days",
    btnExtendCustom: "Edit duration",
    btnEdit: "Edit",
    btnDelete: "Delete",
    btnMarkPaid: "Mark paid",
    btnMarkUnpaid: "Mark unpaid",
    btnToggleInactive: "Deactivate",
    btnToggleActive: "Activate",
    btnEnd: "End",
    confirmReactivate: "Do you want to reactivate this account?",
    toastReactivated: "Account reactivated",
    totalDebt: "Unpaid",
    totalProfit: "Total Profit",
    periodAll: "All Time",
    periodMonth: "Month",
    periodYear: "Year",
    selectYear: "Select year",
    selectMonth: "Select month",
    monthOption1: "1 - January",
    monthOption2: "2 - February",
    monthOption3: "3 - March",
    monthOption4: "4 - April",
    monthOption5: "5 - May",
    monthOption6: "6 - June",
    monthOption7: "7 - July",
    monthOption8: "8 - August",
    monthOption9: "9 - September",
    monthOption10: "10 - October",
    monthOption11: "11 - November",
    monthOption12: "12 - December",
    exportExcel: "Export Excel",
    importExcel: "Import Excel",
    excelExportSuccess: "Data exported successfully",
    excelImportSuccess: "Data imported successfully",
    excelImportSuccessCount: "{{count}} account(s) imported successfully.",
    excelImportError: "Error importing file. Please check the file is correct",
    excelInvalidFormat: "Invalid file format. Please use a file exported from this site",
    exportExcelTitle: "Export data to Excel",
    importExcelTitle: "Import data from Excel",
    deleteAllDataTitle: "Delete all saved data",
    excelLibraryUnavailable: "Excel library is not available. Please check your internet connection.",
    excelFileEmpty: "The file is empty",
    excelNoValidData: "No valid data found in the file",
    excelImportSummary: "{{imported}} accounts imported. {{failed}} accounts failed.",
    detailsLabel: "Details",
    deleteDataError: "An error occurred while deleting data: {{error}}. Please try again.",
    paginationInfo: "Showing {{start}} - {{end}} of {{total}}",
    paginationPrev: "Previous",
    paginationNext: "Next",
    priceRequired: "Price is required for paid accounts. Enter a valid amount."
  },
  fr: {
    title: "Panneau de contrôle",
    controlPanel: "Panneau de contrôle",
    nightMode: "Mode nuit",
    dayMode: "Mode jour",
    switchToEnglish: "English",
    switchToArabic: "العربية",
    switchToFrench: "Français",
    totalAccounts: "Total des comptes",
    activeAccounts: "Actif",
    inactiveAccounts: "Inactif",
    trialAccounts: "Essai",
    forgottenAccounts: "Oublié",
    pendingPayments: "Impayé",
    addNewAccount: "Ajouter un nouveau compte",
    currentTypeLabel: "Ajout en cours:",
    currentTypeSubscription: "Compte payant",
    currentTypeTrial: "Compte d'essai",
    addSubscriptionTab: "Ajouter un compte",
    addTrialTab: "Ajouter un compte d'essai",
    nameLabel: "Nom du client",
    namePlaceholder: "Nom complet",
    emailLabel: "E-mail",
    emailPlaceholder: "exemple@email.com",
    serviceLabel: "Service",
    serviceEmailLabel: "E-mail du service",
    serviceEmailPlaceholder: "exemple@netflix.com",
    servicePlaceholder: "Entrez n'importe quel service (ex: Netflix, Spotify, koki, etc.)",
    paymentMethodLabel: "Méthode de paiement",
    paymentMethodPlaceholder: "Entrez n'importe quel mode de paiement (ex: PayPal, crédit Ooredoo, etc.)",
    serviceHint: "Choisissez dans la liste ou ajoutez un nouveau service",
    serviceEmailHint: "Vous pouvez ajouter l'e-mail du service (facultatif)",
    paymentMethodHint: "Choisissez dans la liste ou ajoutez un moyen de paiement",
    priceLabel: "Prix (DT)",
    pricePlaceholder: "0.0",
    paymentStatusLabel: "Statut du paiement",
    paymentStatusPaid: "Payé",
    paymentStatusPending: "Impayé",
    paymentStatusCompensation: "Compensation",
    compensationAmountLabel: "Montant de compensation supplémentaire (DT)",
    compensationAmountHint: "Ce montant sera ajouté au prix actuel",
    statusLabel: "Statut du compte",
    statusActive: "Actif",
    statusInactive: "Inactif",
    statusCompensation: "Compensation",
    compensationAmountPlaceholder: "0.0",
    btnEnd: "Terminer",
    paymentDueDaysLabel: "Échéance du paiement (jours)",
    paymentDueDaysPlaceholder: "7",
    paymentDueHint: "Entrez le nombre de jours autorisés avant que le paiement ne soit en retard.",
    startLabel: "Date de début",
    durationLabel: "Durée de l'abonnement (jours)",
    durationPlaceholder: "30",
    durationHint: "Entrez le nombre de jours pour calculer automatiquement la date de fin.",
    trialDurationLabel: "Durée de l'essai (heures)",
    trialDurationPlaceholder: "24",
    trialDurationHint: "Nombre d'heures incluses dans l'essai gratuit.",
    expiryLabel: "Date d'expiration",
    expiryAutoHint: "Calculé automatiquement en fonction de la durée.",
    notesLabel: "Notes",
    notesPlaceholder: "Notes ou rappels du client...",
    saveAccount: "Enregistrer le compte",
    updateAccount: "Mettre à jour le compte",
    cancelEdit: "Annuler la modification",
    downloadData: "Télécharger les données (JSON)",
    clearAll: "Tout effacer",
    deleteAllData: "Supprimer toutes les données",
    accountsBoard: "Tableau des comptes",
    searchPlaceholder: "Rechercher par nom, e-mail, service ou date",
    statusFilterAll: "Tous",
    statusFilterActive: "Actif",
    statusFilterInactive: "Inactif",
    statusFilterExpired: "Expiré",
    statusFilterForgotten: "Oublié",
    statusFilterPaid: "Payé",
    statusFilterUnpaid: "Impayé",
    serviceFilterLabel: "Service:",
    serviceFilterAll: "Tous les services",
    serviceUnknown: "Aucun service",
    trialBoardTitle: "Tableau des comptes d'essai",
    colClient: "Client",
    colService: "Service",
    colPrice: "Prix (DT)",
    colStatus: "Statut",
    colType: "Type",
    colPayment: "Paiement",
    colStart: "Début",
    colExpiry: "Expiration",
    colDuration: "Durée",
    colUrl: "URL",
    colNotes: "Notes",
    colActions: "Actions",
    emptyState: "Aucun compte pour le moment.",
    urlLabel: "Lien du profil",
    urlPlaceholder: "https://facebook.com/username ou https://example.com",
    urlHint: "Ajoutez un lien de page Facebook ou de site Web pour aider à identifier le client",
    urlLinkText: "LIEN URL",
    urlCopied: "Lien copié",
    urlClickToCopy: "Cliquez une fois pour copier, deux fois pour ouvrir",
    trialBadge: "Essai",
    trialFreeBadge: "Essai gratuit",
    subscriptionBadge: "Abonnement",
    paymentPaidBadge: "Payé",
    paymentPendingBadge: "Impayé",
    paymentFreeBadge: "Gratuit",
    paymentDueBadge: "En retard de {{days}} jour(s)",
    paymentDueSoonBadge: "{{days}} jour(s) restant(s)",
    noExpiry: "Pas d'expiration",
    expiresToday: "Expire aujourd'hui",
    expired: "Expiré",
    forgottenBadge: "Oublié",
    serviceText: "Service",
    emailText: "E-mail",
    startOn: "Commencé le",
    expiresOn: "Expire le",
    createdAt: "Créé le",
    durationDaysText: "{{days}} jour(s)",
    trialDaysText: "{{hours}} heure(s) d'essai",
    daysLeft: "{{days}} jour(s) restant(s)",
    overdueBy: "En retard de {{days}} jour(s)",
    promptExtendDays: "Combien de jours souhaitez-vous ajouter?",
    extendInvalid: "Entrez un nombre valide supérieur à zéro.",
    confirmDelete: "Supprimer ce compte?",
    confirmClear: "Cela supprimera tous les comptes. Continuer?",
    confirmEnd: "Voulez-vous terminer ce compte ?",
    toastEnded: "Compte terminé",
    btnReactivate: "Réactiver",
    toastSaved: "Compte enregistré.",
    toastUpdated: "Mis à jour avec succès.",
    toastDeleted: "Compte supprimé.",
    toastCleared: "Tous les comptes effacés.",
    toastDownloaded: "Fichier JSON prêt.",
    toastLoadError: "Échec du chargement des données du serveur.",
    toastSaveError: "Échec de l'enregistrement des modifications. Réessayez.",
    toastMarkedPaid: "Statut de paiement mis à jour.",
    toastStatusChanged: "Statut mis à jour.",
    btnExtend7: "+7 jours",
    btnExtendCustom: "Modifier la durée",
    btnEdit: "Modifier",
    btnDelete: "Supprimer",
    btnMarkPaid: "Marquer comme payé",
    btnMarkUnpaid: "Marquer comme impayé",
    btnToggleInactive: "Désactiver",
    btnToggleActive: "Activer",
    btnEnd: "Terminer",
    confirmReactivate: "Voulez-vous réactiver ce compte?",
    toastReactivated: "Compte réactivé",
    totalDebt: "Impayés",
    totalProfit: "Profit total",
    periodAll: "Tout",
    periodMonth: "Mois",
    periodYear: "Année",
    selectYear: "Sélectionnez l'année",
    selectMonth: "Sélectionnez le mois",
    monthOption1: "1 - Janvier",
    monthOption2: "2 - Février",
    monthOption3: "3 - Mars",
    monthOption4: "4 - Avril",
    monthOption5: "5 - Mai",
    monthOption6: "6 - Juin",
    monthOption7: "7 - Juillet",
    monthOption8: "8 - Août",
    monthOption9: "9 - Septembre",
    monthOption10: "10 - Octobre",
    monthOption11: "11 - Novembre",
    monthOption12: "12 - Décembre",
    exportExcel: "Exporter Excel",
    importExcel: "Importer Excel",
    excelExportSuccess: "Données exportées avec succès",
    excelImportSuccess: "Données importées avec succès",
    excelImportSuccessCount: "{{count}} compte(s) importé(s) avec succès.",
    excelImportError: "Erreur lors de l'importation. Vérifiez que le fichier est correct",
    excelInvalidFormat: "Format de fichier invalide. Veuillez utiliser un fichier exporté depuis ce site",
    exportExcelTitle: "Exporter les données vers Excel",
    importExcelTitle: "Importer les données depuis Excel",
    deleteAllDataTitle: "Supprimer toutes les données enregistrées",
    excelLibraryUnavailable: "La bibliothèque Excel est indisponible. Vérifiez votre connexion.",
    excelFileEmpty: "Le fichier est vide",
    excelNoValidData: "Aucune donnée valide trouvée dans le fichier",
    excelImportSummary: "{{imported}} comptes importés. {{failed}} comptes en échec.",
    detailsLabel: "Détails",
    deleteDataError: "Une erreur est survenue lors de la suppression : {{error}}. Réessayez.",
    paginationInfo: "Affichage {{start}} - {{end}} sur {{total}}",
    paginationPrev: "Précédent",
    paginationNext: "Suivant",
    priceRequired: "Le prix est obligatoire pour les comptes payants. Saisissez un montant valide."
  }
};

const direction = {
  ar: "rtl",
  en: "ltr",
  fr: "ltr"
};
function translate(lang, key, params = {}) {
  const dict = translations[lang] || translations.ar;
  let template = dict[key] ?? key;
  return template.replace(/\{\{(\w+)\}\}/g, (_, token) => params[token] ?? "");
}

function t(key, params = {}) {
  return translate(state.language, key, params);
}
const elements = {
  app: document.querySelector(".app"),
  form: document.getElementById("accountForm"),
  themeToggle: document.getElementById("themeToggle"),
  langToggle: document.getElementById("langToggle"),
  langDropdown: document.getElementById("langDropdown"),
  langOptions: Array.from(document.querySelectorAll(".lang-option")),
  typeSwitch: document.getElementById("typeSwitch"),
  typeButtons: Array.from(document.querySelectorAll("#typeSwitch .type-btn")),
  accountTypeInput: document.getElementById("accountType"),
  statusValue: document.getElementById("statusValue"),
  statusInput: document.getElementById("status"),
  editingId: document.getElementById("editingId"),
  nameInput: document.getElementById("name"),
  emailInput: document.getElementById("email"),
  serviceInput: document.getElementById("service"),
  serviceEmailInput: document.getElementById("serviceEmail"),
  paymentMethodInput: document.getElementById("paymentMethod"),
  priceInput: document.getElementById("price"),
  paymentStatusInput: document.getElementById("paymentStatus"),
  compensationAmountInput: document.getElementById("compensationAmount"),
  paymentDueDaysInput: document.getElementById("paymentDueDays"),
  paymentDueInput: document.getElementById("paymentDue"),
  startInput: document.getElementById("start"),
  durationInput: document.getElementById("duration"),
  trialDurationInput: document.getElementById("trialDuration"),
  expiryInput: document.getElementById("expiry"),
  urlInput: document.getElementById("url"),
  notesInput: document.getElementById("notes"),
  cancelEdit: document.getElementById("cancelEdit"),
  search: document.getElementById("search"),
  statusFilters: document.getElementById("statusFilters"),
  serviceFilters: document.getElementById("serviceFilters"),
  downloadJson: document.getElementById("downloadJson"),
  clearAll: document.getElementById("clearAll"),
  totalCount: document.getElementById("totalCount"),
  activeCount: document.getElementById("activeCount"),
  inactiveCount: document.getElementById("inactiveCount"),
  trialCount: document.getElementById("trialCount"),
  forgottenCount: document.getElementById("forgottenCount"),
  pendingCount: document.getElementById("pendingCount"),
  missingAlert: document.getElementById("missingAlert"),
  forgottenAlert: document.getElementById("forgottenAlert"),
  paymentsAlert: document.getElementById("paymentsAlert"),
  clientTable: document.getElementById("clientTable"),
  totalDebtValue: document.getElementById("totalDebtValue"),
  totalProfitValue: document.getElementById("totalProfitValue"),
  debtDate: document.getElementById("debtDate"),
  profitDate: document.getElementById("profitDate"),
  periodButtonsHeader: Array.from(document.querySelectorAll(".period-btn-header")),
  yearSelect: document.getElementById("yearSelect"),
  monthSelect: document.getElementById("monthSelect"),
  exportExcel: document.getElementById("exportExcel"),
  importExcel: document.getElementById("importExcel"),
  excelFileInput: document.getElementById("excelFileInput"),
  deleteAllData: document.getElementById("deleteAllData"),
  rows: {
    serviceEmail: document.querySelector('[data-field="service-email"]'),
    paymentMethod: document.querySelector('[data-field="payment-method"]'),
    price: document.querySelector('[data-field="price"]'),
    paymentStatus: document.querySelector('[data-field="payment-status"]'),
    status: document.querySelector('[data-field="status"]'),
    compensationAmount: document.querySelector('[data-field="compensation-amount"]'),
    paymentDue: document.querySelector('[data-field="payment-due"]'),
    duration: document.querySelector('[data-field="duration"]'),
    trialDuration: document.querySelector('[data-field="trial-duration"]')
  }
};

const prefs = loadPreferences();

const state = {
  clients: [],
  language: prefs.language || "ar",
  theme: prefs.theme || "day",
  accountType: "subscription",
  editingId: "",
  editingStatus: "active",
  searchQuery: "",
  statusFilter: "all",
  serviceFilter: "all",
  periodFilter: "all",
  selectedYear: null,
  selectedMonth: null,
  currentPage: 1,
  itemsPerPage: 10
};

let audioContext;
let alertAudio = null;
let missingAlertLock = false;
let forgottenAlertLock = false;
let paymentsAlertLock = false;
let searchDebounce;

init();
async function init() {
  applyTheme(state.theme);
  applyLanguage(state.language);
  bindEvents();
  
  // التأكد من إظهار حقل إيميل الخدمة عند التحميل
  if (elements.rows.serviceEmail) {
    elements.rows.serviceEmail.classList.remove("hidden");
  }
  
  resetFormDefaults();
  
  await refreshClients();
  // تحديث حالة toggle switch
  if (elements.themeToggle) {
    elements.themeToggle.checked = state.theme === "night";
  }
}

function bindEvents() {
  elements.form?.addEventListener("submit", handleFormSubmit);
  elements.themeToggle?.addEventListener("change", toggleTheme);
  elements.langToggle?.addEventListener("click", toggleLangDropdown);
  
  // إضافة event listeners للخيارات
  if (elements.langDropdown) {
    elements.langDropdown.querySelectorAll(".lang-option").forEach(option => {
      option.addEventListener("click", handleLangSelect);
    });
  }
  
  // إغلاق dropdown عند النقر خارجها
  document.addEventListener("click", (e) => {
    if (elements.langDropdown && elements.langToggle && 
        !elements.langToggle.contains(e.target) && 
        !elements.langDropdown.contains(e.target)) {
      elements.langDropdown.classList.remove("active");
    }
  });
  elements.typeSwitch?.addEventListener("click", handleAccountTypeClick);
  elements.paymentStatusInput?.addEventListener("change", handlePaymentStatusChange);
  elements.paymentDueDaysInput?.addEventListener("input", handlePaymentDueDaysChange);
  elements.paymentDueDaysInput?.addEventListener("change", handlePaymentDueDaysChange);
  elements.durationInput?.addEventListener("input", syncExpiryFromDuration);
  elements.durationInput?.addEventListener("change", syncExpiryFromDuration);
  elements.trialDurationInput?.addEventListener("input", syncExpiryFromDuration);
  elements.trialDurationInput?.addEventListener("change", syncExpiryFromDuration);
  elements.startInput?.addEventListener("change", syncExpiryFromDuration);
  elements.expiryInput?.addEventListener("change", syncDurationFromExpiry);
  elements.notesInput?.addEventListener("input", autoResizeTextarea);
  elements.notesInput?.addEventListener("focus", autoResizeTextarea);
  elements.search?.addEventListener("input", handleSearch);
  elements.statusFilters?.addEventListener("click", (event) => handleFilterClick(event, "status"));
  elements.serviceFilters?.addEventListener("click", (event) => handleFilterClick(event, "service"));
  elements.periodButtonsHeader?.forEach((btn) => {
    btn.addEventListener("click", handlePeriodHeaderFilter);
  });
  elements.yearSelect?.addEventListener("change", handleYearMonthChange);
  elements.monthSelect?.addEventListener("change", handleYearMonthChange);
  elements.exportExcel?.addEventListener("click", exportToExcel);
  elements.importExcel?.addEventListener("click", () => elements.excelFileInput?.click());
  elements.excelFileInput?.addEventListener("change", handleExcelImport);
  elements.deleteAllData?.addEventListener("click", deleteAllData);
  elements.downloadJson?.addEventListener("click", downloadJsonData);
  elements.clearAll?.addEventListener("click", clearAllClients);
  elements.cancelEdit?.addEventListener("click", exitEditMode);
  // ربط event listener للجدول
  if (elements.clientTable) {
    elements.clientTable.addEventListener("click", handleTableActions);
  } else {
    console.error("clientTable element not found! Cannot attach event listener.");
  }
  elements.app?.addEventListener("click", maybeResumeAudio, { once: false });
}

async function refreshClients() {
  try {
    // إظهار loading spinner مع delay صغير للأنيميشن
    showLoading();
    
    // إضافة delay صغير لضمان ظهور الأنيميشن
    await new Promise(resolve => setTimeout(resolve, 100));
    
    const clients = await httpGet("/api/clients");
    state.clients = Array.isArray(clients) ? clients : [];
    
    updateStats();
    renderServiceFilters();
    renderClientTable();
    handleAlerts();
    
    // إخفاء loading بعد انتهاء التحديث
    hideLoading();
  } catch (error) {
    console.error(error);
    announce(t("toastLoadError"), "error");
    hideLoading();
  }
}

async function handleFormSubmit(event) {
  event.preventDefault();
  const name = elements.nameInput.value.trim();
  if (!name) return;

  const isTrial = state.accountType === "trial";
  const durationInput = isTrial ? elements.trialDurationInput : elements.durationInput;
  
  let durationValue, expiry;
  const startDate = parseISODate(elements.startInput.value) || todayAtMidnight();
  
  if (isTrial) {
    // للحسابات التجريبية: استخدم الساعات
    const hours = Number.parseFloat(durationInput.value);
    if (!Number.isFinite(hours) || hours <= 0) {
    announce(t("extendInvalid"), "error");
    return;
    }
    // حساب تاريخ الانتهاء بالساعات
    expiry = computeExpiryFromHours(startDate, hours);
    // تحويل الساعات إلى أيام للحفظ في قاعدة البيانات
    durationValue = hours / 24;
  } else {
    // للحسابات المدفوعة: استخدم الأيام
    const days = Number.parseInt(durationInput.value, 10);
    if (!Number.isFinite(days) || days <= 0) {
      announce(t("extendInvalid"), "error");
      return;
    }
    durationValue = days;
    expiry = computeExpiry(startDate, days);
  }

  const paymentStatus = isTrial ? "paid" : elements.paymentStatusInput.value || "paid";
  
  // التحقق من السعر الإجباري (باستثناء الحسابات التجريبية والتعويض)
  if (!isTrial && paymentStatus !== "compensation") {
    const price = Number.parseFloat(elements.priceInput.value);
    if (!price || price <= 0) {
      announce(t("priceRequired"), "error");
      return;
    }
  }
  const paymentDueDays = paymentStatus === "pending" ? Number.parseInt(elements.paymentDueDaysInput.value, 10) : null;
  let paymentDue = "";
  if (paymentStatus === "pending" && Number.isFinite(paymentDueDays) && paymentDueDays >= 0) {
    const dueDate = todayAtMidnight();
    dueDate.setDate(dueDate.getDate() + paymentDueDays);
    paymentDue = toISODateString(dueDate);
  }
  const compensationAmount = null;

  const payload = {
    name,
    email: elements.emailInput.value.trim(),
    service: elements.serviceInput.value.trim(),
    serviceEmail: elements.serviceEmailInput ? elements.serviceEmailInput.value.trim() : "",
    status: state.editingId ? state.editingStatus : "active",
    isTrial,
    paymentMethod: isTrial ? "" : elements.paymentMethodInput.value.trim(),
    price: isTrial ? 0 : Number.parseFloat(elements.priceInput.value) || 0,
    paymentStatus,
    paymentDue,
    paymentDueDays: paymentStatus === "pending" && Number.isFinite(paymentDueDays) ? paymentDueDays : null,
    compensationAmount,
    startDate: toISODateString(startDate),
    durationDays: isTrial ? null : durationValue,
    trialDurationDays: isTrial ? durationValue : null,
    expiry,
    url: elements.urlInput ? elements.urlInput.value.trim() : "",
    notes: elements.notesInput.value.trim()
  };

  try {
    showLoading();
    if (state.editingId) {
      await httpPut(`/api/clients/${state.editingId}`, payload);
      announce(t("toastUpdated"), "success");
    } else {
      await httpPost("/api/clients", payload);
      announce(t("toastSaved"), "success");
    }
    exitEditMode();
    await refreshClients();
  } catch (error) {
    console.error(error);
    announce(t("toastSaveError"), "error");
  } finally {
    hideLoading();
  }
}
function handleAccountTypeClick(event) {
  const button = event.target.closest(".type-btn");
  if (!button) return;
  const type = button.dataset.type;
  if (!type || type === state.accountType) return;
  state.accountType = type;
  updateAccountTypeUI();
  syncExpiryFromDuration();
}

function updateAccountTypeUI() {
  elements.accountTypeInput.value = state.accountType;
  elements.typeButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.type === state.accountType);
  });

  const isTrial = state.accountType === "trial";
  
  // إظهار حقل إيميل الخدمة دائماً في كلا النوعين (حساب عادي وتجريبي)
  if (elements.rows.serviceEmail) {
    elements.rows.serviceEmail.classList.remove("hidden");
  }
  
  toggleRow(elements.rows.paymentMethod, !isTrial);
  toggleRow(elements.rows.price, !isTrial);
  toggleRow(elements.rows.paymentStatus, !isTrial);
  toggleRow(elements.rows.paymentDue, !isTrial);
  toggleRow(elements.rows.duration, !isTrial);
  toggleRow(elements.rows.trialDuration, isTrial);

  // تحديث required للحقول بناءً على نوع الحساب
  if (elements.paymentMethodInput) {
    elements.paymentMethodInput.required = !isTrial;
  }
  if (elements.priceInput) {
    const paymentStatus = elements.paymentStatusInput ? elements.paymentStatusInput.value : "paid";
    const compensation = paymentStatus === "compensation";
    elements.priceInput.required = !isTrial && !compensation;
  }
  if (elements.serviceInput) {
    elements.serviceInput.required = true;
  }
  if (elements.durationInput) {
    elements.durationInput.required = !isTrial;
  }
  if (elements.trialDurationInput) {
    elements.trialDurationInput.required = isTrial;
  }

  if (isTrial) {
    elements.paymentStatusInput.value = "paid";
    elements.paymentMethodInput.value = "";
    elements.priceInput.value = "";
    elements.paymentDueDaysInput.value = "";
    elements.paymentDueInput.value = "";
    if (!elements.trialDurationInput.value) {
      elements.trialDurationInput.value = 24;
    }
  } else if (!elements.durationInput.value) {
    elements.durationInput.value = 30;
  }
}

function toggleRow(row, shouldShow) {
  if (!row) return;
  row.classList.toggle("hidden", !shouldShow);
}

function handlePaymentStatusChange() {
  const paymentStatus = elements.paymentStatusInput.value;
  const pending = paymentStatus === "pending";
  const compensation = paymentStatus === "compensation";
  
  // إظهار/إخفاء حقل مدة الدفع
  elements.paymentDueDaysInput.disabled = !pending;
  toggleRow(elements.rows.paymentDue, pending);
  
  // تحديث required للسعر: غير إجباري في حالة التعويض
  if (elements.priceInput) {
    const isTrial = state.accountType === "trial";
    elements.priceInput.required = !isTrial && !compensation;
  }
  
  if (!pending) {
    elements.paymentDueDaysInput.value = "";
    elements.paymentDueInput.value = "";
  } else if (!elements.paymentDueDaysInput.value) {
    elements.paymentDueDaysInput.value = "7";
    handlePaymentDueDaysChange();
  } else {
    handlePaymentDueDaysChange();
  }
}

function handlePaymentDueDaysChange() {
  const pending = elements.paymentStatusInput.value === "pending";
  if (!pending) return;
  const days = Number.parseInt(elements.paymentDueDaysInput.value, 10);
  if (!Number.isFinite(days) || days < 0) {
    elements.paymentDueInput.value = "";
    return;
  }
  const due = todayAtMidnight();
  due.setDate(due.getDate() + days);
  elements.paymentDueInput.value = toISODateString(due);
}

function handleSearch(event) {
  state.searchQuery = event.target.value.trim().toLowerCase();
  state.currentPage = 1; // إعادة تعيين الصفحة عند البحث
  if (searchDebounce) clearTimeout(searchDebounce);
  searchDebounce = setTimeout(() => {
    renderClientTable();
  }, 80);
}

function handleFilterClick(event, type) {
  const button = event.target.closest(`button[data-filter-type="${type}"]`);
  if (!button) return;
  const value = button.dataset.filter;
  if (type === "status") {
    if (state.statusFilter === value) return;
    state.statusFilter = value;
    updateFilterButtons("status", value);
  } else if (type === "service") {
    if (state.serviceFilter === value) return;
    state.serviceFilter = value;
    updateFilterButtons("service", value);
  }
  state.currentPage = 1; // إعادة تعيين الصفحة عند تغيير الفلاتر
  renderClientTable();
}

function updateFilterButtons(type, activeValue) {
  const container = type === "status" ? elements.statusFilters : elements.serviceFilters;
  if (!container) return;
  container.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.filter === activeValue);
  });
}

function renderServiceFilters() {
  const container = elements.serviceFilters;
  if (!container) return;
  const counts = state.clients.reduce((acc, client) => {
    const key = client.service?.trim() || "__unknown__";
    acc[key] = (acc[key] || 0) + 1;
    return acc;
  }, {});

  const services = Object.entries(counts)
    .map(([service, count]) => ({
      service,
      label: service === "__unknown__" ? t("serviceUnknown") : service,
      count
    }))
    .sort((a, b) => b.count - a.count || a.label.localeCompare(b.label));

  container.innerHTML = "";
  container.dataset.label = t("serviceFilterLabel");
  container.appendChild(
    createFilterButton("service", "all", `${t("serviceFilterAll")} (${state.clients.length})`, state.serviceFilter === "all")
  );

  services.forEach(({ service, label, count }) => {
    const value = service === "__unknown__" ? "__unknown__" : service;
    container.appendChild(
      createFilterButton("service", value, `${label} (${count})`, state.serviceFilter === value)
    );
  });
}

function createFilterButton(type, value, label, active) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = `filter-btn${active ? " active" : ""}`;
  button.dataset.filterType = type;
  button.dataset.filter = value;
  button.textContent = label;
  return button;
}
function renderClientTable() {
  const tbody = elements.clientTable;
  if (!tbody) return;
  tbody.innerHTML = "";

  const filtered = state.clients.filter(
    (client) => matchesSearch(client) && matchesStatus(client) && matchesService(client)
  );

  // إعادة تعيين الصفحة إذا كانت غير صحيحة بعد التصفية
  const totalPages = Math.ceil(filtered.length / state.itemsPerPage) || 1;
  if (state.currentPage > totalPages && totalPages > 0) {
    state.currentPage = totalPages;
  } else if (state.currentPage < 1) {
    state.currentPage = 1;
  }

  if (!filtered.length) {
    const row = document.createElement("tr");
    row.className = "empty-row";
    const cell = document.createElement("td");
    cell.colSpan = 12;
    cell.textContent = t("emptyState");
    row.appendChild(cell);
    tbody.appendChild(row);
    renderPagination(0);
    return;
  }

  // Pagination logic

  const startIndex = (state.currentPage - 1) * state.itemsPerPage;
  const endIndex = startIndex + state.itemsPerPage;
  const paginatedClients = filtered.slice(startIndex, endIndex);

  paginatedClients.forEach((client) => {
    tbody.appendChild(createClientRow(client));
  });

  renderPagination(totalPages, filtered.length);
  
  // إعادة تفعيل resizable columns بعد تحديث الجدول
  setTimeout(() => makeColumnsResizable(), 100);
}

function renderPagination(totalPages, totalItems = 0) {
  let paginationContainer = document.getElementById('pagination-container');

  if (!paginationContainer) {
    // إنشاء الحاوية إذا لم تكن موجودة
    const tableWrapper = document.querySelector('.table-wrapper');
    if (!tableWrapper) return;

    paginationContainer = document.createElement('div');
    paginationContainer.id = 'pagination-container';
    paginationContainer.className = 'pagination-container';
    tableWrapper.parentNode.insertBefore(paginationContainer, tableWrapper.nextSibling);
  }

  if (totalPages <= 1) {
    paginationContainer.innerHTML = '';
    paginationContainer.style.display = 'none';
    return;
  }

  // إظهار الـ container عندما يكون هناك أكثر من صفحة
  paginationContainer.style.display = 'flex';

  let html = '<div class="pagination">';
  const startItem = ((state.currentPage - 1) * state.itemsPerPage) + 1;
  const endItem = Math.min(state.currentPage * state.itemsPerPage, totalItems);
  html += `<div class="pagination-info">${t("paginationInfo", { start: startItem, end: endItem, total: totalItems })}</div>`;
  html += '<div class="pagination-buttons">';

  // زر السابق
  html += `<button class="pagination-btn" ${state.currentPage === 1 ? 'disabled' : ''} onclick="changePage(${state.currentPage - 1})">${t("paginationPrev")}</button>`;

  // أزرار الصفحات
  for (let i = 1; i <= totalPages; i++) {
    if (i === 1 || i === totalPages || (i >= state.currentPage - 1 && i <= state.currentPage + 1)) {
      html += `<button class="pagination-btn ${i === state.currentPage ? 'active' : ''}" onclick="changePage(${i})">${i}</button>`;
    } else if (i === state.currentPage - 2 || i === state.currentPage + 2) {
      html += '<span class="pagination-dots">...</span>';
    }
  }

  // زر التالي
  html += `<button class="pagination-btn" ${state.currentPage === totalPages ? 'disabled' : ''} onclick="changePage(${state.currentPage + 1})">${t("paginationNext")}</button>`;

  html += '</div></div>';
  paginationContainer.innerHTML = html;
}

function changePage(page) {
  state.currentPage = page;
  renderClientTable();
  // التمرير لأعلى الجدول
  document.querySelector('.table-wrapper')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// Export للوصول من HTML
if (typeof window !== 'undefined') {
  window.changePage = changePage;
}

function createClientRow(client) {
  const row = document.createElement("tr");
  if (state.editingId === client.id) row.classList.add("active-row");
  row.dataset.id = client.id;

  // العميل (1) - مع معالجة الإيميل بشكل احترافي
  const clientCell = document.createElement("td");
  clientCell.className = "client-name-cell";
  const nameStrong = document.createElement("strong");
  nameStrong.textContent = client.name || "—";
  clientCell.appendChild(nameStrong);
  if (client.email && client.email.trim() !== "") {
    const emailSpan = document.createElement("span");
    emailSpan.className = "muted email-copyable";
    const emailText = client.email.trim();
    emailSpan.textContent = emailText;
    // إضافة tooltip للإيميل الطويل
    emailSpan.setAttribute("data-full-email", emailText);
    emailSpan.setAttribute("title", emailText + " - انقر للنسخ");
    
    // إضافة event listener للنسخ
    emailSpan.addEventListener("click", (e) => {
      e.stopPropagation();
      copyToClipboard(emailText);
      showEmailCopyFeedback(emailSpan);
    });
    
    clientCell.appendChild(emailSpan);
  }
  row.appendChild(clientCell);

  // الخدمة (2) - مع معالجة الإيميل بشكل احترافي
  const serviceCell = document.createElement("td");
  if (!client.service || client.service.trim() === "") {
    serviceCell.textContent = t("serviceUnknown");
  } else {
    serviceCell.className = "service-cell";
    const serviceStrong = document.createElement("strong");
    serviceStrong.textContent = client.service;
    serviceCell.appendChild(serviceStrong);
    if (client.serviceEmail && client.serviceEmail.trim() !== "") {
      const serviceEmailSpan = document.createElement("span");
      serviceEmailSpan.className = "muted email-copyable";
      const serviceEmailText = client.serviceEmail.trim();
      serviceEmailSpan.textContent = serviceEmailText;
      // إضافة tooltip للإيميل الطويل
      serviceEmailSpan.setAttribute("data-full-email", serviceEmailText);
      serviceEmailSpan.setAttribute("title", serviceEmailText + " - انقر للنسخ");
      
      // إضافة event listener للنسخ
      serviceEmailSpan.addEventListener("click", (e) => {
        e.stopPropagation();
        copyToClipboard(serviceEmailText);
        showEmailCopyFeedback(serviceEmailSpan);
      });
      
      serviceCell.appendChild(serviceEmailSpan);
    }
  }
  row.appendChild(serviceCell);

  // السعر (3)
  const priceCell = document.createElement("td");
  priceCell.className = "price-cell";
  if (client.price && client.price > 0) {
    priceCell.textContent = `${client.price.toFixed(2)} DT`;
  } else {
    priceCell.textContent = "—";
  }
  row.appendChild(priceCell);

  // الحالة (4)
  row.appendChild(buildStatusCell(client));
  
  // النوع (5)
  row.appendChild(buildTypeCell(client));
  
  // الدفع (6)
  row.appendChild(buildPaymentCell(client));
  
  // البداية (7)
  row.appendChild(buildDateCell(client.startDate));
  
  // النهاية (8)
  row.appendChild(buildExpiryCell(client));
  
  // المدة (9)
  row.appendChild(buildDurationCell(client));
  
  // رابط (10)
  row.appendChild(buildUrlCell(client));
  
  // ملاحظات (11)
  row.appendChild(buildNotesCell(client));
  
  // خيارات (12)
  row.appendChild(buildActionsCell(client));

  return row;
}

function buildClientCell(client) {
  const cell = document.createElement("td");
  cell.className = "client-name-cell";
  
  // اسم العميل فقط
  const nameStrong = document.createElement("strong");
  nameStrong.textContent = client.name || "—";
  cell.appendChild(nameStrong);
  
  // إيميل العميل فقط (إذا كان موجوداً)
  if (client.email && client.email.trim() !== "") {
    const emailSpan = document.createElement("span");
    emailSpan.className = "muted";
    emailSpan.textContent = client.email;
    cell.appendChild(emailSpan);
  }
  
  return cell;
}

function buildServiceCell(client) {
  const cell = document.createElement("td");
  
  // إذا لم تكن هناك خدمة
  if (!client.service || client.service.trim() === "") {
    cell.textContent = t("serviceUnknown");
    return cell;
  }
  
  cell.className = "service-cell";
  
  // اسم الخدمة فقط
  const serviceStrong = document.createElement("strong");
  serviceStrong.textContent = client.service || "—";
  cell.appendChild(serviceStrong);
  
  // إيميل الخدمة فقط (إذا كان موجوداً)
  if (client.serviceEmail && client.serviceEmail.trim() !== "") {
    const serviceEmailSpan = document.createElement("span");
    serviceEmailSpan.className = "muted";
    serviceEmailSpan.textContent = client.serviceEmail;
    cell.appendChild(serviceEmailSpan);
  }
  
  return cell;
}

function buildPriceCell(client) {
  const cell = document.createElement("td");
  cell.className = "price-cell";
  if (client.price && client.price > 0) {
    cell.textContent = `${client.price.toFixed(2)} DT`;
  } else {
    cell.textContent = "—";
  }
  return cell;
}

function buildStatusCell(client) {
  const cell = document.createElement("td");
  const meta = getExpiryMeta(client);
  
  // الأولوية: إذا كان status = "expired" - عرض "منتهي" فقط
  if (client.status === "expired") {
    cell.appendChild(createBadge(t("expired"), "badge status-expired"));
  }
  // إذا كان منسي (forgotten) - عرض "منسي" فقط (الأولوية على نشط)
  else if (meta.state === "forgotten") {
    cell.appendChild(createBadge(t("forgottenBadge"), "badge status-forgotten"));
  }
  // إذا كان منتهي حسب التاريخ - عرض "منتهي"
  else if (meta.state === "expired") {
    cell.appendChild(createBadge(t("expired"), "badge status-expired"));
  }
  // إذا كان تعويض - عرض "تعويض" في الحالة
  else if (client.paymentStatus === "compensation") {
    cell.appendChild(createBadge(t("paymentStatusCompensation"), "badge status-compensation"));
  }
  // إذا كان غير نشط - عرض "غير نشط"
  else if (client.status === "inactive") {
    cell.appendChild(createBadge(t("inactiveAccounts"), "badge status-inactive"));
  }
  // إذا كان مفقود تاريخ انتهاء - عرض "بدون تاريخ"
  else if (meta.state === "missing") {
    cell.appendChild(createBadge(t("noExpiry"), "badge status-expired"));
  }
  // غير ذلك - عرض "نشط" فقط
  else {
    cell.appendChild(createBadge(t("activeAccounts"), "badge status-active"));
  }
  
  return cell;
}

function buildTypeCell(client) {
  const cell = document.createElement("td");
  if (client.isTrial) {
    cell.appendChild(createBadge(t("trialFreeBadge"), "badge type-trial-free"));
  } else {
    cell.appendChild(createBadge(t("subscriptionBadge"), "badge type-subscription"));
  }
  return cell;
}

function buildPaymentCell(client) {
  const cell = document.createElement("td");
  // إذا كان تجريبي: مجاني (أزرق)
  if (client.isTrial) {
    cell.appendChild(createBadge(t("paymentFreeBadge"), "badge payment-free"));
  } else if (client.paymentStatus === "compensation") {
    // تعويض: برتقالي/أصفر (بدون المبلغ)
    cell.appendChild(createBadge(t("paymentStatusCompensation"), "badge payment-compensation"));
  } else if (client.paymentStatus === "pending") {
    // غير مدفوع: أحمر
    cell.appendChild(createBadge(t("paymentPendingBadge"), "badge payment-pending-red"));
  } else {
    // مدفوع: أخضر
    cell.appendChild(createBadge(t("paymentPaidBadge"), "badge payment-paid-green"));
  }

  return cell;
}

function buildDateCell(value) {
  const cell = document.createElement("td");
  cell.textContent = value ? formatDate(value) : t("noExpiry");
  return cell;
}

function buildExpiryCell(client) {
  const cell = document.createElement("td");
  if (!client.expiry) {
    cell.textContent = t("noExpiry");
    return cell;
  }
  cell.textContent = formatDate(client.expiry);
  return cell;
}

function buildDurationCell(client) {
  const cell = document.createElement("td");
  if (client.isTrial && Number.isFinite(client.trialDurationDays)) {
    // تحويل الأيام إلى ساعات للعرض
    const hours = Math.round(client.trialDurationDays * 24);
    cell.textContent = t("trialDaysText", { hours });
  } else if (Number.isFinite(client.durationDays)) {
    cell.textContent = t("durationDaysText", { days: client.durationDays });
  } else {
    cell.textContent = "—";
  }

  // إضافة معلومات "متبقي" للدفع المعلق
  if (client.paymentStatus === "pending" && client.paymentDue) {
    const meta = paymentDueMeta(client.paymentDue);
    if (meta.overdue) {
      cell.appendChild(document.createElement("br"));
      cell.appendChild(createBadge(t("paymentDueBadge", { days: meta.daysLate ?? 0 }), "badge alert-badge"));
    } else if (typeof meta.daysLeft === "number") {
      cell.appendChild(document.createElement("br"));
      cell.appendChild(createBadge(t("paymentDueSoonBadge", { days: meta.daysLeft }), "badge status-active"));
    }
  }

  return cell;
}

function buildUrlCell(client) {
  const cell = document.createElement("td");
  cell.className = "url-cell";
  
  const url = client.url && String(client.url).trim() !== "" ? String(client.url).trim() : null;
  
  if (url) {
    // إضافة https:// إذا لم يكن موجوداً
    let fullUrl = url;
    if (!url.startsWith("http://") && !url.startsWith("https://")) {
      fullUrl = "https://" + url;
    }
    
    const urlLink = document.createElement("span");
    urlLink.className = "url-link";
    urlLink.textContent = t("urlLinkText");
    urlLink.setAttribute("title", t("urlClickToCopy"));
    urlLink.setAttribute("data-url", fullUrl);
    
    // إنشاء عنصر لعرض رسالة COPY
    const copyFeedback = document.createElement("span");
    copyFeedback.className = "url-copy-feedback";
    copyFeedback.textContent = "COPY";
    copyFeedback.style.display = "none";
    
    let clickCount = 0;
    let clickTimer = null;
    
    urlLink.addEventListener("click", (e) => {
      e.stopPropagation();
      clickCount++;
      
      if (clickTimer) {
        clearTimeout(clickTimer);
      }
      
      if (clickCount === 1) {
        // النقر الأول - انتظر للنقر الثاني
        clickTimer = setTimeout(() => {
          // نسخ الرابط بعد 300ms إذا لم يكن هناك نقر ثاني
          copyToClipboard(fullUrl);
          showCopyFeedback(urlLink, copyFeedback);
          clickCount = 0;
          clickTimer = null;
        }, 300);
      } else if (clickCount === 2) {
        // النقر الثاني - فتح الرابط مباشرة
        clearTimeout(clickTimer);
        window.open(fullUrl, "_blank");
        clickCount = 0;
        clickTimer = null;
      }
    });
    
    cell.appendChild(urlLink);
    cell.appendChild(copyFeedback);
    
  } else {
    cell.textContent = "—";
  }
  
  return cell;
}

function showCopyFeedback(urlLink, copyFeedback) {
  // إخفاء الرابط وإظهار رسالة COPY
  urlLink.style.display = "none";
  copyFeedback.style.display = "inline-block";
  
  // إعادة إظهار الرابط وإخفاء رسالة COPY بعد 1.5 ثانية
  setTimeout(() => {
    copyFeedback.style.display = "none";
    urlLink.style.display = "inline-block";
  }, 1500);
}

function showEmailCopyFeedback(emailSpan) {
  // حفظ النص الأصلي
  const originalText = emailSpan.textContent;
  const originalClass = emailSpan.className;
  
  // تغيير النص إلى "COPY" وإضافة class للتمييز
  emailSpan.textContent = "COPY";
  emailSpan.className = originalClass + " email-copied";
  
  // إعادة النص الأصلي بعد 1.5 ثانية
  setTimeout(() => {
    emailSpan.textContent = originalText;
    emailSpan.className = originalClass;
  }, 1500);
}

function copyToClipboard(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).catch(() => {
      // Fallback method
      fallbackCopyToClipboard(text);
    });
  } else {
    fallbackCopyToClipboard(text);
  }
}

function fallbackCopyToClipboard(text) {
  const textArea = document.createElement("textarea");
  textArea.value = text;
  textArea.style.position = "fixed";
  textArea.style.left = "-999999px";
  textArea.style.top = "-999999px";
  document.body.appendChild(textArea);
  textArea.focus();
  textArea.select();
  try {
    document.execCommand("copy");
  } catch (err) {
    console.error("Failed to copy:", err);
  }
  document.body.removeChild(textArea);
}

function buildNotesCell(client) {
  const cell = document.createElement("td");
  const notes = client.notes && String(client.notes).trim() !== "" ? String(client.notes).trim() : null;
  cell.className = "notes-cell";

  if (notes) {
    cell.textContent = notes;
    cell.setAttribute("title", notes);
  } else {
    cell.textContent = "—";
    cell.removeAttribute("title");
  }

  return cell;
}
function buildActionsCell(client) {
  const cell = document.createElement("td");
  const wrap = document.createElement("div");
  wrap.className = "actions-wrapper";
  wrap.style.display = "flex";
  wrap.style.flexDirection = "column";
  wrap.style.gap = "0.4rem";
  wrap.style.justifyContent = "center";
  wrap.style.alignItems = "center";

  // زر حذف
  const deleteBtn = document.createElement("button");
  deleteBtn.type = "button";
  deleteBtn.className = "action-btn-inline danger";
  deleteBtn.dataset.action = "delete";
  deleteBtn.dataset.id = client.id;
  deleteBtn.textContent = t("btnDelete");
  deleteBtn.title = t("btnDelete");
  deleteBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    deleteClient(client);
  });

  // زر تعديل
  const editBtn = document.createElement("button");
  editBtn.type = "button";
  editBtn.className = "action-btn-inline";
  editBtn.dataset.action = "edit";
  editBtn.dataset.id = client.id;
  editBtn.textContent = t("btnEdit");
  editBtn.title = t("btnEdit");
  editBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    populateFormForEdit(client);
  });

  // زر تعطيل/تفعيل (فقط للحسابات النشطة أو المعطلة)
  if (client.status !== "expired") {
    const toggleBtn = document.createElement("button");
    toggleBtn.type = "button";
    toggleBtn.className = "action-btn-inline";
    toggleBtn.dataset.action = "toggle-status";
    toggleBtn.dataset.id = client.id;
    toggleBtn.textContent = t(client.status === "inactive" ? "btnToggleActive" : "btnToggleInactive");
    toggleBtn.title = t(client.status === "inactive" ? "btnToggleActive" : "btnToggleInactive");
    toggleBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleStatus(client);
    });
    wrap.appendChild(toggleBtn);
  }

  // زر إنهاء/تجديد (يظهر "إنهاء" للحسابات النشطة، و"تجديد" للحسابات المنتهية)
  const endReactivateBtn = document.createElement("button");
  endReactivateBtn.type = "button";
  endReactivateBtn.className = "action-btn-inline";
  endReactivateBtn.dataset.action = client.status === "expired" ? "reactivate" : "end";
  endReactivateBtn.dataset.id = client.id;
  
  if (client.status === "expired") {
    // زر تجديد للحسابات المنتهية
    endReactivateBtn.textContent = t("btnReactivate");
    endReactivateBtn.title = t("btnReactivate");
    endReactivateBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      e.preventDefault();
      reactivateClient(client);
    });
  } else {
    // زر إنهاء للحسابات غير المنتهية
    endReactivateBtn.textContent = t("btnEnd");
    endReactivateBtn.title = t("btnEnd");
    endReactivateBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      e.preventDefault();
      endClient(client);
    });
  }
  
  wrap.appendChild(endReactivateBtn);

  wrap.appendChild(deleteBtn);
  wrap.appendChild(editBtn);
  cell.appendChild(wrap);
  return cell;
}

function createActionButton(label, action, id, danger = false) {
  const button = document.createElement("button");
  button.type = "button";
  button.dataset.action = action;
  button.dataset.id = id;
  if (danger) button.classList.add("danger");
  button.textContent = label;
  return button;
}
function handleTableActions(event) {
  // التحقق من أن الحدث حدث على زر أو عنصر قابل للنقر
  if (!event.target) return;

  // التعامل مع الأزرار
  const button = event.target.closest("button[data-action]");
  if (!button) return;

  const client = state.clients.find((c) => c.id === button.dataset.id);
  if (!client) return;

  switch (button.dataset.action) {
    case "toggle-status":
      toggleStatus(client);
      break;
    case "edit":
      populateFormForEdit(client);
      break;
    case "end":
      endClient(client);
      break;
    case "reactivate":
      reactivateClient(client);
      break;
    case "delete":
      deleteClient(client);
      break;
  }
}


function populateFormForEdit(client) {
  state.editingId = client.id;
  state.editingStatus = client.status || "active";
  state.accountType = client.isTrial ? "trial" : "subscription";
  updateAccountTypeUI();

  elements.editingId.value = client.id;
  elements.statusValue.value = client.status || "active";
  elements.nameInput.value = client.name || "";
  elements.emailInput.value = client.email || "";
  elements.serviceInput.value = client.service || "";
  if (elements.serviceEmailInput) {
    elements.serviceEmailInput.value = client.serviceEmail || "";
  }
  elements.paymentMethodInput.value = client.paymentMethod || "";
  elements.priceInput.value = client.price ? client.price.toString() : "";
  elements.paymentStatusInput.value = client.paymentStatus === "pending" ? "pending" 
    : client.paymentStatus === "compensation" ? "compensation" 
    : "paid";
  
  handlePaymentStatusChange();
  elements.paymentDueDaysInput.value = client.paymentDueDays != null ? String(client.paymentDueDays) : "";
  elements.paymentDueInput.value = client.paymentDue || "";
  elements.startInput.value = client.startDate || "";
  elements.durationInput.value = client.durationDays != null ? String(client.durationDays) : "";
  // تحويل الأيام إلى ساعات للعرض في الحقل
  if (client.isTrial && client.trialDurationDays != null) {
    elements.trialDurationInput.value = String(Math.round(client.trialDurationDays * 24));
  } else {
    elements.trialDurationInput.value = client.isTrial ? "24" : "";
  }
  elements.expiryInput.value = client.expiry || "";
  if (elements.urlInput) {
    elements.urlInput.value = client.url || "";
  }
  elements.notesInput.value = client.notes || "";

  handlePaymentStatusChange();
  syncExpiryFromDuration();
  
  // تطبيق auto-resize على الملاحظات
  if (elements.notesInput && elements.notesInput.value) {
    setTimeout(() => {
      autoResizeTextarea({ target: elements.notesInput });
    }, 10);
  }

  elements.form.querySelector(".primary-btn").textContent = t("updateAccount");
  elements.cancelEdit.classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function exitEditMode() {
  state.editingId = "";
  state.editingStatus = "active";
  elements.editingId.value = "";
  elements.form.reset();
  resetFormDefaults();
  elements.form.querySelector(".primary-btn").textContent = t("saveAccount");
  elements.cancelEdit.classList.add("hidden");
}
function matchesSearch(client) {
  if (!state.searchQuery) return true;
  const query = state.searchQuery.toLowerCase().trim();
  
  // البحث في الحقول النصية
  const textFields = [
    client.name,
    client.email,
    client.service,
    client.serviceEmail,
    client.paymentMethod,
    client.url,
    client.notes,
    client.startDate,
    client.expiry,
    formatDate(client.startDate),
    formatDate(client.expiry),
    formatDate(client.createdAt)
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();
  
  if (textFields.includes(query)) return true;
  
  // البحث في السعر - دعم البحث بالأرقام
  if (client.price != null && client.price > 0) {
    const priceStr = client.price.toString();
    const priceFixed = client.price.toFixed(2);
    const priceInt = Math.floor(client.price).toString();
    
    // البحث عن الرقم الكامل أو الجزء الصحيح
    if (priceStr.includes(query) || 
        priceFixed.includes(query) || 
        priceInt.includes(query)) {
      return true;
    }
    
    // البحث عن الرقم بدون فواصل (مثل "10" بدلاً من "10.00")
    const queryNum = parseFloat(query);
    if (!isNaN(queryNum) && Math.abs(client.price - queryNum) < 0.01) {
      return true;
    }
  }
  
  return false;
}

function matchesStatus(client) {
  const filter = state.statusFilter;
  if (filter === "all") return true;
  if (filter === "active") return client.status === "active";
  if (filter === "inactive") return client.status === "inactive";
  if (filter === "trial") return client.isTrial === true;
  
  const meta = getExpiryMeta(client);
  if (filter === "expired") return meta.state === "expired" || meta.state === "forgotten";
  if (filter === "forgotten") return meta.state === "forgotten";
  
  // فلترة حسب حالة الدفع (تجاهل الحسابات التجريبية)
  if (filter === "paid") {
    // الحسابات المدفوعة: paymentStatus === "paid" أو غير موجود (القيمة الافتراضية)
    if (client.isTrial) return false;
    return client.paymentStatus === "paid" || !client.paymentStatus || client.paymentStatus === undefined;
  }
  if (filter === "unpaid") {
    // الحسابات غير المدفوعة: paymentStatus === "pending"
    if (client.isTrial) return false;
    return client.paymentStatus === "pending";
  }
  if (filter === "compensation") {
    // الحسابات المعوضة: paymentStatus === "compensation"
    if (client.isTrial) return false;
    return client.paymentStatus === "compensation";
  }
  
  return true;
}

function matchesService(client) {
  if (state.serviceFilter === "all") return true;
  const key = client.service?.trim() || "__unknown__";
  return state.serviceFilter === key || (state.serviceFilter === "__unknown__" && !client.service);
}

function updateStats() {
  const total = state.clients.length;
  const active = state.clients.filter((c) => c.status === "active").length;
  const inactive = total - active;
  const trials = state.clients.filter((c) => c.isTrial).length;
  const forgotten = state.clients.filter((c) => getExpiryMeta(c).state === "forgotten").length;
  const pending = state.clients.filter((c) => c.paymentStatus === "pending").length;

  elements.totalCount.textContent = total.toString();
  elements.activeCount.textContent = active.toString();
  elements.inactiveCount.textContent = inactive.toString();
  elements.trialCount.textContent = trials.toString();
  elements.forgottenCount.textContent = forgotten.toString();
  elements.pendingCount.textContent = pending.toString();
  
  // تحديث الإحصائيات المالية
  updateFinancialStats();
}

function handlePeriodHeaderFilter(event) {
  const button = event.target.closest(".period-btn-header");
  if (!button) return;
  
  const period = button.dataset.period;
  state.periodFilter = period;
  
  // تحديث حالة الأزرار
  elements.periodButtonsHeader?.forEach((btn) => {
    btn.classList.toggle("active", btn === button);
  });
  
  // إظهار/إخفاء قوائم الاختيار
  if (period === "year") {
    elements.yearSelect.style.display = "inline-block";
    elements.monthSelect.style.display = "none";
    populateYearSelect();
  } else if (period === "month") {
    elements.yearSelect.style.display = "inline-block";
    elements.monthSelect.style.display = "inline-block";
    populateYearSelect();
  } else {
    elements.yearSelect.style.display = "none";
    elements.monthSelect.style.display = "none";
    state.selectedYear = null;
    state.selectedMonth = null;
  }
  
  // تحديث الإحصائيات المالية
  updateFinancialStats();
}

function handleYearMonthChange() {
  if (state.periodFilter === "year") {
    state.selectedYear = elements.yearSelect?.value || null;
    state.selectedMonth = null;
  } else if (state.periodFilter === "month") {
    state.selectedYear = elements.yearSelect?.value || null;
    state.selectedMonth = elements.monthSelect?.value || null;
  }
  updateFinancialStats();
}

function populateYearSelect() {
  if (!elements.yearSelect) return;
  
  const years = new Set();
  state.clients.forEach((client) => {
    if (client.createdAt) {
      const year = new Date(client.createdAt).getFullYear();
      years.add(year);
    }
  });
  
  const sortedYears = Array.from(years).sort((a, b) => b - a);
  const currentYear = new Date().getFullYear();
  if (!years.has(currentYear)) sortedYears.unshift(currentYear);
  
  // حفظ القيمة المختارة
  const selectedValue = elements.yearSelect.value;
  
  // تحديث القائمة
  elements.yearSelect.innerHTML = "";
  const placeholder = document.createElement("option");
  placeholder.value = "";
  placeholder.textContent = t("selectYear");
  elements.yearSelect.appendChild(placeholder);
  sortedYears.forEach((year) => {
    const option = document.createElement("option");
    option.value = year.toString();
    option.textContent = year.toString();
    elements.yearSelect.appendChild(option);
  });
  
  // استعادة القيمة المختارة
  if (selectedValue && Array.from(elements.yearSelect.options).some(opt => opt.value === selectedValue)) {
    elements.yearSelect.value = selectedValue;
  }
}

function updateFinancialStats() {
  const selectedPeriod = state.periodFilter || "all";
  const now = new Date();
  let startDate = null;
  let endDate = null;
  let periodLabel = "";
  
  if (selectedPeriod === "year" && state.selectedYear) {
    const year = parseInt(state.selectedYear);
    startDate = new Date(year, 0, 1);
    endDate = new Date(year, 11, 31, 23, 59, 59);
    periodLabel = `${year}`;
  } else if (selectedPeriod === "month" && state.selectedYear && state.selectedMonth) {
    const year = parseInt(state.selectedYear);
    const month = parseInt(state.selectedMonth) - 1; // 0-based
    startDate = new Date(year, month, 1);
    endDate = new Date(year, month + 1, 0, 23, 59, 59);
    let monthLabel;
    try {
      const locale = state.language === "fr" ? "fr-FR" : state.language === "en" ? "en-US" : "ar";
      monthLabel = new Intl.DateTimeFormat(locale, { month: "long" }).format(new Date(year, month, 1));
    } catch {
      const optionKey = `monthOption${month + 1}`;
      const optionText = translate(state.language, optionKey);
      monthLabel = optionText.includes("-") ? optionText.split("-").pop().trim() : optionText;
    }
    periodLabel = `${monthLabel} ${year}`;
  } else if (selectedPeriod === "all") {
    periodLabel = t("periodAll");
  } else {
    periodLabel = "";
  }
  
  // فلترة الحسابات حسب المدة المحددة (استخدام startDate كبديل إذا لم يكن createdAt موجود)
  const filteredClients = state.clients.filter((client) => {
    if (selectedPeriod === "all") return true;
    if (!startDate || !endDate) return false;
    
    // استخدام startDate كبديل إذا لم يكن createdAt موجود
    const clientDateStr = client.createdAt || client.startDate;
    if (!clientDateStr) return false;
    
    const clientDate = new Date(clientDateStr);
    return clientDate >= startDate && clientDate <= endDate;
  });
  
  // حساب غير مدفوعين: الحسابات غير المدفوعة + المنسية (غير تجريبية فقط)
  const unpaidClients = filteredClients.filter((c) => {
    if (c.isTrial) return false;
    const price = parseFloat(c.price) || 0;
    if (price <= 0) return false;
    const paymentStatus = c.paymentStatus || "paid"; // القيمة الافتراضية مدفوع
    return paymentStatus === "pending" || getExpiryMeta(c).state === "forgotten";
  });
  const totalDebt = unpaidClients.reduce((sum, c) => sum + (parseFloat(c.price) || 0), 0);
  
  // حساب الأرباح: الحسابات المدفوعة (غير تجريبية فقط)
  const paidClients = filteredClients.filter((c) => {
    if (c.isTrial) return false;
    const price = parseFloat(c.price) || 0;
    if (price <= 0) return false;
    const paymentStatus = c.paymentStatus || "paid"; // القيمة الافتراضية مدفوع
    return paymentStatus === "paid";
  });
  const totalProfit = paidClients.reduce((sum, c) => sum + (parseFloat(c.price) || 0), 0);
  
  // تحديث الواجهة
  if (elements.totalDebtValue) {
    elements.totalDebtValue.textContent = `${totalDebt.toFixed(2)} DT`;
  }
  if (elements.totalProfitValue) {
    elements.totalProfitValue.textContent = `${totalProfit.toFixed(2)} DT`;
  }
  if (elements.debtDate) {
    elements.debtDate.textContent = periodLabel;
  }
  if (elements.profitDate) {
    elements.profitDate.textContent = periodLabel;
  }
}

function handleAlerts() {
  const missing = state.clients.some((c) => !c.expiry);
  const forgotten = state.clients.some((c) => getExpiryMeta(c).state === "forgotten");
  const pendingOverdue = state.clients.some((c) => c.paymentStatus === "pending" && paymentDueMeta(c.paymentDue).overdue);

  toggleAlert(elements.missingAlert, missing);
  toggleAlert(elements.forgottenAlert, forgotten);
  toggleAlert(elements.paymentsAlert, pendingOverdue);

  if (missing && !missingAlertLock) {
    playAlertTone("missing");
    missingAlertLock = true;
  } else if (!missing) {
    missingAlertLock = false;
  }

  if (forgotten && !forgottenAlertLock) {
    playAlertTone("forgotten");
    forgottenAlertLock = true;
  } else if (!forgotten) {
    forgottenAlertLock = false;
  }

  if (pendingOverdue && !paymentsAlertLock) {
    playAlertTone("pending");
    paymentsAlertLock = true;
  } else if (!pendingOverdue) {
    paymentsAlertLock = false;
  }
}

function toggleAlert(element, shouldShow) {
  if (!element) return;
  element.classList.toggle("hidden", !shouldShow);
}

async function extendClientDays(client, days) {
  try {
    showLoading();
    const base = parseISODate(client.expiry) || todayAtMidnight();
    base.setDate(base.getDate() + days);
    const payload = {
      expiry: toISODateString(base),
      durationDays: client.isTrial ? null : calculateDurationDays(client.startDate, base),
      trialDurationDays: client.isTrial ? calculateDurationDays(client.startDate, base) : null
    };
    await httpPut(`/api/clients/${client.id}`, payload);
    await refreshClients();
    announce(t("toastUpdated"), "success");
  } catch (error) {
    console.error(error);
    announce(t("toastSaveError"), "error");
  } finally {
    hideLoading();
  }
}

async function promptExtend(client) {
  const input = await showPromptDialog(t("promptExtendDays"));
  if (input === null || input === "") return;
  const days = Number.parseInt(input, 10);
  if (!Number.isFinite(days) || days <= 0) {
    announce(t("extendInvalid"), "error");
    return;
  }
  extendClientDays(client, days);
}

async function markPaymentStatus(client, status) {
  try {
    showLoading();
    const pending = status === "pending";
    let paymentDue = "";
    let paymentDueDays = null;
    if (pending) {
      const dueDays = client.paymentDueDays != null ? client.paymentDueDays : 7;
      const due = todayAtMidnight();
      due.setDate(due.getDate() + dueDays);
      paymentDue = toISODateString(due);
      paymentDueDays = dueDays;
    }
    await httpPut(`/api/clients/${client.id}`, {
      paymentStatus: pending ? "pending" : "paid",
      paymentDue,
      paymentDueDays
    });
    await refreshClients();
    announce(t("toastMarkedPaid"), "success");
  } catch (error) {
    console.error(error);
    announce(t("toastSaveError"), "error");
  } finally {
    hideLoading();
  }
}

async function toggleStatus(client) {
  try {
    showLoading();
    const nextStatus = client.status === "inactive" ? "active" : "inactive";
    await httpPut(`/api/clients/${client.id}`, { status: nextStatus });
    await refreshClients();
    announce(t("toastStatusChanged"), "success");
  } catch (error) {
    console.error(error);
    announce(t("toastSaveError"), "error");
  } finally {
    hideLoading();
  }
}

async function endClient(client) {
  try {
    showLoading();
    console.log("endClient called for client:", client.id);
    const response = await httpPut(`/api/clients/${client.id}`, { status: "expired" });
    console.log("endClient response:", response);
    await refreshClients();
    announce(t("toastEnded"), "success");
  } catch (error) {
    console.error("endClient error:", error);
    announce(t("toastSaveError"), "error");
  } finally {
    hideLoading();
  }
}

async function reactivateClient(client) {
  try {
    showLoading();
    await httpPut(`/api/clients/${client.id}`, { status: "active" });
    await refreshClients();
    announce(t("toastReactivated"), "success");
  } catch (error) {
    console.error(error);
    announce(t("toastSaveError"), "error");
  } finally {
    hideLoading();
  }
}

async function deleteClient(client) {
  // استخدام toast confirmation بدلاً من confirm
  if (!await showConfirmDialog(t("confirmDelete"))) return;
  try {
    showLoading();
    await httpDelete(`/api/clients/${client.id}`);
    if (state.editingId === client.id) exitEditMode();
    await refreshClients();
    announce(t("toastDeleted"), "success");
  } catch (error) {
    console.error(error);
    announce(t("toastSaveError"), "error");
  } finally {
    hideLoading();
  }
}

function showConfirmDialog(message) {
  return new Promise((resolve) => {
    const container = document.getElementById("toastContainer");
    if (!container) {
      resolve(confirm(message));
      return;
    }

    const overlay = document.createElement("div");
    overlay.className = "confirm-overlay";
    
    const dialog = document.createElement("div");
    dialog.className = "confirm-dialog";
    
    const messageEl = document.createElement("div");
    messageEl.className = "confirm-message";
    messageEl.textContent = message;
    dialog.appendChild(messageEl);
    
    const buttons = document.createElement("div");
    buttons.className = "confirm-buttons";
    
    const okBtn = document.createElement("button");
    okBtn.className = "confirm-btn confirm-ok";
    okBtn.textContent = "نعم";
    okBtn.addEventListener("click", () => {
      document.body.removeChild(overlay);
      resolve(true);
    });
    
    const cancelBtn = document.createElement("button");
    cancelBtn.className = "confirm-btn confirm-cancel";
    cancelBtn.textContent = "لا";
    cancelBtn.addEventListener("click", () => {
      document.body.removeChild(overlay);
      resolve(false);
    });
    
    buttons.appendChild(okBtn);
    buttons.appendChild(cancelBtn);
    dialog.appendChild(buttons);
    overlay.appendChild(dialog);
    
    document.body.appendChild(overlay);
    
    // إضافة أنيميشن
    setTimeout(() => {
      overlay.classList.add("show");
    }, 10);
  });
}

function showPromptDialog(message, defaultValue = "") {
  return new Promise((resolve) => {
    const overlay = document.createElement("div");
    overlay.className = "confirm-overlay";
    
    const dialog = document.createElement("div");
    dialog.className = "confirm-dialog prompt-dialog";
    
    const messageEl = document.createElement("div");
    messageEl.className = "confirm-message";
    messageEl.textContent = message;
    dialog.appendChild(messageEl);
    
    const input = document.createElement("input");
    input.type = "number";
    input.className = "prompt-input";
    input.value = defaultValue;
    input.placeholder = t("promptExtendDays") || "أدخل عدد الأيام";
    dialog.appendChild(input);
    
    const buttons = document.createElement("div");
    buttons.className = "confirm-buttons";
    
    const okBtn = document.createElement("button");
    okBtn.className = "confirm-btn confirm-ok";
    okBtn.textContent = "نعم";
    okBtn.addEventListener("click", () => {
      const value = input.value;
      document.body.removeChild(overlay);
      resolve(value);
    });
    
    const cancelBtn = document.createElement("button");
    cancelBtn.className = "confirm-btn confirm-cancel";
    cancelBtn.textContent = "لا";
    cancelBtn.addEventListener("click", () => {
      document.body.removeChild(overlay);
      resolve(null);
    });
    
    buttons.appendChild(okBtn);
    buttons.appendChild(cancelBtn);
    dialog.appendChild(buttons);
    overlay.appendChild(dialog);
    
    document.body.appendChild(overlay);
    
    // التركيز على الحقل
    setTimeout(() => {
      overlay.classList.add("show");
      input.focus();
    }, 10);
    
    // Enter للتنفيذ
    input.addEventListener("keypress", (e) => {
      if (e.key === "Enter") {
        okBtn.click();
      }
    });
  });
}

async function clearAllClients() {
  if (!state.clients.length) return;
  if (!await showConfirmDialog(t("confirmClear"))) return;
  try {
    showLoading();
    await httpDelete("/api/clients");
    exitEditMode();
    await refreshClients();
    announce(t("toastCleared"), "success");
  } catch (error) {
    console.error(error);
    announce(t("toastSaveError"), "error");
  } finally {
    hideLoading();
  }
}

async function deleteAllData() {
  if (!state.clients || state.clients.length === 0) {
    announce("لا توجد بيانات للحذف", "error");
    return;
  }
  
  const clientCount = state.clients.length;
  if (!await showConfirmDialog(`هل أنت متأكد من حذف جميع البيانات (${clientCount} حساب)؟ هذا الإجراء لا يمكن التراجع عنه.`)) {
    return;
  }
  
  try {
    const response = await fetch("/api/clients", { method: "DELETE" });
    if (!response.ok && response.status !== 204) {
      throw new Error(`DELETE failed with status ${response.status}`);
    }
    
    // تحديث الحالة المحلية
    state.clients = [];
    exitEditMode();
    
    // تحديث الواجهة
    await refreshClients();
    announce("تم حذف جميع البيانات بنجاح", "success");
  } catch (error) {
    console.error("Error deleting all data:", error);
    announce(t("deleteDataError", { error: error.message || error }), "error");
  }
}

async function downloadJsonData() {
  try {
    const data = await httpGet("/api/clients");
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `clients-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => {
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }, 0);
    announce(t("toastDownloaded"), "success");
  } catch (error) {
    console.error(error);
    announce(t("toastSaveError"), "error");
  }
}

function exportToExcel() {
  try {
    if (typeof XLSX === 'undefined') {
      announce(t("excelLibraryUnavailable"), "error");
      return;
    }
    
    const clients = state.clients;
    
    // إنشاء بيانات Excel
    const excelData = clients.map((client) => {
      const expiryMeta = getExpiryMeta(client);
      return {
        "اسم العميل": client.name || "",
        "البريد الإلكتروني": client.email || "",
        "نوع الخدمة": client.service || "",
        "إيميل الخدمة": client.serviceEmail || "",
        "نوع الحساب": client.isTrial ? "تجريبي" : "مدفوع",
        "حالة الدفع": client.paymentStatus === "paid" ? "مدفوع" 
          : client.paymentStatus === "compensation" ? "تعويض" 
          : "غير مدفوع",
        "مبلغ التعويض (DT)": client.compensationAmount != null ? client.compensationAmount : "",
        "السعر (DT)": client.price || 0,
        "وسيلة الدفع": client.paymentMethod || "",
        "تاريخ البداية": client.startDate || "",
        "تاريخ الانتهاء": client.expiry || "",
        "مدة الاشتراك (أيام)": client.durationDays || "",
        "مدة التجربة (ساعات)": client.trialDurationDays ? Math.round(client.trialDurationDays * 24) : "",
        "تاريخ الاستحقاق": client.paymentDue || "",
        "الحالة": client.status === "active" ? "نشط" : "غير نشط",
        "الحالة التفصيلية": expiryMeta.state === "forgotten" ? "منسي" : expiryMeta.state === "expired" ? "منتهي" : "نشط",
        "رابط (URL)": client.url || "",
        "ملاحظات": client.notes || "",
        "تاريخ الإنشاء": client.createdAt ? new Date(client.createdAt).toLocaleString("ar-TN") : "",
        "تاريخ التحديث": client.updatedAt ? new Date(client.updatedAt).toLocaleString("ar-TN") : ""
      };
    });
    
    // إنشاء ورقة عمل
    const ws = XLSX.utils.json_to_sheet(excelData);
    
    // إنشاء كتاب عمل وإضافة علامة مائية للتحقق
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "الحسابات");
    
    // إضافة علامة مائية في ورقة منفصلة للتحقق
    const metadata = [{ 
      "الموقع": "لوحة تحكم", 
      "التاريخ": new Date().toISOString(), 
      "الإصدار": "1.0",
      "المعرف": "MESTER_LAPIN_CONTROL_PANEL"
    }];
    const metaWs = XLSX.utils.json_to_sheet(metadata);
    XLSX.utils.book_append_sheet(wb, metaWs, "_metadata");
    
    // تصدير الملف
    const fileName = `clients-${new Date().toISOString().slice(0, 10)}.xlsx`;
    XLSX.writeFile(wb, fileName);
    
    announce(t("excelExportSuccess"));
  } catch (error) {
    console.error(error);
    alert(t("excelImportError"));
  }
}

async function handleExcelImport(event) {
  const file = event.target.files[0];
  if (!file) return;
  
  try {
    if (typeof XLSX === 'undefined') {
      alert(t("excelLibraryUnavailable"));
      elements.excelFileInput.value = "";
      return;
    }
    
    const data = await file.arrayBuffer();
    const workbook = XLSX.read(data, { type: "array" });
    
    // التحقق من وجود ورقة metadata والمعرف
    if (!workbook.SheetNames.includes("_metadata")) {
      alert(t("excelInvalidFormat"));
      elements.excelFileInput.value = "";
      return;
    }
    
    const metaSheet = workbook.Sheets["_metadata"];
    const metaData = XLSX.utils.sheet_to_json(metaSheet);
    
    // التحقق من المعرف - أكثر مرونة
    const isValid = metaData.some(row => {
      const identifier = String(row["المعرف"] || "").trim();
      const site = String(row["الموقع"] || "").trim();
      return identifier === "MESTER_LAPIN_CONTROL_PANEL" || 
             site === "لوحة تحكم" || 
             (site && site.includes("لوحة"));
    });
    
    if (!isValid) {
      alert(t("excelInvalidFormat"));
      elements.excelFileInput.value = "";
      return;
    }
    
    // قراءة ورقة الحسابات
    const sheetName = workbook.SheetNames.find(name => name === "الحسابات") || workbook.SheetNames.find(name => name !== "_metadata");
    if (!sheetName || sheetName === "_metadata") {
      alert(t("excelInvalidFormat"));
      elements.excelFileInput.value = "";
      return;
    }
    
    const worksheet = workbook.Sheets[sheetName];
    const jsonData = XLSX.utils.sheet_to_json(worksheet);
    
    if (jsonData.length === 0) {
      alert(t("excelFileEmpty"));
      elements.excelFileInput.value = "";
      return;
    }
    
    // تحويل البيانات إلى تنسيق الموقع
    const NOTE_KEYS = [
      "ملاحظات",
      "ملاحظة",
      "notes",
      "note",
      "commentaires",
      "comments",
      "observations",
      "notes ou rappels du client..."
    ];

    const getCellValue = (row, keys) => {
      if (!row || typeof row !== "object") return "";
      const normalizedMap = new Map(
        Object.keys(row).map((key) => [String(key).trim().toLowerCase(), key])
      );
      for (const key of keys) {
        const normalizedKey = String(key).trim().toLowerCase();
        const originalKey = normalizedMap.get(normalizedKey);
        if (originalKey) {
          const value = row[originalKey];
          if (value != null && String(value).trim() !== "") {
            return String(value).trim();
          }
        }
      }
      return "";
    };

    const clients = jsonData.map((row, index) => {
      try {
        const isTrial = String(row["نوع الحساب"] || "").trim() === "تجريبي";
        const paymentStatusStr = String(row["حالة الدفع"] || "").trim();
        const paymentStatus = paymentStatusStr === "مدفوع" ? "paid" 
          : paymentStatusStr === "تعويض" ? "compensation" 
          : "pending";
        const status = String(row["الحالة"] || "").trim() === "نشط" ? "active" : "inactive";
        
        // معالجة مدة التجربة
        let trialDurationDays = null;
        if (isTrial) {
          const hoursValue = row["مدة التجربة (ساعات)"] || row["مدة التجربة (ساعات)"] || "";
          if (hoursValue !== "" && hoursValue !== null) {
            const hours = parseFloat(hoursValue);
            if (!isNaN(hours) && hours > 0) {
              trialDurationDays = hours / 24;
            }
          }
        }
        
        // معالجة التواريخ - دعم عدة تنسيقات
        let startDate = "";
        if (row["تاريخ البداية"]) {
          if (typeof row["تاريخ البداية"] === 'number') {
            try {
              const dateObj = XLSX.SSF.parse_date_code(row["تاريخ البداية"]);
              startDate = `${dateObj.y}-${String(dateObj.m).padStart(2, '0')}-${String(dateObj.d).padStart(2, '0')}`;
            } catch (e) {
              startDate = String(row["تاريخ البداية"] || "").trim();
            }
          } else {
            startDate = String(row["تاريخ البداية"] || "").trim();
          }
        }
        
        let expiry = "";
        if (row["تاريخ الانتهاء"]) {
          if (typeof row["تاريخ الانتهاء"] === 'number') {
            try {
              const dateObj = XLSX.SSF.parse_date_code(row["تاريخ الانتهاء"]);
              expiry = `${dateObj.y}-${String(dateObj.m).padStart(2, '0')}-${String(dateObj.d).padStart(2, '0')}`;
            } catch (e) {
              expiry = String(row["تاريخ الانتهاء"] || "").trim();
            }
          } else {
            expiry = String(row["تاريخ الانتهاء"] || "").trim();
          }
        }
        
        // معالجة تاريخ الإنشاء والتحديث
        let createdAt = new Date().toISOString();
        if (row["تاريخ الإنشاء"]) {
          try {
            const createdDate = new Date(row["تاريخ الإنشاء"]);
            if (!isNaN(createdDate.getTime())) {
              createdAt = createdDate.toISOString();
            }
          } catch (e) {
            // استخدم التاريخ الحالي
          }
        }
        
        let updatedAt = new Date().toISOString();
        if (row["تاريخ التحديث"]) {
          try {
            const updatedDate = new Date(row["تاريخ التحديث"]);
            if (!isNaN(updatedDate.getTime())) {
              updatedAt = updatedDate.toISOString();
            }
          } catch (e) {
            // استخدم التاريخ الحالي
          }
        }
        
        return {
          id: `imported-${Date.now()}-${index}`,
          name: String(row["اسم العميل"] || "").trim(),
          email: String(row["البريد الإلكتروني"] || "").trim(),
          service: String(row["نوع الخدمة"] || "").trim(),
          serviceEmail: String(row["إيميل الخدمة"] || "").trim(),
          isTrial: isTrial,
          paymentStatus: paymentStatus,
          price: parseFloat(row["السعر (DT)"] || 0) || 0,
          paymentMethod: String(row["وسيلة الدفع"] || "").trim(),
          compensationAmount: paymentStatus === "compensation" && row["مبلغ التعويض (DT)"] 
            ? (parseFloat(row["مبلغ التعويض (DT)"]) || null) 
            : null,
          startDate: startDate,
          durationDays: isTrial ? null : (parseFloat(row["مدة الاشتراك (أيام)"] || "") || null),
          trialDurationDays: trialDurationDays,
          expiry: expiry,
          status: status,
          paymentDue: String(row["تاريخ الاستحقاق"] || "").trim(),
          paymentDueDays: null,
          url: String(row["رابط (URL)"] || "").trim(),
          notes: getCellValue(row, NOTE_KEYS),
          createdAt: createdAt,
          updatedAt: updatedAt
        };
      } catch (error) {
        console.error(`Error processing row ${index}:`, error);
        return null;
      }
    }).filter(client => client !== null);
    
    if (clients.length === 0) {
      announce(t("excelNoValidData"), "error");
      elements.excelFileInput.value = "";
      return;
    }
    
    // إرسال البيانات إلى الخادم
    let successCount = 0;
    let errorCount = 0;
    
    for (const client of clients) {
      try {
        await httpPost("/api/clients", client);
        successCount++;
      } catch (error) {
        console.error("Error importing client:", error, client);
        errorCount++;
      }
    }
    
    // تحديث البيانات
    await refreshClients();
    
    if (successCount > 0) {
      announce(t("excelImportSuccessCount", { count: successCount }));
    }
    if (errorCount > 0) {
      alert(t("excelImportSummary", { imported: successCount, failed: errorCount }));
    }
    
    elements.excelFileInput.value = "";
  } catch (error) {
    console.error("Excel import error:", error);
    alert(`${t("excelImportError")}\n\n${t("detailsLabel")}: ${error.message || error}`);
    elements.excelFileInput.value = "";
  }
}
function applyTheme(theme) {
  elements.app.dataset.theme = theme;
  document.body.dataset.theme = theme;
  if (elements.themeToggle) {
    elements.themeToggle.checked = theme === "night";
  }
  // تحديث حالة أيقونات القمر/الشمس
  const toggleWrapper = document.querySelector(".theme-toggle-wrapper");
  if (toggleWrapper) {
    toggleWrapper.dataset.theme = theme;
  }
}

function toggleTheme() {
  const isNight = elements.themeToggle.checked;
  state.theme = isNight ? "night" : "day";
  savePreference("theme", state.theme);
  applyTheme(state.theme);
}

function toggleLangDropdown(event) {
  event.stopPropagation();
  if (elements.langDropdown) {
    elements.langDropdown.classList.toggle("active");
  }
}

function handleLangSelect(event) {
  const lang = event.target.dataset.lang;
  if (lang && translations[lang]) {
    state.language = lang;
  savePreference("language", state.language);
  applyLanguage(state.language);
  updateAccountTypeUI();
  updateFilterButtons("status", state.statusFilter);
  renderServiceFilters();
  renderClientTable();
  updateStats();
  handleAlerts();
  elements.form.querySelector(".primary-btn").textContent = state.editingId ? t("updateAccount") : t("saveAccount");
  elements.cancelEdit.textContent = t("cancelEdit");
    if (elements.langDropdown) {
      elements.langDropdown.classList.remove("active");
    }
  }
}

function applyLanguage(lang) {
  const dir = direction[lang] || "rtl";
  document.documentElement.lang = lang;
  document.documentElement.dir = dir;
  elements.app.dir = dir;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (!key) return;
    el.textContent = translate(lang, key);
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.dataset.i18nPlaceholder;
    const value = translate(lang, key);
    if (value) el.setAttribute("placeholder", value);
  });

  document.querySelectorAll("[data-i18n-dynamic]").forEach((el) => {
    const key = el.dataset.i18nDynamic;
    if (!key) return;
    el.textContent = translate(lang, key);
  });

  document.querySelectorAll("[data-i18n-title]").forEach((el) => {
    const key = el.dataset.i18nTitle;
    if (!key) return;
    const value = translate(lang, key);
    if (value) el.setAttribute("title", value);
  });

  if (elements.yearSelect) {
    populateYearSelect();
  }

  refreshToggleLabels();
}

function refreshToggleLabels() {
  // لا حاجة لتحديث التسميات بعد الآن لأننا نستخدم toggle switch
}

function updateButtonLabel(button, key, iconChar) {
  if (!button) return;
  const label = button.querySelector("span:not(.btn-icon)");
  if (label) {
    delete label.dataset.i18n;
    label.removeAttribute("data-i18n");
    label.dataset.i18nDynamic = key;
    label.textContent = t(key);
  }
  const icon = button.querySelector(".btn-icon");
  if (icon && iconChar) icon.textContent = iconChar;
}

function resetFormDefaults() {
  state.accountType = "subscription";
  updateAccountTypeUI();
  const today = todayAtMidnight();
  elements.startInput.value = toISODateString(today);
  elements.durationInput.value = "30";
  elements.trialDurationInput.value = "";
  elements.expiryInput.value = computeExpiry(today, 30);
  elements.paymentStatusInput.value = "paid";
  if (elements.compensationAmountInput) {
    elements.compensationAmountInput.value = "";
  }
  elements.paymentDueDaysInput.value = "";
  elements.paymentDueInput.value = "";
  elements.paymentDueDaysInput.disabled = true;
  elements.notesInput.value = "";
  if (elements.notesInput) {
    elements.notesInput.style.height = "auto";
  }
  state.editingStatus = "active";
}

function syncExpiryFromDuration() {
  const isTrial = state.accountType === "trial";
  const durationInput = isTrial ? elements.trialDurationInput : elements.durationInput;
  const startDate = parseISODate(elements.startInput.value) || todayAtMidnight();
  
  if (isTrial) {
    // للحسابات التجريبية: استخدم الساعات
    const hours = Number.parseFloat(durationInput.value);
    if (!Number.isFinite(hours) || hours <= 0) {
      elements.expiryInput.value = "";
      return;
    }
    elements.expiryInput.value = computeExpiryFromHours(startDate, hours);
  } else {
    // للحسابات المدفوعة: استخدم الأيام
  const duration = Number.parseInt(durationInput.value, 10);
  if (!Number.isFinite(duration) || duration <= 0) {
    elements.expiryInput.value = "";
    return;
  }
  elements.expiryInput.value = computeExpiry(startDate, duration);
}
}

function syncDurationFromExpiry() {
  if (!elements.expiryInput || !elements.startInput) return;
  
  const expiryDate = parseISODate(elements.expiryInput.value);
  const startDate = parseISODate(elements.startInput.value) || todayAtMidnight();
  
  if (!expiryDate) {
    return;
  }
  
  const isTrial = state.accountType === "trial";
  const durationInput = isTrial ? elements.trialDurationInput : elements.durationInput;
  
  if (!durationInput) return;
  
  if (isTrial) {
    // للحسابات التجريبية: حساب الساعات
    const diffMs = expiryDate.getTime() - startDate.getTime();
    const hours = Math.round(diffMs / HOUR_IN_MS);
    if (hours > 0) {
      durationInput.value = hours.toString();
    }
  } else {
    // للحسابات المدفوعة: حساب الأيام
    const days = calculateDurationDays(elements.startInput.value || toISODateString(startDate), elements.expiryInput.value);
    if (days > 0 && Number.isFinite(days)) {
      durationInput.value = days.toString();
    }
  }
}

function getExpiryMeta(client) {
  if (!client.expiry) return { state: "missing", daysLeft: null, daysLate: null };
  const daysLeft = daysUntil(client.expiry);
  if (daysLeft === null) return { state: "missing", daysLeft: null, daysLate: null };
  if (daysLeft < 0) return { state: "forgotten", daysLeft, daysLate: Math.abs(daysLeft) };
  if (daysLeft === 0) return { state: "expired", daysLeft: 0, daysLate: 0 };
  return { state: "upcoming", daysLeft, daysLate: 0 };
}

function paymentDueMeta(value) {
  if (!value) return { overdue: false, daysLate: null, daysLeft: null };
  const due = parseISODate(value);
  if (!due) return { overdue: false, daysLate: null, daysLeft: null };
  const today = todayAtMidnight();
  const diff = Math.round((due - today) / DAY_IN_MS);
  if (diff < 0) return { overdue: true, daysLate: Math.abs(diff), daysLeft: null };
  return { overdue: false, daysLate: null, daysLeft: diff };
}

function parseISODate(value) {
  if (!value) return null;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return null;
  date.setHours(0, 0, 0, 0);
  return date;
}

function computeExpiry(start, duration) {
  const date = new Date(start.getTime());
  date.setDate(date.getDate() + duration);
  return toISODateString(date);
}

function computeExpiryFromHours(start, hours) {
  const date = new Date(start.getTime());
  date.setTime(date.getTime() + hours * HOUR_IN_MS);
  return toISODateString(date);
}

function calculateDurationDays(start, expiry) {
  const startDate = parseISODate(start);
  const expiryDate = parseISODate(expiry);
  if (!startDate || !expiryDate) return null;
  return Math.round((expiryDate - startDate) / DAY_IN_MS);
}

function formatDate(value) {
  if (!value) return t("noExpiry");
  const date = parseISODate(value);
  if (!date) return t("noExpiry");
  
  // للغة العربية: استخدام أسماء الأشهر بالعربية مع التقويم الميلادي
  if (state.language === "ar") {
    const monthNames = ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", 
                        "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"];
    const day = date.getDate();
    const month = monthNames[date.getMonth()];
    const year = date.getFullYear();
    return `${day} ${month} ${year}`;
  }
  
  // للغات الأخرى: استخدام Intl.DateTimeFormat
  try {
    return new Intl.DateTimeFormat(state.language === "fr" ? "fr-FR" : "en-US", { 
      year: "numeric", 
      month: "short", 
      day: "numeric"
    }).format(date);
  } catch {
    return toISODateString(date);
  }
}

function daysUntil(value) {
  const date = parseISODate(value);
  if (!date) return null;
  const today = todayAtMidnight();
  return Math.round((date - today) / DAY_IN_MS);
}

function todayAtMidnight() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return today;
}

function toISODateString(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function autoResizeTextarea(event) {
  const textarea = event.target;
  if (!textarea || textarea.tagName !== "TEXTAREA") return;
  
  // إعادة تعيين الارتفاع للحصول على scrollHeight الصحيح
  textarea.style.height = "auto";
  
  // تعيين الارتفاع الجديد بناءً على المحتوى
  const newHeight = Math.min(textarea.scrollHeight, 400);
  textarea.style.height = `${newHeight}px`;
}

function createBadge(text, className) {
  const badge = document.createElement("span");
  badge.className = className;
  badge.textContent = text;
  return badge;
}

function ensureAudioContext() {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return false;
  if (!audioContext) audioContext = new AudioCtx();
  return true;
}

function loadAlertSound() {
  if (alertAudio) return alertAudio;
  
  try {
    alertAudio = new Audio("N.wav");
    alertAudio.preload = "auto";
    alertAudio.volume = 0.7; // مستوى الصوت
    return alertAudio;
  } catch (error) {
    console.warn("Failed to load alert sound:", error);
    return null;
  }
}

function playAlertTone(type) {
  // استخدام ملف الصوت إذا كان متاحاً
  const audio = loadAlertSound();
  if (audio) {
    try {
      // إعادة تشغيل الصوت من البداية
      audio.currentTime = 0;
      audio.play().catch((error) => {
        console.warn("Failed to play alert sound:", error);
        // في حالة الفشل، استخدم الطريقة القديمة
        playToneFallback(type);
      });
      return;
    } catch (error) {
      console.warn("Error playing alert sound:", error);
    }
  }
  
  // الطريقة القديمة كبديل
  playToneFallback(type);
}

function playToneFallback(type) {
  if (!ensureAudioContext()) {
    return;
  }
  
  // محاولة تفعيل الصوت
  if (audioContext && audioContext.state === "suspended") {
    audioContext.resume().then(() => {
      playToneNow(type);
    }).catch(() => {
      // محاولة مرة أخرى بعد تفاعل المستخدم
      playToneNow(type);
    });
  } else {
    playToneNow(type);
  }
}

function playToneNow(type) {
  if (type === "forgotten") {
    playTone(640, 260);
    setTimeout(() => playTone(520, 260), 320);
  } else if (type === "pending") {
    playTone(360, 320);
    setTimeout(() => playTone(480, 280), 360);
  } else {
    playTone(880, 280);
  }
}

function playTone(frequency, duration) {
  if (!audioContext) return;
  const osc = audioContext.createOscillator();
  const gain = audioContext.createGain();
  osc.type = "sine";
  osc.frequency.value = frequency;
  gain.gain.value = 0.16;
  osc.connect(gain);
  gain.connect(audioContext.destination);
  osc.start();
  setTimeout(() => {
    try {
      osc.stop();
    } catch (error) {
      console.warn("oscillator stop", error);
    }
  }, duration);
}

function maybeResumeAudio() {
  if (!audioContext) return;
  if (audioContext.state === "suspended") {
    audioContext.resume().catch(() => {});
  }
}

function loadPreferences() {
  try {
    const raw = localStorage.getItem(PREF_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch (error) {
    console.error("Failed to load preferences:", error);
    return {};
  }
}

function savePreference(key, value) {
  const next = { ...prefs, [key]: value };
  localStorage.setItem(PREF_KEY, JSON.stringify(next));
  Object.assign(prefs, next);
}

function announce(message, type = "success") {
  if (!message) return;
  console.info(message);
  showToast(message, type);
}

function showToast(message, type = "success") {
  const container = document.getElementById("toastContainer");
  if (!container) return;

  const toast = document.createElement("div");
  toast.className = `toast toast-${type}`;
  
  // إضافة علامة الصح
  const icon = document.createElement("span");
  icon.className = "toast-icon";
  icon.innerHTML = type === "success" ? "✓" : type === "error" ? "✕" : "ℹ";
  toast.appendChild(icon);
  
  // إضافة النص
  const text = document.createElement("span");
  text.className = "toast-message";
  text.textContent = message;
  toast.appendChild(text);
  
  container.appendChild(toast);
  
  // إضافة أنيميشن للظهور
  setTimeout(() => {
    toast.classList.add("show");
  }, 10);
  
  // إزالة التوست بعد 3 ثوان
  setTimeout(() => {
    toast.classList.remove("show");
    setTimeout(() => {
      if (toast.parentNode) {
        toast.parentNode.removeChild(toast);
      }
    }, 300);
  }, 3000);
}

function showLoading() {
  const spinner = document.getElementById("loadingSpinner");
  if (spinner) {
    // إضافة أنيميشن للظهور
    spinner.classList.remove("hidden");
    // إضافة delay صغير للأنيميشن
    setTimeout(() => {
      spinner.classList.add("show");
    }, 10);
  }
}

function hideLoading() {
  const spinner = document.getElementById("loadingSpinner");
  if (spinner) {
    // إزالة class show أولاً للأنيميشن
    spinner.classList.remove("show");
    // إخفاء بعد انتهاء الأنيميشن
    setTimeout(() => {
      spinner.classList.add("hidden");
    }, 300);
  }
}
/*
 * REST API shim for GitHub Pages: Since GitHub Pages cannot run a backend,
 * we implement the CRUD operations against the browser's localStorage.  This
 * preserves the same behavior as the original Express server: clients are
 * stored with createdAt/updatedAt timestamps, notes history is maintained,
 * and each client is sanitized on save/update.  Note: data persists only
 * in the user's browser.
 */

// Load the saved clients array from localStorage.  If no data exists
// return an empty array.
function loadClients() {
  try {
    const json = localStorage.getItem("cf-clients");
    return json ? JSON.parse(json) : [];
  } catch (e) {
    console.warn("Failed to read clients from localStorage:", e);
    return [];
  }
}

// Save the provided clients array to localStorage.
function saveClients(clients) {
  try {
    localStorage.setItem("cf-clients", JSON.stringify(clients));
  } catch (e) {
    console.warn("Failed to write clients to localStorage:", e);
  }
}

// Generate a unique identifier for new clients.  Use crypto.randomUUID
// if available; otherwise fall back to a simple random string.
function generateId() {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return Math.random().toString(36).substring(2, 10);
}

// Sanitize an array of note history entries: ensure each entry has note,
// action and timestamp fields and discard empty notes.
function localSanitizeNotesHistory(rawHistory) {
  if (!Array.isArray(rawHistory)) return [];
  return rawHistory
    .map((entry) => {
      if (!entry || typeof entry !== "object") return null;
      const note = typeof entry.note === "string" ? entry.note.trim() : "";
      const action = typeof entry.action === "string" ? entry.action.trim() : "updated";
      const timestamp =
        typeof entry.timestamp === "string" && entry.timestamp.trim() !== ""
          ? entry.timestamp
          : new Date().toISOString();
      if (!note) return null;
      return { note, action, timestamp };
    })
    .filter(Boolean);
}

// Create a single note history entry.  Returns null for empty or falsy
// notes.  Mirrors the server implementation.
function localCreateNoteHistoryEntry(note, action, timestamp = new Date().toISOString()) {
  const value = typeof note === "string" ? note.trim() : "";
  if (!value) return null;
  return { note: value, action, timestamp };
}

// Sanitize and normalize a client object similarly to the server's
// sanitizeClient() function.  This ensures consistent types and defaults.
function localSanitizeClient(raw = {}) {
  const parsedPrice = Number.parseFloat(raw.price);
  const price = Number.isFinite(parsedPrice) && parsedPrice >= 0 ? parsedPrice : 0;
  const duration = Number.isFinite(raw.durationDays) ? Number(raw.durationDays) : null;
  const trialDuration = Number.isFinite(raw.trialDurationDays) ? Number(raw.trialDurationDays) : null;
  const paymentDueDays = Number.isFinite(raw.paymentDueDays) ? Number(raw.paymentDueDays) : null;
  const isTrial = Boolean(raw.isTrial);
  // Normalize payment status
  const paymentStatus =
    raw.paymentStatus === "pending"
      ? "pending"
      : raw.paymentStatus === "compensation"
      ? "compensation"
      : "paid";
  // Determine paymentDue only for pending status
  const paymentDue =
    paymentStatus === "pending" && raw.paymentDue ? String(raw.paymentDue) : "";
  // Compensation amount if status is compensation
  const compensationAmount =
    paymentStatus === "compensation" && raw.compensationAmount != null
      ? Number.isFinite(Number.parseFloat(raw.compensationAmount))
        ? Number.parseFloat(raw.compensationAmount)
        : null
      : null;
  return {
    id: raw.id || generateId(),
    name: String(raw.name || "").trim(),
    email: String(raw.email || "").trim(),
    service: String(raw.service || "").trim(),
    serviceEmail: String(raw.serviceEmail || "").trim(),
    startDate: raw.startDate || "",
    durationDays: isTrial ? null : duration,
    trialDurationDays: isTrial ? trialDuration : null,
    expiry: raw.expiry || "",
    status:
      raw.status === "expired"
        ? "expired"
        : raw.status === "inactive"
        ? "inactive"
        : "active",
    isTrial,
    paymentStatus,
    paymentMethod: String(raw.paymentMethod || "").trim(),
    price,
    paymentDue,
    paymentDueDays,
    compensationAmount,
    url: String(raw.url || "").trim(),
    notes: String(raw.notes || "").trim(),
    notesHistory: localSanitizeNotesHistory(raw.notesHistory),
    createdAt: raw.createdAt || new Date().toISOString(),
    updatedAt: raw.updatedAt || raw.createdAt || new Date().toISOString(),
  };
}

// Perform a GET operation.  Supported URL: "/api/clients".
async function httpGet(url) {
  if (url === "/api/clients") {
    const clients = loadClients();
    // ensure each client has notes field and sanitized history
    return clients.map((client) => {
      const sanitized = localSanitizeClient(client);
      const history = localSanitizeNotesHistory(sanitized.notesHistory);
      return { ...sanitized, notesHistory: history, notes: sanitized.notes || "" };
    });
  }
  throw new Error(`Unsupported GET ${url} in static mode`);
}

// Perform a POST operation.  Supported URL: "/api/clients".
async function httpPost(url, body) {
  if (url === "/api/clients") {
    const clients = loadClients();
    const now = new Date().toISOString();
    // sanitize incoming body and assign id/createdAt/updatedAt
    const client = localSanitizeClient({
      ...body,
      id: generateId(),
      createdAt: now,
      updatedAt: now,
    });
    // initialize notes history with creation entry if note is present
    const history = localSanitizeNotesHistory(client.notesHistory);
    const noteEntry = localCreateNoteHistoryEntry(client.notes, "created", now);
    if (noteEntry) {
      history.push(noteEntry);
    }
    client.notesHistory = history;
    clients.unshift(client);
    saveClients(clients);
    return client;
  }
  throw new Error(`Unsupported POST ${url} in static mode`);
}

// Perform a PUT operation.  Supported pattern: "/api/clients/:id".
async function httpPut(url, body) {
  const match = url.match(/^\/api\/clients\/([^/]+)$/);
  if (match) {
    const clientId = match[1];
    const clients = loadClients();
    const index = clients.findIndex((c) => c.id === clientId);
    if (index === -1) {
      throw new Error(`Client ${clientId} not found`);
    }
    const now = new Date().toISOString();
    const existing = clients[index];
    const updated = localSanitizeClient({
      ...existing,
      ...body,
      id: existing.id,
      updatedAt: now,
    });
    // Preserve and update notes history
    const previousHistory = localSanitizeNotesHistory(existing.notesHistory);
    const history = [...previousHistory];
    const previousNote = String(existing.notes || "").trim();
    const currentNote = updated.notes;
    if (currentNote !== previousNote) {
      const action = currentNote ? "updated" : "cleared";
      const noteEntry = localCreateNoteHistoryEntry(currentNote, action, now);
      if (noteEntry) {
        history.push(noteEntry);
      }
    }
    updated.notesHistory = history;
    clients[index] = updated;
    saveClients(clients);
    return updated;
  }
  throw new Error(`Unsupported PUT ${url} in static mode`);
}

// Perform a DELETE operation.  Supported patterns: "/api/clients" and "/api/clients/:id".
async function httpDelete(url) {
  if (url === "/api/clients") {
    // clear all clients
    saveClients([]);
    return true;
  }
  const match = url.match(/^\/api\/clients\/([^/]+)$/);
  if (match) {
    const clientId = match[1];
    const clients = loadClients().filter((c) => c.id !== clientId);
    saveClients(clients);
    return true;
  }
  throw new Error(`Unsupported DELETE ${url} in static mode`);
}

// ============================================
// Resizable columns functionality
// ============================================
function makeColumnsResizable() {
  const table = document.querySelector('.data-grid');
  if (!table) return;

  // إزالة resizers القديمة إذا كانت موجودة
  document.querySelectorAll('.column-resizer').forEach(r => r.remove());

  const cols = table.querySelectorAll('th');

  cols.forEach((col, index) => {
    // Don't add resizer to the last column
    if (index === cols.length - 1) return;

    const resizer = document.createElement('div');
    resizer.className = 'column-resizer';
    col.appendChild(resizer);

    let startX, startWidth;

    const onMouseDown = (e) => {
      e.preventDefault();
      e.stopPropagation();
      startX = e.pageX;
      startWidth = col.offsetWidth;

      document.addEventListener('mousemove', onMouseMove);
      document.addEventListener('mouseup', onMouseUp);

      resizer.classList.add('resizing');
      document.body.style.cursor = 'col-resize';
      document.body.style.userSelect = 'none';
    };

    const onMouseMove = (e) => {
      e.preventDefault();
      const diff = e.pageX - startX;
      const newWidth = startWidth + diff;

      if (newWidth >= 50) { // Minimum width
        col.style.width = newWidth + 'px';
        col.style.minWidth = newWidth + 'px';
        col.style.maxWidth = newWidth + 'px';

        // Update all cells in this column
        const colIndex = Array.from(col.parentElement.children).indexOf(col);
        const rows = table.querySelectorAll('tbody tr');
        rows.forEach(row => {
          const cell = row.children[colIndex];
          if (cell) {
            cell.style.width = newWidth + 'px';
            cell.style.minWidth = newWidth + 'px';
            cell.style.maxWidth = newWidth + 'px';
          }
        });
      }
    };

    const onMouseUp = () => {
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseup', onMouseUp);
      resizer.classList.remove('resizing');
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
    };

    resizer.addEventListener('mousedown', onMouseDown);
  });
}

// Initialize resizable columns after DOM is loaded
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => makeColumnsResizable(), 500);
  });
} else {
  // DOM already loaded
  setTimeout(() => makeColumnsResizable(), 500);
}
