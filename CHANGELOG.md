# DIMARIABET - Güncelleme Takip Listesi

---

## 2026-12-16 (v1 - Altyapı)

| Dosya | Güncelleme |
|-------|-----------|
| `build.config.js` | Tek aktif dosya listesi (build ve dev-server ortak). |
| `bundler.js` | CSS/JS birleştirici; her JS dosyası ayrı IIFE + try/catch, çift yükleme koruması. |
| `build.js` | `node build.js [vN | --new]` → `dist/vN/bundle.css|js`, `dist/version.json`, `dist/loader.js`. |
| `dist/loader.js` | Panel JS alanına giren tek kod. jsDelivr `@main/dist/vN`; `?dmdev=1` ile localhost'tan yükleme. |
| `dev-server.js` | Bağımlılıksız Node sunucusu (localhost:3000), canlı bundle + bookmarklet. |
| `src/core/core.js` | `window.DM` yardımcıları: `$`, `$$`, `waitFor`, `onDom`, `section`, `isGuest`, `isMobile`, `el`. |
| `src/core/base.css` | Ortak CSS başlangıcı. |

## 2026-12-16 (v1 - Popup)

| Dosya | Güncelleme |
|-------|-----------|
| `src/popup/popup.js` | Hoş geldin popup'ı: promosyon API'sinden `100-percent-welcome-bonus` (yoksa görselli ilk promo). Oturum başına 1 kez, `?dmtest=1` ile her seferinde. Misafire "Hemen Kayıt Ol" → sitenin Kayıt modalı. ESC / dışa tık / X ile kapanır. |
| `src/popup/popup.css` | Popup stili; sitenin tema değişkenleri, z-index 90 (AuthModal'ın altında). |

## 2026-12-16 (v2 - Resmi kurallara uyum)

| Dosya | Güncelleme |
|-------|-----------|
| `src/popup/*` | Sözleşme dışı `.btn` class'ları kaldırıldı, kendi `dm-popup__btn` stilleri. Misafir tespiti `/auth/me` ile. Kod sadeleştirildi. |
| `src/core/core.js` | Sadece kullanılan yardımcılar: `$`, `el`, `waitFor`, `isGuest`, `log`. |
| `dist/loader.js` | Kısa loader (dev modu kaldırıldı). |
