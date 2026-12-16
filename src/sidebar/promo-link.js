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
