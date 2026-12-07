window.APP_CONFIG = {
  appTitle: 'Succulent & Cactus Collector',
  brandName: 'SUCCULENT & CACTUS COLLECTOR',
  brandTag: 'MY SUCCULENT & CACTUS COLLECTION',
  footerName: 'Succulent & Cactus Collector v1.1',
  footerNote: 'Offline-first IndexedDB · Zero tracking',
  // Own database: this app never reads or changes Stapeliad Collector data on the same device.
  dbName: 'succulent-cactus-collector',
  dbVersion: 1,
  legacyDbNames: [],
  // Shown under the terms & conditions when filled in, e.g. 'henry@example.com'
  contactEmail: 'henryvds166@gmail.com',
  // Demo copy / full licence. Fill in your EFT details and how buyers reach you.
  licence: {
    price: 'R149',
    bankName: 'ABSA',
    accountName: 'Henry van der Schyff',
    accountNumber: '9127765180',
    branchCode: '632005',
    accountType: 'Savings',
    reference: 'Your name and surname',
    sendProofTo: 'henryvds166@gmail.com'   // an e-mail address gets a “Send proof of payment” button
  },
  backupReminderDays: 14,
  maxPhotoDimension: 1200,
  photoQuality: 0.82,
  maxMacroDimension: 2400,
  macroQuality: 0.9,
  importPhotoDimension: 900   // photos brought in from an Excel list are made smaller to save space
};
