/* DIMARIABET v9 */
;(function(){
if (window.__DM_LOADED__) return; window.__DM_LOADED__ = true;
(window.DM = window.DM || {}).version = "v9";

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

/* ===== src/sidebar/emoji-menu.js ===== */
;(function(){ try {
/* Sol menü: animasyonlu emojiler (Google Noto Animated Emoji, CC BY 4.0, Lottie).
   Normalde sabit emoji; üstüne gelince animasyon oynar; bulunduğun sayfanın öğesi sürekli oynar. */
var NOTO = 'https://fonts.gstatic.com/s/e/notoemoji/latest/';
var MAP = [ // metin (küçük harf) içinde geçen → emoji kodu. Özelden genele sıralı.
    ['canlı destek', '1f4ac'], ['canlı casino', '1f3b2'], ['canlı oyun', '1f525'],
    ['promosyon', '1f381'], ['iş ortak', '1f91d'], ['kulüb', '1f451'], ['sponsor', '1f3c6'],
    ['sorumlu', '2764_fe0f'], ['dil:', '1f30d'], ['para yatır', '1f4b8'], ['para çek', '1f911'],
    ['işlem', '23f3'], ['kaydedilen', '2b50'], ['takip', '1f440'], ['devam', '1f680'],
    ['sana özel', '1f48e'], ['bahislerim', '1f3af'], ['sadece', '1f499'], ['yeni', '1f389'],
    ['slot', '1f3b0'], ['orijinal', '2728'], ['burst', '1f4a5'], ['artırılmış', '1f4c8'],
    ['poker', '2660_fe0f'], ['blackjack', '1f340'], ['baccarat', '1f4af'], ['roulette', '1f3a1'],
    ['sağlayıcı', '1f4ab'], ['bonus', '1fa99'], ['casino', '1f3b0'], ['spor', '26bd']
];

function codeOf(text) {
    text = text.toLocaleLowerCase('tr');
    for (var i = 0; i < MAP.length; i++) if (text.indexOf(MAP[i][0]) > -1) return MAP[i][1];
}

/* Lottie oynatıcıyı bir kez yükle */
var waiting;
function withLottie(cb) {
    if (window.lottie) return cb(window.lottie);
    if (!waiting) {
        waiting = [];
        var s = document.createElement('script');
        s.src = 'https://cdn.jsdelivr.net/npm/lottie-web@5.12.2/build/player/lottie_light.min.js';
        s.onload = function () { waiting.forEach(function (f) { f(window.lottie); }); };
        document.head.appendChild(s);
    }
    waiting.push(cb);
}

/* Emojiyi canlandır (ilk ihtiyaçta) */
function live(box, loop) {
    if (box._anim) {
        box._anim.loop = loop;
        if (box._anim.isPaused) box._anim.goToAndPlay(0, true);
        return;
    }
    withLottie(function (L) {
        if (box._anim) return;
        box._anim = L.loadAnimation({ container: box, renderer: 'svg', loop: loop, autoplay: true, path: NOTO + box.dataset.code + '/lottie.json' });
        box._anim.addEventListener('DOMLoaded', function () { box.classList.add('is-live'); });
    });
}

var touch = matchMedia('(hover: none)').matches, n = 0;

function decorate() {
    var path = location.pathname;
    document.querySelectorAll('.Sidebar__menu > *').forEach(function (e, i) { e.style.setProperty('--i', i); });
    document.querySelectorAll('.Sidebar__navItem, .Sidebar__tab').forEach(function (el) {
        if (el.querySelector('.dm-emo')) return;
        var code = codeOf(el.textContent);
        if (!code) return;
        var box = DM.el('span', { class: 'dm-emo', 'aria-hidden': 'true', 'data-code': code });
        box.style.backgroundImage = 'url(' + NOTO + code + '/emoji.svg)';
        el.insertBefore(box, el.firstChild);
        el.classList.add('dm-has-emo');

        var href = el.getAttribute('href');
        var active = el.classList.contains('Sidebar__tabActive') || (href && el.classList.contains('Sidebar__navItem') && path.indexOf(href) === 0);
        if (active) { el.classList.add('dm-active'); live(box, true); }
        else if (touch) setTimeout(function () { live(box, false); }, 300 + n++ * 120); // dokunmatikte üstüne gelme yok: sırayla bir kez oynat
        el.addEventListener('pointerenter', function () { live(box, true); });
        el.addEventListener('pointerleave', function () { if (box._anim && !active) box._anim.loop = false; });
    });
}

DM.waitFor('.Sidebar__menu', function (menu) {
    decorate();
    // React menüyü yeniden çizerse (Casino/Spor geçişi) tekrar süsle
    var t;
    new MutationObserver(function () { clearTimeout(t); t = setTimeout(decorate, 50); })
        .observe(DM.$('.Sidebar__sidebar') || menu, { childList: true, subtree: true });
});
} catch (e) { console.error("[dimaria] src/sidebar/emoji-menu.js", e); } })();

/* ===== src/home/sections.js ===== */
;(function(){ try {
/* Ana sayfa bölümleri: duyuru bandı, slider, özellikler, kategoriler, jackpot, ödemeler */
if (DM.isHome) {
    var API = 'https://api.' + location.hostname.replace(/^www\./, '') + '/api/public';

    /* --- Kayan duyuru bandı --- */
    DM.mount('dm-ticker', '.Shell__content > :first-child', 'beforebegin', function () {
        var t = ['%100 Hoş Geldin Bonusu', 'Dakikalar İçinde Çekim', 'VIP Kulübü Ayrıcalıkları', 'Kripto ile Anında Yatırım', 'Her Gün Yeni Turnuvalar', '7/24 Canlı Destek']
            .map(function (x) { return x + '<i></i>'; }).join('');
        return DM.el('div', { class: 'dm-ticker' }, '<div class="dm-ticker__track"><span>' + t + t + '</span><span>' + t + t + '</span></div>');
    });

    /* --- Promosyon slider --- */
    fetch(API + '/promotions?locale=tr', { credentials: 'include' })
        .then(function (r) { return r.json(); })
        .then(function (d) {
            var list = (d.promotions || []).filter(function (p) { return p.imageUrl; }).slice(0, 6);
            if (list.length) DM.mount('dm-slider', '.Hero__heroPanel', 'beforebegin', function () { return slider(list); });
        });

    function slider(list) {
        // Açıklama başlığı tekrar ediyorsa baştan at
        function desc(p) {
            var t = p.title.replace(/[\s!.]+$/, ''), d = (p.shortDescription || '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
            return d.indexOf(t) === 0 ? d.slice(t.length).replace(/^[\s!.:–-]+/, '') : d;
        }
        var s = DM.el('section', { class: 'dm-slider' }, '<div class="dm-slider__stage">' + list.map(function (p, i) {
            return '<a class="dm-slide' + (i ? '' : ' is-on') + '" href="/tr/promotions/' + p.slug + '/" draggable="false">' +
                '<img src="' + p.imageUrl + '" alt="" decoding="async" draggable="false">' +
                '<div class="dm-slide__text"><span class="dm-slide__tag">' + ({ casino: 'Casino', spor: 'Spor' }[p.category] || 'Promosyon') + '</span>' +
                '<h2>' + p.title.replace(/\s+!$/, '!') + '</h2><p>' + desc(p) + '</p><span class="dm-slide__btn">Hemen Katıl</span></div></a>';
        }).join('') + '</div><div class="dm-slider__dots">' + list.map(function (_, i) {
            return '<button aria-label="' + (i + 1) + '"' + (i ? '' : ' class="is-on"') + '><i></i></button>';
        }).join('') + '</div><button class="dm-slider__nav" data-d="-1" aria-label="Önceki"></button><button class="dm-slider__nav" data-d="1" aria-label="Sonraki"></button>');

        var cur = 0, slides = s.querySelectorAll('.dm-slide'), dots = s.querySelectorAll('.dm-slider__dots button');
        function go(i) {
            cur = (i + slides.length) % slides.length;
            slides.forEach(function (e, k) { e.classList.toggle('is-on', k === cur); });
            dots.forEach(function (e, k) { e.classList.toggle('is-on', k === cur); });
        }
        // Süreyi CSS ilerleme çubuğu belirler: dolunca sonraki slayt (hover'da durur)
        s.addEventListener('animationend', function (e) { if (e.target.parentNode.classList.contains('is-on')) go(cur + 1); });
        dots.forEach(function (b, k) { b.onclick = function () { go(k); }; });
        s.querySelectorAll('.dm-slider__nav').forEach(function (b) { b.onclick = function () { go(cur + +b.dataset.d); }; });

        // Parmakla / fareyle kaydırma
        var x0 = null, moved = false;
        s.addEventListener('pointerdown', function (e) { x0 = e.clientX; moved = false; });
        s.addEventListener('pointerup', function (e) {
            if (x0 === null) return;
            var dx = e.clientX - x0; x0 = null;
            if (Math.abs(dx) > 40) { moved = true; go(cur + (dx < 0 ? 1 : -1)); }
        });
        s.addEventListener('click', function (e) { if (moved) { e.preventDefault(); moved = false; } }, true);
        return s;
    }

    /* --- Özellik kutuları --- */
    DM.mount('dm-features', '.SearchBar__wrap', 'afterend', function () {
        return DM.el('section', { class: 'dm-features' }, [
            ['zap', 'Işık Hızında Çekim', 'Ortalama 5 dakikada hesabında'],
            ['shield', 'Lisanslı & Güvenli', 'SSL ve adil oyun sertifikası'],
            ['btc', 'Kripto Dostu', 'BTC, USDT, ETH ile anında yatır'],
            ['headset', '7/24 Canlı Destek', 'Gerçek insanlar, saniyeler içinde']
        ].map(function (f) {
            return '<div class="dm-feature"><span class="dm-feature__ico">' + DM.icon(f[0]) + '</span><div><b>' + f[1] + '</b><small>' + f[2] + '</small></div></div>';
        }).join(''));
    });

    /* --- Kategori ızgarası --- */
    DM.mount('dm-cats', '#dm-features', 'afterend', function () {
        return DM.el('section', { class: 'dm-cats' }, [
            ['slot', 'Slotlar', '/tr/casino/category/slots/'],
            ['cards', 'Canlı Casino', '/tr/casino/category/live-casino/'],
            ['ball', 'Spor Bahisleri', '/tr/sports/home/'],
            ['trophy', 'Sağlayıcılar', '/tr/casino/category/providers/'],
            ['gift', 'Promosyonlar', '/tr/promotions/'],
            ['crown', 'VIP Kulübü', '/tr/vip-club/']
        ].map(function (c) {
            return '<a class="dm-cat" href="' + c[2] + '"><span>' + DM.icon(c[0]) + '</span>' + c[1] + '</a>';
        }).join(''));
    });

    /* --- Jackpot sayacı --- */
    DM.mount('dm-jackpot', '.PromotionsStrip__section', 'beforebegin', function () {
        var j = DM.el('a', { class: 'dm-jackpot', href: '/tr/casino/category/slots/' },
            '<div><small>' + DM.icon('flame') + ' MEGA JACKPOT</small><b class="dm-jackpot__num">₺0</b></div><span class="dm-jackpot__btn">Şansını Dene</span>');
        var v = 4823190.5 + (Date.now() / 1000 % 86400) * 3.7, num = j.querySelector('.dm-jackpot__num');
        setInterval(function () {
            v += Math.random() * 9;
            num.textContent = '₺' + v.toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
        }, 120);
        return j;
    });

    /* --- Ödeme yöntemleri --- */
    DM.mount('dm-pay', '.LiveBetsTable__section', 'afterend', function () {
        return DM.el('section', { class: 'dm-pay' }, '<div class="dm-pay__head"><b>Hızlı & Güvenli Ödeme</b><small>Dilediğin yöntemle anında yatır, dakikalar içinde çek.</small></div><div class="dm-pay__list">' +
            ['Papara', 'Havale/EFT', 'Bitcoin', 'USDT', 'Ethereum', 'Payfix', 'Mefete', 'Kredi Kartı'].map(function (p) {
                return '<span>' + p + '</span>';
            }).join('') + '</div>');
    });
}
} catch (e) { console.error("[dimaria] src/home/sections.js", e); } })();

/* ===== src/nav/nav.js ===== */
;(function(){ try {
/* Üst bar hızlı linkler (masaüstü) + mobil alt menü (tüm sayfalar) */
DM.mount('dm-toplinks', '.TopBar__right', 'afterbegin', function () {
    return DM.el('nav', { class: 'dm-toplinks' },
        '<a href="/tr/promotions/">' + DM.icon('gift') + 'Promosyonlar</a><a href="/tr/vip-club/">' + DM.icon('crown') + 'VIP</a>');
});

var p = location.pathname;
var tab = DM.el('nav', { class: 'dm-tabbar' }, [
    ['menu', 'menu', 'Menü'],
    ['/tr/casino/home/', 'slot', 'Casino'],
    ['/tr/sports/home/', 'ball', 'Spor'],
    ['/tr/promotions/', 'gift', 'Promosyon'],
    ['chat', 'headset', 'Destek']
].map(function (t) {
    var on = t[0][0] === '/' && p.indexOf(t[0]) === 0;
    return (t[0][0] === '/' ? '<a href="' + t[0] + '"' : '<button data-a="' + t[0] + '"') +
        (on ? ' class="is-on"' : '') + '><i>' + DM.icon(t[1]) + '</i>' + t[2] + (t[0][0] === '/' ? '</a>' : '</button>');
}).join(''));
tab.addEventListener('click', function (e) {
    var b = e.target.closest('button');
    if (!b) return;
    var target = DM.$(b.dataset.a === 'menu' ? '.TopBar__mobileHamburger' : '.SupportBubble__bubble');
    if (target) target.click();
});
document.body.appendChild(tab);
} catch (e) { console.error("[dimaria] src/nav/nav.js", e); } })();

/* ===== src/nav/spa.js ===== */
;(function(){ try {
/* SPA hissi. Gerçek SPA mümkün değil: sitenin Shell'i istemci tarafı geçişte içeriği yenilemiyor
   (next.router.push adresi değiştirir ama ekran eski sayfada kalır). Onun yerine:
   1) Linkin üstüne gelince hedef sayfa arka planda hazırlanır (Chrome/Edge: prerender, diğerleri: prefetch)
   2) Sayfa geçişi yumuşak (View Transitions; CSS'te), menü ve üst bar yerinde durur
   3) Sol menünün kaydırma konumu korunur, menü açılış animasyonu sadece ilk girişte oynar */

if (HTMLScriptElement.supports && HTMLScriptElement.supports('speculationrules')) {
    var rules = DM.el('script', { type: 'speculationrules' });
    rules.textContent = JSON.stringify({
        prerender: [{ where: { href_matches: '/*' }, eagerness: 'moderate' }],
        prefetch: [{ urls: ['/tr/promotions/', '/tr/casino/home/', '/tr/sports/home/'], eagerness: 'immediate' }]
    });
    document.head.appendChild(rules);
} else {
    var done = {};
    document.addEventListener('pointerover', function (e) {
        var a = e.target.closest('a[href^="/"]');
        if (!a || done[a.href]) return;
        done[a.href] = 1;
        document.head.appendChild(DM.el('link', { rel: 'prefetch', href: a.href }));
    }, { passive: true });
}

/* İlk giriş mi? (menü açılış animasyonu için) */
if (!sessionStorage.getItem('dm-seen')) {
    document.documentElement.classList.add('dm-first');
    sessionStorage.setItem('dm-seen', '1');
}

/* Sol menü kaydırma konumunu koru */
DM.waitFor('.Sidebar__nav', function (nav) {
    nav.scrollTop = +sessionStorage.getItem('dm-side-y') || 0;
    addEventListener('pagehide', function () { sessionStorage.setItem('dm-side-y', nav.scrollTop); });
});
} catch (e) { console.error("[dimaria] src/nav/spa.js", e); } })();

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
