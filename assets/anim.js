// Animations au défilement. Rien n'est masqué dans le HTML : c'est ce script qui cache, juste avant de révéler.
(function () {
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var tous = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var DUREE = 2600, RETARDS = [0, 60, 110, 155, 195, 230];
  var retard = function (i) { return RETARDS[Math.min(i, RETARDS.length - 1)]; };
  var armes = new Set();

  function nettoyer(e) {
    armes.delete(e);
    e.classList.remove('a', 'vu', 'a-monte', 'a-photo', 'a-trait');
    tous('.trace', e).forEach(function (t) { t.remove(); });
    tous('path', e).forEach(function (p) { p.style.removeProperty('visibility'); });
  }
  function reveler(e, d) {
    obs.unobserve(e);
    e.style.setProperty('--d', d + 'ms');
    e.classList.add('vu');
    if (e.suite) e.suite.forEach(function (x, i) { x.style.setProperty('--d', d + retard(i) + 'ms'); x.classList.add('vu'); });
    setTimeout(function () { nettoyer(e); (e.suite || []).forEach(nettoyer); }, DUREE);
  }
  var obs = new IntersectionObserver(function (entrees) {
    var i = 0;
    entrees.forEach(function (x) {
      if (x.isIntersecting) reveler(x.target, retard(i++));
      // Dépassé d'un coup (lien vers une section, retour en arrière) : affiché sans attendre
      else if (x.boundingClientRect.height && x.boundingClientRect.bottom < 0) { obs.unobserve(x.target); nettoyer(x.target); (x.target.suite || []).forEach(nettoyer); }
    });
  }, { rootMargin: '0px 0px -12% 0px' });

  // Une page cachée (aperçu) n'a pas de position : elle est préparée comme si elle était sous l'écran
  var sousEcran = function (e) { var r = e.getBoundingClientRect(); return !r.height || r.top > innerHeight * .88; };
  function armer(e, genre) {
    if (armes.has(e) || !sousEcran(e)) return;
    armes.add(e); e.classList.add('a', genre); obs.observe(e);
  }

  // Photos : elles se découvrent de haut en bas
  tous('main .duo figure, .large-photo, .archives figure, .galerie figure, .moniteurs > li').forEach(function (e) { armer(e, 'a-photo'); });
  // Portraits : tous ensemble, car on les fait glisser de côté sur téléphone
  tous('.portraits').forEach(function (u) {
    if (!sousEcran(u)) return;
    u.suite = [].slice.call(u.children);
    u.suite.forEach(function (li) { armes.add(li); li.classList.add('a', 'a-photo'); });
    armes.add(u); obs.observe(u);
  });
  // Tableaux de prix, frise et fiches : le trait se trace, puis le texte arrive
  tous('.tarifs, .fiches > div, .frise > li').forEach(function (e) {
    e.style.setProperty('--ep', getComputedStyle(e).borderTopWidth);
    [].slice.call(e.children).forEach(function (c, i) { c.style.setProperty('--r', retard(i) + 'ms'); });
    armer(e, 'a-trait');
  });
  // Textes et blocs
  tous('main .tete, main .duo > .texte, .encart, .partenaires > li, .court > h2').forEach(function (e) {
    if (!e.parentElement.closest('.a')) armer(e, 'a-monte');
  });

  // Le terrain : chaque ligne du dessin devient un trait qui s'allonge
  tous('.court').forEach(function (c) {
    if (!sousEcran(c)) return;
    var nav = c.querySelector('nav');
    tous('svg', nav).forEach(function (svg) {
      var plein = svg.querySelector('path:not(.filet)'), filet = svg.querySelector('.filet');
      var x = 0, y = 0, x0 = 0, y0 = 0, n = 0;
      var trait = function (ax, ay, bx, by) {
        var p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        p.setAttribute('d', 'M' + ax + ' ' + ay + 'L' + bx + ' ' + by);
        p.setAttribute('class', 'trace');
        p.style.transformOrigin = ax + 'px ' + ay + 'px';
        p.style.setProperty('--zero', ay === by ? 'scaleX(0)' : 'scaleY(0)');
        p.style.setProperty('--t', n++ * 45 + 'ms');
        svg.insertBefore(p, filet);
      };
      (plein.getAttribute('d').match(/M[^A-Z]+|[HV][^A-Z]+|Z/g) || []).forEach(function (o) {
        var v = (o.match(/-?[\d.]+/g) || []).map(Number), k = o[0];
        if (k === 'M') { x = x0 = v[0]; y = y0 = v[1]; }
        if (k === 'H') { trait(x, y, v[0], y); x = v[0]; }
        if (k === 'V') { trait(x, y, x, v[0]); y = v[0]; }
        if (k === 'Z') { trait(x, y, x0, y0); x = x0; y = y0; }
      });
      plein.style.visibility = 'hidden';
      var b = svg.viewBox.baseVal;
      filet.style.transformOrigin = b.width / 2 + 'px ' + b.height / 2 + 'px';
      filet.style.setProperty('--zero', svg.classList.contains('large') ? 'scaleY(0)' : 'scaleX(0)');
    });
    tous(':scope > a', nav).forEach(function (a, i) {
      [].slice.call(a.children).forEach(function (t, j) { t.style.setProperty('--d', 650 + retard(i) * 1.5 + j * 40 + 'ms'); });
    });
    c.classList.add('a'); armes.add(c);
    // On attend de bien voir le terrain avant de le tracer
    var o = new IntersectionObserver(function (l) {
      var r = l[l.length - 1];
      if (r.isIntersecting) { o.disconnect(); c.classList.add('vu'); setTimeout(function () { nettoyer(c); }, DUREE); }
      else if (r.boundingClientRect.height && r.boundingClientRect.bottom < 0) { o.disconnect(); nettoyer(c); }
    }, { rootMargin: '0px 0px -30% 0px' });
    o.observe(nav);
  });

  // Impression : tout doit être visible
  addEventListener('beforeprint', function () { Array.from(armes).forEach(nettoyer); });
})();
