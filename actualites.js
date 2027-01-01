/* ============================================================================
   ACTUALITÉS — mienyakwaiso.com et terrecuite.ci
   ----------------------------------------------------------------------------
   Ce qui paraît sur Facebook et Instagram paraît ici à la même heure, sur les
   deux sites. Une SEULE liste, sur mienyakwaiso.com (actualites/actualites.json),
   lue par les deux : ils ne peuvent pas se contredire. Chaque annonce porte son
   heure de parution (heure d'Abidjan = UTC) et reste cachée jusque-là.
   Changer une date ou une affiche sur Facebook oblige à la changer dans la liste.
   Le fil Facebook en direct ne se charge qu'au clic : Facebook dépose ses
   cookies, le visiteur doit l'avoir demandé.
   ============================================================================ */
(function () {
  'use strict';
  var SOURCE = /^(localhost|127\.0\.0\.1)$/.test(location.hostname) ? '/actualites/' : 'https://mienyakwaiso.com/actualites/';
  var PAGE = 'https://www.facebook.com/nyakwai';
  var repere = document.querySelector('#briques') || document.querySelector('#heritage');
  if (!repere) return;

  var styles = document.createElement('style');
  styles.textContent = [
    '.mkw-actus{background:#fff;color:#0B1A2B;padding:64px 0}',
    '.mkw-actus .mkw-large{max-width:1160px;margin:0 auto;padding:0 20px}',
    '.mkw-actus h2{font-size:clamp(26px,4vw,38px);color:#14498C;margin:0 0 8px}',
    '.mkw-actus .mkw-chapeau{color:#56626F;margin:0 0 24px}',
    '.mkw-liste{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr));gap:24px}',
    '.mkw-actu{display:flex;flex-direction:column;max-width:420px;border:1px solid #DCE4EC;border-radius:12px;overflow:hidden;background:#fff}',
    '.mkw-actu img{display:block;width:100%;height:auto;aspect-ratio:4/5}',
    '.mkw-actu .mkw-corps{padding:16px;display:flex;flex-direction:column;gap:8px;flex:1}',
    '.mkw-actu time{font-size:14px;color:#56626F}',
    '.mkw-actu h3{margin:0;font-size:20px;line-height:1.2;color:#0B1A2B}',
    '.mkw-actu p{margin:0;white-space:pre-line;font-size:16px;line-height:1.5;color:#0B1A2B}',
    '.mkw-gestes{display:flex;flex-wrap:wrap;gap:10px;margin-top:auto;padding-top:8px}',
    '.mkw-actus .mkw-geste{display:inline-block;border:2px solid #14498C;border-radius:10px;padding:10px 14px;font:inherit;font-size:16px;font-weight:700;color:#14498C;background:#fff;text-decoration:none;cursor:pointer}',
    '.mkw-actus .mkw-geste.plein{background:#14498C;color:#fff}',
    '.mkw-pied{display:flex;flex-wrap:wrap;gap:12px;margin-top:24px}',
    '.mkw-fil iframe{display:block;border:0;width:100%;max-width:500px;height:700px;margin-top:20px}',
    '.mkw-fil p{font-size:14px;color:#56626F;margin:8px 0 0}'
  ].join('\n');
  document.head.appendChild(styles);

  function el(nom, classe, texte) {
    var e = document.createElement(nom);
    if (classe) e.className = classe;
    if (texte) e.textContent = texte;
    return e;
  }

  var section = el('section', 'mkw-actus');
  section.id = 'actualites';
  var cadre = el('div', 'mkw-large');
  cadre.appendChild(el('h2', '', 'Nos actualités'));
  cadre.appendChild(el('p', 'mkw-chapeau', 'Les mêmes annonces que sur nos pages Facebook et Instagram, à la même heure.'));
  var liste = el('div', 'mkw-liste');
  cadre.appendChild(liste);
  var pied = el('div', 'mkw-pied');
  var plus = el('button', 'mkw-geste', 'Voir les annonces précédentes');
  plus.type = 'button';
  plus.hidden = true;
  var direct = el('button', 'mkw-geste', 'Voir notre page Facebook en direct');
  direct.type = 'button';
  pied.appendChild(plus);
  pied.appendChild(direct);
  cadre.appendChild(pied);
  var fil = el('div', 'mkw-fil');
  fil.appendChild(el('p', '', 'Ce bouton charge le contenu de Facebook, qui peut déposer ses cookies.'));
  cadre.appendChild(fil);
  section.appendChild(cadre);
  repere.parentNode.insertBefore(section, repere);

  direct.addEventListener('click', function () {
    direct.hidden = true;
    fil.textContent = '';
    var cadreFil = el('iframe');
    var largeur = Math.max(180, Math.min(500, Math.floor(fil.clientWidth)));
    cadreFil.title = 'Page Facebook NYAKWAÏ';
    cadreFil.src = 'https://www.facebook.com/plugins/page.php?href=' + encodeURIComponent(PAGE) +
      '&tabs=timeline&width=' + largeur + '&height=700&locale=fr_FR';
    fil.appendChild(cadreFil);
    var p = el('p', '', '');
    var lien = el('a', '', 'Ouvrir la page sur Facebook');
    lien.href = PAGE;
    lien.target = '_blank';
    lien.rel = 'noopener';
    p.appendChild(lien);
    fil.appendChild(p);
  });

  var annonces = [];
  var tout = false;
  var dernier = '';
  plus.addEventListener('click', function () { tout = true; dessiner(); });

  function carte(a) {
    var c = el('article', 'mkw-actu');
    var i = el('img');
    i.src = SOURCE + encodeURIComponent(a.image);
    i.alt = 'Affiche : ' + a.titre;
    i.width = 1080; i.height = 1350; i.loading = 'lazy';
    c.appendChild(i);
    var corps = el('div', 'mkw-corps');
    var t = el('time', '', new Date(a.paraitLe).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }));
    t.dateTime = a.paraitLe;
    corps.appendChild(t);
    corps.appendChild(el('h3', '', a.titre));
    corps.appendChild(el('p', '', a.texte));
    var gestes = el('div', 'mkw-gestes');
    var devis = el('a', 'mkw-geste plein', 'Demander mon devis');
    devis.href = '#construire-au-pays';
    // La demande dira, dans l'écran Prospects, de quelle annonce elle vient.
    devis.addEventListener('click', function () {
      try { sessionStorage.setItem('mkw-campagne', 'annonce ' + a.id); } catch (e) { /* stockage refusé */ }
    });
    var wa = el('a', 'mkw-geste', 'WhatsApp');
    wa.href = 'https://wa.me/2250585794969?text=' + encodeURIComponent('Bonjour, je vous écris au sujet de votre annonce « ' + a.titre + ' ». Je voudrais un devis.');
    wa.target = '_blank';
    wa.rel = 'noopener';
    gestes.appendChild(devis);
    gestes.appendChild(wa);
    corps.appendChild(gestes);
    c.appendChild(corps);
    return c;
  }

  function dessiner() {
    var parues = annonces.filter(function (a) { return new Date(a.paraitLe).getTime() <= Date.now(); })
      .sort(function (a, b) { return b.paraitLe.localeCompare(a.paraitLe); });
    var vues = tout ? parues : parues.slice(0, 3);
    plus.hidden = vues.length === parues.length;
    var empreinte = JSON.stringify(vues);
    if (empreinte === dernier) return;
    dernier = empreinte;
    liste.textContent = '';
    vues.forEach(function (a) { liste.appendChild(carte(a)); });
  }

  function relire() {
    fetch(SOURCE + 'actualites.json', { cache: 'no-cache' })
      .then(function (r) { if (!r.ok) throw new Error(String(r.status)); return r.json(); })
      .then(function (l) { annonces = l; dessiner(); })
      .catch(function () { /* la liste manque : le bouton Facebook reste */ });
  }
  relire();
  setInterval(dessiner, 30000);
  setInterval(relire, 600000);
  document.addEventListener('visibilitychange', function () { if (!document.hidden) relire(); });
})();
