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
