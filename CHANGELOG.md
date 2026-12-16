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

## 2026-12-16 (v3 - Gamdom havası redesign + Promosyonlar linki)

| Dosya | Güncelleme |
|-------|-----------|
| `src/theme/tokens.css` | Yeni palet: koyu zemin `#0f151b`, yüzey `#161e27`, neon yeşil marka `#00e07a` (koyu yazı), spor vurgusu mor `#8b5cf6`. Panel inline renklerini `!important` ile ezer. |
| `src/theme/layout.css` | Sidebar düz/çizgili, sekmeler hap içinde; üst bar çizgi; hero yeşil ışıma; arama, oyun kartı (yeşil halka hover), kategori kartları, footer çizgisi. |
| `src/sidebar/promo-link.*` | Sol menü "Promosyonlar" alt menü açmıyor, doğrudan `/tr/promotions/`'a gidiyor; grup metinden bulunup `data-dm-promo` ile işaretlenir, ok ve alt liste gizli (her sayfada, menü sırasından bağımsız). |

## 2026-12-16 (v4)

| Dosya | Güncelleme |
|-------|-----------|
| `dist/v4` | v3 ile aynı içerik + Promosyonlar düzeltmesi. v3 jsDelivr'da eski haliyle önbellekte kaldığı için yeni klasör (kural: aynı sürümün üstüne yazma). **Panelde v4 kullan.** |

## 2026-12-16 (v5 - Bölümler: slider, özellikler, kategoriler, jackpot, ödemeler, mobil menü)

| Dosya | Güncelleme |
|-------|-----------|
| `src/core/core.js` | `DM.isHome`, `DM.mount` (React silerse geri koyar), `DM.icon` (SVG ikon seti). |
| `src/home/sections.*` | Ana sayfa: kayan duyuru bandı, promosyon slider (API'den, 5 sn otomatik, ok + nokta), 4 özellik kutusu, 6 renkli kategori kartı, canlı artan Mega Jackpot sayacı, ödeme yöntemleri bandı. |
| `src/nav/nav.*` | Masaüstü üst bar: Promosyonlar + VIP butonları. Mobil: sabit alt menü (Menü, Casino, Spor, ortada büyük Promosyon, Destek); destek baloncuğu mobilde gizli. |

## 2026-12-16 (v6 - Akıcı slider + kompakt hero)

| Dosya | Güncelleme |
|-------|-----------|
| `src/home/sections.js` | Slider süresini CSS ilerleme çubuğu belirler (hover'da durur), parmak/fare ile kaydırma, açıklamada başlık tekrarı ve "Bonusu !" boşluğu temizlenir. |
| `src/home/sections.css` | Yumuşak çapraz geçiş + yavaş zoom (Ken Burns), yazılar sırayla süzülür, ilerleme çubuklu noktalar, cam efektli oklar, kenarları silikleşen duyuru bandı. Hero slider altında kompakt şerit: kayıt kartı + küçültülmüş Casino/Spor kartları. `prefers-reduced-motion` desteği. |

## 2026-12-16 (v7)

| Dosya | Güncelleme |
|-------|-----------|
| `src/home/sections.js` | Slider açıklamasındaki HTML etiketleri (`<br>`) temizlenir; Hoş Geldin slaytında metin boş görünüyordu. **Panelde v7 kullan.** |

## 2026-12-16 (v8 - Animasyonlu emoji menü)

| Dosya | Güncelleme |
|-------|-----------|
| `src/sidebar/emoji-menu.*` | Sol menü ve Casino/Spor sekmelerinde ikonlar yerine animasyonlu 3D emojiler (Google Noto Animated Emoji, **CC BY 4.0**, Lottie; oynatıcı jsDelivr `lottie-web@5.12.2` light). Normalde sabit; üstüne gelince oynar; bulunulan sayfanın öğesi sürekli oynar; dokunmatikte sırayla bir kez oynar. Yaylanan emoji, sol yeşil çizgi, parıltı, sırayla süzülerek açılış, Promosyonlar'da nabız noktası. |
| `src/theme/layout.css` | Eski sidebar hover kuralları kaldırıldı (emoji-menu.css'e taşındı). |

## 2026-12-16 (v9 - SPA hissi)

| Dosya | Güncelleme |
|-------|-----------|
| `src/nav/spa.js` | Gerçek SPA mümkün değil (test: `next.router.push` adresi ve RSC verisini değiştiriyor ama sitenin Shell'i içeriği yenilemiyor; platform kodu). Yerine: linkin üstüne gelince prerender (Speculation Rules, Chrome/Edge), destek yoksa prefetch; ana sayfalar önden prefetch; sol menü kaydırma konumu korunur; `dm-first` sınıfı (ilk giriş). |
| `src/nav/spa.css` | Sayfalar arası View Transition: menü ve üst bar sabit, içerik yumuşak geçer (yalnızca prerender edilen geçişlerde görünür). |
| `src/sidebar/emoji-menu.css` | Menü açılış animasyonu sadece oturumdaki ilk sayfada. |

## v11 · 16 Aralık 2026

- Slider için yazısız altı yeni görsel. Başlıklar, açıklamalar ve hedef bağlantılar kampanya verisinden gelir.
- 1232 × 360 masaüstü yerleşiminde metin 80–560 px arasında, okların dışında kalır. Mobilde açıklama gizlenir ve ilerleme göstergeleri kısalır.
- Ana figürler yükseklik boyunca korunur. Otomatik yakınlaştırma özel görsellerde kapalıdır.
