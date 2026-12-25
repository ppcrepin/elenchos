// @ts-check
// Les écrans des cercles, de l'invitation, de l'annonce et du miroir : 5.1, 5.6, 4.2, 1.14, 1.15, 5.13, 1.10, 1.11
// (CONTRAT.md, 2.6 et 2.7) ; l'écran d'un proche (4.3) et les titres passés (5.5). Travail 2-4 : seul auteur de ce
// fichier pendant l'étape 2 ; puis le lot 5 du jeu entier (23 décembre 2026).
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
// Le cercle vu (lot 5 du jeu entier, D-110 ; CONTRAT.md, 2.6 et 2.10), par-dessus l'onglet, comme Inviter
// (`memoire.sous`), sans rien changer à app.js :
// - toucher le visage d'un proche ouvre son écran (4.3, `POST /api/proche`) ; toucher le sien ouvre Moi (E3) ;
// - « Titres des semaines passées › » (5.5, `POST /api/cercle/titres`), si le serveur dit qu'il y en a ;
// - « Où chacun se place › » : les huit barres de 4.2 (`Cercle.barres`), sur leur page.
// Aucune page ne défile (D-112) : une liste qui ne tient pas se montre par pages qu'on tourne (`tenirDansLEcran`, `tourner`
// ; mots-jeu-entier.md, 9.1), et l'écran d'un proche est fait de deux pages, le portrait puis ses surprises. Le Cercle ne
// montre plus de barres sur son écran principal (tranché par délégation à la revue du lot 5 : mots-jeu-entier.md 15.3,
// qui l'emporte sur 9.3). Les quelques styles qui manquent sont posés ici, au plus petit, en attendant l'audit du
// défilement (composants.js et style.css n'y sont pas touchés). Ce qui reste hors de ce lot : la fiche d'un texte depuis
// la surprise de la semaine (4.2 ne la dessine pas comme un lien).

import {
  avis, band, banner, boite, btn1, curseur, ecran, feuille, h, lien, nomPosition, p, positions, raisonCitee, retour,
  small, t, titre, visage, visages,
} from '../composants.js';
import { TEXTES } from '../textes.js';
import { elideDevant, remplir } from '../typo.js';
import { phraseDeLArretSurNommer } from './compte.js';
import { dessinerReglagesHorsOnglets, ligneReglages, reglagesHorsOnglets } from './reglages.js';
import { ouvrirFiche } from './revelation.js';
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
/** @typedef {import('../../src/contrat.ts').Proche} Proche */
/** @typedef {import('../../src/contrat.ts').TitresPasses} TitresPasses */
/** @typedef {import('../../src/contrat.ts').CurseurAffiche} CurseurAffiche */
/** @typedef {import('../../src/contrat.ts').SurpriseProche} SurpriseProche */

const { commun: C, cercles: M, entree: E, reglages: RG } = TEXTES;

/** Un cercle « Inviter » ouvert, et d'où il a été ouvert (on y revient). */
/** @typedef {{ cercle: string | null, depuis: Onglet, ecran: EcranInviter | null, lien: string | null, envoye: boolean, avis: string | null }} SousInviter */
/** Une page d'une liste : la première ligne montrée, et celle d'après la dernière. @typedef {{ debut: number, fin: number }} Tranche */
/** Une liste par pages (D-112) : `debut`, le rang de la première ligne montrée ; `parPage`, combien en tiennent, appris
 *  à l'écran (`tenirDansLEcran`) ; `avant`, la tranche entière de chaque page déjà passée, pour y revenir exactement.
 *  @typedef {{ debut: number, parPage: number, avant: Tranche[] }} Pages */
/** L'écran d'un proche (4.3) : son visage et ses distinctions, pris dans Le Cercle pour s'afficher tout de suite, puis
 *  `POST /api/proche`. `page` : le portrait, ou ses surprises. @typedef {{ sorte: 'proche', cercle: string, visage: Visage,
 *  distinctions: readonly Distinction[], page: 'portrait' | 'surprises', donnees: Proche | null, avis: string | null } & Pages} SousProche */
/** Les titres passés (5.5). @typedef {{ sorte: 'titres', cercle: string, donnees: TitresPasses | null, avis: string | null } & Pages} SousTitres */
/** Les huit barres « Où chacun se place » (4.2), lues dans `memoire.cercle`. @typedef {{ sorte: 'barres' } & Pages} SousBarres */

const memoire = {
  /** Le cercle que montre l'onglet Le Cercle (son numéro), choisi dans « Tes cercles » ; le premier sinon. @type {string | null} */
  choisi: null,
  /** @type {MesCercles | null} */
  mesCercles: null,
  /** @type {Cercle | null} */
  cercle: null,
  /** Le serveur ne sert pas encore Le Cercle (`introuvable`) : l'écran provisoire. */
  pasEncoreServi: false,
  /** La lecture de Le Cercle n'a pas abouti, et rien n'en est su : ce que dit l'écran (`enPanne`), ou null. `phrase` :
   *  son titre ; `bouton` : le libellé de son bouton, qui relit l'état ; `systeme` : vrai pour une panne du système,
   *  que le bandeau du réseau redit, faux pour la liste des cercles revenue vide (`noterLaPanne`).
   *  @type {null | { phrase: string, bouton: string, systeme: boolean }} */
  panne: null,
  /** La feuille « Tes cercles » (5.6) est ouverte. */
  feuille: false,
  /** Un écran ouvert par-dessus l'onglet : Inviter (1.14), Nommer un nouveau cercle depuis 5.6 (5.1), l'écran d'un
   *  proche (4.3), les titres passés (5.5), les barres (4.2).
   *  `nommer` ouvert depuis « Créer » des Réglages (`depuis: 'moi'`) : son retour y ramène.
   *  @type {null | ({ sorte: 'inviter' } & SousInviter) | { sorte: 'nommer', depuis?: 'moi' } | SousProche | SousTitres | SousBarres} */
  sous: null,
  /** Où va la main de VoiceOver au prochain dessin : le titre de l'écran (un écran du cercle vu ouvert ou quitté), ou la
   *  première ligne de la page (une page tournée). app.js ne le fait pas ici, l'onglet restant le même.
   *  @type {null | 'titre' | 'ligne'} */
  focus: null,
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

/** Le champ et son bouton, communs à 5.1 (`nommer_cercle`) et à « + Créer un cercle » de 5.6. `versMoi` : ouvert depuis
 *  « Créer » des Réglages ; « ← Réglages » y ramène (mots-jeu-entier.md, partie 9.1 : en haut, le nom de l'écran où l'on
 *  revient). @param {Vue} vue @param {Gestes} g @param {{ premierCercle: boolean, retour: boolean, versMoi?: boolean }} o */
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
  // Sur 5.1 du parcours, la phrase du défi arrêté passe d'abord, pour cet affichage ; « Tu n’es plus dans aucun
  // cercle… » revient au dessin suivant (UX, defi-arrete-lien-cinq-questions-ux.md, question 1 ; D-118 10 g).
  const arret = o.retour ? null : phraseDeLArretSurNommer();
  return ecran({
    nom: 'nommer_cercle',
    corps: [
      o.retour ? retour(o.versMoi ? RG.titre : C.boutons.retour, () => {
        memoire.sous = null;
        memoire.nommer = { nom: '', avis: null };
        if (o.versMoi) g.choisirOnglet('moi');
        else g.rendre();
      }) : null,
      titre(N.titre),
      arret !== null ? arret : o.premierCercle ? null : p(t(N.apresQuitter)),
      h('label', { classe: 'field' }, t(N.champ), champ),
      small(t(N.aide)),
      avis(memoire.nommer.avis),
      // Sur 5.1 du parcours seulement, sans onglets : les Réglages entiers, pour que les droits restent à portée d'un
      // joueur sans cercle (droits-sans-cercle-ux.md, 1.1). En bas du corps, au-dessus du bouton.
      o.retour ? null : ligneReglages(g, 'nommer'),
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
    // « Réglages › » touché : les Réglages, à la place de 5.1, jusqu'à leur « ← Retour ».
    if (reglagesHorsOnglets() === 'nommer') return dessinerReglagesHorsOnglets(vue, g);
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
  if (s?.sorte === 'proche') { await chargerProche(g, s); return; }
  if (s?.sorte === 'titres') { await chargerTitres(g, s); return; }
  // Les barres se lisent dans Le Cercle : il se relit comme l'onglet.
  const pour = generation;
  const lecture = ++derniere;
  const l = await g.appeler('GET /api/cercles', null);
  if (pour !== generation) return;
  // Un échec ne se note que pour la dernière lecture partie : une plus ancienne ne touche ni la panne, ni la demande de
  // feuille (revue de la phase 10, constat 1). Un cercle déjà à l'écran y reste (`noterLaPanne`).
  if ((!l.joint || !l.reponse.ok) && lecture !== derniere) return;
  if (!l.joint) { noterLaPanne(null); return; }
  if (!l.reponse.ok) {
    if (l.reponse.erreur === 'introuvable') { memoire.pasEncoreServi = true; memoire.cercle = null; }
    // Une session refusée : l'état passe dehors. Jamais de relecture de l'état sur un autre refus : elle relancerait ce
    // chargement, en boucle.
    else if (l.reponse.erreur === 'non_connecte') await g.actualiser();
    else noterLaPanne(l.reponse.erreur);
    return;
  }
  // Une liste reçue se range, sauf si une lecture partie après elle en a déjà rangé une (revue de la phase 11, constat 2).
  if (lecture < listeRangee) return;
  // Une liste vide ne compte que pour la dernière lecture : une plus ancienne n'efface pas le cercle à l'écran, et ne
  // touche pas au cercle choisi (revue de la phase 13, remarque 1).
  const vide = l.reponse.donnees.cercles.length === 0;
  if (vide && lecture !== derniere) return;
  listeRangee = lecture;
  // Dès la liste, seule la dernière lecture efface la panne et « pas encore servi ». Une plus ancienne range sa liste,
  // si elle n'est pas vide (plus haut), mais ne touche pas à l'écran : si son cercle échouait ensuite, personne ne les
  // remettrait, et l'écran resterait vide, occupé, sans « Réessayer » (revue de la phase 12, constat 1). Son cercle
  // rangé les efface, plus bas.
  if (lecture === derniere) {
    memoire.pasEncoreServi = false;
    // Revenu d'une panne : la main ira au titre du cercle.
    if (memoire.panne !== null) Object.assign(memoire, { panne: null, focus: 'titre' });
  }
  memoire.mesCercles = l.reponse.donnees;
  const ids = l.reponse.donnees.cercles.map((c) => c.id);
  const choisi = memoire.choisi !== null && ids.includes(memoire.choisi) ? memoire.choisi : ids[0] ?? null;
  memoire.choisi = choisi;
  if (choisi === null) {
    // Plus aucun cercle : l'état n'est plus à jour, par exemple quand le joueur a quitté son dernier cercle sur un autre
    // appareil. Le cercle à l'écran part d'abord, puis l'écran se note, sans quoi `noterLaPanne` garderait le cercle :
    // « Tu n'es plus dans aucun cercle. », et « Continuer », qui relit l'état et mène à « nommer un cercle » (avis d'UX
    // du 24 décembre 2026). Jamais de relecture de l'état d'ici : elle relancerait ce chargement, en boucle, si l'état
    // disait encore « jeu ». « Tes cercles » ne proposerait aucun cercle : sa demande tombe (revue de la phase 13,
    // remarque 1).
    Object.assign(memoire, { cercle: null, feuille: false });
    noterLaPanne('plus_de_cercle');
    return;
  }
  const r = await g.appeler('POST /api/cercle/voir', { cercle: choisi });
  if (pour !== generation) return;
  if ((!r.joint || !r.reponse.ok) && lecture !== derniere) return;
  if (!r.joint) { noterLaPanne(null); return; }
  if (!r.reponse.ok) {
    if (r.reponse.erreur === 'introuvable') { memoire.pasEncoreServi = true; memoire.cercle = null; }
    // La session refusée entre les deux lectures : l'état passe dehors, comme plus haut.
    else if (r.reponse.erreur === 'non_connecte') await g.actualiser();
    else noterLaPanne(r.reponse.erreur);
    return;
  }
  // Le cercle reçu se range s'il est encore le choisi, et si aucune lecture partie après celle-ci n'en a déjà rangé un :
  // une réponse lente arrivée après l'échec d'une relecture plus récente n'est plus jetée (revue de la phase 11,
  // constat 2). Rangé après une panne, il la remplace, et la main ira à son titre ; rangé après « pas encore servi », il
  // le remplace aussi (revue de la phase 12, constat 1).
  // Ce que vit le joueur, gardé tel quel et à trancher par UX (revue de la phase 12, remarque 1) : une lecture ancienne
  // réussie remplace un « introuvable » plus récent. Le joueur voit « Bientôt ici », puis, la réponse ancienne arrivée,
  // son cercle, comme si Le Cercle était servi ; la lecture suivante remontrera « Bientôt ici » si le serveur le dit
  // encore.
  if (choisi !== memoire.choisi || lecture < cercleRange) return;
  cercleRange = lecture;
  memoire.pasEncoreServi = false;
  if (memoire.panne !== null) Object.assign(memoire, { panne: null, focus: 'titre' });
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

/** La lecture de Le Cercle n'a pas abouti (le serveur muet, une erreur) : si rien n'est su du cercle, l'onglet le dit
 *  (`enPanne`), et la main ira à ce titre ; un cercle déjà à l'écran y reste, comme avant (revue de la phase 7 du lot 7
 *  écrans, constat 3 ; revue du tour 6 du lot A, constat 3). « Trop de demandes » a sa phrase (même revue, remarque 5).
 *  `plus_de_cercle`, que ce module seul emploie : la liste des cercles revenue vide, qui n'est pas une panne du
 *  système ; sa phrase et « Continuer » (avis d'UX du 24 décembre 2026). @param {CodeErreur | null | 'plus_de_cercle'} code */
function noterLaPanne(code) {
  if (memoire.cercle !== null) return;
  // La liste des cercles jamais lue : « Tes cercles », demandée par « Changer », n'aurait rien à montrer ; la demande
  // tombe ici, quand la panne est constatée, et non au dessin, qui passe aussi par une panne ancienne avant la relecture
  // (revue de la phase 8, constat 1 ; revue de la phase 9, constat 1).
  if (memoire.mesCercles === null) memoire.feuille = false;
  memoire.panne = code === 'plus_de_cercle'
    ? { phrase: M.nommer.plusAucunCercle, bouton: C.boutons.continuer, systeme: false }
    : { phrase: code === 'trop_de_demandes' ? C.erreurs.tropDeDemandes : C.reseau.injoignable, bouton: C.reseau.reessayer, systeme: true };
  memoire.focus = 'titre';
}

/** @param {Gestes} g @param {string} id */
function choisirCercle(g, id) {
  // Un autre cercle que celui qui est chargé : l'écran attend le sien, vide, sans montrer l'autre un instant (revue de la
  // phase 6, remarque 12 : « Changer » des Réglages montrait le premier cercle avant le cercle choisi).
  if (memoire.cercle !== null && memoire.cercle.cercle.id !== id) memoire.cercle = null;
  memoire.panne = null;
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

/** « Changer » des Réglages (mots-jeu-entier.md, partie 6.1) : la feuille « Tes cercles » (5.6), sur l'onglet Le Cercle,
 *  où le cercle choisi se montre. @param {Gestes} g */
export function ouvrirTesCercles(g) {
  memoire.sous = null;
  memoire.feuille = true;
  g.choisirOnglet('cercle');
}

/** « Créer » des Réglages (mots-jeu-entier.md, partie 6.1) : 5.1, sur l'onglet Le Cercle ; « ← Réglages » y ramène.
 *  @param {Gestes} g */
export function ouvrirCreerUnCercle(g) {
  memoire.feuille = false;
  memoire.nommer = { nom: '', avis: null };
  memoire.sous = { sorte: 'nommer', depuis: 'moi' };
  g.choisirOnglet('cercle');
}

/** Un rond vide, quand le cercle n'a pas encore trois membres (5.13) : une place à prendre, sans nom ni geste. */
function placeLibre() {
  const rond = h('span', { classe: 'dot' });
  rond.style.borderStyle = 'dashed';
  rond.style.opacity = '0.5';
  return h('div', { classe: 'face', 'aria-hidden': 'true' }, rond);
}

/** L'écart le plus petit entre deux initiales sur une même ligne d'une barre, en millièmes de la piste la plus étroite
 *  (288 px : l'iPhone SE de première génération, moins les gouttières) : la largeur d'une initiale (24 px, 28 avec deux
 *  lettres ; style.css, `.ini`), plus 2 px d'air. Sur une piste plus large, l'air grandit un peu.
 *  @param {string} a @param {string} b */
function ecartMin(a, b) {
  /** @param {string} r */
  const large = (r) => (Array.from(r).length > 1 ? 28 : 24);
  return (((large(a) + large(b)) / 2 + 2) / 288) * 1000;
}
/** La hauteur d'une ligne d'initiales, en pixels : une initiale (24 px) et 2 px d'air. */
const PAS_DE_LIGNE = 26;

/** L'ordre de la barre : du plus petit centre au plus grand, puis l'ordre du serveur. Les rangs, dans `nets`.
 *  @param {readonly { centre: number }[]} nets */
function ordreDeLaBarre(nets) {
  return nets.map((_, i) => i).sort((i, j) => (nets[i]?.centre ?? 0) - (nets[j]?.centre ?? 0) || i - j);
}

/**
 * Les lignes des initiales d'une barre : des curseurs nets proches se recouvriraient, illisibles (un curseur net penche
 * franchement, règle 14 : ils se serrent près des bouts). Chacun garde sa place exacte sur l'axe (CONTRAT.md 1.1 : la
 * place se lit dans les millièmes) ; celui qui en recouvrirait un autre monte d'une ligne, puis descend, en alternant
 * (ligne 0 sur le trait, 1 au-dessus, 2 au-dessous…). Chacun prend la première ligne libre, dans l'ordre de la barre.
 * Arithmétique d'affichage, à faire relire par la Direction artistique.
 * @param {readonly { centre: number, rond: string }[]} nets @returns {number[]} la ligne de chacun, dans l'ordre reçu
 */
function lignesDesInitiales(nets) {
  /** Le dernier posé de chaque ligne. @type {number[]} */
  const dernier = [];
  const ligne = nets.map(() => 0);
  for (const i of ordreDeLaBarre(nets)) {
    const n = /** @type {{ centre: number, rond: string }} */ (nets[i]);
    let k = 0;
    for (; k < dernier.length; k += 1) {
      const autre = /** @type {{ centre: number, rond: string }} */ (nets[/** @type {number} */ (dernier[k])]);
      if (n.centre - autre.centre >= ecartMin(n.rond, autre.rond)) break;
    }
    dernier[k] = i;
    ligne[i] = k;
  }
  return ligne;
}

/** Le décalage d'une ligne d'initiales par rapport au trait, en pixels : 0, puis −26 (au-dessus), +26, −52… @param {number} k */
const decalage = (k) => (k === 0 ? 0 : (k % 2 === 1 ? -1 : 1) * Math.ceil(k / 2) * PAS_DE_LIGNE);

/** « Hugo », « Paul et Hugo », « Inès, Paul et Hugo » : le « et » de la lecture de l'avis du cercle
 *  (`revelation.avis.lu.et`), comme `enUneListe` d'ecrans/revelation.js. Les pseudos ne sont jamais retouchés.
 *  @param {readonly string[]} noms */
function enUneListe(noms) {
  if (noms.length <= 1) return noms[0] ?? '';
  return remplir(TEXTES.revelation.avis.lu.et, { premieres: noms.slice(0, -1).join(', '), derniere: noms[noms.length - 1] ?? '' });
}

/**
 * Ce que VoiceOver lit d'une barre (`cercle.netsLus` ; mots-jeu-entier.md, 15.2, point 1) : les nets dans l'ordre de la
 * barre, en trois groupes au plus, vers le premier pôle, entre les deux (le milieu exact, comme `etatLu`), vers le
 * second ; un côté sans personne n'est pas lu ; les groupes séparés par « ; », avec l'espace fine de la typographie ;
 * « De » s'élide devant un premier pôle qui commence par une voyelle (« D’Égalité à Mérite »).
 * @param {readonly { centre: number, pseudo: string }[]} nets @param {string} pole0 @param {string} pole1
 */
function barreLue(nets, pole0, pole1) {
  const K = M.cercle;
  const ranges = ordreDeLaBarre(nets).map((i) => /** @type {{ centre: number, pseudo: string }} */ (nets[i]));
  /** Les pseudos d'un côté, dans l'ordre de la barre. @param {(centre: number) => boolean} ici */
  const noms = (ici) => ranges.filter((n) => ici(n.centre)).map((n) => n.pseudo);
  const vers0 = noms((x) => x < 500);
  const entre = noms((x) => x === 500);
  const vers1 = noms((x) => x > 500);
  const groupes = [
    vers0.length > 0 ? remplir(K.netsVers, { noms: enUneListe(vers0), pole: pole0 }) : null,
    entre.length > 0 ? remplir(K.netsEntre, { noms: enUneListe(entre) }) : null,
    vers1.length > 0 ? remplir(K.netsVers, { noms: enUneListe(vers1), pole: pole1 }) : null,
  ].filter((x) => x !== null);
  // « De » s'élide devant le premier pôle : « D’Égalité à Mérite », « D’État à Privé » (typo.js, `elideDevant`).
  const gabarit = elideDevant(pole0) ? K.netsLus.replace(/^De /, 'D’') : K.netsLus;
  return remplir(gabarit, { pole0, pole1, groupes: groupes.join('\u202f; ') });
}

/** Une barre « Où chacun se place » (4.2) : les initiales des curseurs nets à leur centre, puis « Encore flou : … »
 *  (règle 19). @param {Cercle} c @param {Cercle['barres'][number]} b */
function barre(c, b) {
  /** @param {string} id */
  const membre = (id) => c.membres.find((m) => m.visage.id === id)?.visage;
  const nets = b.nets.map((n) => {
    const v = membre(n.membre);
    return { centre: Math.max(0, Math.min(1000, n.centre)), rond: v?.rond ?? '', pseudo: v?.pseudo ?? '' };
  });
  const lignes = lignesDesInitiales(nets);
  const plusHaute = Math.max(0, ...lignes.map((k) => Math.ceil(k / 2)));
  const [pole0, pole1] = C.tensions[b.tension];
  // La piste est une image pour VoiceOver, qui lit qui est où ; sans curseur net, il n'y a rien à lire.
  const piste = h('div', { classe: 'track barre-cercle', role: nets.length > 0 ? 'img' : null,
    'aria-label': nets.length > 0 ? barreLue(nets, t(pole0), t(pole1)) : null, 'aria-hidden': nets.length > 0 ? null : 'true' },
  nets.map((n, i) => {
    const e = h('span', { classe: 'ini', 'aria-hidden': 'true' }, n.rond);
    e.style.left = `${n.centre / 10}%`;
    const d = decalage(lignes[i] ?? 0);
    if (d !== 0) e.style.top = `calc(50% + ${d}px)`;
    return e;
  }));
  // La piste s'agrandit d'autant de lignes en haut qu'en bas, pour que le trait reste au milieu (style.css, `.track::before`).
  if (plusHaute > 0) piste.style.height = `${28 + 2 * plusHaute * PAS_DE_LIGNE}px`;
  const flous = b.flous.map((id) => membre(id)?.pseudo ?? '').filter((x) => x !== '');
  return h('div', { classe: 'slider' },
    h('div', { classe: 'poles' }, h('span', null, t(pole0)), h('span', null, t(pole1))),
    piste,
    flous.length > 0 ? small(remplir(M.cercle.encoreFlou, { noms: flous.join(', ') })) : null);
}

// ---------------------------------------------------------------------------------------------------------------
// Les pages qu'on tourne (D-112, point 2 ; mots-jeu-entier.md, 9.1)

/** Combien de lignes une page essaie d'abord : `tenirDansLEcran` en retire tant qu'elle déborde. */
const PAR_PAGE = 12;

/** Les écrans faits de pages, que la hauteur de la fenêtre fait remesurer (`data-ecran`). */
const ECRANS_PAR_PAGES = ['proche', 'proche_surprises', 'titres_passes', 'cercle_barres'];

/** La tranche montrée d'une liste par pages. @param {Pages} s @param {number} total @returns {Tranche} */
function tranche(s, total) {
  const debut = Math.max(0, Math.min(s.debut, total - 1));
  return { debut, fin: Math.min(total, debut + Math.max(1, s.parPage)) };
}

/** La première ligne de la page prend la main de VoiceOver quand on tourne la page (mots-jeu-entier.md, 9.1). Une
 *  ligne qu'on ne touche pas la reçoit quand même (`tabindex` −1). @param {HTMLElement | undefined} e */
function premiereLigne(e) {
  if (e === undefined) return;
  e.setAttribute('data-premiere-ligne', '');
  if (e.tagName !== 'BUTTON') e.setAttribute('tabindex', '-1');
}

/**
 * Les gestes de page, en bas : sur la première page, la suite seule ; sur la dernière, « ← Retour » seul ; entre les
 * deux, les deux, « ← Retour » à gauche ; sur une seule page, rien. Jamais un geste grisé : un geste qui ne sert pas
 * n'est pas montré (mots-jeu-entier.md, 9.1). `suite` : « Plus anciennes › » pour une liste rangée dans le temps,
 * « Suivant › » pour les autres (commun.pages). Chaque page passée garde sa tranche entière (`avant`) : « ← Retour » la
 * remontre exactement. La page suivante, elle, se mesure de nouveau à partir de `PAR_PAGE`.
 * @param {Gestes} g @param {Pages} s @param {number} total @param {Tranche} x @param {string} suite
 */
function tourner(g, s, total, x, suite) {
  const premiere = x.debut === 0;
  const derniere = x.fin >= total;
  if (premiere && derniere) return null;
  const arriere = premiere ? null : lien(C.pages.retour, () => {
    const avant = s.avant.pop();
    s.debut = avant?.debut ?? 0;
    s.parPage = avant ? avant.fin - avant.debut : PAR_PAGE;
    memoire.focus = 'ligne';
    g.rendre();
  });
  const avance = derniere ? null : lien(suite, () => {
    s.avant.push({ debut: x.debut, fin: x.fin });
    s.debut = x.fin;
    s.parPage = PAR_PAGE;
    memoire.focus = 'ligne';
    g.rendre();
  });
  // Deux liens sur une rangée, la suite toujours à droite ; style au plus petit, en attendant le bloc commun de l'audit
  // du défilement (style.css n'est pas touché ici).
  if (avance !== null) Object.assign(avance.style, { gridColumn: '2', justifySelf: 'end' });
  const e = h('div', { classe: 'pages' }, arriere, avance);
  Object.assign(e.style, { display: 'grid', gridTemplateColumns: '1fr 1fr', alignItems: 'center', columnGap: '8px' });
  return e;
}

/**
 * Aucune page ne défile (D-112) : juste après le dessin (app.js pose l'écran dans la page aussitôt), si le corps déborde,
 * la page montre une ligne de moins, et l'écran se redessine, avant que rien ne s'affiche. Ce qu'une page peut tenir
 * s'apprend ainsi sur chaque téléphone, avec ses polices. Une ligne seule qui ne tient pas reste : l'écran défile alors,
 * en secours (le texte agrandi par le joueur, D-112 point 3). Mesuré encore une fois les polices prêtes, et de nouveau
 * quand la fenêtre change de hauteur (`suivreLaFenetre`).
 * @param {Gestes} g @param {HTMLElement} e @param {Pages} s @param {number} montres
 */
function tenirDansLEcran(g, e, s, montres) {
  suivreLaFenetre(g);
  const mesurer = () => {
    if (!e.isConnected || montres <= 1 || s.parPage < montres) return;
    const corps = e.querySelector(':scope > .corps');
    if (corps instanceof HTMLElement && corps.scrollHeight > corps.clientHeight + 1) {
      s.parPage = montres - 1;
      // La main de VoiceOver, si elle était dans l'écran, se repose au même endroit dans l'écran redessiné.
      const actif = document.activeElement;
      if (actif instanceof HTMLElement && e.contains(actif)) memoire.focus = actif.hasAttribute('data-premiere-ligne') ? 'ligne' : 'titre';
      g.rendre();
    }
  };
  queueMicrotask(mesurer);
  void document.fonts?.ready.then(mesurer);
}

/** Les gestes de l'écran par pages dessiné en dernier, pour le remesurer quand la fenêtre change de hauteur.
 *  @type {Gestes | null} */
let gestesDesPages = null;
let fenetreSuivie = false;

/** Quand la fenêtre change de hauteur (l'iPad tourné ou partagé, Chrome sur Android), une page faite pour l'ancienne
 *  hauteur déborderait, ou laisserait du vide : elle se remesure à partir de `PAR_PAGE`, si l'écran affiché est encore
 *  un écran par pages. Une seule écoute, posée au premier dessin d'un tel écran. @param {Gestes} g */
function suivreLaFenetre(g) {
  gestesDesPages = g;
  if (fenetreSuivie) return;
  fenetreSuivie = true;
  let prevu = false;
  window.addEventListener('resize', () => {
    if (prevu) return;
    prevu = true;
    requestAnimationFrame(() => {
      prevu = false;
      const s = memoire.sous;
      const affiche = document.querySelector('#application section.ecran')?.getAttribute('data-ecran') ?? '';
      if (gestesDesPages === null || s === null || !('parPage' in s) || !ECRANS_PAR_PAGES.includes(affiche)) return;
      s.parPage = PAR_PAGE;
      gestesDesPages.rendre();
    });
  });
}

/** La main de VoiceOver, une fois l'écran dans la page : sur son titre (un écran ouvert ou quitté), ou sur la première
 *  ligne de la page (une page tournée ; à défaut, le titre). */
function poserLeFocus() {
  const quoi = memoire.focus;
  if (quoi === null) return;
  memoire.focus = null;
  queueMicrotask(() => {
    const affiche = document.querySelector('#application section.ecran');
    const cible = (quoi === 'ligne' ? affiche?.querySelector('[data-premiere-ligne]') : null) ?? affiche?.querySelector('h1');
    if (cible instanceof HTMLElement) cible.focus();
  });
}

/** « ← Le Cercle » : retour à l'onglet. @param {Gestes} g */
function fermerCercleVu(g) {
  memoire.sous = null;
  memoire.focus = 'titre';
  g.rendre();
}

// ---------------------------------------------------------------------------------------------------------------
// 4.3 : l'écran d'un proche

/** Ouvre l'écran d'un proche, avec ce que Le Cercle sait déjà de lui ; puis `POST /api/proche`.
 *  @param {Gestes} g @param {Cercle} c @param {Cercle['membres'][number]} m */
function ouvrirProche(g, c, m) {
  memoire.feuille = false;
  /** @type {SousProche} */
  const s = { sorte: 'proche', cercle: c.cercle.id, visage: m.visage, distinctions: m.distinctions, page: 'portrait', donnees: null, avis: null,
    debut: 0, parPage: PAR_PAGE, avant: [] };
  memoire.sous = s;
  memoire.focus = 'titre';
  g.rendre();
  void chargerProche(g, s).then(() => g.rendre());
}

/** `POST /api/proche`. Un proche qui n'est plus du cercle (un départ, un effacement), ou un serveur qui ne sert pas encore
 *  cet écran, répond `introuvable` : retour à Le Cercle, relu. Une réponse arrivée après qu'on a quitté cet écran (ou
 *  ouvert celui d'un autre proche) est écartée. @param {Gestes} g @param {SousProche} s */
async function chargerProche(g, s) {
  const pour = generation;
  const r = await g.appeler('POST /api/proche', { cercle: s.cercle, membre: s.visage.id });
  if (pour !== generation || memoire.sous !== s) return;
  if (!r.joint) { s.avis = C.reseau.injoignable; return; }
  if (!r.reponse.ok) {
    const code = r.reponse.erreur;
    if (code === 'introuvable') { memoire.sous = null; await chargerCercle(null, g); return; }
    // Un chargement ne relit l'état que sur une session refusée (sinon il se relancerait, en boucle).
    if (code === 'non_connecte') { await g.actualiser(); return; }
    s.avis = g.messageErreur(code);
    return;
  }
  const d = r.reponse.donnees;
  s.donnees = d;
  s.avis = null;
  s.parPage = PAR_PAGE;
  // Relu sans plus aucune surprise (un texte retiré après coup) : retour au portrait, depuis le début. Une liste devenue
  // plus courte que la page montrée reprend aussi au début : jamais une page tronquée.
  if (s.page === 'surprises' && d.surprises.length === 0) Object.assign(s, { page: 'portrait', debut: 0, avant: [] });
  if (s.debut >= (s.page === 'surprises' ? d.surprises.length : d.curseurs.length)) Object.assign(s, { debut: 0, avant: [] });
}

/** Une distinction sous le pseudo d'un proche : un titre de la semaine porte « cette semaine », comme la maquette 4.3 le
 *  dessine ; un badge ou un tempérament s'écrit seul. @param {Distinction} d */
function distinctionDuProche(d) {
  if (d === 'devin' || d === 'mystere' || d === 'fidele') return remplir(M.proche.titreDeLaSemaine, { titre: t(C.titres[d]) });
  return t(nomDistinction(d));
}

/** L'état d'un curseur dans la lecture de VoiceOver, avec les mots de commun.js (la règle de composants.js, `curseur`).
 *  @param {CurseurAffiche} c @param {string} pole0 @param {string} pole1 */
function etatLu(c, pole0, pole1) {
  const L = C.curseurEtats;
  if (c.centre === 500) return t(c.net ? L.netEntre : L.flouEntre);
  return remplir(c.net ? L.netVers : L.flouVers, { pole: c.centre > 500 ? pole1 : pole0 });
}

/** Une paire de curseurs (4.3) : le tien, la bande de D-106 ; le sien, sa marque gardée (hachures, ou le point creux
 *  quand il est net). Le trait de la piste passe par-dessus les marques (style.css, `.piste::after`) : il barrerait le
 *  point creux, qui repasse donc devant lui. @param {Proche['curseurs'][number]} x @param {string} pseudo */
function paire(x, pseudo) {
  const e = curseur(x.toi, { autre: x.lui });
  const point = e.querySelector('.pt.hollow');
  if (point instanceof HTMLElement) point.style.zIndex = '1';
  const [pole0, pole1] = C.tensions[x.toi.tension];
  e.setAttribute('aria-label', remplir(M.proche.paireLue, {
    nom: remplir(C.curseurLu, { pole0: t(pole0), pole1: t(pole1) }), toi: etatLu(x.toi, t(pole0), t(pole1)), pseudo, lui: etatLu(x.lui, t(pole0), t(pole1)),
  }));
  return e;
}

/** « ▬ Toi  ◎ Hugo » : un bout de chaque marque, puis son nom (maquette 4.3, « ● Toi ◎ Hugo »). Le point plein de la
 *  maquette était ta marque d'avant ; c'est maintenant la bande (D-106). Le point creux est celui du proche quand il est
 *  net ; flou, ses hachures se lisent par différence. Pour l'œil seulement : VoiceOver lit chaque paire.
 *  @param {string} pseudo */
function legende(pseudo) {
  // Les marques sont posées sur une piste (`position: absolute`, centrées) : ici, dans la ligne, au plus petit.
  const bande = h('span', { classe: 'bande net' });
  Object.assign(bande.style, { position: 'relative', display: 'inline-block', top: '0', width: '18px', height: '8px', marginRight: '6px' });
  const point = h('span', { classe: 'pt hollow' });
  Object.assign(point.style, { position: 'relative', display: 'inline-block', top: '0', transform: 'none', verticalAlign: '-3px', margin: '0 6px 0 16px' });
  return h('div', { classe: 'small', 'aria-hidden': 'true' }, bande, t(M.proche.toi), point, pseudo);
}

/** Des morceaux séparés par « · » (maquettes 4.2 et 5.5). Chacun tient en un bloc, qui ne se coupe qu'au besoin : la
 *  ligne passe à la suite entre deux morceaux, jamais au milieu de « Le Fidèle cette semaine » ni entre « Mystère : »
 *  et son nom. Le « · » prend l'espace insécable de la typographie (typo.js) : il ne commence jamais une ligne.
 *  @param {readonly string[]} morceaux */
function enBlocs(morceaux) {
  return morceaux.map((x, i) => {
    const e = h('span', null, i < morceaux.length - 1 ? `${x}\u00a0·` : x);
    e.style.display = 'inline-block';
    return i < morceaux.length - 1 ? [e, ' '] : e;
  });
}

/**
 * Le haut de l'écran d'un proche. En haut, « ← Le Cercle », et « Ses surprises › » à droite s'il en a. Dessous, son
 * grand rond (maquette 4.3), et à côté son pseudo (le titre de l'écran), ses distinctions sur une ligne, jointes par
 * « · » comme sous les visages de 4.2 (« Le Fidèle · Le Pont »), puis la légende. Serré ainsi, le haut laisse les huit
 * paires tenir ensemble sur l'iPhone SE, barre d'état comprise (375 × 647) ; avec plus de distinctions, elles peuvent
 * passer sur deux pages (D-112, point 2). VoiceOver lit dans l'ordre : « ← Le Cercle », le pseudo, ses distinctions,
 * puis « Ses surprises › », placé après eux dans la page et dessiné en haut à droite par la grille.
 * @param {Gestes} g @param {Visage} v @param {readonly Distinction[]} distinctions @param {boolean} avecLegende
 * @param {(() => void) | null} versSurprises
 */
function teteDuProche(g, v, distinctions, avecLegende, versSurprises) {
  const haut = retour(C.onglets.cercle, () => fermerCercleVu(g));
  Object.assign(haut.style, { gridRow: '1', gridColumn: '1' });
  const tete = h('div', { classe: 'faceline' },
    visage(v, { taille: 'L', sansNom: true }),
    h('div', null,
      h('h1', { classe: 'hd-titre', tabindex: -1 }, v.pseudo),
      distinctions.length > 0 ? h('div', { classe: 'small' }, enBlocs(distinctions.map(distinctionDuProche))) : null,
      avecLegende ? legende(v.pseudo) : null));
  Object.assign(tete.style, { gridRow: '2', gridColumn: '1 / -1' });
  const lienSurprises = versSurprises === null ? null
    : touchable(h('button', { type: 'button', classe: 'link droite', geste: versSurprises }, t(M.proche.versSurprises)));
  if (lienSurprises !== null) Object.assign(lienSurprises.style, { gridRow: '1', gridColumn: '2', justifySelf: 'end', fontSize: '0.9rem' });
  const e = h('div', null, haut, tete, lienSurprises);
  Object.assign(e.style, { display: 'grid', gridTemplateColumns: '1fr auto', alignItems: 'center', columnGap: '8px', rowGap: '10px' });
  return e;
}

/** Change de page dans l'écran d'un proche : chaque page reprend sa liste au début. @param {Gestes} g @param {SousProche} s
 *  @param {SousProche['page']} page */
function allerA(g, s, page) {
  Object.assign(s, { page, debut: 0, parPage: PAR_PAGE, avant: [] });
  memoire.focus = 'titre';
  g.rendre();
}

/** 4.3, la page du portrait : vos deux portraits superposés, dans l'ordre du serveur (nets tous les deux d'abord). Les
 *  huit paires tiennent ensemble dès 375 × 647 avec un titre et un tempérament ; sinon, ou avec un texte agrandi, elles
 *  se montrent par pages, avec « Suivant › » (D-112). @param {Gestes} g @param {HTMLElement} onglets
 *  @param {SousProche} s */
function dessinerProche(g, onglets, s) {
  const d = s.donnees;
  if (d !== null && s.page === 'surprises' && d.surprises.length > 0) return dessinerSurprises(g, onglets, s, d);
  const x = tranche(s, d?.curseurs.length ?? 0);
  const paires = (d?.curseurs ?? []).slice(x.debut, x.fin).map((c) => paire(c, d?.visage.pseudo ?? ''));
  premiereLigne(paires[0]);
  const e = ecran({
    nom: 'proche',
    onglets,
    corps: [
      teteDuProche(g, d?.visage ?? s.visage, d?.distinctions ?? s.distinctions, d !== null,
        d !== null && d.surprises.length > 0 ? () => allerA(g, s, 'surprises') : null),
      d === null ? (s.avis === null ? h('div', { 'aria-busy': 'true' }) : null) : h('div', { classe: 'curseurs' }, paires),
      s.avis !== null ? avis(s.avis) : null,
    ],
    bas: d === null ? null : tourner(g, s, d.curseurs.length, x, C.pages.suivant),
  });
  tenirDansLEcran(g, e, s, paires.length);
  return e;
}

/** Une surprise : le texte, sa réponse avec sa raison, et à qui tu l'avais attribuée ; touchée, la fiche du texte (5.4).
 *  Si la personne désignée a quitté le cercle (`tuPensais: null`), le pari n'est plus montré, comme à la révélation :
 *  aucune ligne à sa place, la surprise reste (D-067, précisé par délégation le 23 décembre).
 *  @param {Gestes} g @param {SurpriseProche} u */
function ligneSurprise(g, u) {
  const P = M.proche;
  const raison = u.reponse.raison === 'aucune' ? t(C.aucuneDansUneLigne) : raisonCitee(u.reponse.raison.texte);
  const surprise = h('span', null, remplir(P.surprise, { titre: u.texte.titre, position: t(nomPosition(u.reponse.position)), raison }));
  // Seule dans sa ligne, elle serait aussi la dernière, que style.css (`.listrow > span:last-child`) range à droite, en
  // gris : elle garde l'allure des autres surprises.
  if (u.tuPensais === null) Object.assign(surprise.style, { color: 'inherit', textAlign: 'inherit' });
  return h('button', { type: 'button', classe: 'listrow', geste: () => ouvrirFiche(g, u.texte.id) },
    surprise,
    u.tuPensais === null ? null : h('span', null, remplir(P.tuPensais, { pseudo: u.tuPensais.pseudo })));
}

/** 4.3, la page de ses surprises, de la plus récente à la plus ancienne, par pages, avec « Plus anciennes › » ;
 *  « ← {pseudo} » ramène au portrait.
 *  @param {Gestes} g @param {HTMLElement} onglets @param {SousProche} s @param {Proche} d */
function dessinerSurprises(g, onglets, s, d) {
  const x = tranche(s, d.surprises.length);
  const lignes = d.surprises.slice(x.debut, x.fin).map((u) => ligneSurprise(g, u));
  premiereLigne(lignes[0]);
  // « ← Hugo » : le pseudo tel quel, jamais retouché par la typographie (typo.js, `remplir`).
  const haut = h('button', { type: 'button', classe: 'plain back', geste: () => allerA(g, s, 'portrait') }, '←\u00a0', d.visage.pseudo);
  const e = ecran({
    nom: 'proche_surprises',
    onglets,
    corps: [haut, titre(M.proche.sesSurprises), lignes, s.avis !== null ? avis(s.avis) : null],
    bas: tourner(g, s, d.surprises.length, x, C.pages.plusAnciennes),
  });
  tenirDansLEcran(g, e, s, lignes.length);
  return e;
}

// ---------------------------------------------------------------------------------------------------------------
// 5.5 : les titres des semaines passées

/** @param {Gestes} g @param {Cercle} c */
function ouvrirTitres(g, c) {
  memoire.feuille = false;
  /** @type {SousTitres} */
  const s = { sorte: 'titres', cercle: c.cercle.id, donnees: null, avis: null, debut: 0, parPage: PAR_PAGE, avant: [] };
  memoire.sous = s;
  memoire.focus = 'titre';
  g.rendre();
  void chargerTitres(g, s).then(() => g.rendre());
}

/** `POST /api/cercle/titres`. @param {Gestes} g @param {SousTitres} s */
async function chargerTitres(g, s) {
  const pour = generation;
  const r = await g.appeler('POST /api/cercle/titres', { cercle: s.cercle });
  if (pour !== generation || memoire.sous !== s) return;
  if (!r.joint) { s.avis = C.reseau.injoignable; return; }
  if (!r.reponse.ok) {
    const code = r.reponse.erreur;
    if (code === 'introuvable') { memoire.sous = null; await chargerCercle(null, g); return; }
    if (code === 'non_connecte') { await g.actualiser(); return; }
    s.avis = g.messageErreur(code);
    return;
  }
  s.donnees = r.reponse.donnees;
  s.avis = null;
  s.parPage = PAR_PAGE;
  if (s.debut >= s.donnees.semaines.length) Object.assign(s, { debut: 0, avant: [] });
}

/** « Devin : Hugo », « Fidèle : Marie, un ancien membre », « Mystère : plusieurs anciens membres » ; null si personne.
 *  Le serveur ne dit jamais combien d'anciens membres : « aucun », « un » ou « plusieurs » (`AnciensMembres` ; règle 4,
 *  R7). Le Pas de Côté n'est jamais sous « un ancien membre » : il est effacé au départ de son titulaire (D-066, point
 *  1) ; l'écran n'en écrit donc aucun pour lui, quoi que le serveur envoie (la garde est au serveur).
 *  @param {TitresPasses['semaines'][number]['lignes'][number]} l */
function ligneDeTitre(l) {
  const T = M.titresPasses;
  const noms = l.titulaires.map((v) => v.pseudo);
  const anciens = l.distinction === 'pas_de_cote' ? 'aucun' : l.anciensMembres;
  if (anciens === 'un') noms.push(t(C.ancienMembre));
  else if (anciens === 'plusieurs') noms.push(t(T.anciens));
  if (noms.length === 0) return null;
  return remplir(T.ligne, { titre: t(T.courts[l.distinction]), noms: noms.join(', ') });
}

/** Les titres d'une semaine, séparés par « · » (maquette 5.5) : la ligne passe à la suite entre deux titres, jamais
 *  entre « Mystère : » et son nom (`enBlocs`). @param {TitresPasses['semaines'][number]} w */
function titresDeLaSemaine(w) {
  return h('span', null, enBlocs(w.lignes.map(ligneDeTitre).filter((x) => x !== null)));
}

/** 5.5 : une semaine par ligne, de la plus récente à la plus ancienne, par pages, avec « Plus anciennes › » ; sans
 *  total (R7). @param {Gestes} g @param {HTMLElement} onglets @param {SousTitres} s */
function dessinerTitres(g, onglets, s) {
  const semaines = s.donnees?.semaines ?? [];
  const x = tranche(s, semaines.length);
  const lignes = semaines.slice(x.debut, x.fin).map((w) => h('div', { classe: 'listrow' }, h('span', null, w.semaine), titresDeLaSemaine(w)));
  premiereLigne(lignes[0]);
  const e = ecran({
    nom: 'titres_passes',
    onglets,
    corps: [
      retour(C.onglets.cercle, () => fermerCercleVu(g)),
      titre(M.titresPasses.titre),
      s.donnees === null && s.avis === null ? h('div', { 'aria-busy': 'true' }) : lignes,
      s.avis !== null ? avis(s.avis) : null,
    ],
    bas: tourner(g, s, semaines.length, x, C.pages.plusAnciennes),
  });
  tenirDansLEcran(g, e, s, lignes.length);
  return e;
}

// ---------------------------------------------------------------------------------------------------------------
// 4.2 : « Où chacun se place », les huit barres, sur leur page

/** @param {Gestes} g */
function ouvrirBarres(g) {
  memoire.feuille = false;
  memoire.sous = { sorte: 'barres', debut: 0, parPage: PAR_PAGE, avant: [] };
  memoire.focus = 'titre';
  g.rendre();
}

/** Les barres, toujours dans l'ordre des tensions (règle 16), par pages, avec « Suivant › ». @param {Gestes} g
 *  @param {HTMLElement} onglets @param {Cercle} c @param {SousBarres} s */
function dessinerBarres(g, onglets, c, s) {
  const x = tranche(s, c.barres.length);
  const montrees = c.barres.slice(x.debut, x.fin).map((b) => barre(c, b));
  premiereLigne(montrees[0]);
  const e = ecran({
    nom: 'cercle_barres',
    onglets,
    corps: [retour(C.onglets.cercle, () => fermerCercleVu(g)), titre(M.cercle.ouChacun), montrees],
    bas: tourner(g, s, c.barres.length, x, C.pages.suivant),
  });
  tenirDansLEcran(g, e, s, montrees.length);
  return e;
}

// ---------------------------------------------------------------------------------------------------------------
// 4.2 : Le Cercle

/** Un visage de Le Cercle, qu'on touche : le sien ouvre Moi (E3), celui d'un proche son écran (4.3). VoiceOver lit ce qui
 *  est écrit, le pseudo puis ses distinctions : composants.js ne donnerait à lire que le pseudo d'un visage qu'on touche,
 *  et le dirait « choisi » ou non (`aria-pressed`, fait pour Deviner) ; ni l'un ni l'autre ne vaut ici.
 *  @param {Gestes} g @param {Cercle} c @param {Cercle['membres'][number]} m */
function visageDuCercle(g, c, m) {
  const e = visage(m.visage, { legendes: m.distinctions.map(nomDistinction), geste: m.moi ? () => g.choisirOnglet('moi') : () => ouvrirProche(g, c, m) });
  e.removeAttribute('aria-label');
  e.removeAttribute('aria-pressed');
  return e;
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
      visages([...c.membres.map((m) => visageDuCercle(g, c, m)), ...(n < 3 ? [placeLibre()] : [])]),
      c.surpriseSemaine !== null ? boite(p([h('b', null, t(K.surprise)), ' ', t(c.surpriseSemaine.titre)])) : null,
      // Les huit barres ne tiennent pas avec les visages (D-112) : elles ont leur page (mots-jeu-entier.md 15.3, par délégation).
      c.barres.length > 0 ? lien(K.versOuChacun, () => ouvrirBarres(g)) : null,
      c.titresPasses ? lien(K.titresPasses, () => ouvrirTitres(g, c)) : null,
    ],
    // Sous cinq membres, « Inviter » reste le geste principal (maquette 1.15) ; à dix, il n'y en a plus (règle 1).
    bas: !c.complet && n < 5 ? btn1(K.boutonInviter, inviter, { inactif: vue.occupe }) : null,
  });
}

/**
 * Le Cercle n'est pas venu, et rien n'en est su : l'état du système, et « Réessayer », qui relit l'état, puis Le Cercle,
 * comme Aujourd'hui (lot A, `enPanne` d'ecrans/aujourdhui.js) et les écrans entiers (socle.js, `injoignable`) ; la barre
 * des onglets reste. La liste des cercles revenue vide passe par le même écran, avec sa phrase et « Continuer », pour le
 * même geste (`noterLaPanne`). Sous un message du réseau, le titre d'une panne du système reste pour VoiceOver seul : la
 * classe `cache-a-l-oeil` vient avec le lot A (style.css), et vaut pour tout message du réseau (revue du tour 6 du lot
 * A, constat 1). « Changer » des Réglages y ouvre « Tes cercles », pour choisir un autre cercle, si la liste des
 * cercles est lue : sans elle, la feuille ne montrerait aucun cercle, et laisserait croire qu'il n'y en a pas (revue de
 * la phase 8, constat 1). Le dessin ne change pas la mémoire : la demande de feuille attend la relecture
 * (`noterLaPanne`).
 * @param {Vue} vue @param {Gestes} g @param {HTMLElement} onglets @param {{ phrase: string, bouton: string, systeme: boolean }} panne
 */
function enPanne(vue, g, onglets, panne) {
  const e = ecran({
    nom: 'cercle', onglets, corps: [titre(panne.phrase)], bas: btn1(panne.bouton, () => void g.actualiser(), { inactif: vue.occupe }),
    feuille: memoire.feuille && memoire.mesCercles !== null ? feuilleCercles(g) : null,
  });
  // « Tu n'es plus dans aucun cercle. » reste à l'œil : le bandeau ne la redit pas (avis d'UX du 24 décembre 2026).
  if (vue.affichage.bandeau !== null && panne.systeme) e.querySelector('h1')?.classList.add('cache-a-l-oeil');
  return e;
}

/** L'onglet Le Cercle. Reçoit la barre des onglets à poser en bas. @param {Vue} vue @param {Gestes} g @param {HTMLElement} onglets */
export function ongletCercle(vue, g, onglets) {
  const s = memoire.sous;
  if (s?.sorte === 'inviter') return dessinerInviter(vue, g, s);
  if (s?.sorte === 'nommer') return dessinerNommer(vue, g, { premierCercle: true, retour: true, versMoi: s.depuis === 'moi' });
  if (s?.sorte === 'proche' || s?.sorte === 'titres' || (s?.sorte === 'barres' && memoire.cercle !== null)) {
    // Toucher « Le Cercle » dans la barre ramène en haut de l'onglet (onglets.js), donc à Le Cercle : la marque part
    // avant que l'onglet ne se redessine (phase de capture).
    onglets.addEventListener('click', (ev) => {
      if (memoire.sous === s && ev.target instanceof Element && ev.target.closest('[data-onglet="cercle"]')) {
        memoire.sous = null;
        memoire.focus = 'titre';
      }
    }, true);
    poserLeFocus();
    if (s.sorte === 'proche') return dessinerProche(g, onglets, s);
    if (s.sorte === 'titres') return dessinerTitres(g, onglets, s);
    return dessinerBarres(g, onglets, /** @type {Cercle} */ (memoire.cercle), s);
  }
  if (memoire.pasEncoreServi) return provisoire(vue, g, { nom: 'cercle', onglets });
  if (memoire.cercle === null && memoire.panne !== null) {
    poserLeFocus();
    return enPanne(vue, g, onglets, memoire.panne);
  }
  if (memoire.cercle === null) return ecran({ nom: 'cercle', onglets, corps: h('div', { 'aria-busy': 'true' }) });
  poserLeFocus();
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

/** Les lectures de Le Cercle (`chargerCercle`) sont numérotées au départ. `derniere` : la dernière partie. Seul son
 *  échec se note (revue de la phase 10, constat 1 : un échec en retard effaçait la demande de « Tes cercles » posée
 *  après lui). Seule sa liste efface, dès son arrivée, la panne et « pas encore servi » (revue de la phase 12,
 *  constat 1), et seule une liste vide venue d'elle se range (revue de la phase 13, remarque 1). `listeRangee`,
 *  `cercleRange` : la lecture qui a rangé la liste des cercles, le cercle ; une réponse plus ancienne que la leur ne
 *  range plus rien (revue de la phase 11, constat 2). */
let derniere = 0;
let listeRangee = 0;
let cercleRange = 0;

/** La session change, ou n'est plus un compte (ecrans.js, `oublierLaSession`) : rien des cercles de l'ancienne ne reste
 *  dans la mémoire, ni le bandeau d'un cercle qu'elle a créé (P-11 ; revues de code du 23 décembre 2026). */
export function oublierLeCercle() {
  generation += 1;
  memoire.choisi = null;
  memoire.mesCercles = null;
  memoire.cercle = null;
  memoire.pasEncoreServi = false;
  memoire.panne = null;
  memoire.feuille = false;
  memoire.sous = null;
  memoire.focus = null;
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

/** Les annonces vues : leur score s'efface, et le miroir avec (CONTRAT.md, 2.7) ; puis Le Cercle. Après un miroir, celles
 *  de son seul cercle (`cercle`), puis l'annonce ou le miroir suivant, s'il en reste (revue de code du lot 7, huitième
 *  tour, constat 1). @param {Gestes} g @param {string | null} [cercle] */
async function finirLesAnnonces(g, cercle = null) {
  await geste(g, async () => {
    const r = await g.appeler('POST /api/vu', { objet: 'annonces', cercle });
    if (!r.joint) { memoire.miroir.avis = C.reseau.injoignable; return; }
    // « rien » le temps de quitter l'écran (il ne relit pas le miroir) ; prêt ensuite pour la prochaine annonce.
    memoire.miroir = { etat: 'rien', donnees: null, revele: null, pari: null, avis: null };
    g.choisirOnglet('cercle');
    await g.actualiser();
    memoire.miroir.etat = 'a_charger';
    if (cercle !== null) g.choisirOnglet('cercle'); // relit l'écran : le miroir suivant se charge, s'il y en a un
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
    bas: [btn1(M.miroir.retourAuCercle, () => void finirLesAnnonces(g, b.cercle.id), { inactif: vue.occupe || memoire.occupe }), avis(memoire.miroir.avis)],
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
