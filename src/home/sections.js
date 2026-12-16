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
    var artwork = {
        '1000-tl-birthday-bonus': { desktop: '@brand/birthday.webp', mobile: '@brand/birthdaymobile.webp' },
        '15-percent-instant-sports-loss-bonus': { desktop: '@brand/sport.webp', mobile: '@brand/sportmobile.webp' },
        'withdrawal-limits-have-been-updated': { desktop: '@brand/vault.webp', mobile: '@brand/vaultmobile.webp' },
        '30-percent-wager-free-instant-loss-bonus': { desktop: '@brand/casino.webp', mobile: '@brand/casinomobile.webp' },
        'extra-deposit-freespins': { desktop: '@brand/olympus.webp', mobile: '@brand/olympusmobile.webp' },
        '100-percent-welcome-bonus': { desktop: '@brand/zeusdark.webp', mobile: '@brand/zeusmobile.webp' }
    };
    function slideImage(p) {
        return Object.prototype.hasOwnProperty.call(artwork, p.slug) ? artwork[p.slug].desktop : p.imageUrl;
    }
    fetch(API + '/promotions?locale=tr', { credentials: 'include' })
        .then(function (r) { return r.json(); })
        .then(function (d) {
            var list = (d.promotions || []).filter(slideImage).slice(0, 6);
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
                '<img alt="" decoding="async" draggable="false">' +
                '<div class="dm-slide__text"><span class="dm-slide__tag">' + ({ casino: 'Casino', spor: 'Spor' }[String(p.category).toLowerCase()] || 'Promosyon') + '</span>' +
                '<h2>' + p.title.replace(/\s+!$/, '!') + '</h2><p>' + desc(p) + '</p><span class="dm-slide__btn">Hemen Katıl</span></div></a>';
        }).join('') + '</div><div class="dm-slider__dots">' + list.map(function (_, i) {
            return '<button aria-label="' + (i + 1) + '"' + (i ? '' : ' class="is-on"') + '><i></i></button>';
        }).join('') + '</div><button class="dm-slider__nav" data-d="-1" aria-label="Önceki"></button><button class="dm-slider__nav" data-d="1" aria-label="Sonraki"></button>');

        var cur = 0, slides = s.querySelectorAll('.dm-slide'), dots = s.querySelectorAll('.dm-slider__dots button');
        slides.forEach(function (slide, i) {
            var image = slide.querySelector('img'), p = list[i];
            var src = slideImage(p);
            if (src !== p.imageUrl) {
                slide.classList.add('dm-slide--brand');
                slide.dataset.campaign = p.slug;
                var picture = DM.el('picture');
                var mobile = DM.el('source', { media: '(max-width: 500px)', srcset: artwork[p.slug].mobile });
                slide.insertBefore(picture, image);
                picture.appendChild(mobile);
                picture.appendChild(image);
                image.onerror = function () {
                    mobile.remove();
                    image.onerror = null;
                    slide.classList.remove('dm-slide--brand');
                    delete slide.dataset.campaign;
                    if (p.imageUrl) image.src = p.imageUrl;
                };
            }
            image.src = src;
        });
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
