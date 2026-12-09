window.APP_CONFIG = {
  appTitle: 'Succulent & Cactus Collector',
  brandName: 'SUCCULENT & CACTUS COLLECTOR',
  brandTag: 'MY SUCCULENT & CACTUS COLLECTION',
  footerName: 'Succulent & Cactus Collector v2.0',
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
  hemisphere: 'south',       // growing / resting reminders follow southern-hemisphere seasons
  importPhotoDimension: 900,  // photos brought in from an Excel list are made smaller to save space
  // ---- better photos (from Stapeliad Collector v1.6.8) ----
  enhanceDefault: true,      // ✨ Enhance starts switched on (natural colour, automatic brightness)
  cameraExposureComp: -0.7,  // in-app camera: a little darker for flowers & macro, where the phone allows it
  stemExposureComp: -0.3,    // ... and for whole-plant photos
  steadyThreshold: 4,        // steady shot waits until the phone turns less than this (degrees per second)
  shakeWarn: 12,             // warn "may be blurry" above this movement at the moment of the photo
  burstFrames: 4             // macro: take this many quick frames and keep the sharpest
};
