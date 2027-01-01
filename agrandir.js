/* Agrandir une photo d'un clic ou d'un doigt : briques, produits, catalogue, réalisations.
   La MÊME copie sur mienyakwaiso.com et terrecuite.ci.
   Une photo agrandie se touche une seconde fois pour s'approcher, puis se déplace au doigt. */
(function () {
  'use strict';
  if (!window.HTMLDialogElement) return;
  var CHOIX = '.briq14 button img,.briq-mos img,.prod__ph img,.hcell img,.biblio img,.zoom img,.preuve img,' +
    '.gal__grid img,.mkw-actu img,.mai__ph img,.hero__bg img';
  var GROUPE = '.briq14,.briq-mos,.gamme,.heritage,.biblio,.gal__grid,.maisons,.mkw-actus';

  var css = document.createElement('style');
  css.textContent =
    '.agr{border:0;padding:0;margin:0;width:100vw;height:100vh;height:100dvh;max-width:none;max-height:none;background:#fff;color:#1B3550;overflow:hidden}' +
    '.agr::backdrop{background:#fff}' +
    '.agr[open]{display:grid;grid-template-rows:minmax(0,1fr) auto}' +
    '.agr .vue{overflow:auto;display:flex;touch-action:pan-x pan-y pinch-zoom;overscroll-behavior:contain;background:#F4F8FC}' +
    '.agr .vue img{margin:auto;max-width:100%;max-height:100%;object-fit:contain;cursor:zoom-in;flex:none}' +
    '.agr .vue.pres img{max-width:none;max-height:none;cursor:zoom-out}' +
    '.agr .bas{display:flex;align-items:center;gap:10px;padding:10px 14px calc(10px + env(safe-area-inset-bottom,0px));border-top:4px solid #FF9B00;background:#fff}' +
    '.agr .lég{flex:1;min-width:0;font:600 15px/1.35 "Public Sans",system-ui,sans-serif;text-align:center}' +
    '.agr .lég small{display:block;font-weight:400;font-size:13px;color:#4C5F72}' +
    '.agr button{flex:none;width:48px;height:48px;border:0;border-radius:50%;background:#318CE7;color:#04213F;font:700 24px/1 system-ui,sans-serif;cursor:pointer}' +
    '.agr .x{position:absolute;top:12px;right:12px;z-index:2;box-shadow:0 4px 16px rgba(27,53,80,.3)}' +
    '.agr button:focus-visible{outline:3px solid #FF9B00;outline-offset:2px}' +
    '[data-agr]{cursor:zoom-in}' +
    '.agr-cadre{position:relative}' +
    '.agr-cadre>.loupe{position:absolute;right:8px;top:8px;width:34px;height:34px;border-radius:50%;background:rgba(255,255,255,.94);display:flex;align-items:center;justify-content:center;pointer-events:none;padding:0;box-shadow:0 2px 8px rgba(27,53,80,.25);inset:8px 8px auto auto;z-index:2}' +
    '.mai .agr-cadre>.loupe{pointer-events:auto;cursor:zoom-in;width:42px;height:42px}.mai [data-agr]{cursor:pointer}' +
    '.agr-cadre>.loupe svg{width:18px;height:18px;display:block}';
  document.head.appendChild(css);

  var d = document.createElement('dialog');
  d.className = 'agr';
  d.setAttribute('aria-label', 'Photo agrandie');
  d.innerHTML = '<div class="vue"><img alt=""></div><button type="button" class="x" aria-label="Fermer">×</button>' +
    '<div class="bas"><button type="button" class="av" aria-label="Photo précédente">‹</button>' +
    '<div class="lég" aria-live="polite"></div>' +
    '<button type="button" class="ap" aria-label="Photo suivante">›</button></div>';
  document.body.appendChild(d);
  var vue = d.querySelector('.vue'), im = vue.querySelector('img'), leg = d.querySelector('.lég');
  var av = d.querySelector('.av'), ap = d.querySelector('.ap'), liste = [], n = 0;

  /* les vignettes de la briqueterie ont une grande version à côté */
  function grande(i) {
    var b = i.closest('[data-g]');
    return b ? b.getAttribute('data-g') : (i.getAttribute('src') || '').replace('/briqueterie/p/', '/briqueterie/');
  }
  function titre(i) {
    var c = i.closest('.prod,figure,.mai,.mkw-actu,.briq14 button');
    var t = c && c.querySelector('h3,h4,b');
    return t ? t.textContent.trim() : '';
  }
  function montre(k) {
    n = (k + liste.length) % liste.length;
    var i = liste[n], t = titre(i), s = i.getAttribute('data-note');
    loin();
    im.src = grande(i); im.alt = i.alt;
    leg.textContent = t || i.alt;
    var p = document.createElement('small');
    p.textContent = (s ? s + ' · ' : '') + (liste.length > 1 ? (n + 1) + ' / ' + liste.length + ' · ' : '') + 'touchez la photo pour l’approcher';
    leg.appendChild(p);
    av.style.visibility = ap.style.visibility = liste.length > 1 ? '' : 'hidden';
  }
  function loin() { vue.classList.remove('pres'); im.style.width = ''; }
  function pres(e) {
    if (vue.classList.contains('pres')) { loin(); return; }
    var r = im.getBoundingClientRect(), v = vue.getBoundingClientRect();
    var fx = (e.clientX - r.left) / r.width, fy = (e.clientY - r.top) / r.height;
    /* au moins deux fois plus grand, et sur téléphone assez pour remplir la hauteur */
    var f = Math.min(5, Math.max(2, v.height / r.height));
    vue.classList.add('pres'); im.style.width = Math.round(r.width * f) + 'px';
    vue.scrollLeft = r.width * f * fx - v.width / 2;
    vue.scrollTop = r.height * f * fy - v.height / 2;
  }
  function ouvre(i) {
    var g = i.closest(GROUPE);
    liste = g ? [].slice.call(g.querySelectorAll(CHOIX)).filter(function (x) { return x.offsetParent; }) : [i];
    montre(Math.max(0, liste.indexOf(i)));
    d.showModal();
    document.documentElement.style.overflow = 'hidden';
  }

  /* écoute unique, avant les autres : elle couvre aussi les photos ajoutées plus tard */
  document.addEventListener('click', function (e) {
    if (d.contains(e.target) || e.defaultPrevented || e.button) return;
    var t = e.target, i = t.matches && t.matches(CHOIX) ? t : null;
    if (!i && t.closest) {
      var c = t.closest('.briq14 button,.briq-mos figure,.hcell');
      if (c) i = c.querySelector('img');
    }
    /* une maison se CHOISIT en touchant sa photo : seule la loupe l'agrandit */
    if (i && i.closest('.mai')) i = null;
    var l = t.closest && t.closest('.mai .loupe');
    if (l) i = l.parentNode.querySelector('img');
    if (!i) return;
    e.preventDefault(); e.stopPropagation(); ouvre(i);
  }, true);
  document.addEventListener('keydown', function (e) {
    if (d.open) {
      if (e.key === 'ArrowLeft') montre(n - 1);
      else if (e.key === 'ArrowRight') montre(n + 1);
      if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); d.close(); }
      return;
    }
    if (e.key === 'Enter' && e.target.matches && e.target.matches('img[data-agr]')) { e.preventDefault(); ouvre(e.target); }
  }, true);
  d.addEventListener('close', function () { document.documentElement.style.overflow = ''; loin(); });
  d.addEventListener('click', function (e) {
    if (e.target === im) pres(e);
    else if (e.target === av) montre(n - 1);
    else if (e.target === ap) montre(n + 1);
    else if (e.target === vue || e.target.className === 'x') d.close();
  });
  /* le glissement du doigt déplace la photo : il ne doit pas changer de rubrique derrière */
  ['touchstart', 'touchmove', 'touchend', 'touchcancel'].forEach(function (t) {
    d.addEventListener(t, function (e) { e.stopPropagation(); }, { passive: true });
  });

  /* la petite loupe qui dit « cette photo s'agrandit » */
  var LOUPE = '<svg viewBox="0 0 24 24" fill="none" stroke="#1257A8" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21M10.5 7.8v5.4M7.8 10.5h5.4"/></svg>';
  function marque() {
    [].forEach.call(document.querySelectorAll(CHOIX), function (i) {
      if (i.hasAttribute('data-agr')) return;
      i.setAttribute('data-agr', '');
      if (i.closest('.hero__bg')) return;
      var p = i.parentNode;
      p.classList.add('agr-cadre');
      var l = document.createElement('i'); l.className = 'loupe'; l.innerHTML = LOUPE; p.appendChild(l);
      if (!i.closest('button,a')) { i.tabIndex = 0; i.setAttribute('role', 'button'); i.setAttribute('aria-label', 'Agrandir la photo : ' + i.alt); }
    });
  }
  marque();
  var attente;
  new MutationObserver(function () { clearTimeout(attente); attente = setTimeout(marque, 80); })
    .observe(document.body, { childList: true, subtree: true });
})();
