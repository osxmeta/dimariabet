/* DIMARIABET v3 */
;(function(){
if (window.__DM_LOADED__) return; window.__DM_LOADED__ = true;
(window.DM = window.DM || {}).version = "v3";

/* ===== src/core/core.js ===== */
;(function(){ try {
/* DIMARIABET - core.js : ortak yardımcılar (window.DM). Her zaman ilk JS. */

var DM = window.DM || {};
window.DM = DM;

DM.$ = function (sel, root) { return (root || document).querySelector(sel); };

DM.log = function (msg) { console.log('[dimaria]', msg); };

/* Element oluştur: DM.el('div', {class:'x'}, 'html') */
DM.el = function (tag, attrs, html) {
    var e = document.createElement(tag);
    for (var k in attrs || {}) e.setAttribute(k, attrs[k]);
    if (html != null) e.innerHTML = html;
    return e;
};

/* Seçici DOM'a gelince cb(el) — bir kez */
DM.waitFor = function (sel, cb, timeout) {
    var el = DM.$(sel);
    if (el) return cb(el);
    var ob = new MutationObserver(function () {
        var e = DM.$(sel);
        if (e) { ob.disconnect(); cb(e); }
    });
    ob.observe(document.body, { childList: true, subtree: true });
    setTimeout(function () { ob.disconnect(); }, timeout || 15000);
};

/* Misafir mi? (resmi API: giriş yoksa /auth/me 401 döner) */
DM.isGuest = function (cb) {
    var api = 'https://api.' + location.hostname.replace(/^www\./, '');
    fetch(api + '/api/public/auth/me', { credentials: 'include' })
        .then(function (r) { cb(!r.ok); })
        .catch(function () { cb(true); });
};

document.documentElement.setAttribute('data-dm', DM.version || 'dev');
} catch (e) { console.error("[dimaria] src/core/core.js", e); } })();

/* ===== src/sidebar/promo-link.js ===== */
;(function(){ try {
/* Sol menü "Promosyonlar": alt menü açmak yerine doğrudan promosyon sayfasına git */
function isPromo(btn) { return btn && /promosyon/i.test(btn.textContent); }

// Grubu işaretle → promo-link.css ok ikonunu ve alt listeyi gizler
function mark() {
    document.querySelectorAll('.Sidebar__group').forEach(function (g) {
        if (isPromo(g.querySelector('.Sidebar__navItem'))) g.setAttribute('data-dm-promo', '');
    });
}
DM.waitFor('.Sidebar__group', mark);

document.addEventListener('click', function (e) {
    var btn = e.target.closest('.Sidebar__group > .Sidebar__navItem');
    if (!isPromo(btn)) return;
    e.preventDefault();
    e.stopPropagation();
    location.href = '/tr/promotions/';
}, true);
} catch (e) { console.error("[dimaria] src/sidebar/promo-link.js", e); } })();

/* ===== src/popup/popup.js ===== */
;(function(){ try {
/* DIMARIABET - Hoş geldin popup'ı (popup.css ile)
   Oturum başına 1 kez; ?dmtest=1 ile her açılışta. */

var KEY = 'dm-popup-shown';
var SLUG = '100-percent-welcome-bonus';
var API = 'https://api.' + location.hostname.replace(/^www\./, '');

var force = location.search.indexOf('dmtest=1') > -1;
if (force || sessionStorage.getItem(KEY) !== '1') setTimeout(load, 1500);

function load() {
    fetch(API + '/api/public/promotions?page=home&locale=tr', { credentials: 'include' })
        .then(function (r) { return r.json(); })
        .then(function (d) {
            var list = d.promotions || [];
            var p = list.filter(function (x) { return x.slug === SLUG; })[0] ||
                    list.filter(function (x) { return x.imageUrl; })[0];
            if (p) DM.isGuest(function (guest) { show(p, guest); });
        });
}

function show(p, guest) {
    if (DM.$('#dm-popup')) return;
    if (DM.$('.AuthModal__overlay')) return setTimeout(function () { show(p, guest); }, 2000);

    var tmp = DM.el('div', {}, String(p.shortDescription || '').replace(/<br\s*\/?>/gi, ' '));
    var desc = tmp.textContent.replace(/\s+/g, ' ').trim();
    if (desc.length > 170) desc = desc.slice(0, 167) + '…';

    var ov = DM.el('div', { id: 'dm-popup', class: 'dm-popup-overlay' },
        '<div class="dm-popup">' +
            (p.imageUrl ? '<img class="dm-popup__img" alt="" src="' + p.imageUrl + '">' : '') +
            '<div class="dm-popup__body">' +
                '<span class="dm-popup__badge">Özel Fırsat</span>' +
                '<h3 class="dm-popup__title"></h3>' +
                '<p class="dm-popup__desc"></p>' +
                '<div class="dm-popup__actions">' +
                    '<a class="dm-popup__btn" href="/tr/promotions/' + p.slug + '/">Detaylar</a>' +
                    (guest ? '<button type="button" class="dm-popup__btn dm-popup__btn--primary" data-dm="kayit">Hemen Kayıt Ol</button>' : '') +
                '</div>' +
            '</div>' +
            '<button type="button" class="dm-popup__close" aria-label="Kapat">&times;</button>' +
        '</div>');
    DM.$('.dm-popup__title', ov).textContent = p.title;
    DM.$('.dm-popup__desc', ov).textContent = desc;

    function close() {
        ov.classList.remove('dm-open');
        setTimeout(function () { ov.remove(); }, 250);
    }
    ov.addEventListener('click', function (e) {
        if (e.target === ov || e.target.closest('.dm-popup__close')) close();
        if (e.target.closest('[data-dm="kayit"]')) {
            close();
            var btns = document.querySelectorAll('.TopBar__right button');   // Kayıt = TopBar'daki son buton
            if (btns.length) btns[btns.length - 1].click();
        }
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); }, { once: true });

    document.body.appendChild(ov);
    requestAnimationFrame(function () { ov.classList.add('dm-open'); });
    sessionStorage.setItem(KEY, '1');
}
} catch (e) { console.error("[dimaria] src/popup/popup.js", e); } })();
})();
