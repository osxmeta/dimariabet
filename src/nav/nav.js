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
