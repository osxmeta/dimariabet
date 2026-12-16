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
