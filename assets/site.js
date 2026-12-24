(function () {
  // Menu mobile
  var burger = document.querySelector('.burger'), menu = document.getElementById('menu');
  function ouvrir(oui) {
    menu.classList.toggle('ouvert', oui);
    burger.setAttribute('aria-expanded', oui);
    burger.textContent = oui ? 'Fermer' : 'Menu';
  }
  if (burger) {
    burger.addEventListener('click', function () { ouvrir(!menu.classList.contains('ouvert')); });
    menu.addEventListener('click', function (e) { if (e.target.closest('a')) ouvrir(false); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menu.classList.contains('ouvert')) { ouvrir(false); burger.focus(); }
    });
  }

  // Galerie : photo en grand
  var dlg = document.getElementById('photo');
  if (dlg && dlg.showModal) {
    var vues = [].slice.call(document.querySelectorAll('.galerie button, .galerie-photo button')), n = 0;
    var img = dlg.querySelector('img'), legende = dlg.querySelector('p');
    var montrer = function (i) {
      n = (i + vues.length) % vues.length;
      img.src = vues[n].dataset.grand;
      img.alt = vues[n].querySelector('img').alt;
      legende.textContent = vues[n].parentNode.querySelector('figcaption').textContent;
    };
    vues.forEach(function (b, i) { b.addEventListener('click', function () { montrer(i); dlg.showModal(); }); });
    dlg.addEventListener('click', function (e) {
      var a = e.target.dataset.action;
      if (a === 'prec') montrer(n - 1);
      else if (a === 'suiv') montrer(n + 1);
      else if (a === 'fermer' || e.target === dlg) dlg.close();
    });
    dlg.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') montrer(n - 1);
      if (e.key === 'ArrowRight') montrer(n + 1);
    });
  }

  // Google Maps : chargé seulement après un clic (cookies)
  var bouton = document.getElementById('voir-carte');
  if (bouton) bouton.addEventListener('click', function () {
    var f = document.createElement('iframe');
    f.title = 'Plan d’accès au Tennis Club Roy d’Espagne';
    f.src = 'https://www.google.com/maps?q=Tennis+Club+Roy+d%27Espagne+1+All%C3%A9es+Granados+13008+Marseille&output=embed';
    f.referrerPolicy = 'no-referrer-when-downgrade';
    f.allowFullscreen = true;
    document.getElementById('carte').replaceChildren(f);
  });
})();
