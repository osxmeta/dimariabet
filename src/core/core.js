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
