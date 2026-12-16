/* Sol menü "Promosyonlar": alt menü açmak yerine doğrudan promosyon sayfasına git */
document.addEventListener('click', function (e) {
    var btn = e.target.closest('.Sidebar__group > .Sidebar__navItem');
    if (!btn || !/promosyon/i.test(btn.textContent)) return;
    e.preventDefault();
    e.stopPropagation();
    location.href = '/tr/promotions/';
}, true);
