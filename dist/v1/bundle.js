/* DIMARIABET v1 */
;(function(){
if (window.__DM_LOADED__) return; window.__DM_LOADED__ = true;
(window.DM = window.DM || {}).version = "v1";

/* ===== src/core/core.js ===== */
;(function(){ try {
/* ============================================================
   DIMARIABET - core.js
   Diğer bütün JS dosyalarının kullandığı yardımcılar: window.DM
   Bu dosya build sırasında İLK sıraya konur.
   ============================================================ */

var DM = window.DM || {};
window.DM = DM;

DM.version = DM.version || 'dev';

DM.$ = function (sel, root) { return (root || document).querySelector(sel); };
DM.$$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

DM.log = function () {
    var a = Array.prototype.slice.call(arguments);
    a.unshift('[dimaria]');
    console.log.apply(console, a);
};

/** Seçici DOM'a girince cb(el) çalıştırır (bir kez). timeout ms sonra vazgeçer. */
DM.waitFor = function (sel, cb, timeout) {
    var el = DM.$(sel);
    if (el) { cb(el); return; }
    var ob = new MutationObserver(function () {
        var e = DM.$(sel);
        if (e) { ob.disconnect(); cb(e); }
    });
    ob.observe(document.body, { childList: true, subtree: true });
    setTimeout(function () { ob.disconnect(); }, timeout || 15000);
};

/**
 * fn'i hemen ve her DOM değişiminden sonra (80ms throttle) çalıştırır.
 * Modallar, "Daha Fazla Yükle", sekme değişimi gibi dinamik şeyler için.
 * fn idempotent olmalı (eklediğin öğe varsa tekrar ekleme).
 */
DM.onDom = (function () {
    var list = [], t = null, started = false;
    function runAll() {
        t = null;
        list.forEach(function (f) {
            try { f(); } catch (e) { console.error('[dimaria] onDom', e); }
        });
    }
    return function (fn) {
        list.push(fn);
        try { fn(); } catch (e) { console.error('[dimaria] onDom', e); }
        if (started) return;
        started = true;
        new MutationObserver(function () {
            if (!t) t = setTimeout(runAll, 80);
        }).observe(document.body, { childList: true, subtree: true });
    };
})();

/** Sayfa bilgisi */
DM.path = function () { return location.pathname; };
DM.section = function () {           // 'neutral' | 'casino' | 'spor'
    var s = DM.$('.Shell__shell');
    return s ? s.getAttribute('data-section') : null;
};
DM.isGuest = function () {           // TopBar'da Giriş/Kayıt butonları varsa misafir
    return !!DM.$('.TopBar__right .btn-brand');
};
DM.isMobile = function () { return window.matchMedia('(max-width: 1024px)').matches; };

/** Basit element oluşturucu: DM.el('div', {id:'x', class:'y'}, 'metin') */
DM.el = function (tag, attrs, html) {
    var e = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) { e.setAttribute(k, attrs[k]); });
    if (html != null) e.innerHTML = html;
    return e;
};

document.documentElement.setAttribute('data-dm', DM.version);
} catch (e) { console.error("[dimaria] src/core/core.js", e); } })();

/* ===== src/popup/popup.js ===== */
;(function(){ try {
/* ============================================================
   DIMARIABET - Hoş geldin popup'ı  (src/popup/popup.css ile)
   - Sitenin kendi promosyon API'sinden içerik çeker (öne çıkan: hoş geldin bonusu)
   - Oturum başına 1 kez gösterilir (sessionStorage)
   - ?dmtest=1 → her seferinde zorla göster (test için)
   ============================================================ */

var KEY = 'dm-popup-shown';
var PREFERRED_SLUG = '100-percent-welcome-bonus';
var DELAY = 1500;

var force = new URLSearchParams(location.search).get('dmtest') === '1';
var seen = false;
try { seen = sessionStorage.getItem(KEY) === '1'; } catch (e) {}

if (force || !seen) {
    setTimeout(start, DELAY);
}

function start() {
    if (DM.$('#dm-popup')) return;
    var api = 'https://api.' + location.hostname.replace(/^www\./, '');
    fetch(api + '/api/public/promotions?page=home&locale=tr', { credentials: 'include' })
        .then(function (r) { return r.json(); })
        .then(function (d) {
            var list = (d && d.promotions) || [];
            var p = list.filter(function (x) { return x.slug === PREFERRED_SLUG; })[0] ||
                    list.filter(function (x) { return x.imageUrl; })[0];
            show(p);
        })
        .catch(function (e) {
            console.error('[dimaria] popup', e);
            show(null);
        });
}

function plain(html) {
    var t = document.createElement('div');
    t.innerHTML = String(html || '').replace(/<br\s*\/?>/gi, ' ');
    return (t.textContent || '').replace(/\s+/g, ' ').trim();
}

function show(p) {
    if (DM.$('#dm-popup')) return;
    // Giriş/Kayıt modalı açıksa onun üstüne binme
    if (DM.$('.AuthModal__overlay')) {
        setTimeout(function () { show(p); }, 2000);
        return;
    }

    var title = p ? p.title : 'DimariaBet\'e Hoş Geldin!';
    var desc = p ? plain(p.shortDescription) : '15.000\'den fazla casino oyunu ve spor bahisleri seni bekliyor.';
    if (desc.length > 170) desc = desc.slice(0, 167) + '…';
    var href = p ? '/tr/promotions/' + p.slug + '/' : '/tr/promotions/';

    var ov = DM.el('div', { id: 'dm-popup', class: 'dm-popup-overlay', role: 'dialog', 'aria-modal': 'true' });
    var box = DM.el('div', { class: 'dm-popup' });

    if (p && p.imageUrl) {
        var img = DM.el('img', { class: 'dm-popup__img', alt: '' });
        img.src = p.imageUrl;
        box.appendChild(img);
    }

    var body = DM.el('div', { class: 'dm-popup__body' });
    body.appendChild(DM.el('span', { class: 'dm-popup__badge' }, 'Özel Fırsat'));
    var h = DM.el('h3', { class: 'dm-popup__title' }); h.textContent = title; body.appendChild(h);
    var ds = DM.el('p', { class: 'dm-popup__desc' }); ds.textContent = desc; body.appendChild(ds);

    var actions = DM.el('div', { class: 'dm-popup__actions' });
    var detail = DM.el('a', { class: 'btn btn-surface', href: href }, 'Detaylar');
    actions.appendChild(detail);
    if (DM.isGuest()) {
        var reg = DM.el('button', { class: 'btn btn-brand', type: 'button' }, 'Hemen Kayıt Ol');
        reg.addEventListener('click', function () {
            close();
            var b = DM.$('.TopBar__right .btn-brand');
            if (b) b.click();
        });
        actions.appendChild(reg);
    } else {
        detail.className = 'btn btn-brand';
    }
    body.appendChild(actions);
    box.appendChild(body);

    var x = DM.el('button', { class: 'dm-popup__close', type: 'button', 'aria-label': 'Kapat' }, '&times;');
    x.addEventListener('click', close);
    box.appendChild(x);

    ov.appendChild(box);
    ov.addEventListener('click', function (e) { if (e.target === ov) close(); });
    document.addEventListener('keydown', onKey);
    document.body.appendChild(ov);
    requestAnimationFrame(function () { ov.classList.add('dm-open'); });

    try { sessionStorage.setItem(KEY, '1'); } catch (e) {}
    DM.log('popup gösterildi', p ? p.slug : '(yedek içerik)');

    function onKey(e) { if (e.key === 'Escape') close(); }
    function close() {
        document.removeEventListener('keydown', onKey);
        ov.classList.remove('dm-open');
        setTimeout(function () { if (ov.parentNode) ov.parentNode.removeChild(ov); }, 250);
    }
}
} catch (e) { console.error("[dimaria] src/popup/popup.js", e); } })();
})();
