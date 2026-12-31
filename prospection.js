/* ============================================================================
   PROSPECTION — mienyakwaiso.com et terrecuite.ci
   ----------------------------------------------------------------------------
   Relie le site au logiciel de gestion de MIENYAKWAISO ANWANZE SARL :
   1. il COMPTE les passages (page vue, clic vers WhatsApp, formulaire ouvert,
      demande envoyée), sans cookie ni donnée personnelle : seuls la page, la
      source de la visite, la langue et le fuseau horaire du navigateur partent ;
   2. il pose le formulaire « Construisez au pays sans y être », dont chaque
      demande arrive dans l'écran Prospects du logiciel.
   L'adresse et la clé ci-dessous sont PUBLIQUES par nature (la même clé est
   dans le logiciel en ligne). Elles n'ouvrent que deux portes : ajouter un
   passage, ajouter une demande. Rien ne peut être lu ni modifié par elles.
   ============================================================================ */
(function () {
  'use strict';
  var BASE = 'https://cmzftrwigmezsmagbxec.supabase.co';
  var CLE = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNtemZ0cndpZ21lenNtYWdieGVjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODkyNDU2ODIsImV4cCI6MjEwNDgyMTY4Mn0.GyeGzbYz2MMb_iCoBAPGOMlThUVQbGt9bri_s3jLdq4';
  var SITE = /terrecuite/i.test(location.hostname) ? 'terrecuite' : 'mienyakwaiso';

  // La source de la visite : le paramètre d'une publicité (?utm_source=facebook), sinon le
  // site d'où l'on vient. Gardée le temps de la visite, pour qu'une demande faite trois
  // pages plus loin soit encore attribuée à la bonne publicité.
  var parametres = new URLSearchParams(location.search);
  var source = parametres.get('utm_source') || parametres.get('fbclid') && 'facebook' || '';
  var campagne = parametres.get('utm_campaign') || '';
  try {
    if (!source && document.referrer) {
      var d = new URL(document.referrer).hostname.replace(/^www\./, '');
      if (d && d !== location.hostname.replace(/^www\./, '')) source = d;
    }
    if (source) sessionStorage.setItem('mkw-source', source); else source = sessionStorage.getItem('mkw-source') || '';
    if (campagne) sessionStorage.setItem('mkw-campagne', campagne); else campagne = sessionStorage.getItem('mkw-campagne') || '';
  } catch (e) { /* stockage refusé : on compte quand même */ }
  var fuseau = '';
  try { fuseau = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) { fuseau = ''; }

  function appeler(fonction, corps) {
    return fetch(BASE + '/rest/v1/rpc/' + fonction, {
      method: 'POST',
      keepalive: true,
      headers: { 'Content-Type': 'application/json', apikey: CLE, Authorization: 'Bearer ' + CLE },
      body: JSON.stringify(corps)
    });
  }

  function noter(evenement) {
    try {
      appeler('noter_visite', { visite: {
        site: SITE, page: location.pathname, evenement: evenement, fuseau: fuseau,
        langue: navigator.language || '', source: source, campagne: campagne
      } }).catch(function () {});
    } catch (e) { /* le compteur ne doit jamais gêner la visite */ }
  }

  noter('vue');
  document.addEventListener('click', function (e) {
    var lien = e.target && e.target.closest ? e.target.closest('a[href*="wa.me/"]') : null;
    if (lien) noter('whatsapp');
  }, true);

  // ------------------------------------------------------------------ Le formulaire
  var avant = document.querySelector('.cta-final, .final');
  if (!avant) return;

  var styles = document.createElement('style');
  styles.textContent = [
    '.mkw-demande{background:var(--sable,#EFF4FA);padding:64px 0}',
    '.mkw-demande .mkw-wrap{max-width:860px;margin:0 auto;padding:0 20px}',
    '.mkw-demande h2{font-size:clamp(26px,4vw,38px);color:var(--bleu-fonce,#14498C);margin-bottom:10px}',
    '.mkw-demande .mkw-intro{color:var(--gris,#56626F);margin-bottom:22px;max-width:680px}',
    '.mkw-demande .mkw-promesses{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:10px;margin:0 0 26px;padding:0;list-style:none}',
    '.mkw-demande .mkw-promesses li{background:#fff;border:1px solid var(--ligne,#DCE4EC);border-radius:10px;padding:12px 14px;font-size:15px}',
    '.mkw-demande form{background:#fff;border:1px solid var(--ligne,#DCE4EC);border-radius:14px;padding:22px}',
    '.mkw-grille{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:14px}',
    '.mkw-demande label{display:block;font-size:14px;font-weight:600;color:var(--encre,#0B1A2B)}',
    '.mkw-demande input[type=text],.mkw-demande input[type=tel],.mkw-demande input[type=email],.mkw-demande input[type=number],.mkw-demande select,.mkw-demande textarea{',
    'display:block;width:100%;margin-top:5px;padding:10px 12px;border:1px solid var(--ligne,#DCE4EC);border-radius:8px;font:inherit;font-weight:400;background:#fff;color:inherit}',
    '.mkw-services{display:flex;flex-wrap:wrap;gap:8px 18px;margin-top:6px}',
    '.mkw-services label{font-weight:400;display:inline-flex;gap:6px;align-items:center}',
    '.mkw-accord{display:flex!important;gap:8px;align-items:flex-start;font-weight:400!important;margin-top:16px;font-size:14px!important}',
    '.mkw-piege{position:absolute!important;left:-9999px!important;height:0;overflow:hidden}',
    '.mkw-envoyer{margin-top:18px;background:var(--orange,#FF9B00);color:#fff;border:0;border-radius:10px;padding:14px 22px;font:inherit;font-weight:700;cursor:pointer}',
    '.mkw-envoyer:disabled{opacity:.6;cursor:wait}',
    '.mkw-message{margin-top:14px;font-weight:600}',
    '.mkw-message.ok{color:#0f7a3d}.mkw-message.ko{color:#b42318}'
  ].join('\n');
  document.head.appendChild(styles);

  var section = document.createElement('section');
  section.className = 'mkw-demande';
  section.id = 'construire-au-pays';
  section.innerHTML =
    '<div class="mkw-wrap">' +
    '<h2>Construisez au pays sans y être.</h2>' +
    '<p class="mkw-intro">Vous vivez en France, en Belgique, au Canada, aux États-Unis… ou à Abidjan, et vous voulez bâtir en Côte d\'Ivoire. ' +
    'Nous fabriquons nous-mêmes nos briques de terre cuite, nous fournissons les matériaux, et nous construisons. Dites-nous votre projet : ' +
    'nous vous recontactons sur WhatsApp avec des chiffres.</p>' +
    '<ul class="mkw-promesses">' +
    '<li><strong>Vos plans en 3D</strong><br>avant la première brique</li>' +
    '<li><strong>Votre chantier en photos</strong><br>chaque semaine, voire chaque jour</li>' +
    '<li><strong>Construction clé en main</strong><br>un seul interlocuteur</li>' +
    '<li><strong>Livraison sur votre terrain</strong><br>briques et matériaux</li>' +
    '</ul>' +
    '<form novalidate>' +
    '<div class="mkw-grille">' +
    '<label>Votre nom<input type="text" name="nom" required maxlength="120" autocomplete="name"></label>' +
    '<label>Vous êtes<select name="segment">' +
      '<option value="particulier">Un particulier</option><option value="architecte">Architecte</option>' +
      '<option value="promoteur">Promoteur immobilier</option><option value="professionnel">Entreprise du BTP</option>' +
      '<option value="partenaire">Un partenaire (association, banque, agence…)</option></select></label>' +
    '<label>WhatsApp (avec l\'indicatif, ex. +33…)<input type="tel" name="telephone" maxlength="30" autocomplete="tel"></label>' +
    '<label>Adresse électronique<input type="email" name="email" maxlength="200" autocomplete="email"></label>' +
    '<label>Vous résidez en<select name="pays">' +
      '<option>Côte d\'Ivoire</option><option>France</option><option>Belgique</option><option>Canada</option>' +
      '<option>États-Unis</option><option>Italie</option><option>Allemagne</option><option>Royaume-Uni</option>' +
      '<option>Suisse</option><option>Autre pays d\'Afrique</option><option>Autre</option></select></label>' +
    '<label>Ville de résidence<input type="text" name="ville_residence" maxlength="120"></label>' +
    '<label>Ville du terrain<input type="text" name="ville_terrain" maxlength="120" placeholder="ex. Abidjan, Yamoussoukro, Toumodi"></label>' +
    '<label>Votre projet<select name="type_projet">' +
      '<option value="maison">Une maison</option><option value="immeuble">Un immeuble</option>' +
      '<option value="commerce">Un commerce</option><option value="renovation">Une rénovation</option>' +
      '<option value="autre">Autre</option></select></label>' +
    '<label>Surface envisagée (m²)<input type="number" name="surface_m2" min="1" max="99999"></label>' +
    '<label>Budget<input type="text" name="budget" maxlength="80" placeholder="ex. 30 millions F CFA"></label>' +
    '<label>Quand voulez-vous commencer ?<input type="text" name="delai" maxlength="80" placeholder="ex. dans 6 mois"></label>' +
    '</div>' +
    '<label style="margin-top:14px">Ce qui vous intéresse<span class="mkw-services">' +
      '<label><input type="checkbox" name="services" value="briques" checked> Briques de terre cuite</label>' +
      '<label><input type="checkbox" name="services" value="construction_cle_en_main"> Construction clé en main</label>' +
      '<label><input type="checkbox" name="services" value="suivi_chantier"> Suivi de chantier en photos</label>' +
      '<label><input type="checkbox" name="services" value="plans_3d"> Plans 3D</label>' +
      '<label><input type="checkbox" name="services" value="livraison"> Livraison sur le terrain</label>' +
      '<label><input type="checkbox" name="services" value="quincaillerie"> Matériaux (quincaillerie)</label>' +
    '</span></label>' +
    '<label style="margin-top:14px">Votre message<textarea name="message" rows="3" maxlength="2000"></textarea></label>' +
    '<label class="mkw-piege" aria-hidden="true">Ne pas remplir<input type="text" name="site_web" tabindex="-1" autocomplete="off"></label>' +
    '<label class="mkw-accord"><input type="checkbox" name="consentement" required> ' +
    '<span>J\'accepte d\'être recontacté(e) par MIENYAKWAISO ANWANZE SARL au sujet de ce projet, sur WhatsApp ou par courriel. ' +
    'Mes coordonnées ne servent qu\'à cela et ne sont transmises à personne.</span></label>' +
    '<button type="submit" class="mkw-envoyer">Recevoir mon étude</button>' +
    '<p class="mkw-message" role="status" aria-live="polite"></p>' +
    '</form></div>';
  avant.parentNode.insertBefore(section, avant);

  var form = section.querySelector('form');
  var bouton = section.querySelector('.mkw-envoyer');
  var sortie = section.querySelector('.mkw-message');
  var ouvert = false;
  form.addEventListener('focusin', function () {
    if (!ouvert) { ouvert = true; noter('formulaire_ouvert'); }
  });

  function dire(texte, bon) {
    sortie.textContent = texte;
    sortie.className = 'mkw-message ' + (bon ? 'ok' : 'ko');
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var f = form.elements;
    if (!f.nom.value.trim()) return dire('Merci d\'indiquer votre nom.', false);
    if (!f.telephone.value.trim() && !f.email.value.trim()) return dire('Merci d\'indiquer un numéro WhatsApp ou une adresse électronique.', false);
    if (!f.consentement.checked) return dire('Merci de cocher la case qui nous autorise à vous recontacter.', false);
    // L'annonce sur laquelle il vient de cliquer (actualites.js) l'emporte sur celle de l'arrivée.
    try { campagne = sessionStorage.getItem('mkw-campagne') || campagne; } catch (e) { /* stockage refusé */ }
    var services = [].slice.call(form.querySelectorAll('input[name=services]:checked')).map(function (c) { return c.value; });
    var demande = {
      nom: f.nom.value, segment: f.segment.value, telephone: f.telephone.value, email: f.email.value,
      pays: f.pays.value, ville_residence: f.ville_residence.value, ville_terrain: f.ville_terrain.value,
      type_projet: f.type_projet.value, surface_m2: f.surface_m2.value, budget: f.budget.value, delai: f.delai.value,
      services: services, message: f.message.value, consentement: true, site_web: f.site_web.value,
      source: SITE === 'terrecuite' ? 'site_terrecuite' : 'site_mienyakwaiso',
      campagne: [source, campagne].filter(Boolean).join(' / ')
    };
    bouton.disabled = true;
    dire('Envoi…', true);
    appeler('deposer_demande', { demande: demande })
      .then(function (r) { return r.json().then(function (corps) { return { ok: r.ok, corps: corps }; }); })
      .then(function (r) {
        if (!r.ok) throw new Error((r.corps && r.corps.message) || 'La demande n\'est pas partie.');
        noter('demande');
        form.reset();
        dire('Merci ! Votre demande ' + (typeof r.corps === 'string' && r.corps.indexOf('PROS-2') === 0 ? r.corps + ' ' : '') +
          'est bien reçue. Nous vous recontactons très vite sur WhatsApp.', true);
      })
      .catch(function (x) {
        dire((x && x.message ? x.message : 'La demande n\'est pas partie.') +
          ' Vous pouvez aussi nous écrire directement sur WhatsApp au +225 05 85 79 49 69.', false);
      })
      .then(function () { bouton.disabled = false; });
  });

  // Un lien « #construire-au-pays » (publicité, bouton) amène directement au formulaire.
  if (location.hash === '#construire-au-pays') section.scrollIntoView();
})();
