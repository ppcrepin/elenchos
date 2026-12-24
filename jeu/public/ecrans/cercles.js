// @ts-check
// Les écrans des cercles, de l'invitation, de l'annonce et du miroir : 5.1, 5.6, 4.2 (version de l'étape 2), 1.14,
// 1.15, 5.13, 1.10, 1.11 (CONTRAT.md, 2.6 et 2.7). Travail 2-4 : seul auteur de ce fichier pendant l'étape 2.
// Les mots : textes/cercles.js ; ceux de la révélation et du bilan du miroir sont ceux du défi (textes/entree.js,
// « 1.5 à 1.7 en miroir » : une seule source pour la même phrase).
//
// Ce que ce module garde, dans la mémoire du script seulement (P-11) : le cercle montré par l'onglet, la dernière
// réponse de chaque lecture, le nom en train d'être tapé, la position choisie dans le miroir pas encore envoyée, un
// lien créé dont le partage a été annulé (pour ne pas en créer un second au toucher suivant).
//
// Ce que d'autres écrans prennent ici :
// - `ouvrirInviter(g, cercle, depuis)` : le bouton « Inviter un proche » de 1.13 et « Inviter » de 5.10, 5.13 (2-6) ;
// - `bandeauArrivee(a, g)` et `bandeauIncomplet(a)` : « Tu as rejoint {nom}. » (1.12) et « Il faut trois joueurs pour
//   deviner. » (1.13, 5.10), que les étapes d'Aujourd'hui placent où les maquettes les mettent (2-5, 2-6). Le premier
//   dit aussi, une fois, « Ton cercle {nom} est créé. » au créateur que « Plus tard » ou « Retour » ramène d'Inviter
//   (23 décembre 2026 ; onboarding.md, étape 6 ; docs/etape-6/rapports/premier-jour-ux.md, partie 2). Sur 1.13, En
//   attendant pose la même phrase que le second, suivie de la raison d'inviter (ecrans/repondre.js, même jour).
// - `ligneArrivee(a, g, cachee)` : les deux mêmes phrases, sur l'attente, dans la ligne de l'en-tête
//   (lotA-trois-defilements-ux.md, cas 3).
// Ce qui attend l'étape 3 : l'écran d'un proche (toucher un autre visage), les titres passés (5.5), les barres « Où
// chacun se place » (dessinées si le serveur en envoie), et la fiche d'un texte depuis la surprise de la semaine (2-7).

import {
  avis, band, banner, boite, btn1, ecran, feuille, h, label, lien, nomPosition, p, positions, raisonCitee, retour, small, t,
  titre, visage, visages,
} from '../composants.js';
import { TEXTES } from '../textes.js';
import { remplir } from '../typo.js';
import { provisoire } from './socle.js';

/** @typedef {import('./type.js').Ecran} Ecran */
/** @typedef {import('./type.js').Vue} Vue */
/** @typedef {import('./type.js').Gestes} Gestes */
/** @typedef {import('../onglets.js').Onglet} Onglet */
/** @typedef {import('../../src/contrat.ts').Aujourdhui} Aujourdhui */
/** @typedef {import('../../src/contrat.ts').AnnonceArrivee} AnnonceArrivee */
/** @typedef {import('../../src/contrat.ts').Cercle} Cercle */
/** @typedef {import('../../src/contrat.ts').CodeErreur} CodeErreur */
/** @typedef {import('../../src/contrat.ts').Distinction} Distinction */
/** @typedef {import('../../src/contrat.ts').EcranInviter} EcranInviter */
/** @typedef {import('../../src/contrat.ts').MesCercles} MesCercles */
/** @typedef {import('../../src/contrat.ts').Miroir} Miroir */
/** @typedef {import('../../src/contrat.ts').MiroirRevele} MiroirRevele */
/** @typedef {import('../../src/contrat.ts').Position} Position */
/** @typedef {import('../../src/contrat.ts').Visage} Visage */

const { commun: C, cercles: M, entree: E } = TEXTES;

/** Un cercle « Inviter » ouvert, et d'où il a été ouvert (on y revient). */
/** @typedef {{ cercle: string | null, depuis: Onglet, ecran: EcranInviter | null, lien: string | null, envoye: boolean, avis: string | null }} SousInviter */

const memoire = {
  /** Le cercle que montre l'onglet Le Cercle (son numéro), choisi dans « Tes cercles » ; le premier sinon. @type {string | null} */
  choisi: null,
  /** @type {MesCercles | null} */
  mesCercles: null,
  /** @type {Cercle | null} */
  cercle: null,
  /** Le serveur ne sert pas encore Le Cercle (`introuvable`) : l'écran provisoire. */
  pasEncoreServi: false,
  /** La feuille « Tes cercles » (5.6) est ouverte. */
  feuille: false,
  /** Un écran ouvert par-dessus l'onglet : Inviter (1.14), ou Nommer un nouveau cercle depuis 5.6 (5.1).
   *  @type {null | ({ sorte: 'inviter' } & SousInviter) | { sorte: 'nommer' }} */
  sous: null,
  /** 5.1 : le nom en train d'être tapé, et l'avis sous le champ. */
  nommer: { nom: '', avis: /** @type {string | null} */ (null) },
  /** 1.11 : où en est le miroir. `etat` : « a_charger » avant la première lecture, « rien » s'il n'y a rien à deviner. */
  miroir: {
    etat: /** @type {'a_charger' | 'charge' | 'rien'} */ ('a_charger'),
    /** @type {Miroir | null} */ donnees: null,
    /** @type {MiroirRevele | null} */ revele: null,
    /** @type {Position | null} */ pari: null,
    avis: /** @type {string | null} */ (null),
  },
  /** Les bandeaux déjà notés comme vus pendant cette ouverture de l'application (un seul envoi chacun). */
  vus: new Set(/** @type {string[]} */ ([])),
  /** Le cercle que le joueur vient de créer depuis 5.1 (`nommer_cercle`), pour « Ton cercle {nom} est créé. » en haut
   *  d'Aujourd'hui, une fois (23 décembre 2026). `charge` : Aujourd'hui a déjà été chargé avec lui ; `affiche` : il
   *  s'est affiché depuis, sur Répondre ou l'attente (jamais sur Deviner : lotA-revue-reponses-ux.md, 2 c) ; le
   *  chargement suivant l'efface (`avancerBandeauCree`), comme le serveur efface « Tu as rejoint {nom}. » une fois vu.
   *  Gardé dans la mémoire du script seulement (P-11) : l'application fermée avant Répondre le perd.
   *  @type {null | { nom: string, charge: boolean, affiche: boolean }} */
  cree: null,
  /** Un geste de ce module est en cours : ses boutons attendent. */
  occupe: false,
};

/** L'avis d'une erreur (CONTRAT.md, partie 6) : relire l'état quand l'étape a changé ; sinon le message neutre.
 *  @param {Gestes} g @param {CodeErreur} code @returns {Promise<string | null>} */
async function apresErreur(g, code) {
  if (code === 'etape_incorrecte' || code === 'non_connecte' || code === 'mise_a_jour_requise' || code === 'accord_perime') {
    await g.actualiser();
    return null;
  }
  return g.messageErreur(code);
}

/** Un geste de ce module : les boutons attendent, puis l'écran se redessine. @param {Gestes} g @param {() => Promise<void>} f */
async function geste(g, f) {
  if (memoire.occupe) return;
  memoire.occupe = true;
  g.rendre();
  try {
    await f();
  } finally {
    memoire.occupe = false;
    g.rendre();
  }
}

/** Le nom d'une distinction sous un visage (E10, R9). @param {Distinction} d */
function nomDistinction(d) {
  if (d === 'devin' || d === 'mystere' || d === 'fidele') return C.titres[d];
  if (d === 'sans_faute' || d === 'pas_de_cote') return C.badges[d];
  return C.temperaments[d];
}

/** Un bouton du haut, à 44 px au moins (la règle de chaque zone qu'on touche). @param {HTMLElement} e */
function touchable(e) {
  e.style.minHeight = '44px';
  e.style.minWidth = '44px';
  return e;
}

// ---------------------------------------------------------------------------------------------------------------
// 5.1 : nommer le cercle

/** Le champ et son bouton, communs à 5.1 (`nommer_cercle`) et à « + Créer un cercle » de 5.6.
 *  @param {Vue} vue @param {Gestes} g @param {{ premierCercle: boolean, retour: boolean }} o */
function dessinerNommer(vue, g, o) {
  const N = M.nommer;
  // Le bouton attend un nom : son état suit la frappe, sans redessiner l'écran (le champ garderait mal sa saisie).
  // Depuis 5.1 (`nommer_cercle`, le parcours), « Plus tard » et « Retour » d'Inviter mènent à Aujourd'hui ; depuis
  // « + Créer un cercle » de 5.6 (`retour`), à Le Cercle, d'où le joueur est parti.
  const versAujourdhui = !o.retour;
  const bouton = btn1(N.creer, () => { if (bouton.getAttribute('aria-disabled') !== 'true') void creerCercle(g, versAujourdhui); });
  const vide = () => memoire.nommer.nom.trim() === '';
  const marquer = () => bouton.setAttribute('aria-disabled', vide() || vue.occupe || memoire.occupe ? 'true' : 'false');
  marquer();
  const champ = h('input', { classe: 'champ', type: 'text', maxlength: 60, autocomplete: 'off', autocapitalize: 'sentences', enterkeyhint: 'done' });
  if (champ instanceof HTMLInputElement) {
    champ.value = memoire.nommer.nom;
    champ.addEventListener('input', () => { memoire.nommer.nom = champ.value; marquer(); });
    champ.addEventListener('keydown', (ev) => { if (ev.key === 'Enter') void creerCercle(g, versAujourdhui); });
  }
  return ecran({
    nom: 'nommer_cercle',
    corps: [
      o.retour ? retour(C.boutons.retour, () => { memoire.sous = null; memoire.nommer = { nom: '', avis: null }; g.rendre(); }) : null,
      titre(N.titre),
      o.premierCercle ? null : p(t(N.apresQuitter)),
      h('label', { classe: 'field' }, t(N.champ), champ),
      small(t(N.aide)),
      avis(memoire.nommer.avis),
    ],
    bas: bouton,
  });
}

/** « Créer le cercle » : `POST /api/cercle`, puis Inviter (1.14) dans ce cercle. Après Inviter, le créateur du parcours
 *  arrive sur Aujourd'hui (onboarding.md, étape 6 : la question du jour), avec, une fois, « Ton cercle {nom} est créé. »
 *  (23 décembre 2026 ; premier-jour-ux.md, partie 2). @param {Gestes} g @param {boolean} versAujourdhui */
async function creerCercle(g, versAujourdhui) {
  if (memoire.nommer.nom.trim() === '') return;
  await geste(g, async () => {
    memoire.nommer.avis = null;
    const pour = generation;
    const r = await g.appeler('POST /api/cercle', { nom: memoire.nommer.nom });
    // La session a changé pendant la création : rien n'est rangé pour la suivante.
    if (pour !== generation) return;
    if (!r.joint) { memoire.nommer.avis = C.reseau.injoignable; return; }
    if (!r.reponse.ok) {
      const code = r.reponse.erreur;
      memoire.nommer.avis = code === 'nom_invalide' ? M.nommer.nomRefuse : code === 'trois_cercles' ? M.mesCercles.troisAuPlus : await apresErreur(g, code);
      return;
    }
    const cercle = r.reponse.donnees.cercle;
    memoire.nommer = { nom: '', avis: null };
    memoire.choisi = cercle.id;
    memoire.feuille = false;
    memoire.sous = { sorte: 'inviter', cercle: cercle.id, depuis: versAujourdhui ? 'aujourdhui' : 'cercle', ecran: null, lien: null, envoye: false, avis: null };
    memoire.cree = versAujourdhui ? { nom: cercle.nom, charge: false, affiche: false } : null;
    g.choisirOnglet('cercle');
    await g.actualiser();
  });
}

/** 5.1, quand le joueur n'a aucun cercle (`nommer_cercle`). @type {Ecran} */
export const nommerCercle = {
  dessiner(vue, g) {
    const c = vue.affichage.choix;
    return dessinerNommer(vue, g, { premierCercle: c.ecran === 'nommer_cercle' ? c.premierCercle : true, retour: false });
  },
};

// ---------------------------------------------------------------------------------------------------------------
// 1.14 : inviter

/**
 * Ouvre Inviter (1.14) pour un cercle, par-dessus l'onglet Le Cercle ; « Retour » ramène à l'onglet `depuis`. `cercle`
 * null : le cercle que montre Le Cercle, ou le premier. Pour 1.13, 5.10 et 5.13 (2-6) et pour Le Cercle lui-même.
 * @param {Gestes} g @param {string | null} cercle @param {Onglet} [depuis]
 */
export function ouvrirInviter(g, cercle, depuis = 'cercle') {
  memoire.feuille = false;
  memoire.sous = { sorte: 'inviter', cercle: cercle ?? memoire.choisi, depuis, ecran: null, lien: null, envoye: false, avis: null };
  g.choisirOnglet('cercle');
}

/** @param {Gestes} g */
function fermerSous(g) {
  const depuis = memoire.sous?.sorte === 'inviter' ? memoire.sous.depuis : 'cercle';
  memoire.sous = null;
  g.choisirOnglet(depuis);
}

/** @param {Vue} vue @param {Gestes} g @param {{ sorte: 'inviter' } & SousInviter} s */
function dessinerInviter(vue, g, s) {
  const I = M.inviter;
  const e = s.ecran;
  const occupe = vue.occupe || memoire.occupe;
  // Un cercle de démonstration (le relecteur d'Apple, CONTRAT.md, 2.16) : aucune invitation n'en part, et l'écran le dit
  // au lieu du bouton, pour que rien n'y ressemble à une panne (travail 2-10).
  if (e !== null && e.demonstration) {
    return ecran({
      nom: 'inviter',
      corps: [retour(C.boutons.retour, () => fermerSous(g)), titre(I.titre), p(t(I.demonstration))],
      bas: [btn1(C.boutons.retour, () => fermerSous(g))],
    });
  }
  return ecran({
    nom: 'inviter',
    corps: [
      retour(C.boutons.retour, () => fermerSous(g)),
      titre(I.titre),
      e !== null && !e.lance ? small(t(I.ilFautTrois)) : null,
      boite(p(t(I.message))),
      e !== null ? p(h('b', null, e.accord.phrase)) : null,
      small(t(I.chaqueLien)),
      e !== null && e.liensEnvoyes > 0 ? p(remplir(I.liensEnvoyes, { n: e.liensEnvoyes })) : null,
      e !== null && e.complet ? p(t(I.complet)) : null,
      avis(s.avis),
      lien(C.boutons.plusTard, () => fermerSous(g)),
    ],
    bas: [
      btn1(s.envoye || (e !== null && e.liensEnvoyes > 0) ? I.envoyerAutre : I.envoyer, () => void envoyerInvitation(g),
        { inactif: occupe || e === null || e.complet }),
      // La porte web : la ligne « sur iPhone ou iPad » n'y est pas (UX ; elle ne serait pas vraie).
      g.web ? null : small(t(I.iphoneSeulement)),
    ],
  });
}

/** La feuille de partage de l'iPhone, avec le message et le lien ; jamais d'accès aux contacts (CONTRAT.md, 2.6). Sans
 *  feuille de partage, le message est copié. Rend « partage », « annule » ou « copie ».
 *  @param {string} texte @returns {Promise<'partage' | 'annule' | 'copie'>} */
async function partager(texte) {
  const nav = /** @type {Navigator & { share?: (d: { text: string }) => Promise<void> }} */ (navigator);
  if (typeof nav.share === 'function') {
    try {
      await nav.share({ text: texte });
      return 'partage';
    } catch (e) {
      if (e instanceof DOMException && e.name === 'AbortError') return 'annule';
    }
  }
  try {
    await navigator.clipboard.writeText(texte);
  } catch {
    // Rien à copier non plus : le lien reste à l'écran de qui l'a demandé, une autre fois.
  }
  return 'copie';
}

/** « Envoyer une invitation » : un lien neuf (`POST /api/inviter`, avec la version de la phrase lue, P-35), puis la
 *  feuille de partage ; au retour, « Liens envoyés : n ». Un partage annulé garde le lien pour le toucher suivant.
 *  @param {Gestes} g */
async function envoyerInvitation(g) {
  const s = memoire.sous;
  if (s?.sorte !== 'inviter' || s.ecran === null || s.cercle === null) return;
  const cercle = s.cercle;
  const version = s.ecran.accord.version;
  await geste(g, async () => {
    s.avis = null;
    const pour = generation;
    let lienCree = s.lien;
    if (lienCree === null) {
      const r = await g.appeler('POST /api/inviter', { cercle, accordVersion: version });
      // La session a changé pendant la demande : le lien de l'ancienne ne part pas.
      if (pour !== generation) return;
      if (!r.joint) { s.avis = C.reseau.injoignable; return; }
      if (!r.reponse.ok) {
        const code = r.reponse.erreur;
        if (code === 'cercle_complet') s.avis = M.inviter.complet;
        else if (code === 'accord_perime') await chargerInviter(g, s);
        else if (code === 'introuvable') { memoire.sous = null; memoire.choisi = null; await chargerCercle(null, g); }
        else s.avis = await apresErreur(g, code);
        return;
      }
      lienCree = r.reponse.donnees.lien;
      s.lien = lienCree;
    }
    const issue = await partager(`${t(M.inviter.message)} ${lienCree}`);
    // La feuille refermée sous une autre session : rien n'est relu pour elle.
    if (pour !== generation || issue === 'annule') return;
    s.lien = null;
    s.envoye = true;
    if (issue === 'copie') s.avis = M.inviter.copie;
    await chargerInviter(g, s);
  });
}

/** @param {Gestes} g @param {{ sorte: 'inviter' } & SousInviter} s */
async function chargerInviter(g, s) {
  const pour = generation;
  if (s.cercle === null) {
    const l = await g.appeler('GET /api/cercles', null);
    if (pour !== generation) return;
    if (l.joint && l.reponse.ok) s.cercle = l.reponse.donnees.cercles[0]?.id ?? null;
    if (s.cercle === null) { memoire.sous = null; return; }
  }
  const r = await g.appeler('POST /api/inviter/voir', { cercle: s.cercle });
  if (!r.joint || pour !== generation) return;
  if (r.reponse.ok) s.ecran = r.reponse.donnees;
  else if (r.reponse.erreur === 'introuvable') memoire.sous = null;
  // Un chargement ne relit jamais l'état lui-même (sauf session refusée) : relire l'état le relancerait, en boucle.
  else if (r.reponse.erreur === 'non_connecte') await g.actualiser();
  else s.avis = g.messageErreur(r.reponse.erreur);
}

// ---------------------------------------------------------------------------------------------------------------
// L'onglet Le Cercle : 4.2 (version de l'étape 2), 1.15, 5.13, et la feuille 5.6

/** Va chercher ce que montre l'onglet, à son ouverture et à chaque nouvel état. @param {Vue | null} _vue @param {Gestes} g */
export async function chargerCercle(_vue, g) {
  const s = memoire.sous;
  if (s?.sorte === 'inviter') { await chargerInviter(g, s); return; }
  if (s?.sorte === 'nommer') return;
  const pour = generation;
  const l = await g.appeler('GET /api/cercles', null);
  if (!l.joint || pour !== generation) return;
  if (!l.reponse.ok) {
    if (l.reponse.erreur === 'introuvable') { memoire.pasEncoreServi = true; memoire.cercle = null; }
    // Une session refusée : l'état passe dehors. Jamais de relecture de l'état sur un autre refus : elle relancerait ce
    // chargement, en boucle.
    else if (l.reponse.erreur === 'non_connecte') await g.actualiser();
    return;
  }
  memoire.pasEncoreServi = false;
  memoire.mesCercles = l.reponse.donnees;
  const ids = l.reponse.donnees.cercles.map((c) => c.id);
  const choisi = memoire.choisi !== null && ids.includes(memoire.choisi) ? memoire.choisi : ids[0] ?? null;
  memoire.choisi = choisi;
  if (choisi === null) { memoire.cercle = null; return; }
  const r = await g.appeler('POST /api/cercle/voir', { cercle: choisi });
  if (!r.joint || pour !== generation) return;
  if (!r.reponse.ok) {
    if (r.reponse.erreur === 'introuvable') { memoire.pasEncoreServi = true; memoire.cercle = null; }
    return;
  }
  memoire.cercle = r.reponse.donnees;
  // « Vous êtes trois : le cercle est lancé. » une fois : noté vu dès qu'il s'affiche ; l'écran ouvert le garde.
  const cle = `cercle_lance:${choisi}`;
  if (r.reponse.donnees.bandeau === 'cercle_lance' && !memoire.vus.has(cle)) {
    memoire.vus.add(cle);
    void g.appeler('POST /api/vu', { objet: 'cercle_lance', cercle: choisi });
  }
  // « Qui regarde Le Cercle pour deviner » (CONTRAT.md, 2.15) : le serveur ne compte que si une manche est en cours.
  void g.appeler('POST /api/geste', { geste: 'cercle_pendant_deviner' });
}

/** @param {Gestes} g @param {string} id */
function choisirCercle(g, id) {
  memoire.choisi = id;
  memoire.feuille = false;
  g.rendre();
  void chargerCercle(null, g).then(g.rendre);
}

/** La feuille « Tes cercles » (5.6). @param {Gestes} g */
function feuilleCercles(g) {
  const T = M.mesCercles;
  const l = memoire.mesCercles;
  const fermer = () => { memoire.feuille = false; g.rendre(); };
  const peutCreer = l !== null && l.peutCreer;
  return feuille([
    titre(T.titre, 2),
    h('div', { classe: 'opts', role: 'group', 'aria-label': t(T.titre) }, (l?.cercles ?? []).map((c) => h('button', {
      type: 'button', classe: 'opt', 'aria-pressed': c.id === memoire.choisi ? 'true' : 'false', geste: () => choisirCercle(g, c.id),
    }, c.nom))),
    h('button', {
      type: 'button', classe: 'link', 'aria-disabled': peutCreer ? null : 'true',
      geste: peutCreer ? () => { memoire.feuille = false; memoire.sous = { sorte: 'nommer' }; g.rendre(); } : undefined,
    }, t(T.creer)),
    small(t(T.troisAuPlus)),
  ], { fermer, nomFermer: C.boutons.fermer, nom: T.titre });
}

/** Un rond vide, quand le cercle n'a pas encore trois membres (5.13) : une place à prendre, sans nom ni geste. */
function placeLibre() {
  const rond = h('span', { classe: 'dot' });
  rond.style.borderStyle = 'dashed';
  rond.style.opacity = '0.5';
  return h('div', { classe: 'face', 'aria-hidden': 'true' }, rond);
}

/** Une barre « Où chacun se place » (4.2), si le serveur en donne (étape 3). @param {Cercle} c @param {Cercle['barres'][number]} b */
function barre(c, b) {
  /** @param {string} id */
  const rond = (id) => c.membres.find((m) => m.visage.id === id)?.visage;
  const piste = h('div', { classe: 'track barre-cercle' }, b.nets.map((n) => {
    const v = rond(n.membre);
    const e = h('span', { classe: 'ini', 'aria-hidden': 'true' }, v?.rond ?? '');
    e.style.left = `${Math.max(0, Math.min(1000, n.centre)) / 10}%`;
    return e;
  }));
  const [pole0, pole1] = C.tensions[b.tension];
  const flous = b.flous.map((id) => rond(id)?.pseudo ?? '').filter((x) => x !== '');
  return h('div', { classe: 'slider' },
    h('div', { classe: 'poles' }, h('span', null, t(pole0)), h('span', null, t(pole1))),
    piste,
    flous.length > 0 ? small(remplir(M.cercle.encoreFlou, { noms: flous.join(', ') })) : null);
}

/** @param {Vue} vue @param {Gestes} g @param {HTMLElement} onglets @param {Cercle} c */
function dessinerLeCercle(vue, g, onglets, c) {
  const K = M.cercle;
  const n = c.membres.length;
  // La marque `data-ouvre` : le bouton change de nom quand on change de cercle (« Famille ▾ », puis « Amis ▾ ») ; la main
  // le retrouve à sa marque après la feuille, et au dessin du cercle chargé (app.js, `retrouverOuvreur` ; revue de code
  // du quatrième tour du lot A, constat 2).
  const nom = h('button', { type: 'button', classe: 'plain', 'aria-haspopup': 'dialog', 'aria-expanded': memoire.feuille ? 'true' : 'false',
    'data-ouvre': 'tes-cercles', geste: () => { memoire.feuille = true; g.rendre(); } }, c.cercle.nom, h('span', { 'aria-hidden': 'true' }, ' ▾'));
  const inviter = () => ouvrirInviter(g, c.cercle.id);
  return ecran({
    nom: 'cercle',
    onglets,
    feuille: memoire.feuille ? feuilleCercles(g) : null,
    corps: [
      h('div', { classe: 'hd' },
        h('h1', { classe: 'hd-titre', tabindex: -1 }, touchable(nom)),
        c.complet ? null : touchable(h('button', { type: 'button', classe: 'link droite', geste: inviter }, t(K.inviter)))),
      c.bandeau === 'cercle_lance' ? band(t(K.lance)) : null,
      c.bandeau === 'cercle_incomplet' ? banner(t(K.incomplet)) : null,
      visages([
        ...c.membres.map((m) => visage(m.visage, {
          legendes: m.distinctions.map(nomDistinction),
          // Son propre visage ouvre Moi (E3 ; plan-etape2.md, partie 1) ; celui d'un proche, son écran à l'étape 3.
          ...(m.moi ? { geste: () => g.choisirOnglet('moi') } : {}),
        })),
        ...(n < 3 ? [placeLibre()] : []),
      ]),
      c.surpriseSemaine !== null ? boite(p([h('b', null, t(K.surprise)), ' ', t(c.surpriseSemaine.titre)])) : null,
      ...(c.barres.length > 0 ? [label(t(K.ouChacun)), ...c.barres.map((b) => barre(c, b))] : []),
    ],
    // Sous cinq membres, « Inviter » reste le geste principal (maquette 1.15) ; à dix, il n'y en a plus (règle 1).
    bas: !c.complet && n < 5 ? btn1(K.boutonInviter, inviter, { inactif: vue.occupe }) : null,
  });
}

/** L'onglet Le Cercle. Reçoit la barre des onglets à poser en bas. @param {Vue} vue @param {Gestes} g @param {HTMLElement} onglets */
export function ongletCercle(vue, g, onglets) {
  const s = memoire.sous;
  if (s?.sorte === 'inviter') return dessinerInviter(vue, g, s);
  if (s?.sorte === 'nommer') return dessinerNommer(vue, g, { premierCercle: true, retour: true });
  if (memoire.pasEncoreServi) return provisoire(vue, g, { nom: 'cercle', onglets });
  if (memoire.cercle === null) return ecran({ nom: 'cercle', onglets, corps: h('div', { 'aria-busy': 'true' }) });
  return dessinerLeCercle(vue, g, onglets, memoire.cercle);
}

// ---------------------------------------------------------------------------------------------------------------
// Aujourd'hui : les deux bandeaux que donne la journée (1.12, 1.13, 5.10), pour les écrans des étapes (2-5, 2-6)

/** « Tu as rejoint {nom}. », une seule fois (1.12) : noté vu dès qu'il s'affiche. null s'il n'y a rien à dire. Pour qui
 *  vient de créer son cercle depuis 5.1, à la même place : « Ton cercle {nom} est créé. » (23 décembre 2026). Sur
 *  Répondre et l'attente seulement : Deviner ne l'appelle pas (lotA-revue-reponses-ux.md, 2 c), et le serveur redonne
 *  « Tu as rejoint » tant qu'il n'est pas noté vu.
 *  @param {Aujourdhui} a @param {Gestes} g @returns {HTMLElement | null} */
export function bandeauArrivee(a, g) {
  const x = phraseArrivee(a, g);
  if (x === null) return null;
  x.montree();
  return band(x.phrase);
}

/**
 * Sur l'attente, « Tu as rejoint {nom}. » ou « Ton cercle {nom} est créé. » prend la ligne de l'en-tête, à la place de
 * « Aujourd'hui · {jour} » (lotA-trois-defilements-ux.md, cas 3) ; le titre reste pour VoiceOver. La voix du jeu, caramel
 * et gras, jamais la bande du réseau (lotA-deux-coupes-da.md, cas 3 ; style.css, `.entete-arrivee`). L'ordre de la ligne
 * (revue de Cohérence, partie 2) : le message du réseau ou du serveur muet, puis cette phrase, puis le titre. Quand le
 * message du réseau tient la ligne (`cachee`), la phrase n'est ni montrée ni notée vue : elle attend dans la mémoire de
 * l'écran, et se montre au dessin suivant, le réseau revenu. Si l'application se ferme avant : « Tu as rejoint {nom}. »
 * revient au chargement suivant, le serveur la renvoyant tant qu'elle n'est pas notée vue (tests/navigateur/
 * bout-en-bout.test.ts) ; « Ton cercle {nom} est créé. », gardée dans la seule mémoire de l'écran, se perd (limite
 * connue, P-11). null s'il n'y a rien à dire, ou si elle attend.
 * @param {Aujourdhui} a @param {Gestes} g @param {boolean} cachee @returns {HTMLElement | null}
 */
export function ligneArrivee(a, g, cachee) {
  const x = phraseArrivee(a, g);
  if (x === null || cachee) return null;
  x.montree();
  return h('p', { classe: 'entete-arrivee' }, x.phrase);
}

/** La phrase d'arrivée, ou de création, et ce qui la note montrée. null s'il n'y a rien à dire.
 *  @param {Aujourdhui} a @param {Gestes} g @returns {{ phrase: string, montree: () => void } | null} */
function phraseArrivee(a, g) {
  const ar = a.arrivee;
  if (ar === null) return phraseCree();
  return {
    phrase: remplir(M.cercle.arrivee, { nom: ar.cercle.nom }),
    montree: () => {
      const cercle = ar.cercle.id;
      const cle = `arrivee:${cercle}`;
      if (memoire.vus.has(cle)) return;
      memoire.vus.add(cle);
      void g.appeler('POST /api/vu', { objet: 'arrivee', cercle });
    },
  };
}

/** « Ton cercle {nom} est créé. », une fois : sur Répondre ou l'attente, dès son premier dessin après la création, et
 *  tant que l'écran se redessine sans recharger (l'avis puis « ← Relire le texte », la raison puis « Changer »). Un
 *  dessin après un chargement le note affiché ; c'est le chargement suivant qui l'efface (`avancerBandeauCree`). Rien
 *  n'est envoyé au serveur.
 *  @returns {{ phrase: string, montree: () => void } | null} */
function phraseCree() {
  const c = memoire.cree;
  if (c === null) return null;
  return { phrase: remplir(M.cercle.cree, { nom: c.nom }), montree: () => { if (c.charge) c.affiche = true; } };
}

/** À chaque chargement d'un onglet du jeu (ecrans/aujourdhui.js) : le bandeau « créé » vit le temps d'un Aujourd'hui
 *  où il s'est affiché. Le premier chargement d'Aujourd'hui le garde ; une fois affiché, le suivant (« Valider », le
 *  retour au premier plan), ou celui d'un autre onglet, l'efface. Avant Aujourd'hui (Inviter, sur Le Cercle), et tant
 *  qu'Aujourd'hui est sur Deviner, il attend (lotA-revue-reponses-ux.md, 2 c). @param {boolean} surAujourdhui */
export function avancerBandeauCree(surAujourdhui) {
  const c = memoire.cree;
  if (c === null) return;
  if (c.affiche) memoire.cree = null;
  else if (surAujourdhui) c.charge = true;
}

/** Le nombre d'oublis : une lecture partie pour l'ancienne session ne range rien pour la suivante. */
let generation = 0;

/** La session change, ou n'est plus un compte (ecrans.js, `oublierLaSession`) : rien des cercles de l'ancienne ne reste
 *  dans la mémoire, ni le bandeau d'un cercle qu'elle a créé (P-11 ; revues de code du 23 décembre 2026). */
export function oublierLeCercle() {
  generation += 1;
  memoire.choisi = null;
  memoire.mesCercles = null;
  memoire.cercle = null;
  memoire.pasEncoreServi = false;
  memoire.feuille = false;
  memoire.sous = null;
  memoire.nommer = { nom: '', avis: null };
  memoire.miroir = { etat: 'a_charger', donnees: null, revele: null, pari: null, avis: null };
  memoire.vus = new Set();
  memoire.cree = null;
}

/** « Il faut trois joueurs pour deviner. » (Deviner, 5.10), quand aucun de ses cercles n'a trois membres actifs. Sur
 *  1.13, ecrans/repondre.js pose la même phrase avec sa raison d'inviter (23 décembre 2026).
 *  @param {Aujourdhui} a @returns {HTMLElement | null} */
export function bandeauIncomplet(a) {
  return a.bandeau === 'cercle_incomplet' ? banner(t(M.cercle.incomplet)) : null;
}

// ---------------------------------------------------------------------------------------------------------------
// 1.10 et 1.11 : l'annonce d'arrivée, puis le miroir

/** Les annonces vues : leur score s'efface, et le miroir avec (CONTRAT.md, 2.7) ; puis Le Cercle. @param {Gestes} g */
async function finirLesAnnonces(g) {
  await geste(g, async () => {
    const r = await g.appeler('POST /api/vu', { objet: 'annonces', cercle: null });
    if (!r.joint) { memoire.miroir.avis = C.reseau.injoignable; return; }
    // « rien » le temps de quitter l'écran (il ne relit pas le miroir) ; prêt ensuite pour la prochaine annonce.
    memoire.miroir = { etat: 'rien', donnees: null, revele: null, pari: null, avis: null };
    g.choisirOnglet('cercle');
    await g.actualiser();
    memoire.miroir.etat = 'a_charger';
  });
}

/** @param {Gestes} g */
async function chargerMiroir(g) {
  const pour = generation;
  const r = await g.appeler('GET /api/miroir', null);
  if (!r.joint || pour !== generation) return;
  if (r.reponse.ok) {
    memoire.miroir.donnees = r.reponse.donnees;
    memoire.miroir.etat = 'charge';
  } else {
    // « rien » d'abord : relire l'état ne relance pas ce chargement.
    memoire.miroir.donnees = null;
    memoire.miroir.etat = 'rien';
    if (r.reponse.erreur === 'non_connecte') await g.actualiser();
    else if (r.reponse.erreur !== 'rien_a_deviner' && r.reponse.erreur !== 'introuvable') memoire.miroir.avis = g.messageErreur(r.reponse.erreur);
  }
}

/** « Voir sa réponse » : le pari, en un seul échange ; la réponse de l'invité n'arrive qu'avec lui (P-29). @param {Gestes} g */
async function parier(g) {
  const m = memoire.miroir.donnees;
  const pari = memoire.miroir.pari;
  if (m === null || m.etat !== 'texte' || pari === null) return;
  await geste(g, async () => {
    memoire.miroir.avis = null;
    const pour = generation;
    const r = await g.appeler('POST /api/miroir/parier', { cercle: m.cercle.id, texte: m.texte.id, pari });
    // La session a changé pendant le pari : sa réponse ne se range pas pour la suivante.
    if (pour !== generation) return;
    if (!r.joint) { memoire.miroir.avis = C.reseau.injoignable; return; }
    if (r.reponse.ok) {
      memoire.miroir.revele = r.reponse.donnees;
      memoire.miroir.pari = null;
      return;
    }
    // Un pari déjà fait (deux appareils, un renvoi), ou plus rien à deviner : on relit où en est le miroir.
    if (r.reponse.erreur === 'etape_incorrecte' || r.reponse.erreur === 'rien_a_deviner' || r.reponse.erreur === 'introuvable') {
      memoire.miroir.pari = null;
      await chargerMiroir(g);
    } else {
      memoire.miroir.avis = await apresErreur(g, r.reponse.erreur);
    }
  });
}

/** Après la révélation d'un texte : le suivant, ou le bilan. @param {Gestes} g */
async function apresRevele(g) {
  await geste(g, async () => {
    memoire.miroir.revele = null;
    await chargerMiroir(g);
  });
}

/** 1.11 : « Et Marie ? Sa réponse ? ». @param {Vue} vue @param {Gestes} g @param {Extract<Miroir, { etat: 'texte' }>} m */
function dessinerMiroirTexte(vue, g, m) {
  const annonce = vue.etat?.annonces.find((a) => a.cercle.id === m.cercle.id && a.aDeviner) ?? null;
  return ecran({
    nom: 'miroir',
    corps: [
      m.rang === 1 && annonce !== null ? banner(annonce.texte) : null,
      band(remplir(M.miroir.bandeau, { pseudo: m.invite.pseudo, n: m.rang })),
      visages([visage(m.invite, { taille: 'L' })]),
      h('h1', { classe: 'big', tabindex: -1 }, remplir(M.miroir.etLui, { pseudo: m.invite.pseudo })),
      small(t(m.texte.titre)),
      positions(memoire.miroir.pari, (x) => { memoire.miroir.pari = x; g.rendre(); }),
      avis(memoire.miroir.avis),
    ],
    bas: btn1(M.miroir.voirSaReponse, () => void parier(g), { inactif: vue.occupe || memoire.occupe || memoire.miroir.pari === null }),
  });
}

/** La révélation immédiate, en miroir (1.6) : le verdict, ton pari, puis la réponse de l'invité seulement ; jamais celle du
 *  créateur à côté (maquette 1.11). @param {Vue} vue @param {Gestes} g @param {Extract<Miroir, { etat: 'texte' }>} m
 *  @param {MiroirRevele} r */
function dessinerMiroirRevele(vue, g, m, r) {
  const R = E.revelation;
  const raison = r.reponseInvite.raison;
  return ecran({
    nom: 'miroir_revele',
    corps: [
      band(remplir(M.miroir.bandeau, { pseudo: m.invite.pseudo, n: r.rang })),
      h('h1', { classe: 'big', tabindex: -1 }, t(r.pari.verdict === 'juste' ? R.juste : R.faux)),
      p(remplir(R.tonPari, { position: nomPosition(r.pari.position) })),
      h('div', { classe: 'faceline' },
        visage(m.invite, { sansNom: true }),
        h('div', null,
          p(remplir(R.saReponse, { pseudo: m.invite.pseudo, position: nomPosition(r.reponseInvite.position) })),
          small(raison === 'aucune' ? t(C.aucuneDansUneLigne) : raisonCitee(raison.texte)))),
    ],
    bas: btn1(r.rang < 3 ? R.texteSuivant : C.boutons.continuer, () => void apresRevele(g), { inactif: vue.occupe || memoire.occupe }),
  });
}

/** Le bilan du créateur, visible de lui seul (1.11) : « 2 sur 3 », ou les surprises (E10).
 *  @param {Vue} vue @param {Gestes} g @param {Extract<Miroir, { etat: 'bilan' }>} b */
function dessinerMiroirBilan(vue, g, b) {
  const B = E.bilan;
  const pseudo = b.autre.pseudo;
  const fois = b.surprises === 2 || b.surprises === 3 ? B.fois[b.surprises] : '';
  return ecran({
    nom: 'miroir_bilan',
    corps: b.forme === 'score'
      ? [h('h1', { classe: 'huge', tabindex: -1 }, remplir(B.score, { n: b.trouves })), p(remplir(B.trouve, { n: b.trouves, pseudo }))]
      : [h('h1', { classe: 'big', tabindex: -1 }, remplir(B.surprises, { pseudo, fois }))],
    bas: [btn1(M.miroir.retourAuCercle, () => void finirLesAnnonces(g), { inactif: vue.occupe || memoire.occupe }), avis(memoire.miroir.avis)],
  });
}

/** 1.10 dans l'application : qui est arrivé, avec le score (D-011), cercle par cercle ; « Continuer ».
 *  @param {Vue} vue @param {Gestes} g @param {readonly AnnonceArrivee[]} annonces */
function dessinerAnnonces(vue, g, annonces) {
  const attend = memoire.miroir.etat === 'a_charger' && annonces.some((a) => a.aDeviner);
  return ecran({
    nom: 'annonce',
    corps: annonces.map((a, i) => [
      band(a.cercle.nom),
      visages([visage(a.visage)]),
      i === 0 ? h('h1', { classe: 'big', tabindex: -1 }, a.texte) : p(a.texte),
    ]),
    bas: [btn1(C.boutons.continuer, () => void finirLesAnnonces(g), { inactif: vue.occupe || memoire.occupe || attend }), avis(memoire.miroir.avis)],
  });
}

/** 1.10, et 1.11 si `aDeviner` : l'annonce d'arrivée, puis le miroir. @type {Ecran} */
export const annonce = {
  dessiner(vue, g) {
    const m = memoire.miroir;
    const d = m.donnees;
    if (d !== null && d.etat === 'texte') return m.revele !== null ? dessinerMiroirRevele(vue, g, d, m.revele) : dessinerMiroirTexte(vue, g, d);
    if (d !== null && d.etat === 'bilan') return dessinerMiroirBilan(vue, g, d);
    const c = vue.affichage.choix;
    return dessinerAnnonces(vue, g, vue.etat?.annonces ?? (c.ecran === 'annonce' ? [c.annonce] : []));
  },
  async charger(vue, g) {
    const aDeviner = (vue.etat?.annonces ?? []).some((a) => a.aDeviner);
    if (aDeviner && memoire.miroir.etat === 'a_charger') await chargerMiroir(g);
  },
};
