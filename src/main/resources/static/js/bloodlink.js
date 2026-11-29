// ===== BloodLink : petits effets de la page =====

function majTeinte() {
    var max = document.documentElement.scrollHeight - window.innerHeight;
    var ratio = max > 0 ? window.scrollY / max : 0;
    var opacite = 0.9 - ratio * 0.35;
    document.documentElement.style.setProperty('--opacite-teinte', opacite.toFixed(3));
}
window.addEventListener('scroll', majTeinte, { passive: true });
window.addEventListener('resize', majTeinte);

function majMenu() {
    var chemin = window.location.pathname;
    var meilleur = null;
    document.querySelectorAll('.navbar .nav-link').forEach(function (lien) {
        var href = lien.getAttribute('href');
        if (href && chemin.indexOf(href) === 0) {
            if (meilleur == null || href.length > meilleur.getAttribute('href').length) {
                meilleur = lien;
            }
        }
    });
    if (meilleur != null) {
        meilleur.classList.add('active');
        meilleur.setAttribute('aria-current', 'page');
    }
}

document.addEventListener('DOMContentLoaded', function () {
    majTeinte();
    majMenu();
});
