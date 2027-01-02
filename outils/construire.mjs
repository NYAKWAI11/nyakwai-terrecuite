/* Construit toutes les pages de terrecuite.ci :   node outils/construire.mjs
   Un seul gabarit (en-tête, menu, outils, pied) ; le contenu de chaque page est ci-dessous.
   Ne jamais retoucher un .html à la main : la prochaine construction l'écraserait.
   RÈGLES TENUES ICI : aucun prix affiché, aucun délai de devis promis, transport chiffré à
   part, aucune caractéristique technique avant les essais, une photo qui n'est pas la nôtre
   porte la mention « Image d'illustration ». Ni four ni machine en photo. */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
const ICI = new URL('../', import.meta.url), DIM = JSON.parse(readFileSync(new URL('outils/images.json', ICI)));
const SITE = 'https://terrecuite.ci/', V = '2', TEL = '+225 05 85 79 49 69';
const ech = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const nu = s => s.replace(/<(script|style|svg)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const wa = t => 'https://wa.me/2250585794969?text=' + encodeURIComponent(t);
const I = {
  loupe: '<circle cx="11" cy="11" r="7"/><path d="m16.5 16.5 5 5"/>', menu: '<path d="M3 6h18M3 12h18M3 18h18"/>', x: '<path d="M5 5l14 14M19 5 5 19"/>',
  mur: '<path d="M3 5h18v14H3zM3 9.7h18M3 14.3h18M9 5v4.7M15 5v4.7M6 9.7v4.6M12 9.7v4.6M18 9.7v4.6M9 14.3V19M15 14.3V19"/>',
  lettre: '<path d="M3 6h18v13H3zM3 7l9 7 9-7"/>', wa: '<path d="M4 20l1.3-4A8.5 8.5 0 1 1 8.300 19z"/><path d="M9 8.500c0 4 2.500 6.500 6.500 6.500l.5-2-2.200-1-1 1c-1.300-.5-2.300-1.500-2.800-2.800l1-1L10 7z"/>',
  fleche: '<path d="M7 17 17 7M9 7h8v8"/>', ok: '<circle cx="12" cy="12" r="9.500"/><path d="m7.500 12.300 3 3 6-6.300"/>', lieu: '<path d="M12 21.500s7-6.700 7-12a7 7 0 0 0-14 0c0 5.300 7 12 7 12z"/><circle cx="12" cy="9.500" r="2.500"/>',
  camion: '<path d="M2 6h12v10H2zM14 9.500h4l3.500 3.500v3H14z"/><circle cx="7" cy="18" r="2"/><circle cx="17.500" cy="18" r="2"/>', cote: '<path d="m8 8-4 4 4 4M16 8l4 4-4 4"/>',
  fb: '<path d="M14 21v-7.500h2.700l.5-3.200H14V8.300c0-1 .4-1.700 1.800-1.700h1.500V3.700C16.900 3.600 16 3.500 15 3.500c-2.500 0-4.200 1.500-4.200 4.300v2.500H8v3.200h2.800V21z"/>',
  ig: '<rect x="3.500" y="3.500" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17 7h.01"/>',
};
const ic = n => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>`;

/* ---------------------------------------------------------------- les produits */
const SD = 'Sur devis, délai confirmé à la commande', ESSAI = 'Publiée après les essais de laboratoire';
const P = [
  { id: 'brique-pleine', t: 'Brique pleine', f: 'mur', u: 'mur facade', im: 'cuites-pile-trois-quarts', alt: 'Pile de nos briques pleines cuites', vrai: 1, c: 'Mur porteur, clôture, ouvrages exposés. La plus dense de la gamme.',
    txt: `<p>C'est la brique de base : pleine, grand format, façonnée dans l'argile que nous extrayons nous-mêmes, séchée à l'air sous abri puis cuite chez nous, à Toumodi.</p><p>Laissée apparente, elle se passe d'enduit et de peinture. Le feu ne touche pas toutes les briques de la même façon : des rouges profonds, des tons plus clairs, parfois une marque sombre. C'est la signature de la vraie terre cuite.</p>`,
    usages: ['Murs porteurs, selon le calcul de votre ingénieur', 'Murs de clôture', 'Façades apparentes', 'Ouvrages exposés au soleil et à la pluie'],
    s: [['Format', 'Environ 23 × 11 × 7 cm après cuisson'], ['Quantité', '55 briques par m² de mur'], ['Vente', 'Au mètre carré, dès 10 m²'], ['Résistance', ESSAI]] },
  { id: 'brique-perforee', t: 'Brique perforée', f: 'mur', u: 'mur', im: 'brique-perforee-18-trous', alt: 'Brique perforée à 18 trous', c: 'Mur porteur allégé, 18 trous. Moins de matière, moins de poids.',
    txt: `<p>Le même grand format que la brique pleine, allégé par 18 trous. Elle pèse moins lourd à transporter et à poser, et l'air enfermé dans les trous freine le passage de la chaleur.</p><p>Une fois le mur monté, rien ne la distingue de la brique pleine : même hauteur, même longueur, même calcul de quantité.</p>`,
    usages: ['Murs d\'habitation', 'Murs porteurs allégés, selon le calcul de votre ingénieur', 'Cloisons épaisses entre deux pièces'],
    s: [['Format', 'Environ 23 × 11 × 7 cm après cuisson'], ['Perforation', '18 trous'], ['Quantité', '55 briques par m² de mur'], ['Vente', 'Au mètre carré, dès 10 m²'], ['Résistance', ESSAI]] },
  { id: 'second-choix', t: 'Second choix', f: 'mur', u: 'mur', im: 'second-choix', alt: 'Pièces de terre cuite empilées', c: 'Hors calibre ou légèrement épaufré. Pour les ouvrages non visibles.',
    txt: `<p>Ce sont des briques hors calibre ou légèrement épaufrées, écartées au tri. Nous ne les mélangeons pas au premier choix : elles se vendent à part, pour ce qu'elles sont.</p>`,
    usages: ['Ouvrages non visibles', 'Remblais', 'Petits aménagements de jardin'], s: [['Disponibilité', 'Selon le stock du moment'], ['Vente', 'Sur devis']] },
  { id: 'plaquette-de-parement', t: 'Plaquette de parement', f: 'facade', u: 'facade interieur', im: 'parement-mur', alt: 'Mur habillé de plaquettes de terre cuite', c: 'L\'allure de la brique sur un mur existant, dehors comme dedans.',
    txt: `<p>Votre maison est déjà construite ? La plaquette se colle sur le mur existant et lui donne l'allure d'un mur de briques, sans refaire le mur. Plus d'enduit à reprendre, plus de peinture qui cloque au bout de deux saisons.</p>`,
    usages: ['Façade d\'une maison existante', 'Mur de salon, de bureau, de restaurant ou d\'hôtel', 'Entrée, pilier, soubassement'],
    s: [['Format', 'Environ 23 × 4 × 7 cm après cuisson'], ['Quantité', '55 plaquettes par m²'], ['Vente', 'Au mètre carré, dès 10 m²']] },
  { id: 'claustra', t: 'Claustra et brise-soleil', f: 'claustra', u: 'facade interieur', im: 'claustra', alt: 'Claustra de briques de terre cuite', c: 'Le mur qui laisse passer l\'air et arrête le soleil.',
    txt: `<p>Le claustra est chez lui ici : les maisons de terre en portaient bien avant qu'on parle de ventilation naturelle. Il coupe le soleil direct, laisse circuler l'air et garde l'intimité de la maison.</p>`,
    usages: ['Terrasses et balcons', 'Cages d\'escalier, cuisines, buanderies', 'Clôtures ajourées'], s: [['Modèle', 'À définir avec vous, selon votre plan'], ['Vente', SD]] },
  { id: 'tuile', t: 'Tuile de terre cuite', f: 'toiture', u: 'toit', im: 'tuile', alt: 'Tuiles de terre cuite', c: 'Elle remplace la tôle : moins de chaleur, pas de vacarme sous la pluie.',
    txt: `<p>Elle remplace la tôle. Elle ne chauffe pas la maison au soleil de midi comme le métal, et ne fait pas de bruit sous la pluie.</p><p>Une toiture en tuiles pèse plus lourd qu'une toiture en tôle : la charpente se calcule pour elle, dès le plan.</p>`,
    usages: ['Maisons d\'habitation', 'Terrasses couvertes', 'Hôtels, restaurants, maquis'], s: [['Charpente', 'À dimensionner pour le poids des tuiles'], ['Vente', SD]] },
  { id: 'tomette', t: 'Tomette', f: 'sol', u: 'sol interieur', im: 'tomette', alt: 'Sol en carreaux de terre cuite', c: 'Le carreau de terre cuite, frais sous le pied, qui vieillit bien.',
    txt: `<p>Sol intérieur et terrasse. Le carreau de terre cuite reste frais sous le pied et se patine avec les années au lieu de s'user.</p>`,
    usages: ['Salons et chambres', 'Terrasses et vérandas', 'Cours intérieures'], s: [['Vente', SD]] },
  { id: 'hourdis', t: 'Hourdis', f: 'plancher', u: 'plancher', im: 'hourdis', alt: 'Hourdis de terre cuite', c: 'Entrevous de plancher. Il allège la dalle.',
    txt: `<p>L'entrevous se pose entre les poutrelles du plancher, avant de couler la dalle. En terre cuite, il allège l'ensemble et remplace le hourdis en béton, à volume égal.</p>`,
    usages: ['Planchers d\'étage', 'Dalles de toiture-terrasse'], s: [['Pose', 'Selon le plan de votre ingénieur'], ['Vente', SD]] },
];
const parId = id => P.find(p => p.id === id);
const FAM = [
  { id: 'mur', t: 'Mur', u: 'mur.html', im: 'cuites-pile-face-large', alt: 'Nos briques cuites, empilées', d: 'Briques pleines et perforées, grand format : 55 briques suffisent pour un mètre carré.' },
  { id: 'facade', t: 'Façade', u: 'facade.html', im: 'parement-mur', alt: 'Façade en terre cuite', d: 'Brique apparente ou plaquette de parement : une façade sans enduit ni peinture.' },
  { id: 'toiture', t: 'Toiture', u: 'tuile.html', im: 'tuile', alt: 'Tuiles de terre cuite', d: 'La tuile remplace la tôle : moins de chaleur à midi, pas de vacarme sous la pluie.' },
  { id: 'sol', t: 'Sol', u: 'tomette.html', im: 'tomette', alt: 'Sol en terre cuite', d: 'La tomette, fraîche sous le pied, pour la maison et la terrasse.' },
  { id: 'claustra', t: 'Claustra', u: 'claustra.html', im: 'claustra-terre', alt: 'Claustra traditionnel en terre', d: 'Le mur qui respire : il laisse passer l\'air et arrête le soleil.' },
  { id: 'plancher', t: 'Plancher', u: 'hourdis.html', im: 'hourdis', alt: 'Hourdis de terre cuite', d: 'Le hourdis en terre cuite allège la dalle de l\'étage.' },
];

/* ---------------------------------------------------------------- morceaux */
let Z = '';                                                  // racine relative de la page en cours
const img = (n, alt, o = {}) => { const [w, h] = DIM[n]; return `<img src="${Z}images/w/${n}-${o.g ? 1400 : 640}.webp" srcset="${Z}images/w/${n}-640.webp 640w, ${Z}images/w/${n}-1400.webp ${w}w" sizes="${o.s || '(max-width:760px) 100vw, 33vw'}" width="${w}" height="${h}" alt="${ech(alt)}"${o.now ? ' fetchpriority="high"' : ' loading="lazy"'}>`; };
/* photos qui ne sont pas les nôtres : la mention se pose toute seule sur les cartes et bandeaux */
const AUTRES = ['parement-mur', 'parement', 'tuile', 'tomette', 'claustra', 'hourdis', 'second-choix', 'brique-perforee-18-trous', 'maison-parement', 'fond-briques', 'architectes-chantier', 'architecte', 'claustra-terre'];
const MENTION = '<span class="illus">Image d\'illustration</span>', illus = n => AUTRES.includes(n) ? MENTION : '';
const carte = (u, n, alt, t, d, o = {}) => `<a class="carte ${o.cl || ''}" href="${Z}${u}"${o.at || ''}><div class="ph">${img(n, alt, { s: o.s })}${illus(n)}</div><div class="in"><h3>${t}</h3><p>${d}</p>${o.lien ? `<span class="suite">→ ${o.lien}</span>` : ''}</div></a>`;
const cp = (p, at = '') => carte(p.id + '.html', p.im, p.alt, p.t, p.c, { lien: 'Voir le produit', at });
const ligne = (u, n, alt, t, d, l) => `<a class="ligne" href="${Z}${u}"><div class="ph">${img(n, alt, { s: '(max-width:760px) 100vw, 50vw' })}</div><div class="in"><h3>${t}</h3><p>${d}</p><span class="suite">→ ${l}</span></div></a>`;
const ouv = (t, d, b = '') => `<div class="large ouverture"><h1>${t}</h1><p>${d}</p>${b}</div>`;
const bandeau = (n, alt) => `<div class="bandeau">${img(n, alt, { s: '100vw', now: 1, g: 1 })}${illus(n)}</div>`;
const feu = () => `<div class="feu">${img('cuites-pile-face', 'Nos briques après la cuisson', { s: '100vw' })}<img class="av" src="${Z}images/w/briques-crues-sechage-1400.webp" width="1400" height="561" alt="Nos briques crues au séchage, avant la cuisson" loading="lazy"><span class="g">Avant le feu</span><span class="d">Après le feu</span><i>${ic('cote')}</i><input type="range" min="0" max="100" value="50" aria-label="Comparer les briques avant et après le feu"></div>`;
const fiche = s => `<table class="fiche">${s.map(([a, b]) => `<tr><th scope="row">${a}</th><td>${b}</td></tr>`).join('')}</table>`;

const MENU = [
  { t: 'Nos produits', u: FAM.map(f => f.u).concat(P.map(p => p.id + '.html'), 'catalogue.html'), im: 1, c: FAM.map(f => [f.t, f.u, f.im, [...P.filter(p => p.f === f.id || (f.id === 'facade' && p.id === 'brique-pleine')).map(p => [p.t, p.id + '.html'])]]), fin: ['Toute la gamme', 'catalogue.html', 'cuites-pile-perspective', [['Rechercher un produit', 'catalogue.html'], ['Calculer mon mur', 'calcul.html']]] },
  { t: 'Nos services', u: ['calcul.html', 'pose.html', 'faq.html', 'inspirations.html', 'actualites.html'], c: [
    ['Planifier', 'calcul.html', 0, [['Calculer et dessiner mon mur', 'calcul.html'], ['Demander mon devis au m²', 'contact.html#construire-au-pays']]],
    ['S\'inspirer', 'inspirations.html', 0, [['Galerie d\'inspirations', 'inspirations.html'], ['Notre héritage de terre', 'heritage.html']]],
    ['Mettre en œuvre', 'pose.html', 0, [['Stocker et poser ses briques', 'pose.html'], ['Questions fréquentes', 'faq.html']]],
    ['Suivre', 'actualites.html', 0, [['Nos actualités', 'actualites.html'], ['Notre page Facebook', 'https://www.facebook.com/nyakwai']]]] },
  { t: 'Pourquoi la terre cuite', s: 'pourquoi.html' },
  { t: 'Construire au pays', s: 'nos-maisons/' },
  { t: 'Nous connaître', u: ['briqueterie.html', 'heritage.html', 'entreprise.html', 'partenaires.html'], c: [
    ['La briqueterie', 'briqueterie.html', 0, [['De l\'argile à la brique', 'briqueterie.html'], ['Où nous en sommes', 'briqueterie.html#etapes']]],
    ['L\'entreprise', 'entreprise.html', 0, [['Qui sommes-nous', 'entreprise.html'], ['Notre héritage', 'heritage.html'], ['La maison mère', 'https://mienyakwaiso.com/']]],
    ['Travailler ensemble', 'partenaires.html', 0, [['Architectes et prescripteurs', 'partenaires.html#architectes'], ['Investisseurs', 'partenaires.html#investisseurs'], ['Fournisseurs de combustible', 'partenaires.html#combustible']]]] },
];
const lien = u => /^https/.test(u) ? u : Z + u;
const menu = page => MENU.map(m => {
  if (m.s) return `<a href="${Z}${m.s}"${m.s === page ? ' class="ici" aria-current="page"' : ''}>${m.t}</a>`;
  const col = ([t, u, im, l]) => `<div>${im ? `<a href="${Z}${u}" tabindex="-1" aria-hidden="true"><img src="${Z}images/w/${im}-640.webp" alt="" loading="lazy" width="640" height="360"></a>` : ''}<h3><a href="${Z}${u}">${t}</a></h3><ul>${l.map(([a, b]) => `<li><a href="${lien(b)}">${a}</a></li>`).join('')}</ul></div>`;
  return `<div${m.u.includes(page) ? ' class="ici"' : ''}><button type="button" aria-expanded="false">${m.t}</button><div class="volet"><div class="large">${m.c.map(col).join('')}${m.fin ? col(m.fin) : ''}</div></div></div>`;
}).join('');

const question = (n = 'cuites-pile-dessus', t = 'Une question ? Besoin de conseils ?') => `<section class="question">${img(n, '', { s: '100vw' })}<div><h2>${t}</h2><p>Une surface, un plan, ou simplement une idée : dites-nous ce que vous voulez bâtir.</p><div class="boutons"><a class="btn" href="${Z}contact.html">${ic('lettre')}Contactez-nous</a></div></div></section>`;
const pied = () => `
<div class="promesses"><ul class="large"><li>${ic('ok')}Une argile que nous extrayons nous-mêmes</li><li>${ic('mur')}55 briques grand format par m² de mur</li><li>${ic('camion')}Livraison partout en Côte d'Ivoire</li></ul></div>
<div class="portes"><div class="large trois"><div><a class="btn" href="${Z}contact.html#construire-au-pays">Demander mon devis</a></div><div><a class="btn" href="${Z}calcul.html">Calculer mon mur</a></div><div><a class="btn" href="${Z}partenaires.html">Devenir partenaire</a></div></div></div>
<footer class="pied"><div class="large">
<div class="haut"><a class="logo" href="${Z}./"><img src="${Z}images/logo.jpg" alt="" width="66" height="50" loading="lazy"><span>NYAKWAÏ Terre cuite<small>Pôle terre cuite de MIENYAKWAISO ANWANZE SARL</small></span></a>
<div class="reseaux"><a href="https://www.facebook.com/nyakwai" aria-label="Notre page Facebook">${ic('fb')}</a><a href="https://www.instagram.com/mienyakwaisoanwanzesarl" aria-label="Notre compte Instagram">${ic('ig')}</a><a href="${wa('Bonjour, je vous contacte au sujet de la terre cuite.')}" aria-label="Nous écrire sur WhatsApp">${ic('wa')}</a></div></div>
<div class="cols">
<div><h2>Nos produits</h2><ul>${FAM.map(f => `<li><a href="${Z}${f.u}">${f.t}</a></li>`).join('')}<li><a href="${Z}catalogue.html">Toute la gamme</a></li></ul></div>
<div><h2>Vos services</h2><ul><li><a href="${Z}calcul.html">Calculer mon mur</a></li><li><a href="${Z}inspirations.html">Inspirations</a></li><li><a href="${Z}pose.html">Stocker et poser</a></li><li><a href="${Z}faq.html">Questions fréquentes</a></li><li><a href="${Z}nos-maisons/">Construire au pays</a></li></ul></div>
<div><h2>Vos informations</h2><ul><li><a href="${Z}actualites.html">Actualités</a></li><li><a href="${Z}briqueterie.html">La briqueterie</a></li><li><a href="${Z}pourquoi.html">Pourquoi la terre cuite</a></li><li><a href="${Z}entreprise.html">L'entreprise</a></li><li><a href="${Z}partenaires.html">Partenaires</a></li></ul></div>
<div><h2>Nous joindre</h2><ul><li><a href="tel:+2250585794969">${TEL}</a></li><li><a href="${wa('Bonjour, je vous contacte au sujet de la terre cuite.')}">WhatsApp</a></li><li><a href="mailto:contact@mienyakwaiso.com">contact@mienyakwaiso.com</a></li><li><a href="${Z}contact.html">Usine : bordure de l'autoroute A3, Toumodi</a></li></ul></div></div>
<p class="note">Les photos de nos briques et de notre séchoir sont prises chez nous, à Toumodi. Les images signalées « Image d'illustration » et les références du patrimoine ne sont pas des réalisations de l'entreprise. Nos briques ne sont pas encore passées au laboratoire : aucune caractéristique technique n'est annoncée avant les essais.</p>
</div></footer>
<div class="fin">© 2027 MIENYAKWAISO ANWANZE SARL · Toumodi, Côte d'Ivoire</div>`;

/* ---------------------------------------------------------------- gabarit */
const pages = [];
function page(u, t, d, corps, o = {}) { pages.push({ u, t, d, corps, ...o }); }
function rendre(p) {
  Z = p.u.includes('/') ? '../' : '';
  const c = p.corps(), url = SITE + (p.u === 'index.html' ? '' : p.u.replace(/index\.html$/, ''));
  const fil = p.u === 'index.html' ? '<b>Accueil</b>' : `<a href="${Z}./">Accueil</a><span>›</span>${(p.fil || []).map(([a, b]) => `<a href="${Z}${b}">${a}</a><span>›</span>`).join('')}<b>${p.court || p.t}</b>`;
  const ld = p.u === 'index.html' ? { '@context': 'https://schema.org', '@type': 'LocalBusiness', name: 'NYAKWAÏ Terre cuite', legalName: 'MIENYAKWAISO ANWANZE SARL', url: SITE, telephone: '+2250585794969', email: 'contact@mienyakwaiso.com', image: 'https://mienyakwaiso.com/images/partage-terre-cuite.jpg', foundingDate: '2016-09', address: { '@type': 'PostalAddress', addressLocality: 'Toumodi', addressCountry: 'CI' }, areaServed: 'CI', sameAs: ['https://www.facebook.com/nyakwai', 'https://www.instagram.com/mienyakwaisoanwanzesarl'] } : p.ld && p.ld();
  const html = `<!doctype html>
<html lang="fr" data-racine="${Z}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${p.u === 'index.html' ? p.t : p.t + ' · NYAKWAÏ Terre cuite'}</title>
<meta name="description" content="${ech(p.d)}">
${p.u === 'index.html' ? `<script>/* les anciens liens (publicités, partages) mènent à la bonne page, source de la visite comprise */
(function(){var v={'construire-au-pays':'contact.html#construire-au-pays',heritage:'heritage.html',gamme:'catalogue.html',chiffrer:'calcul.html',pourquoi:'pourquoi.html',briqueterie:'briqueterie.html',usine:'briqueterie.html',investir:'partenaires.html'}[location.hash.slice(1)];if(v){var p=v.split('#');location.replace(p[0]+location.search+(p[1]?'#'+p[1]:''))}})()</script>` : ''}
<link rel="canonical" href="${url}"><link rel="icon" href="${Z}images/logo.jpg"><meta name="theme-color" content="#318CE7">
<meta property="og:type" content="website"><meta property="og:site_name" content="NYAKWAÏ Terre cuite"><meta property="og:locale" content="fr_CI"><meta property="og:url" content="${url}"><meta property="og:title" content="${ech(p.t)}"><meta property="og:description" content="${ech(p.d)}"><meta property="og:image" content="https://mienyakwaiso.com/images/partage-terre-cuite.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,700&family=Public+Sans:wght@400;500;600;700&display=swap">
<link rel="stylesheet" href="${Z}site.css?v=${V}">
${ld ? `<script type="application/ld+json">${JSON.stringify(ld)}</script>` : ''}
</head>
<body class="a-rail">
<a class="evite" href="#contenu">Aller au contenu</a>
<header class="tete"><div class="large"><a class="logo" href="${Z}./" aria-label="NYAKWAÏ Terre cuite, accueil"><img src="${Z}images/logo.jpg" alt="" width="66" height="50"><span>NYAKWAÏ<small>Terre cuite</small></span></a>
<nav class="menu" id="menu" aria-label="Menu principal">${menu(p.u.replace(/index\.html$/, ''))}</nav>
<div class="tete__outils"><button class="rond" type="button" data-rech aria-label="Rechercher">${ic('loupe')}</button><button class="rond burger" type="button" aria-label="Ouvrir le menu" aria-expanded="false" aria-controls="menu">${ic('menu')}</button></div></div></header>
<main id="contenu"><nav class="large fil" aria-label="Fil d'Ariane">${fil}</nav>
${c}
</main>
${pied()}
<div class="rail"><button type="button" data-rech>${ic('loupe')}Rechercher</button><a href="${Z}calcul.html">${ic('mur')}Mon mur</a><a href="${Z}contact.html">${ic('lettre')}Contact</a><a href="${wa('Bonjour, je vous écris depuis terrecuite.ci (' + p.t + ').')}">${ic('wa')}WhatsApp</a></div>
<dialog class="rech" aria-label="Rechercher sur le site"><form><input type="search" placeholder="Brique, toiture, clôture, livraison…" aria-label="Votre recherche" autocomplete="off"><button class="rond ferme" type="button" aria-label="Fermer">${ic('x')}</button></form><ul></ul><p hidden>Rien trouvé. Posez-nous la question sur WhatsApp : ${TEL}.</p></dialog>
<script src="${Z}site.js?v=${V}" defer></script><script src="${Z}agrandir.js?v=2" defer></script><script src="${Z}prospection.js?v=3" defer></script>
</body></html>
`;
  const f = new URL(p.u, ICI); mkdirSync(new URL('.', f), { recursive: true }); writeFileSync(f, html);
  return { u: p.u.replace(/index\.html$/, '') || './', t: p.court || p.t, d: p.d, x: nu(c).slice(0, 6000) };
}

/* ---------------------------------------------------------------- pages */
page('index.html', 'NYAKWAÏ Terre cuite · La terre d\'ici, cuite ici, pour bâtir ici', 'Briques, plaquettes de parement, tuiles, tomettes et claustras en terre cuite, fabriqués à Toumodi et livrés partout en Côte d\'Ivoire.', () => `
<div class="mosaique">
<a class="tuile" href="briqueterie.html">${img('cuites-pile-perspective', 'Nos briques de terre cuite, sorties du four', { s: '(max-width:760px) 100vw, 67vw', now: 1, g: 1 })}<b class="coin"></b>${ic('fleche')}<span>Nos briques sont prêtes<small>De l'argile à la brique cuite, voyez comment nous les fabriquons.</small></span></a>
<a class="tuile" href="calcul.html">${img('cuites-mur-de-briques', 'Nos briques, vues de face')}<span>Dessinez votre mur ›</span></a>
<a class="tuile" href="nos-maisons/">${img('architectes-chantier', 'Une personne lit un plan devant un bâtiment')}${MENTION}<span>Construire au pays ›</span></a></div>
<div class="points" aria-hidden="true"><i class="la"></i><i></i><i></i></div>
${ouv('La terre d\'ici, cuite ici, pour bâtir ici', 'Briques, plaquettes, tuiles, tomettes et claustras : une argile que nous extrayons nous-mêmes, façonnée et cuite à Toumodi, livrée partout en Côte d\'Ivoire. Commençons ensemble votre projet.')}
<section style="padding-top:0"><h2 class="cache">Nos familles de produits</h2><div class="large six">${FAM.map(f => carte(f.u, f.im, f.alt, f.t, f.d, { s: '(max-width:760px) 100vw, (max-width:1100px) 33vw, 17vw' })).join('')}</div></section>
<section class="gris"><div class="large"><h2>Ce que le feu change</h2><p class="sous">Faites glisser la poignée : à gauche, nos briques avant la cuisson. À droite, après.</p>${feu()}</div></section>
<section><div class="large"><h2>Actualités</h2><p class="sous">Les mêmes annonces que sur notre page Facebook, et nos dossiers pour bien construire.</p>
<div class="trois" data-annonces="six">
${carte('pourquoi-au-m2.html', 'cuites-pile-angle', 'Pile de briques vue d\'angle', 'Pourquoi nous vendons au mètre carré', 'Nos briques sont plus grandes : comparer à la pièce trompe. Comparez le mur, pas la brique.', { lien: 'Lire la suite', cl: 'dossier' })}
${carte('pose.html', 'briques-cuites-gros-plan', 'Briques cuites de près', 'Trois gestes de bon maçon', 'Mouiller, mélanger, garder des joints réguliers : ce qui fait un beau mur de briques.', { lien: 'Lire la suite', cl: 'dossier' })}
${carte('heritage.html', 'mosquee-bobo', 'Grande mosquée de Bobo-Dioulasso', 'L\'argile, notre héritage', 'Bobo-Dioulasso, Larabanga, la poterie : ce que nos pères savaient déjà faire avec la terre.', { lien: 'Lire la suite', cl: 'dossier' })}
${carte('briqueterie.html', 'sechoir-allee-1', 'Allée de notre séchoir', 'Le séchoir, l\'étape qu\'on ne presse pas', 'Une brique bien séchée cuit sans se fendre. Visite de notre séchoir couvert.', { lien: 'Lire la suite', cl: 'dossier' })}
${carte('plaquette-de-parement.html', 'parement-mur', 'Mur en plaquettes de terre cuite', 'Habiller une maison déjà construite', 'La plaquette de parement donne à un mur existant l\'allure de la brique.', { lien: 'Lire la suite', cl: 'dossier' })}
</div><p style="margin-top:22px"><a href="actualites.html"><b>Toutes les actualités</b></a></p></div></section>
<section class="gris"><div class="large"><h2>Encore plus avec NYAKWAÏ</h2><div class="trois" style="margin-top:22px">
${carte('pourquoi.html', 'briques-crues-hangar', 'Briques à l\'abri du soleil', 'Pourquoi la terre cuite', 'Ce que la terre apporte à une maison d\'ici, et ce que nous refusons de promettre sans preuve.')}
${carte('inspirations.html', 'claustra-terre', 'Claustra en terre', 'Inspirations', 'Nos briques de tout près, des façades, des claustras et le patrimoine de terre de la région.')}
${carte('entreprise.html', 'equipe', 'Une partie de notre équipe', 'L\'entreprise', 'Une maison ouverte depuis 2016 à Toumodi, avec une adresse, une équipe et des clients.')}</div></div></section>
${question()}`);

page('catalogue.html', 'Toute la gamme', 'Huit produits en terre cuite pour le mur, la façade, le toit, le sol et le plancher. Filtrez par usage.', () => `
${bandeau('cuites-pile-face', 'Nos briques cuites')}${ouv('Huit produits, une seule matière', 'Choisissez par usage ou cherchez un produit. Tout se commande : nous confirmons la quantité, le délai réel et le prix ferme avant que vous payiez.')}
<section style="padding-top:0"><div class="large" data-filtre><div class="filtres"><input type="search" placeholder="Chercher un produit" aria-label="Chercher un produit">${[['', 'Tout'], ['mur', 'Mur'], ['facade', 'Façade'], ['toit', 'Toit'], ['sol', 'Sol'], ['interieur', 'Intérieur'], ['plancher', 'Plancher']].map(([v, t], i) => `<button type="button" value="${v}" aria-pressed="${!i}">${t}</button>`).join('')}</div>
<p class="compte" aria-live="polite"><b>${P.length}</b> produits</p><div class="quatre">${P.map(p => cp(p, ` data-c="${p.u}"`)).join('')}</div></div></section>${question()}`, { fil: [] });

page('mur.html', 'Mur', 'Briques de terre cuite grand format pour vos murs porteurs, clôtures et murs d\'habitation : 55 briques par mètre carré.', () => `
${bandeau('cuites-mur-de-briques', 'Nos briques empilées, vues de face')}${ouv('Le mur', 'Des briques grand format, environ 23 × 11 × 7 cm. Il en faut 55 pour un mètre carré : moins de joints, moins de mortier, un mur qui monte vite.', `<div class="boutons"><a class="btn" href="calcul.html">${ic('mur')}Calculer mon mur</a></div>`)}
<section class="gris"><div class="large"><h2>Nos briques de mur</h2><div class="trois" style="margin-top:22px">${P.filter(p => p.f === 'mur').map(p => cp(p)).join('')}</div></div></section>
<section><div class="large deux egal"><div class="prose"><h2>Pleine ou perforée ?</h2><p><b>La pleine</b> est un bloc de terre cuite massif : pour ce qui reste exposé, ce qu'on veut lourd, et les murs laissés apparents des deux côtés.</p><p><b>La perforée</b> a le même format mais 18 trous : plus légère à transporter et à poser, l'air des trous freine la chaleur.</p><p>Le calcul des quantités est le même pour les deux. Pour un mur porteur, c'est l'ingénieur qui tranche.</p></div><div><div class="zoom">${img('cuites-pile-angle-droit', 'L\'angle d\'une pile de briques pleines')}</div><p class="legende">Nos briques pleines, photographiées chez nous.</p></div></div></section>
<section class="gris"><div class="large lignes">${ligne('pose.html', 'briques-cuites-tas', 'Briques cuites en tas', 'Bien poser ses briques', 'Stockage, mouillage, joints : les gestes qui font un mur droit et durable.', 'Lire les conseils')}</div></section>${question()}`, { fil: [['Nos produits', 'catalogue.html']] });

page('facade.html', 'Façade', 'Brique apparente, plaquette de parement et claustra : des façades en terre cuite qui se passent d\'enduit et de peinture.', () => `
${bandeau('parement-mur', 'Façade en terre cuite, image d\'illustration')}${ouv('La façade', 'Une façade en terre cuite n\'a pas besoin d\'enduit ni de peinture : la couleur est dans la masse. Trois façons d\'y arriver.')}
<section class="gris"><div class="large"><div class="trois">${['brique-pleine', 'plaquette-de-parement', 'claustra'].map(i => cp(parId(i))).join('')}</div></div></section>
<section><div class="large deux egal"><div class="prose"><h2>Construire ou rénover ?</h2><p><b>Vous construisez :</b> montez le mur en briques pleines et laissez-les apparentes. Le mur et la façade se font en une seule fois.</p><p><b>La maison existe déjà :</b> la plaquette se colle sur le mur en place.</p><p><b>Le soleil tape :</b> un claustra devant une terrasse ou une cage d'escalier arrête les rayons sans couper l'air.</p></div><div><div class="zoom">${img('maison-parement', 'Maison habillée de briques par endroits')}</div><p class="legende">Image d'illustration.</p></div></div></section>${question()}`, { fil: [['Nos produits', 'catalogue.html']] });

for (const p of P) {
  const f = FAM.find(x => x.id === p.f), voisins = P.filter(x => x !== p && (x.f === p.f || x.u.split(' ').some(u => p.u.includes(u)))).concat(P.filter(x => x !== p)).filter((x, i, t) => t.indexOf(x) === i).slice(0, 4), m2 = p.s.some(x => /55/.test(x[1]));
  page(p.id + '.html', p.t, p.c, () => `
<section style="padding-top:20px"><div class="large deux"><div><div class="zoom" data-g="images/w/${p.im}-1400.webp">${img(p.im, p.alt, { s: '(max-width:760px) 100vw, 55vw', now: 1, g: 1 })}</div><p class="legende">${p.vrai ? 'Nos briques, photographiées chez nous.' : 'Image d\'illustration.'} Touchez la photo pour l'agrandir.</p></div>
<div><h1 style="font-size:clamp(2rem,3.6vw,2.8rem)">${p.t}</h1><p style="margin-top:12px;font-size:1.15rem;color:var(--gris)">${p.c}</p>${fiche(p.s)}<div class="boutons">${m2 ? `<a class="btn" href="calcul.html">${ic('mur')}Calculer ma quantité</a>` : ''}<a class="btn${m2 ? ' clair' : ''}" href="${wa(`Bonjour, je souhaite un devis pour : ${p.t}.\nSurface ou quantité : \nLieu de livraison : `)}">${ic('wa')}Mon devis sur WhatsApp</a></div><p class="legende">Le transport est chiffré à part, selon votre ville.</p></div></div></section>
<section class="gris"><div class="large deux"><div class="prose"><h2>Le produit</h2>${p.txt}</div><div class="prose"><h2>Où l'utiliser</h2><ul>${p.usages.map(x => `<li>${x}</li>`).join('')}</ul></div></div></section>
<section><div class="large"><h2>À voir aussi</h2><div class="quatre" style="margin-top:20px">${voisins.map(x => cp(x)).join('')}</div></div></section>${question()}`,
  { fil: [['Nos produits', 'catalogue.html'], ...(f.u === p.id + '.html' ? [] : [[f.t, f.u]])] });
}

page('calcul.html', 'Calculer et dessiner mon mur', 'Entrez vos dimensions : le nombre de briques s\'affiche et votre mur se dessine, avec la pose et la couleur de joint de votre choix.', () => `
${ouv('Dessinez votre mur', 'Entrez vos dimensions : vous savez aussitôt combien de briques il vous faut, et vous voyez l\'allure de votre mur.')}
<section style="padding-top:0"><div class="large calcul"><form id="calcul">
<fieldset><legend>Ce que vous connaissez</legend><div class="choix"><label><input type="radio" name="mode" value="d" checked><span>Mes dimensions</span></label><label><input type="radio" name="mode" value="s"><span>Ma surface</span></label></div></fieldset>
<div class="champs" id="par-murs"><label><span class="t">Longueur totale des murs (m)</span><input type="number" name="longueur" value="36" min="0" max="5000" step="0.1" inputmode="decimal"></label><label><span class="t">Hauteur des murs (m)</span><input type="number" name="hauteur" value="3" min="0" max="30" step="0.1" inputmode="decimal"></label><label><span class="t">Portes<br>(0,90 × 2,10 m)</span><input type="number" name="portes" value="2" min="0" max="200" inputmode="numeric"></label><label><span class="t">Fenêtres<br>(1,20 × 1,20 m)</span><input type="number" name="fenetres" value="6" min="0" max="200" inputmode="numeric"></label></div>
<label id="par-surface" hidden><span class="t">Surface de mur, ouvertures déduites (m²)</span><input type="number" name="surface" value="80" min="0" max="100000" step="0.1" inputmode="decimal"></label>
<fieldset><legend>La pose</legend><div class="choix"><label><input type="radio" name="pose" value="0.5" checked><span>Demi-brique</span></label><label><input type="radio" name="pose" value="0.3333"><span>Tiers de brique</span></label><label><input type="radio" name="pose" value="0"><span>Joints alignés</span></label></div></fieldset>
<fieldset><legend>La couleur du joint</legend><div class="choix">${[['#C9C5BC', 'Gris clair'], ['#EFEBE2', 'Blanc cassé'], ['#CDB188', 'Sable'], ['#7C4A38', 'Terre']].map(([c, t], i) => `<label><input type="radio" name="joint" value="${c}"${i ? '' : ' checked'}><span><i style="background:${c}"></i>${t}</span></label>`).join('')}</div></fieldset></form>
<div><div class="mur"><canvas id="mur" role="img" aria-label="Aperçu de votre mur de briques"></canvas></div>
<div class="resultat" aria-live="polite"><div><b id="r-m2">–</b><span>de mur à monter</span></div><div><b id="r-n">–</b><span>briques nécessaires</span></div><a class="btn" id="r-wa" href="https://wa.me/2250585794969">${ic('wa')}Mon prix au m²</a></div><p class="legende" id="r-mini"></p></div></div></section>
<section class="gris"><div class="large deux"><div class="prose"><h2>Comment nous comptons</h2><p>55 briques par mètre carré, pour un mur d'une brique (environ 11 cm d'épaisseur), avec des joints d'un centimètre. Les portes et les fenêtres sont déduites aux dimensions indiquées.</p><p>C'est une estimation. Un devis nominatif, poste par poste, est établi avant tout engagement.</p></div><div class="prose"><h2>Et sur le dessin ?</h2><p>Le dessin montre un morceau de mur, à l'échelle de nos briques. Les teintes sont proches de nos photos, mais chaque fournée a ses nuances.</p><p>Les joints alignés sont décoratifs : ce mur-là se renforce, demandez à votre ingénieur.</p></div></div></section>${question('cuites-mur-texture')}`, { court: 'Calculer mon mur' });

const GAL = [
  ['briques', 'cuites-pile-perspective', 'Nos briques cuites', 'La couleur de la terre, telle qu\'elle sort du four.'], ['briques', 'cuites-mur-de-briques', 'Sans enduit', 'Une matière qui se suffit à elle-même.'], ['briques', 'cuites-pile-et-graminees', 'Terre et nature', 'De l\'argile et du feu.'], ['briques', 'briques-cuites-gros-plan', 'De tout près', 'Le grain de la terre cuite.'],
  ['sechoir', 'sechoir-allee-1', 'Le séchoir', 'Des briques avant le feu, sous abri.'], ['facade', 'parement-mur', 'Parement', 'Reliefs et bandes claires.', 1], ['facade', 'claustra', 'Claustra de briques', 'L\'air passe, le soleil s\'arrête.', 1], ['patrimoine', 'mosquee-bobo', 'Bobo-Dioulasso', 'La grande mosquée, en terre, debout depuis le XIXe siècle.'],
  ['briques', 'cuites-pile-dessus', 'Vue du dessus', 'Rangée après rangée.'], ['facade', 'maison-parement', 'Brique et enduit clair', 'Quelques pans de brique suffisent.', 1], ['sechoir', 'briques-crues-hangar', 'À l\'abri', 'Du soleil et de la pluie.'], ['sol', 'tomette', 'Un sol en terre cuite', 'Des carreaux croisés, tous différents.', 1],
  ['briques', 'cuites-mur-texture', 'Chaque brique a sa nuance', 'Les marques du feu, bien réelles.'], ['patrimoine', 'claustra-terre', 'Le claustra d\'ici', 'Inventé bien avant la ventilation naturelle.'], ['sechoir', 'briques-crues-gros-plan', 'D\'abord, la terre', 'Notre argile, moulée en grand format.'], ['facade', 'fond-briques', 'Balcons et piliers', 'La brique qui souligne les angles.', 1],
  ['patrimoine', 'gens-terre', 'Une façade décorée', 'Une architecture, avec ses règles et ses maîtres d\'œuvre.'], ['briques', 'cuites-pile-haute', 'Prêtes à partir', 'Dites-nous vos m², nous comptons.'], ['patrimoine', 'mosquee-larabanga', 'Larabanga, Ghana', 'La preuve que la terre tient.'], ['sechoir', 'briques-crues-bien-sechees', 'Bien séchées', 'Elles cuiront sans se fendre.'],
];
page('inspirations.html', 'Inspirations', 'Nos briques de tout près, des façades et des claustras en terre cuite, et le patrimoine de terre de la région.', () => `
${ouv('Inspirations', 'Touchez une photo pour l\'agrandir. Nos photos montrent nos briques ; les images d\'illustration donnent des idées et ne sont pas nos chantiers. Nos premières réalisations rejoindront cette page, avec l\'accord de leurs propriétaires.')}
<section style="padding-top:0"><div class="large" data-filtre><div class="filtres">${[['', 'Tout'], ['briques', 'Nos briques'], ['sechoir', 'Notre séchoir'], ['facade', 'Façades'], ['sol', 'Sols'], ['patrimoine', 'Patrimoine']].map(([v, t], i) => `<button type="button" value="${v}" aria-pressed="${!i}">${t}</button>`).join('')}</div><p class="compte" aria-live="polite"><b>${GAL.length}</b> photos</p>
<div class="gal__grid">${GAL.map(([c, n, t, d, il]) => `<figure data-c="${c}"><div class="cadre" data-g="images/w/${n}-1400.webp">${img(n, t + '. ' + d, { s: '(max-width:760px) 50vw, 25vw' })}${il ? MENTION : ''}</div><figcaption><h3>${t}</h3>${d}</figcaption></figure>`).join('')}</div></div></section>${question('cuites-mur-texture', 'Une idée en tête ?')}`);

page('pose.html', 'Stocker et poser ses briques', 'Où ranger vos briques à la livraison, et les trois gestes qui font un beau mur de terre cuite.', () => `
${bandeau('briques-cuites-tas', 'Nos briques cuites')}${ouv('Stocker et poser ses briques', 'Une bonne brique mal posée fait un mauvais mur. Voici l\'essentiel, à montrer à votre maçon.')}
<section class="gris"><div class="large"><h2>À la livraison</h2><div class="trois" style="margin-top:20px"><div class="encart" style="background:#fff"><h3>Un sol plat et dégagé</h3><p>Choisissez l'endroit avant l'arrivée du camion, au plus près du mur à monter.</p></div><div class="encart" style="background:#fff"><h3>Des rangées croisées</h3><p>Une pile croisée ne bascule pas, et se compte d'un coup d'œil.</p></div><div class="encart" style="background:#fff"><h3>Une bâche si la pluie menace</h3><p>Des briques gorgées d'eau se posent mal et salissent les joints.</p></div></div></div></section>
<section><div class="large deux egal"><div class="prose"><h2>Trois gestes de bon maçon</h2><p><b>1. Mouillez les briques avant de les poser.</b> Une brique sèche boit l'eau du mortier, qui n'a plus le temps de prendre.</p><p><b>2. Mélangez les briques de plusieurs rangées de la pile.</b> Les nuances se répartissent sur tout le mur au lieu de faire des taches.</p><p><b>3. Gardez des joints réguliers, d'environ un centimètre.</b> C'est l'épaisseur de notre calcul : des joints plus minces demandent plus de briques.</p></div><div><div class="zoom">${img('cuites-pile-gros-plan', 'Nos briques en pile, de près')}</div><p class="legende">Nos briques, rangées croisées.</p></div></div></section>${question()}`, { court: 'Stocker et poser' });

page('pourquoi-au-m2.html', 'Pourquoi nous vendons au mètre carré', 'Nos briques sont plus grandes : comparer à la pièce trompe. Comparez le mur, pas la brique.', () => `
${bandeau('cuites-pile-angle', 'Une pile de nos briques')}${ouv('Pourquoi nous vendons au mètre carré', 'Une brique ne dit rien du prix d\'un mur. Un mètre carré, si.')}
<section style="padding-top:0"><div class="large deux egal"><div class="prose"><p>Deux briques peuvent coûter la même somme et ne pas donner le même mur. Si l'une est plus petite, il en faut davantage, et il faut plus de mortier et plus d'heures de maçon.</p><p>Nos briques mesurent environ 23 × 11 × 7 cm : 55 suffisent pour un mètre carré. Pour comparer deux vendeurs, demandez à chacun <b>combien de briques pour un mètre carré</b>, puis multipliez.</p><p>Notre minimum de vente est de 10 m², soit 550 briques.</p></div>${fiche([['10 m² de mur', '550 briques'], ['50 m² de mur', '2 750 briques'], ['100 m² de mur', '5 500 briques'], ['200 m² de mur', '11 000 briques']])}</div></section>${question()}`, { fil: [['Actualités', 'actualites.html']] });

page('faq.html', 'Questions fréquentes', 'Quantités, livraison, prix, essais, pose : les réponses aux questions que l\'on nous pose sur nos briques de terre cuite.', () => `
${ouv('Questions fréquentes', 'Votre question n\'y est pas ? Posez-la sur WhatsApp, au ' + TEL + '.')}<section style="padding-top:0"><div class="large" style="max-width:980px">${FAQ.map(([q, r]) => `<details class="q"><summary>${q}</summary><p>${r}</p></details>`).join('')}</div></section>${question()}`,
  { ld: () => ({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQ.map(([q, r]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: nu(r) } })) }) });
const FAQ = [
  ['Combien de briques pour un mètre carré de mur ?', '55 briques, pour un mur d\'une brique d\'épaisseur (environ 11 cm) avec des joints d\'un centimètre. <a href="calcul.html">Le calcul se fait ici</a>.'],
  ['Quel est le prix ?', 'Nous vendons au mètre carré, sur devis. Envoyez-nous votre surface et votre ville sur WhatsApp : vous recevez votre prix au m², avec le transport chiffré à part.'],
  ['Quelle est la quantité minimale ?', '10 m² de mur, soit 550 briques.'],
  ['Livrez-vous dans ma ville ?', 'Nous livrons partout en Côte d\'Ivoire. Le transport est chiffré à part, selon la distance et la quantité.'],
  ['Le transport est-il compris dans le prix au m² ?', 'Non. Il est toujours chiffré à part, et vous le connaissez avant de payer.'],
  ['Vos briques ont-elles passé des essais de laboratoire ?', 'Pas encore. Les essais porteront sur la brique sortie du four, au LBTP ou à l\'INP-HB de Yamoussoukro. Tant que ce n\'est pas fait, nous ne publions aucune résistance.'],
  ['Faut-il un enduit par-dessus ?', 'Non. La couleur est dans la masse : un mur de briques apparentes se passe d\'enduit et de peinture. Vous restez libre d\'enduire si vous le souhaitez.'],
  ['Pourquoi les briques n\'ont-elles pas toutes la même couleur ?', 'La flamme ne les touche pas toutes de la même façon. C\'est normal. Mélangez les rangées de la pile en posant : les nuances se répartissent.'],
  ['Ma maison est déjà construite. Que puis-je faire ?', 'Habillez-la avec la <a href="plaquette-de-parement.html">plaquette de parement</a>, qui se colle sur le mur existant.'],
  ['Je vis à l\'étranger. Comment ça se passe ?', 'Vous voyez votre maison en 3D avant de construire, puis vous recevez les photos du chantier. <a href="nos-maisons/">Voir comment nous travaillons</a>.'],
  ['Dois-je payer pour réserver ?', 'Aucun paiement n\'est demandé tant que nous ne vous avons pas confirmé un délai ferme et un prix ferme.'],
];

page('pourquoi.html', 'Pourquoi la terre cuite', 'Fraîcheur, humidité, entretien, matière locale : ce que la terre cuite apporte à une maison en Côte d\'Ivoire, et ce que nous ne promettons pas.', () => `
${bandeau('briques-crues-hangar', 'Nos briques à l\'abri, avant la cuisson')}${ouv('Ce que la terre fait, et ce qu\'elle ne fait pas', 'Nous ne sommes pas contre le ciment, nous en vendons. Mais sur un mur d\'habitation, sous ce climat, la terre cuite a des qualités que le parpaing n\'a pas.')}
<section class="gris"><div class="large quatre">${[['Plus de fraîcheur', 'Une paroi qui garde mieux la fraîcheur en pleine journée.'], ['Un mur qui respire', 'Le matériau régule l\'humidité : moins de moisissures dans les chambres, moins de peinture qui cloque.'], ['Moins d\'entretien', 'Une façade apparente n\'a plus besoin d\'enduit ni de peinture.'], ['Une matière d\'ici', 'L\'argile est extraite dans nos carrières et cuite sur place. Elle ne traverse aucune frontière.']].map(([a, b]) => `<div class="encart" style="background:#fff"><h3>${a}</h3><p>${b}</p></div>`).join('')}</div></section>
<section><div class="large deux egal"><div class="prose"><h2>Ce que nous ne prétendrons pas</h2><p>Nous n'avons ni label environnemental, ni essai de laboratoire publié sur nos propres briques, ni bilan carbone certifié. Cuire de la terre demande du feu, et le feu a un coût. Nous ne dirons pas que notre brique est neutre en carbone, parce que personne ne l'a mesuré.</p><p>Ce que nous pouvons dire, c'est d'où vient ce feu : environ 85 % de l'énergie de cuisson est prévue à partir de déchets agricoles, coques d'anacarde, balle de riz et sciure de bois.</p></div><div class="zoom">${img('cuites-pile-et-graminees', 'Nos briques et des herbes sèches')}</div></div></section>
<section class="gris"><div class="large deux egal"><div class="zoom">${img('sechoir-allee-2', 'L\'allée centrale de notre séchoir')}</div><div class="prose"><h2>Une maison, le début d'une vie</h2><p>Être propriétaire d'une maison ne devrait pas être le but d'une vie, mais plutôt le début. Chez nous, on ne construit pas un abri : on construit le lieu où l'on naît, où l'on reçoit, où l'on veille les anciens.</p><p>La question n'est donc pas seulement « combien ça coûte ». Elle est aussi : dans quoi allez-vous vivre, et que léguez-vous à votre descendance ?</p></div></div></section>${question()}`);

page('briqueterie.html', 'La briqueterie', 'De l\'argile moulée à la brique cuite : notre briqueterie de Toumodi en vraies photos, et où nous en sommes, étape par étape.', () => `
${bandeau('sechoir-allee-1', 'L\'allée de notre séchoir')}${ouv('De l\'argile à la brique', 'Nos premières briques sont sorties du four. Voici ce qui se passe chez nous, en bordure de l\'autoroute A3.')}
<section style="padding-top:0"><div class="large trois">${[['briques-crues-gros-plan', 'D\'abord, la terre', 'Notre argile, extraite dans nos carrières, est moulée en grand format.'], ['briques-crues-sechage', 'Puis le temps', 'Les briques sèchent à l\'air, sous abri. Une brique bien séchée cuit sans se fendre.'], ['cuites-pile-trois-quarts', 'Puis le feu', 'Elles sortent du four rouges, comptées et rangées, prêtes pour votre chantier.']].map(([n, t, d]) => `<div class="carte"><div class="ph">${img(n, t)}</div><div class="in"><h3>${t}</h3><p>${d}</p></div></div>`).join('')}</div></section>
<section class="gris"><div class="large"><h2>Ce que le feu change</h2><p class="sous">Faites glisser la poignée.</p>${feu()}</div></section>
<section id="etapes"><div class="large"><h2>Où nous en sommes</h2><p class="sous">Étape par étape, y compris ce qui reste à faire.</p><ol class="etapes">${[['Fait', 'La société', 'MIENYAKWAISO ANWANZE SARL, immatriculée depuis septembre 2016, RCCM CI-TDI-2016-B-570.'], ['Fait', 'Le site et l\'argile', 'Gisement identifié sur place, en bordure de l\'A3, au centre du pays.'], ['Fait', 'Le séchoir et le four', 'Nos briques sont façonnées en grand format, séchées à l\'air sous abri, puis cuites sur place.'], ['Fait', 'La première fournée', 'Nos premières briques sont sorties du four. Les délais fermes vous sont donnés à la commande.'], ['À venir', 'Les essais de laboratoire', 'Ce sont les briques sorties du four qui seront testées, au LBTP ou à l\'INP-HB de Yamoussoukro. D\'ici là, nous ne publions aucune caractéristique technique.']].map(([e, t, d]) => `<li><span class="etat${e === 'Fait' ? '' : ' avenir'}">${e}</span><div><b>${t}</b><p>${d}</p></div></li>`).join('')}</ol></div></section>
<section class="gris"><div class="large chiffres">${[['2016', 'l\'année où notre société a ouvert ses portes'], ['~85 %', 'de l\'énergie de cuisson prévue à partir de déchets agricoles'], ['0 km', 'd\'importation : l\'argile est sous nos pieds'], ['55', 'briques pour monter un mètre carré de mur']].map(([a, b]) => `<div><b>${a}</b><span>${b}</span></div>`).join('')}</div></section>${question()}`, { fil: [['Nous connaître', 'entreprise.html']] });

page('heritage.html', 'Notre héritage', 'Bobo-Dioulasso, Larabanga, la poterie, le claustra : la terre, un savoir d\'ici que nous rendons à son échelle.', () => `
${bandeau('mosquee-bobo', 'La grande mosquée de Bobo-Dioulasso')}${ouv('L\'argile n\'a aucun secret pour l\'homme noir', 'Ce que nous industrialisons aujourd\'hui, nos mères et nos pères le maîtrisaient déjà. Nous n\'importons pas une technique : nous rendons son échelle à un savoir qui est le nôtre.')}
<section style="padding-top:0"><div class="large gal__grid">${[['mosquee-bobo', 'La grande mosquée de Bobo-Dioulasso', 'Debout depuis le XIXe siècle. Terre, torons de bois, pas un sac de ciment.'], ['poterie', 'La poterie', 'La première fois qu\'une main d\'ici a cuit de la terre, c\'était la vie courante.'], ['mosquee-larabanga', 'Larabanga, Ghana', 'La preuve que la terre tient, si on la travaille bien.'], ['claustra-terre', 'Le claustra', 'Le mur qui respire, inventé bien avant qu\'on parle de ventilation naturelle.']].map(([n, t, d]) => `<figure><div class="cadre" data-g="images/w/${n}-1400.webp">${img(n, t, { s: '(max-width:760px) 50vw, 25vw' })}</div><figcaption><h3>${t}</h3>${d}</figcaption></figure>`).join('')}</div></section>
<section class="gris"><div class="large trois">${[['Hier', 'Le banco, la voûte nubienne, la poterie. La terre sous les pieds, façonnée à la main, cuite au feu de bois.'], ['Aujourd\'hui', 'La même terre, extraite dans nos carrières, façonnée en grand format et cuite chez nous.'], ['Demain', 'Que la génération suivante n\'ait pas à choisir entre bâtir moderne et bâtir sain.']].map(([a, b]) => `<div class="encart" style="background:#fff"><h3>${a}</h3><p>${b}</p></div>`).join('')}</div></section>${question()}`, { fil: [['Nous connaître', 'entreprise.html']] });

page('entreprise.html', 'L\'entreprise', 'MIENYAKWAISO ANWANZE SARL, société de Toumodi ouverte depuis 2016 : quincaillerie, BTP et terre cuite.', () => `
${bandeau('equipe', 'Une partie de notre équipe')}${ouv('Une maison ouverte depuis 2016', 'Nos premières briques viennent de sortir du four. L\'entreprise, elle, existe depuis dix ans, avec une adresse, une équipe et des clients.')}
<section class="gris"><div class="large deux egal"><div class="prose"><h2>MIENYAKWAISO ANWANZE SARL</h2><p>Créée en septembre 2016, rue du Commerce à Toumodi, elle exploite une quincaillerie et un département BTP dirigé par un ingénieur diplômé de l'ENSTP de Yamoussoukro. C'est elle qui porte la terre cuite, avec ses moyens et sa réputation.</p><p>Nous ne prétendrons pas que ces dix ans ont été faciles. Beaucoup d'entreprises nées la même année ont fermé depuis. Nous sommes toujours là, à la même adresse. Vous pouvez venir la voir.</p></div><div><div class="zoom">${img('facade-valeurs', 'Le bâtiment de l\'entreprise')}</div><p class="legende">Nos locaux, à Toumodi.</p></div></div></section>
<section><div class="large deux"><div class="prose"><h2>Un réseau prêt à bâtir</h2><p>Plus de 10 000 ouvriers du BTP référencés, maçons, ferrailleurs, carreleurs, plombiers, électriciens, et 20 à 30 revendeurs de matériaux en relation suivie. Ce sont des indépendants, pas des salariés : nous les mobilisons lot par lot.</p></div>${fiche([['RCCM', 'CI-TDI-2016-B-570'], ['Compte contribuable', '1648508 S'], ['Capital social', '10 000 000 FCFA'], ['Maison mère', '<a href="https://mienyakwaiso.com/">mienyakwaiso.com</a>']])}</div></section>${question('accueil-client', 'Venez nous voir')}`);

page('partenaires.html', 'Partenaires', 'Architectes, investisseurs, fournisseurs de combustible agricole : travaillons ensemble la terre cuite en Côte d\'Ivoire.', () => `
${bandeau('bureau-etudes', 'Au bureau, un plan sur la table')}${ouv('Ce projet ne se fera pas seul', 'Trois portes. Derrière chacune, quelqu\'un qui lit vraiment les messages et qui répond, y compris pour dire non.')}
<section class="gris"><div class="large trois">${[['architectes', 'Architectes et prescripteurs', ['Un prix au m² pour chiffrer vos projets sans détour', 'Des modèles de maison à dessiner pour notre catalogue', 'Des plans pensés pour le climat d\'ici'], 'mailto:contact@mienyakwaiso.com?subject=Architecte%20ou%20prescripteur', 'Nous écrire'], ['investisseurs', 'Investisseurs', ['Financement de la ligne de production et du fonds de roulement', 'Société immatriculée depuis 2016, comptes tenus', 'Dossier chiffré transmis après un premier échange'], 'mailto:contact@mienyakwaiso.com?subject=Investisseur%20terre%20cuite', 'Demander le dossier'], ['combustible', 'Fournisseurs de combustible', ['Coques d\'anacarde, balle de riz, sciure de bois', 'Contrats d\'approvisionnement à l\'année', 'Conditions écrites, pas verbales'], wa('Bonjour, je fournis du combustible agricole (coques d\'anacarde, balle de riz, sciure). Voici mon offre : '), 'Proposer une offre']].map(([i, t, l, u, b]) => `<div class="encart prose" id="${i}" style="background:#fff;display:flex;flex-direction:column"><h2 style="font-size:1.4rem">${t}</h2><ul style="margin:6px 0 24px">${l.map(x => `<li>${x}</li>`).join('')}</ul><div style="margin-top:auto"><a class="btn" href="${u}">${b}</a></div></div>`).join('')}</div></section>${question('cuites-pile-haute')}`, { fil: [['Nous connaître', 'entreprise.html']] });

page('actualites.html', 'Actualités', 'Les annonces de NYAKWAÏ Terre cuite, à la même heure que sur Facebook et Instagram, et nos dossiers pour bien construire.', () => `
${ouv('Actualités', 'Les mêmes annonces que sur nos pages Facebook et Instagram, à la même heure.')}
<section style="padding-top:0"><div class="large lignes" data-annonces="tout"></div></section>
<section class="gris"><div class="large"><h2>Nos dossiers</h2><div class="trois" style="margin-top:20px">${carte('pourquoi-au-m2.html', 'cuites-pile-angle', 'Pile de briques', 'Pourquoi nous vendons au mètre carré', 'Comparez le mur, pas la brique.', { lien: 'Lire la suite' })}${carte('pose.html', 'briques-cuites-gros-plan', 'Briques de près', 'Stocker et poser ses briques', 'Les gestes qui font un beau mur.', { lien: 'Lire la suite' })}${carte('heritage.html', 'mosquee-bobo', 'Mosquée de Bobo-Dioulasso', 'L\'argile, notre héritage', 'Un savoir d\'ici, rendu à son échelle.', { lien: 'Lire la suite' })}</div></div></section>${question()}`);

page('contact.html', 'Contactez-nous', 'Parlez-nous de votre projet : devis au mètre carré, construction clé en main, livraison partout en Côte d\'Ivoire.', () => `
${ouv('Parlons de votre projet', 'Le plus rapide est WhatsApp. Vous pouvez aussi remplir le formulaire : nous vous recontactons avec des chiffres.')}
<section style="padding-top:0"><div class="large trois">${[['wa', 'WhatsApp et téléphone', TEL, wa('Bonjour, je vous contacte au sujet de la terre cuite.'), 'Écrire sur WhatsApp'], ['lettre', 'Courriel', 'contact@mienyakwaiso.com', 'mailto:contact@mienyakwaiso.com', 'Envoyer un courriel'], ['lieu', 'Usine', 'En bordure de l\'autoroute A3, Toumodi, Côte d\'Ivoire', wa('Bonjour, je souhaite visiter votre briqueterie. Quand puis-je passer ?'), 'Prévoir une visite']].map(([i, t, d, u, b]) => `<div class="encart" style="display:flex;flex-direction:column;gap:12px"><h2 style="font-size:1.3rem;margin:0;display:flex;gap:10px;align-items:center">${ic(i)}${t}</h2><p style="overflow-wrap:anywhere">${d}</p><div style="margin-top:auto"><a class="btn" href="${u}">${b}</a></div></div>`).join('')}</div></section>
<!-- prospection.js pose le formulaire devant ce repère -->
<div class="cta-final"></div>`, { court: 'Contact' });

page('nos-maisons/index.html', 'Construire au pays', 'Voyez votre maison en 3D avant de construire, puis suivez votre chantier étape par étape, depuis Paris, Abidjan ou Montréal.', () => `
${bandeau('architectes-chantier', 'Lecture d\'un plan devant un bâtiment')}${ouv('Voyez votre maison avant de construire', 'Puis suivez votre chantier étape par étape, depuis Paris, Abidjan ou Montréal.', `<div class="boutons"><a class="btn" href="../contact.html#construire-au-pays">Parler de mon projet</a></div>`)}
<section class="gris"><div class="large"><h2>Construire au pays, sans avoir peur</h2><div class="quatre" style="margin-top:20px">${[['Votre maison en 3D', 'Avant le premier coup de pioche, vous la voyez sous tous les angles, de jour comme de nuit.'], ['Un devis détaillé', 'Tiré du plan validé, ligne par ligne, avec le calendrier des paiements étape par étape.'], ['Votre chantier en direct', 'L\'avancement, les photos, ce que vous avez payé et ce qui reste.'], ['Des briques d\'ici', 'Nous construisons avec les briques NYAKWAÏ de notre briqueterie.']].map(([a, b], i) => `<div class="encart" style="background:#fff"><h3>${i + 1}. ${a}</h3><p>${b}</p></div>`).join('')}</div></div></section>
<section><div class="large deux egal"><div class="prose"><h2>Du croquis à la 3D</h2><p>Vous avez un plan, ou un simple croquis à la main ? Photographiez-le et envoyez-le-nous : nous le lisons et vous renvoyons votre maison en 3D, avec une estimation.</p><div class="boutons" style="margin-top:22px"><a class="btn" href="${wa('Bonjour, je vous envoie la photo de mon plan pour voir ma maison en 3D.')}">${ic('wa')}Envoyer mon plan</a></div></div><div><div class="zoom">${img('architecte', 'Une personne casquée lit un plan')}</div><p class="legende">Image d'illustration.</p></div></div></section>
<section class="gris"><div class="large prose"><h2>Nos premières maisons arrivent ici</h2><p>Chaque maison que nous construisons sera présentée sur cette page, en images, en vidéo et en 3D, avec l'accord de son propriétaire, et jamais son nom ni son adresse.</p></div></section>${question('cuites-pile-perspective', 'Parlons de votre maison')}`);

const index = pages.map(rendre);
writeFileSync(new URL('recherche.json', ICI), '[\n' + index.map(x => JSON.stringify(x)).join(',\n') + '\n]\n');
writeFileSync(new URL('sitemap.xml', ICI), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${index.map(x => `<url><loc>${SITE}${x.u === './' ? '' : x.u}</loc></url>`).join('\n')}\n</urlset>\n`);
writeFileSync(new URL('robots.txt', ICI), `User-agent: *\nAllow: /\nSitemap: ${SITE}sitemap.xml\n`);
console.log(pages.length + ' pages construites');
