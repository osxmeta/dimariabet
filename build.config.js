/**
 * DIMARIABET - Aktif dosya listesi
 * build.js ve dev-server.js ikisi de BURADAN okur (tek liste, senkron tutma derdi yok).
 *
 * Sıra önemli: CSS'te sonraki dosya öncekini ezer; JS'te core.js her zaman ilk.
 * Pasife almak için satırı silme, başına // koy.
 */

module.exports = {
    // GitHub reposu (jsDelivr buradan servis eder)
    REPO: 'osxmeta/dimariabet',
    BRANCH: 'main',

    CSS_FILES: [
        'src/core/base.css',
        'src/popup/popup.css',
    ],

    JS_FILES: [
        'src/core/core.js',          // window.DM yardımcıları — HER ZAMAN İLK
        'src/popup/popup.js',
    ],
};
