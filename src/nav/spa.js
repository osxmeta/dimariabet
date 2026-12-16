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
