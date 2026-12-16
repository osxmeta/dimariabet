# DIMARIABET — Özel CSS/JS Bundle Sistemi

Panelin **JS alanına sadece `dist/loader.js` girer** (CSS alanı boş kalır). Loader, GitHub'daki
versiyonlu bundle'ı jsDelivr üzerinden yükler. Site analizi: `../docs/`.

```
code/
├── build.config.js     ← AKTİF DOSYA LİSTESİ (CSS_FILES / JS_FILES, repo adı)
├── bundler.js          ← birleştirici (build + dev ortak)
├── build.js            ← dist/vN/ üretir, dist/loader.js'i yazar
├── dev-server.js       ← localhost:3000, src'den canlı bundle
├── src/
│   ├── core/base.css   ← ortak CSS
│   ├── core/core.js    ← window.DM yardımcıları (HER ZAMAN İLK JS)
│   └── <ozellik>/<ozellik>.css|js   ← yeni işler buraya, sonra build.config.js'e ekle
└── dist/
    ├── loader.js       ← PANELE YAPIŞTIRILAN KOD (<script> etiketi olmadan)
    ├── version.json
    └── v1/bundle.css, bundle.js
```

## Akış

1. `src/<ozellik>/` altına CSS/JS yaz, `build.config.js` listesine ekle.
2. Test: `npm run dev` → `localhost:3000`'deki bookmarklet'i sitede tıkla.
3. Yayın: `node build.js --new` → commit + push → build çıktısındaki 2 `purge.jsdelivr.net` adresini çağır (yoksa yeni klasör saatlerce 404 verir) → paneldeki loader'da `V = "vN"` yap.
4. Geri dönüş: paneldeki `V`'yi eski versiyona çevirmek yeterli (eski klasörler silinmez).

## Kurallar (bu siteye özel)

- Panel JS'i `(function(){'use strict';try{…}catch…})()` ile sarıyor → loader'a `<script>` yazma.
- Bundle'da her JS dosyası kendi IIFE + try/catch'inde: biri patlarsa diğerleri çalışır. Hata: konsolda `[dimaria] <dosya>`.
- Paylaşılan yardımcılar `window.DM`: `$`, `el()`, `waitFor()`, `isGuest(cb)`, `log()`.
- Sadece resmi `Folder__local` class'larını hedefle; `.btn`/`.card`/`.pill` gibi utility class'lar garanti dışı → kendi `dm-` class'larını yaz (`../docs/00-resmi-kurallar.md`).
- React'in node'larını silme/taşıma/`innerHTML` ile ezme; gizlemek için CSS, eklemek için `insertAdjacentElement`.
- Site her linkte tam yenileme yapar → kod her sayfada baştan çalışır; sonradan gelen öğeler için `DM.waitFor`.
- Seçiciler hash'siz `.Bilesen__sinif`; sayfa türü için `.Shell__shell[data-section="casino|spor|neutral"]`.
- Renkler için sitenin değişkenleri: `var(--brand)`, `var(--surface)`, `var(--text)`…
- Aynı versiyon klasörünün üstüne yazma (jsDelivr `@main` önbelleği ~12 saate kadar eski dosyayı verir); her yayın `--new`.

## Dokümantasyon

Tam doküman (modüller, görsel boyutları, sorun giderme): `../docs/index.html` (tarayıcıda aç).

### v10 tek dosya kurulumu

CDN yayını olmadan kurmak için ilgili sürümdeki `dist/v10/panel.js` içeriği mevcut loader'ın yerine tek başına girilir. CSS alanı boş kalır. Bu dosyayı loader ile birlikte çalıştırmayın. Panel boyut sınırı varsa önce CDN yayın akışını tamamlayıp küçük loader'ı kullanın.

`src/brand` içindeki logo ve altı metinsiz görsel derlemede gömülür. Slider eşleşmeleri `src/home/sections.js` içinde kampanya slug'ına göre tanımlıdır. Yeni kampanyalar panel görselini kullanır.
