/* NYAKWAÏ TERRE CUITE — menu, recherche, annonces, filtres, avant/après, calcul du mur. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var R = document.documentElement.getAttribute('data-racine') || '';
  function el(n, c, t) { var e = document.createElement(n); if (c) e.className = c; if (t) e.textContent = t; return e; }

  /* ---- grand menu : survol à la souris, clic au doigt et au clavier ---- */
  var menu = $('.menu'), burger = $('.burger'), large = matchMedia('(min-width:1101px)'), attente;
  function ferme(sauf) {
    $$('.menu>div').forEach(function (d) {
      if (d === sauf) return;
      $('.volet', d).classList.remove('ouvert'); $('button', d).setAttribute('aria-expanded', 'false');
    });
  }
  function ouvre(d) { ferme(d); $('.volet', d).classList.add('ouvert'); $('button', d).setAttribute('aria-expanded', 'true'); }
  $$('.menu>div').forEach(function (d) {
    var survole = 0;
    d.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse' && large.matches) { clearTimeout(attente); attente = setTimeout(function () { survole = Date.now(); ouvre(d); }, 90); } });
    d.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse' && large.matches) { clearTimeout(attente); attente = setTimeout(ferme, 180); } });
    $('button', d).addEventListener('click', function () {
      clearTimeout(attente);
      /* le clic qui suit juste l'ouverture au survol ne doit pas refermer */
      if ($('.volet', d).classList.contains('ouvert') && Date.now() - survole > 500) ferme(); else ouvre(d);
    });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    var b = $('.menu [aria-expanded=true]'); ferme(); if (b) b.focus();
    if (menu.classList.contains('ouvert')) { bascule(false); burger.focus(); }
  });
  document.addEventListener('click', function (e) { if (large.matches && !e.target.closest('.menu')) ferme(); });
  function bascule(o) { menu.classList.toggle('ouvert', o); burger.setAttribute('aria-expanded', o); document.body.style.overflow = o ? 'hidden' : ''; }
  burger.addEventListener('click', function () { bascule(!menu.classList.contains('ouvert')); });
  menu.addEventListener('click', function (e) { if (e.target.closest('a')) bascule(false); });
  large.addEventListener('change', function () { bascule(false); ferme(); });

  /* ---- recherche dans tout le site : la liste ne se charge qu'à la première ouverture ---- */
  var boite = $('.rech'), champ = $('input', boite), liste = $('ul', boite), rien = $('p', boite), pages = null;
  function simple(t) { return t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/œ/g, 'oe'); }
  function cherche() {
    if (!pages) return;
    var mots = simple(champ.value).split(/\s+/).filter(Boolean);
    var t = pages.map(function (p) {
      var a = simple(p.t), b = simple(p.x), n = 0;
      for (var i = 0; i < mots.length; i++) { if (a.indexOf(mots[i]) >= 0) n += 5; else if (b.indexOf(mots[i]) >= 0) n += 1; else return null; }
      return { p: p, n: n };
    }).filter(Boolean).sort(function (a, b) { return b.n - a.n; }).slice(0, 8);
    liste.textContent = '';
    t.forEach(function (x) { var li = el('li'), a = el('a'); a.href = R + x.p.u; a.appendChild(el('b', '', x.p.t)); a.appendChild(document.createTextNode(x.p.d)); li.appendChild(a); liste.appendChild(li); });
    rien.hidden = t.length > 0;
  }
  $$('[data-rech]').forEach(function (b) {
    b.addEventListener('click', function () {
      boite.showModal(); champ.focus();
      if (!pages) fetch(R + 'recherche.json').then(function (r) { return r.json(); }).then(function (l) { pages = l; cherche(); }).catch(function () { rien.textContent = 'La recherche est indisponible pour le moment.'; rien.hidden = false; });
    });
  });
  champ.addEventListener('input', cherche);
  $('form', boite).addEventListener('submit', function (e) { e.preventDefault(); var a = $('a', liste); if (a) location.href = a.href; });
  $('.ferme', boite).addEventListener('click', function () { boite.close(); });
  boite.addEventListener('click', function (e) { if (e.target === boite) boite.close(); });

  /* ---- points de la mosaïque sur téléphone ---- */
  var mos = $('.mosaique'), pts = $$('.points i');
  if (mos) mos.addEventListener('scroll', function () { var k = Math.round(mos.scrollLeft / mos.clientWidth); pts.forEach(function (p, i) { p.classList.toggle('la', i === k); }); }, { passive: true });

  /* ---- avant / après le feu ---- */
  $$('.feu input').forEach(function (i) { i.addEventListener('input', function () { i.parentNode.style.setProperty('--x', i.value + '%'); }); });

  /* ---- filtres (catalogue, inspirations) ---- */
  $$('[data-filtre]').forEach(function (bloc) {
    var items = $$('[data-c]', bloc), nb = $('.compte b', bloc), mot = $('.filtres input', bloc), choix = '';
    function applique() {
      var q = mot ? simple(mot.value) : '', n = 0;
      items.forEach(function (i) { var v = (!choix || i.getAttribute('data-c').split(' ').indexOf(choix) >= 0) && (!q || simple(i.textContent).indexOf(q) >= 0); i.hidden = !v; if (v) n++; });
      nb.textContent = n;
    }
    $$('.filtres button', bloc).forEach(function (b) {
      b.addEventListener('click', function () { choix = b.value; $$('.filtres button', bloc).forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); applique(); });
      if (b.value && '#' + b.value === location.hash) b.click();
    });
    if (mot) mot.addEventListener('input', applique);
  });

  /* ---- annonces : la même liste que Facebook et Instagram, chacune à son heure ---- */
  var zones = $$('[data-annonces]');
  if (zones.length) {
    var SRC = zones[0].getAttribute('data-src') || 'https://mienyakwaiso.com/actualites/', annonces = [];
    var jour = function (d) { return new Date(d).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }); };
    var parues = function () { return annonces.filter(function (a) { return new Date(a.paraitLe) <= Date.now(); }).sort(function (a, b) { return b.paraitLe.localeCompare(a.paraitLe); }); };
    var photo = function (a) { var i = el('img'); i.src = SRC + encodeURIComponent(a.image); i.alt = 'Affiche : ' + a.titre; i.width = 1080; i.height = 1350; i.loading = 'lazy'; return i; };
    var carte = function (a) {
      var c = el('a', 'carte annonce'); c.href = R + 'actualites.html#' + a.id;
      var p = el('div', 'ph affiche'); p.appendChild(photo(a)); c.appendChild(p);
      var d = el('div', 'in'); d.appendChild(el('time', '', jour(a.paraitLe))); d.appendChild(el('h3', '', a.titre));
      var t = a.texte.replace(/\s+/g, ' '); d.appendChild(el('p', '', t.length > 130 ? t.slice(0, 130).replace(/\s\S*$/, '') + '…' : t));
      d.appendChild(el('span', 'suite', '→ Lire la suite')); c.appendChild(d); return c;
    };
    var entier = function (a) {
      var s = el('article', 'ligne'); s.id = a.id;
      var p = el('div', 'zoom'); p.appendChild(photo(a)); s.appendChild(p);
      var d = el('div', 'in'); d.appendChild(el('time', '', jour(a.paraitLe))); d.appendChild(el('h2', '', a.titre));
      var t = el('p', '', a.texte); t.style.whiteSpace = 'pre-line'; d.appendChild(t);
      var b = el('div', 'boutons'), v = el('a', 'btn', 'Demander mon devis'); v.href = R + 'contact.html#construire-au-pays';
      v.addEventListener('click', function () { try { sessionStorage.setItem('mkw-campagne', 'annonce ' + a.id); } catch (e) { /* stockage refusé */ } });
      b.appendChild(v); d.appendChild(b); s.appendChild(d); return s;
    };
    var vu = '', dessine = function () {
      var l = parues(), e = l.map(function (a) { return a.id + a.texte + a.image; }).join();
      if (e === vu) return; vu = e;
      zones.forEach(function (z) {
        var complet = z.getAttribute('data-annonces') === 'tout';
        $$('.annonce,article.ligne', z).forEach(function (x) { x.remove(); });
        var place = complet ? l : l.slice(0, 6);
        place.reverse().forEach(function (a) { z.insertBefore(complet ? entier(a) : carte(a), z.firstChild); });
        /* les dossiers complètent la dernière rangée, jamais plus de six cartes en tout */
        if (!complet) $$('.dossier', z).forEach(function (d, i) { d.hidden = i >= Math.max(0, 6 - place.length); });
      });
      if (location.hash) { var c = document.getElementById(decodeURIComponent(location.hash.slice(1))); if (c && c.closest('[data-annonces]')) c.scrollIntoView(); }
    };
    var relit = function () { fetch(SRC + 'actualites.json', { cache: 'no-cache' }).then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (l) { annonces = l; dessine(); }).catch(function () { /* la liste manque : les dossiers restent */ }); };
    relit(); setInterval(dessine, 30000); document.addEventListener('visibilitychange', function () { if (!document.hidden) relit(); });
  }

  /* ---- le calcul et le dessin du mur ---- */
  var f = $('#calcul');
  if (f) {
    var PAR_M2 = 55, MINI = 10, PORTE = 0.9 * 2.1, FENETRE = 1.2 * 1.2, toile = $('#mur'), cx = toile.getContext('2d');
    var fmt = function (n, d) { return n.toLocaleString('fr-FR', { maximumFractionDigits: d || 0 }); };
    var nb = function (n) { var v = parseFloat(String(f[n].value).replace(',', '.')); return v > 0 ? v : 0; };
    /* teintes relevées à l'œil sur nos photos : des rouges, quelques oranges, de rares briques flammées */
    var TEINTES = ['#B9583F', '#C4664A', '#AE4E38', '#CB7352', '#BF6046', '#A84A36', '#C96C4B', '#B65A45', '#D07E5B', '#9C4331', '#6E4038'];
    var hasard = function (i, j) { var x = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return x - Math.floor(x); };
    var dessineMur = function () {
      var L = toile.clientWidth, H = toile.clientHeight, k = Math.min(2, window.devicePixelRatio || 1);
      if (!L) return;
      toile.width = L * k; toile.height = H * k; cx.setTransform(k, 0, 0, k, 0, 0);
      var e = L < 600 ? L / 1.5 : L / 2.9, b = 0.227 * e, h = 0.067 * e, j = 0.01 * e, d = +f.pose.value;
      cx.fillStyle = f.joint.value; cx.fillRect(0, 0, L, H);
      for (var r = 0, y = H - h - j; y > -h; y -= h + j, r++) {
        var x = -(b + j) * (d ? (r * d) % 1 : 0);
        for (var c = 0; x < L; x += b + j, c++) {
          var a = hasard(r, c), t = TEINTES[a > 0.95 ? 10 : Math.floor(a / 0.95 * 10)];
          cx.fillStyle = t; cx.beginPath(); if (cx.roundRect) cx.roundRect(x, y, b, h, 1.5); else cx.rect(x, y, b, h); cx.fill();
          cx.fillStyle = 'rgba(255,225,200,.15)'; cx.fillRect(x + 1, y, b - 2, 1.5);
          cx.fillStyle = 'rgba(40,10,0,.2)'; cx.fillRect(x + 1, y + h - 2, b - 2, 2);
          for (var g = 0; g < 9; g++) { cx.fillStyle = g % 3 ? 'rgba(60,15,5,.16)' : 'rgba(255,215,190,.16)'; cx.fillRect(x + hasard(r + g, c * 3 + 1) * (b - 4) + 1, y + hasard(c + g, r * 5 + 2) * (h - 4) + 1, 1.5 + g % 3, 1.3); }
        }
      }
    };
    var calcule = function () {
      var direct = f.mode.value === 's';
      $('#par-murs').hidden = direct; $('#par-surface').hidden = !direct;
      var brut = direct ? nb('surface') : nb('longueur') * nb('hauteur'), vide = direct ? 0 : nb('portes') * PORTE + nb('fenetres') * FENETRE;
      var m2 = Math.max(0, Math.round((brut - vide) * 10) / 10), n = Math.ceil(m2 * PAR_M2 - 1e-6);
      $('#r-m2').textContent = fmt(m2, 1) + ' m²'; $('#r-n').textContent = fmt(n);
      $('#r-mini').textContent = m2 < MINI ? 'Nous vendons à partir de ' + MINI + ' m² de mur (550 briques).' : 'Le transport est chiffré à part, selon votre ville.';
      $('#r-wa').href = 'https://wa.me/2250585794969?text=' + encodeURIComponent('Bonjour, je souhaite mon prix au m² pour des briques de terre cuite.\nSurface de mur : ' + fmt(m2, 1) + ' m²\nBriques estimées : ' + fmt(n) + '\nPose : ' + pose + '\nLieu de livraison : ');
    };
    /* le nom de la pose choisie, pour le message */
    var pose = '', nomPose = function () { pose = $('input[name=pose]:checked', f).parentNode.textContent.trim(); };
    f.addEventListener('input', function () { nomPose(); calcule(); dessineMur(); });
    f.addEventListener('submit', function (e) { e.preventDefault(); });
    new ResizeObserver(dessineMur).observe(toile);
    nomPose(); calcule(); dessineMur();
  }
})();
