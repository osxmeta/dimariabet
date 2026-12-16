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

/* Ana sayfa mı? (/ , /tr/ , /tr/casino/home/ , /tr/sports/home/) */
DM.isHome = /^\/(tr\/?)?$|\/(casino|sports)\/home\/?$/.test(location.pathname);

/* Kendi bölümünü React öğesinin yanına ekle; React yeniden çizip silerse geri koy.
   DM.mount('dm-x', '.Hero__heroPanel', 'beforebegin', function () { return el; }) */
DM.mount = function (id, sel, where, build) {
    var node;
    function put() {
        var ref = DM.$(sel);
        if (!ref || document.getElementById(id)) return;
        node = node || build();
        node.id = id;
        ref.insertAdjacentElement(where, node);
    }
    DM.waitFor(sel, put, 20000);
    var n = 0, t = setInterval(function () { put(); if (++n > 20) clearInterval(t); }, 1000);
};

/* SVG ikonlar (emoji her cihazda çıkmıyor): DM.icon('gift') */
var ICONS = {
    zap: '<path d="M13 2 3 14h9l-1 8 10-12h-9z"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
    btc: '<circle cx="12" cy="12" r="9"/><path d="M9.5 8h4a2 2 0 0 1 0 4h-4zm0 4h4.5a2 2 0 0 1 0 4H9.5zm0-4v8M11 6.5V8m2-1.5V8m-2 8v1.5m2-1.5v1.5"/>',
    headset: '<path d="M3 14v-2a9 9 0 0 1 18 0v2"/><path d="M21 15a2 2 0 0 1-2 2h-1v-6h1a2 2 0 0 1 2 2zM3 15a2 2 0 0 0 2 2h1v-6H5a2 2 0 0 0-2 2z"/>',
    slot: '<rect x="3" y="3" width="18" height="18" rx="4"/><circle cx="8" cy="8" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="16" cy="16" r="1.2"/>',
    cards: '<rect x="9" y="3" width="12" height="16" rx="2"/><path d="M9 6.5 4.6 7.6a2 2 0 0 0-1.4 2.4l2.6 10a2 2 0 0 0 2.4 1.5L13 20"/>',
    ball: '<circle cx="12" cy="12" r="9"/><path d="m12 7.5 4 2.9-1.5 4.6h-5L8 10.4z"/><path d="M12 3v4.5m4 2.9 4.5-1.5m-6 5.6 2.7 4m-7.7-4-2.7 4M8 10.4 3.5 8.9"/>',
    trophy: '<path d="M8 21h8m-4-4v4M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3"/>',
    gift: '<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13m-7-9v9h14v-9M12 8S10.5 3 8 3a2.5 2.5 0 0 0 0 5m4 0s1.5-5 4-5a2.5 2.5 0 0 1 0 5"/>',
    crown: '<path d="m3 7 4.5 4L12 4l4.5 7L21 7l-2 12H5z"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    flame: '<path d="M12 22c4 0 7-3 7-7 0-5-5-7-5-12-3 2-5 5-5 8-1-1-2-2-2-4-2 2-2 5-2 8 0 4 3 7 7 7z"/>'
};
DM.icon = function (n) {
    return '<svg class="dm-i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + ICONS[n] + '</svg>';
};
