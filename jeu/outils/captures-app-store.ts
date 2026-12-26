// Les captures d'écran de la fiche de l'App Store (Front-end, 21 décembre 2026 ; D-075 ; rapport
// docs/etape-6/rapports/sortie-iphone.md). Adaptées au jeu complet le 26 décembre 2026 (D-110 : le jeu entier part
// avant la sortie ; docs/etape-6/chemin-app-store.md, parties 3.6 et 5, ligne 13), puis corrigées après la revue de
// code (docs/etape-6/rapports/captures-jeu-complet-revue-de-code.md). Elles sont prises dans Chromium, sur la page
// embarquée de l'application, avec le harnais des tests (tests/navigateur/harnais.ts) et un répondeur à la place du
// serveur : aucune base.
//
// Le répondeur sert ce que sert le serveur du jeu complet, et le décor tient ensemble :
// - les portraits des six proches sont des curseurs du moteur (src/regles/portrait.ts) ; les barres « Où chacun se
//   place » en sont tirées comme le serveur les tire (`vueDuCercle` : chaque membre net ou flou sur chaque barre), et
//   la phrase du dimanche est celle que donnent les règles pour le portrait de la joueuse (`phraseDimanche`) ;
// - l'avis du cercle est celui des règles (`avisDuCercle`), sur les réponses des membres au texte révélé ;
// - la révélation du jeudi est entière (trois cartes, le vote, les auteurs, la fin : six points) ; le dimanche aussi,
//   tel que le serveur le sert à cette joueuse, qui a répondu au texte du samedi (elle est Le Fidèle) : les cartes, le
//   vote, les auteurs, le badge de Camille, les trois titres, la surprise, la phrase et la fin (douze points) ;
// - les jours suivent la vie des textes. Un seul texte aux trois places (les vraies captures : Juridique,
//   docs/etape-6/rapports/captures-vrai-texte-juridique.md, partie 2) : on y répond le jeudi 24 décembre 2026
//   (capture 1), on le devine le vendredi 25 (capture 2), il est révélé le vendredi à 18h (capture 3). Deux textes (les
//   textes inventés) : tout se passe le jeudi, le texte du jour en capture 1, celui de la veille en captures 2 et 3. La
//   capture 4 est le dimanche 27. Les images n'affichent que le nom du jour (« Aujourd'hui · jeudi ») ; la date de la
//   révélation ne s'affiche nulle part (public/ecrans/revelation.js la renvoie seulement au serveur).
// Le vote et l'auteur du texte sont inventés, et jamais montrés.
//
// Les textes : ceux de captures-app-store-textes.ts, inventés par défaut ; ces captures-là ne partent pas chez Apple
// (règle 2.3.7, des métadonnées exactes). Les vrais textes déjà révélés viennent de Contenu, vus par Juridique, dans
// un fichier passé par --textes (forme et exemple : captures-app-store-textes.ts). L'outil refuse un fichier dont le
// chemin réel passe par un lot du jeu (jeu/textes/, D-070 point 2 ; captures-app-store-chemins.ts) ; un lien dur ou une
// copie ne se voient pas dans le chemin, et la garde ne les arrête pas. Les proches et leurs réponses restent inventés.
//
// Les quatre captures, celles de la fiche (docs/etape-6/sortie/fiche-app-store-textes.md, partie 2), dans l'ordre :
// 1. Répondre. Depuis le 24 décembre 2026, Répondre se fait en trois écrans (D-114, point 1) : le texte, l'avis, la
//    raison. Aucun ne montre seul ce que montrait l'ancien écran unique (l'étiquette, le texte, les cinq positions, les
//    raisons). `ECRAN_DE_LA_CAPTURE_1` dit lequel est pris ; le choix revient à UX et à la Direction artistique. Par
//    défaut, le texte : c'est le seul où se lit l'étiquette « Un vrai texte de l'Assemblée nationale », que la fiche
//    garde à l'écran.
// 2. Deviner, la manche en cours : deux visages posés, la carte « qui et pourquoi » encore à attribuer.
// 3. La révélation de 18h : la première carte, retournée.
// 4. Le dimanche à 18h : on avance avec « Suivant » jusqu'au premier titre, « Le Devin : Camille » (le septième point).
// Montrer le portrait ou Le Cercle en vitrine est un choix de la Direction artistique et de Juridique
// (chemin-app-store.md, 3.6) : aucune des quatre ne le fait. Avec --options <dossier>, l'outil prépare à part de quoi
// choisir : la capture 1 sur chacun des trois écrans de Répondre, légendée comme la capture 1 ; et l'écran Le Cercle,
// brut, sans légende (la fiche n'en a pas pour lui : ses mots seraient d'UX). Ce dossier n'est ni dans celui des
// captures, qui part tel quel chez Apple, ni autour (chemins réels).
//
// Format : les captures font 1290 × 2796 pixels, celui de l'iPhone de 6,7 pouces, qu'App Store Connect accepte pour
// l'emplacement de 6,9 pouces ; PNG en RVB, sans couche de transparence (règle d'Apple). Les écrans bruts sont pris en
// 414 × 736 points, la taille de l'iPhone 8 Plus, en 3× (1242 × 2208 pixels) : moins de vide, un texte plus grand sur
// la planche (Direction artistique, 26 décembre 2026 : docs/etape-6/rapports/captures-jeu-complet-da.md, partie 3 ;
// `FORMAT`, dans legendes-app-store.ts). Un écran qui déborde arrête l'outil : toute la série revient alors au format
// d'avant (`FORMATS['iphone-6-7']`, 430 × 932), jamais une seule image.
//
// Deux temps : les écrans bruts, pris ici, vont dans <dossier>/ecrans/ecran-<nom>.png ; puis legendes-app-store.ts pose
// sur chacun sa légende de la fiche et écrit les quatre captures à envoyer à Apple, <dossier>/<nom>.png, en 1290 × 2796.
// Des textes inventés ne s'écrivent jamais dans le dossier du dépôt (docs/etape-6/sortie/captures/), ni les options.
// Au départ, l'outil efface ce qu'il va refaire (les quatre écrans bruts, les quatre captures, l'origine), puis écrit
// l'origine des textes (ecrans/origine-des-textes.txt) avant le premier écran : une série interrompue ne laisse pas
// d'ancien écran à côté des nouveaux, ni d'origine qui ne serait plus la leur.
//
// Usage (machine de l'équipe : PLAYWRIGHT_BROWSERS_PATH=/opt/pw-browsers), lancé dans jeu/ :
//   node outils/captures-app-store.ts <dossier de sortie> [--textes <fichier.json>] [--options <dossier des options>]
// Chromium écrit des PNG en RVB, sans couche de transparence : rien à convertir ensuite (vérifié le 21 décembre 2026 ;
// tests/socle/legendes-app-store.test.ts le vérifie, sur un autre dossier avec ELENCHOS_CAPTURES=<dossier>).

import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { isDeepStrictEqual, parseArgs } from 'node:util';
import type { Page } from 'playwright-core';
import type {
  AvisCercle, Aujourdhui, CarteADeviner, Cercle, CercleCourt, CodeTension, EtapeRevelation, Etat, Position, RaisonAffichee, Revelation,
  TexteARepondre, Visage,
} from '../src/contrat.ts';
import { phraseDimanche } from '../src/regles/phrases.ts';
import { curseurDepuis, vueDuCercle } from '../src/regles/portrait.ts';
import { avisDuCercle } from '../src/regles/revelation.ts';
import { ORDRE_TENSIONS } from '../src/regles/tensions.ts';
import type { Niveau, Portrait } from '../src/regles/types.ts';
import { curseurAffiche, milliemes } from '../src/serveur/curseurs.ts';
import { typographier } from '../src/serveur/phrases.ts';
import { attendreEcran, attendreEcranCharge, enveloppe, erreur, fermerLesNavigateurs, ouvrirPage, verifierEcran, type Demande } from '../tests/navigateur/harnais.ts';
import { verifierLaSortie, verifierLeDossierDesOptions } from './captures-app-store-chemins.ts';
import { lireLesTextes, ORIGINE, texteDOrigine, type TexteMontre } from './captures-app-store-textes.ts';
import { composer, composerLesCaptures, DENSITE, FORMAT, LEGENDES, SOUS_DOSSIER_ECRANS, type Legende } from './legendes-app-store.ts';

/** Les trois écrans de Répondre (public/ecrans/repondre.js : `repondre`, `avis`, `raison`). */
type EcranRepondre = 'texte' | 'avis' | 'raison';
/** L'écran de Répondre que montre la capture 1 (voir l'en-tête) : à UX et à la Direction artistique de le choisir. */
const ECRAN_DE_LA_CAPTURE_1: EcranRepondre = 'texte';

const { values: drapeaux, positionals } = parseArgs({
  allowPositionals: true, options: { textes: { type: 'string' }, options: { type: 'string' } },
});
if (positionals.length > 1) throw new Error(`un seul dossier de sortie, ${positionals.length} donnés`);
const sortie = resolve(positionals[0] ?? 'captures');
const options = drapeaux.options === undefined ? null : resolve(drapeaux.options);
if (options !== null) verifierLeDossierDesOptions(sortie, options);
const TEXTES = lireLesTextes(drapeaux.textes);
verifierLaSortie(sortie, TEXTES.inventes);

const ETAT: Etat = {
  session: 'compte', parcours: { etape: 'jeu' }, accordAJour: true, revelationAOuvrir: false, annonces: [], defi: null,
  voies: { apple: true, google: false, email: false }, message: { disponible: true },
};
const FAMILLE: CercleCourt = { id: 'c-famille', nom: 'Famille' };
const v = (id: string, pseudo: string, rond: string): Visage => ({ id, pseudo, rond });
const MOI = v('m-moi', 'Lucie', 'L');
const CAMILLE = v('m-camille', 'Camille', 'C');
const HUGO = v('m-hugo', 'Hugo', 'H');
const INES = v('m-ines', 'Inès', 'I');
const PAUL = v('m-paul', 'Paul', 'P');
const SACHA = v('m-sacha', 'Sacha', 'S');
/** Par ordre d'arrivée (E10). */
const MEMBRES = [MOI, CAMILLE, HUGO, INES, PAUL, SACHA];

/** Un seul texte aux trois places : `duJour` et `hier` sont le même (voir l'en-tête). */
const UN_SEUL_TEXTE = isDeepStrictEqual(TEXTES.duJour, TEXTES.hier);

// Les jours (heure de Paris, UTC+1 en décembre) : la bascule de 18h y est à 17h UTC. Le jour où l'on devine, puis où le
// texte est révélé : le lendemain du texte du jour s'il n'y a qu'un texte, le même jour sinon.
const JEUDI = { date: '2026-12-24', nom: 'jeudi' };
const VENDREDI = { date: '2026-12-25', nom: 'vendredi' };
const DIMANCHE = { date: '2026-12-27', nom: 'dimanche' };
const DEVINE = UN_SEUL_TEXTE ? VENDREDI : JEUDI;
/** L'horloge du serveur : le matin d'un jour, ou juste après 18h (la bascule suivante, le lendemain). */
type Horloge = { instant: string; bascule: string };
const lendemain = (date: string) => new Date(Date.parse(`${date}T12:00:00.000Z`) + 86_400_000).toISOString().slice(0, 10);
const matin = (j: { date: string }): Horloge => ({ instant: `${j.date}T09:00:00.000Z`, bascule: `${j.date}T17:00:00.000Z` });
const soir = (j: { date: string }): Horloge => ({ instant: `${j.date}T17:05:00.000Z`, bascule: `${lendemain(j.date)}T17:00:00.000Z` });

const raisonsDe = (t: TexteMontre): RaisonAffichee[] => t.raisons.map((texte, i) => ({ rang: (i + 1) as RaisonAffichee['rang'], texte }));

// Le texte du jour : ce que le joueur lit puis juge (capture 1).
const TEXTE_DU_JOUR: TexteARepondre = { id: 'X12', titre: TEXTES.duJour.titre, lignes: TEXTES.duJour.lignes, raisons: raisonsDe(TEXTES.duJour) };
// Le texte d'hier : celui dont on devine les réponses (capture 2), puis qu'on découvre à 18h (capture 3). Avec un seul
// texte, c'est celui du jour, le lendemain.
const HIER = { id: UN_SEUL_TEXTE ? TEXTE_DU_JOUR.id : 'X11', titre: TEXTES.hier.titre, lignes: TEXTES.hier.lignes };
const RAISONS_HIER = raisonsDe(TEXTES.hier);
const raisonHier = (rang: RaisonAffichee['rang']): RaisonAffichee => RAISONS_HIER[rang - 1]!;
const [R1, R2, R3] = TEXTES.reponsesHier;
// Les raisons de la carte « qui et pourquoi », jamais montrées : deux autres que celles des deux premières cartes.
const [PARI_POURQUOI, SA_RAISON] = ([1, 2, 3, 4] as const).filter((r) => r !== R1.raison && r !== R2.raison).map(raisonHier);
/** La réponse de Lucie au texte révélé, jamais montrée, qui compte dans l'avis du cercle. Avec un seul texte, celle
 *  qu'elle a donnée le jeudi (capture 1), d'où « Ta raison » sur l'écran des auteurs ; sinon, une position et « Aucune
 *  de ces raisons » (`taRaison: null`). */
const LUCIE: { position: Position; taRaison: string | null } = UN_SEUL_TEXTE
  ? { position: TEXTES.reponseDuJour.position, taRaison: raisonHier(TEXTES.reponseDuJour.raison).texte }
  : { position: 4, taRaison: null };

const aujourdhuiBase = (jour: string, etape: Aujourdhui['etape'], repere: Aujourdhui['repere']): Aujourdhui => ({
  jour, repere, bandeau: null, arrivee: null, revoirRevelation: null, etape,
});

// 1. Répondre au texte du jour.
const REPONDRE = aujourdhuiBase(JEUDI.nom,
  { type: 'repondre', rienADeviner: null, texte: TEXTE_DU_JOUR },
  { deviner: 'fait', repondre: 'en_cours', cercles: [] },
);

// 2. Deviner, la manche en cours : deux visages posés, une carte encore à attribuer. Sacha, arrivé après la fermeture
// du texte d'hier, n'est pas proposé (règle 8). Le vendredi s'il n'y a qu'un texte : le jeudi, on y répondait.
const cartes: CarteADeviner[] = [
  { id: 'k1', position: R1.position, raison: raisonHier(R1.raison), pose: INES.id, pourquoi: null, passee: false },
  { id: 'k2', position: R2.position, raison: raisonHier(R2.raison), pose: PAUL.id, pourquoi: null, passee: false },
  { id: 'k3', position: R3.position, raison: 'cachee', pose: null, pourquoi: null, passee: false },
];
const DEVINER = aujourdhuiBase(DEVINE.nom,
  { type: 'deviner', ouverte: true, cercle: FAMILLE, rang: 1, total: 1, texteHier: HIER, cartes, proposes: [CAMILLE, HUGO, INES, PAUL], raisonsHier: RAISONS_HIER },
  { deviner: 'en_cours', repondre: 'a_venir', cercles: [] },
);

// Les portraits (règle 17) : pour chaque proche, les sommes (W, Σwπ) de ses curseurs vus, tension par tension ; un
// curseur est net dès W ≥ 8. Lucie, la joueuse, est nette sur trois tensions ; Paul et Sacha sont encore flous partout.
type Sommes = Partial<Record<CodeTension, readonly [number, number]>>;
const FLOU: readonly [number, number] = [3, 2];
const portrait = (s: Sommes): Portrait =>
  Object.fromEntries(ORDRE_TENSIONS.map((t) => { const [W, Swp] = s[t] ?? FLOU; return [t, curseurDepuis(W, Swp)]; })) as Portrait;
const PORTRAITS = new Map<string, Portrait>([
  [MOI.id, portrait({ S: [10, 8], P: [9, 2], EP: [8, 6] })],
  [CAMILLE.id, portrait({ S: [8, 1], EM: [9, 7] })],
  [HUGO.id, portrait({ SR: [10, 2], P: [8, 7] })],
  [INES.id, portrait({ T: [8, 5] })],
  [PAUL.id, portrait({})],
  [SACHA.id, portrait({})],
]);

// La phrase du dimanche de Lucie (règle 18), sur son portrait, comme le serveur la fait (src/serveur/badges.ts) : au
// premier dimanche, aucune tension n'est encore annoncée. Elle a des tensions nettes : la forme 1, la plus éloignée du
// milieu, que ses réponses de la semaine ne changent pas (src/regles/phrases.ts).
const PHRASE = (() => {
  const p = PORTRAITS.get(MOI.id)!;
  const r = phraseDimanche({ portrait: p, annonceesAuparavant: [], reponsesSemaine: [] });
  if (r.phrase === null) throw new Error('phrase du dimanche : aucune pour ce portrait');
  return { phrase: typographier(r.phrase), curseur: r.tension === null ? null : curseurAffiche(r.tension, p[r.tension]) };
})();

// L'avis du cercle (règle 10) sur le texte révélé : les réponses des trois cartes, et celle de Lucie.
const AVIS: AvisCercle = (() => {
  const a = avisDuCercle([R1.position, R2.position, R3.position, LUCIE.position] as Niveau[], 'adopte');
  if (a === null) throw new Error('avis du cercle : moins de trois réponses');
  return { ligne: typographier(a.phrase), comptes: a.comptes, milieu: a.milieu as Position[] };
})();

// La révélation d'un texte, entière : les trois cartes de la manche, le vote, les auteurs (l'ordre de D-011 et de la
// règle 10). La première carte est attribuée à Inès, et c'était bien elle. Sa raison est visible dans Deviner : on ne
// parie pas sur le « pourquoi » d'une telle carte (règle 9, D-038), d'où un pari sans pourquoi et le verdict « juste »
// (relecture de Cohérence du 22 décembre 2026, B1).
const etapesDuTexte = (): EtapeRevelation[] => [
  {
    id: 'a-1', type: 'attribution', cercle: FAMILLE, rang: 1, total: 3, points: null,
    carte: { position: R1.position, raison: raisonHier(R1.raison), pari: { visage: INES, pourquoi: null }, auteur: INES, verdict: 'juste', saRaison: null },
  },
  {
    id: 'a-2', type: 'attribution', cercle: FAMILLE, rang: 2, total: 3, points: null,
    carte: { position: R2.position, raison: raisonHier(R2.raison), pari: { visage: PAUL, pourquoi: null }, auteur: HUGO, verdict: 'faux', saRaison: null },
  },
  {
    id: 'a-3', type: 'attribution', cercle: FAMILLE, rang: 3, total: 3, points: { aujourdhui: 1, semaine: 4 },
    carte: { position: R3.position, raison: 'cachee', pari: { visage: CAMILLE, pourquoi: PARI_POURQUOI! }, auteur: PAUL, verdict: 'faux', saRaison: SA_RAISON! },
  },
  { id: 'v', type: 'vote', vote: { titre: 'Texte adopté.', ligne: 'Vote inventé, jamais montré.' }, avis: [{ cercle: FAMILLE, avis: AVIS }] },
  { id: 'x', type: 'auteurs', auteurTexte: 'Auteur inventé, jamais montré.', taRaison: LUCIE.taRaison },
];

// 3. La révélation de 18h, le jour où l'on devine (le vendredi s'il n'y a qu'un texte). La capture montre la première
// carte, retournée.
const REVELATION: Revelation = { texte: { id: HIER.id, titre: HIER.titre }, etapes: etapesDuTexte(), reprise: null, jour: DEVINE.date };
const enAttendant = (jour: string): Aujourdhui => aujourdhuiBase(jour,
  { type: 'en_attendant', phraseDuJour: null, compteARebours: 'revelation', dejaJoue: [] },
  { deviner: 'fait', repondre: 'fait', cercles: [] },
);

// Le Cercle du jeu complet (src/serveur/routes/cercles.ts, `sousLesVisages`, `barresDuCercle`) : six proches ; sous
// chaque visage, les titres du dimanche (règle 12), puis un badge rare (règle 14), puis les tempéraments (règle 13 :
// L'Original et Le Pont de ce cercle, Le Mesuré de la personne) ; la surprise de la semaine ; les huit barres, tirées
// des portraits par `vueDuCercle` ; les titres passés. Seule la capture en option le montre ; les quatre captures
// s'y accordent (les titres et le badge du dimanche).
const vue = vueDuCercle(MEMBRES.map((m, i) => ({ id: m.id, jourArrivee: i })), PORTRAITS);
const CERCLE: Cercle = {
  cercle: FAMILLE,
  membres: [
    { visage: MOI, moi: true, distinctions: ['fidele', 'mesure'] },
    { visage: CAMILLE, moi: false, distinctions: ['devin', 'sans_faute'] },
    { visage: HUGO, moi: false, distinctions: ['mystere', 'original'] },
    { visage: INES, moi: false, distinctions: ['fidele', 'pont'] },
    { visage: PAUL, moi: false, distinctions: [] },
    { visage: SACHA, moi: false, distinctions: [] },
  ],
  surpriseSemaine: { id: 'X09', titre: TEXTES.surpriseDeLaSemaine },
  barres: ORDRE_TENSIONS.map((tension) => ({
    tension,
    nets: vue[tension].nets.map((n) => ({ membre: n.membre, centre: milliemes(n.c) })),
    flous: vue[tension].flous,
  })),
  lance: true, complet: false, bandeau: null, titresPasses: true,
};

// 4. Le dimanche à 18h, entier, tel que le serveur le sert à Lucie (src/serveur/routes/revelation.ts) : elle a répondu
// au texte du samedi et deviné ce dimanche, d'où les cartes, le vote et les auteurs ; puis le badge de la semaine
// (Camille décroche Le Sans-Faute, annoncé avant les titres), les trois titres (Le Fidèle à Lucie et à Inès, qui ont
// répondu à chaque texte), la surprise de la semaine et la phrase de la semaine. Le texte du samedi reprend celui
// d'hier : aucun de ses écrans n'est pris.
const DIMANCHE_ENTIER: Revelation = {
  texte: { id: 'X14', titre: HIER.titre },
  etapes: [
    ...etapesDuTexte(),
    { id: 'b-sans-faute', type: 'badge', badge: 'sans_faute', cercle: FAMILLE, titulaires: [CAMILLE] },
    { id: 't-devin', type: 'titre', cercle: FAMILLE, titre: 'devin', titulaires: [CAMILLE] },
    { id: 't-mystere', type: 'titre', cercle: FAMILLE, titre: 'mystere', titulaires: [HUGO] },
    { id: 't-fidele', type: 'titre', cercle: FAMILLE, titre: 'fidele', titulaires: [MOI, INES] },
    { id: 's', type: 'surprise_semaine', cercle: FAMILLE, texte: { id: 'X09', titre: TEXTES.surpriseDeLaSemaine } },
    { id: 'phrase', type: 'phrase_semaine', phrase: PHRASE.phrase, curseur: PHRASE.curseur },
  ],
  reprise: null, jour: DIMANCHE.date,
};

type Scene = { etat?: Etat; horloge: Horloge; aujourdhui: Aujourdhui; revelation?: Revelation };

function repondeur(s: Scene) {
  let etat = s.etat ?? ETAT;
  const env = <T>(x: T) => enveloppe(x, s.horloge);
  return (d: Demande) => {
    switch (d.route) {
      case 'GET /api/etat': return env(etat);
      case 'GET /api/aujourdhui': return env(s.aujourdhui);
      case 'GET /api/revelation': return s.revelation ? env(s.revelation) : erreur('rien_a_reveler', 409);
      case 'GET /api/cercles': return env({ cercles: [FAMILLE], peutCreer: true });
      case 'POST /api/cercle/voir': return env(CERCLE);
      case 'POST /api/deviner/ouvrir': return env(s.aujourdhui);
      case 'POST /api/vu': etat = { ...etat, revelationAOuvrir: false }; return env({ note: true });
      case 'POST /api/repondre/ouvrir': case 'POST /api/revelation/etape': case 'POST /api/geste': case 'POST /api/duree-raison':
        return env({ note: true });
      default: return erreur('introuvable', 404);
    }
  };
}

async function capture(dossier: string, nom: string, scene: Scene, geste: (page: Page) => Promise<void>) {
  const o = await ouvrirPage({
    taille: 'iphone15', theme: 'clair', pont: { jeton: 'j'.repeat(43), accord: 'granted' }, api: repondeur(scene),
    ecran: { width: FORMAT.ecran.largeur, height: FORMAT.ecran.hauteur }, echelle: DENSITE,
  });
  try {
    await geste(o.page);
    await o.page.evaluate('document.fonts.ready.then(() => undefined)');
    await o.page.waitForTimeout(400);
    // Un écran qui déborde, de côté ou par le bas, arrête la série : elle revient alors tout entière au format d'avant.
    const sous = await o.page.evaluate(`(() => {
      const h = innerHeight;
      const e = [...document.querySelectorAll('section.ecran *')].find((x) => {
        const r = x.getBoundingClientRect();
        return r.width > 0 && r.height > 0 && getComputedStyle(x).visibility !== 'hidden' && r.bottom > h + 0.5;
      });
      return e ? '<' + e.tagName.toLowerCase() + ' class="' + e.className + '">' : null;
    })()`) as string | null;
    const problemes = [...(await verifierEcran(o.page)), ...(sous === null ? [] : [`sous le bas de l'écran : ${sous}`])];
    const deborde = problemes.filter((x) => /déborde|défilement|hors de l’écran|sous le bas/.test(x));
    if (deborde.length > 0) {
      throw new Error(`${nom} : l'écran déborde en ${FORMAT.ecran.largeur} × ${FORMAT.ecran.hauteur} (${deborde.join(' ; ')}) ; toute la série revient au format d'avant (FORMAT = FORMATS['iphone-6-7'], legendes-app-store.ts)`);
    }
    if (problemes.length > 0) process.stdout.write(`${nom} : à voir : ${problemes.join(' ; ')}\n`);
    if (o.erreurs.length > 0 || o.refusees.length > 0) throw new Error(`${nom} : ${[...o.erreurs, ...o.refusees].join(' ; ')}`);
    await o.page.screenshot({ path: join(dossier, `ecran-${nom}.png`), fullPage: false });
    process.stdout.write(`${nom} : écran pris\n`);
  } finally {
    await o.fermer();
  }
}

/** Le nom d'une position, tel que l'écran l'écrit (public/textes/commun.js, `positions`). */
const POSITIONS = ['Très défavorable', 'Défavorable', 'Neutre', 'Favorable', 'Très favorable'] as const;
const nomPosition = (p: Position) => POSITIONS[p - 1]!;

/** Mène Répondre jusqu'à l'écran demandé, avec la réponse du joueur du fichier des textes : sa position sur l'avis,
 *  puis sa raison. Le texte est l'écran qu'on voit en arrivant, rien n'y est choisi. */
async function repondreJusqua(page: Page, ecran: EcranRepondre) {
  const { position, raison } = TEXTES.reponseDuJour;
  await attendreEcran(page, 'repondre');
  if (ecran === 'texte') return;
  await page.getByRole('button', { name: 'Donner mon avis' }).click();
  await attendreEcran(page, 'avis');
  await page.getByRole('button', { name: nomPosition(position), exact: true }).click();
  await page.waitForSelector('section.ecran .opts button[aria-pressed="true"]');
  if (ecran === 'avis') return;
  await page.getByRole('button', { name: 'Suivant', exact: true }).click();
  await attendreEcran(page, 'raison');
  // Les raisons, dans l'ordre où l'écran les sert (rang 1 à 4), puis « Aucune de ces raisons ».
  await page.locator('section.ecran .opts button.opt').nth(raison - 1).click();
  await page.waitForSelector('section.ecran .opts button[aria-pressed="true"]');
}

/** Avance dans la révélation avec « Suivant », comme le joueur (une carte fermée se retourne d'abord), jusqu'à l'étape
 *  `id` ; vérifie que les points de progression sont ceux du jeu (une par étape, et la fin) et que la bonne est allumée. */
async function avancerJusqua(page: Page, r: Revelation, id: string, ecran: string) {
  const rang = r.etapes.findIndex((e) => e.id === id);
  if (rang < 0) throw new Error(`révélation : pas d'étape ${id}`);
  await attendreEcran(page, 'revelation_attribution');
  for (let i = 0; i < 2 * r.etapes.length + 2; i += 1) {
    const allume = await page.locator('section.ecran .dots i').evaluateAll((l) => l.findIndex((x) => x.classList.contains('on')));
    if (allume === rang) break;
    await page.getByRole('button', { name: 'Suivant', exact: true }).click();
    await page.waitForTimeout(250);
  }
  await attendreEcran(page, ecran);
  const points = await page.locator('section.ecran .dots i').evaluateAll((l) => ({ n: l.length, on: l.findIndex((x) => x.classList.contains('on')) }));
  if (points.n !== r.etapes.length + 1 || points.on !== rang) {
    throw new Error(`révélation : ${points.n} points, le ${points.on + 1}e allumé ; attendu ${r.etapes.length + 1}, le ${rang + 1}e`);
  }
  process.stdout.write(`révélation : point ${rang + 1} sur ${points.n}\n`);
}

const ecrans = join(sortie, SOUS_DOSSIER_ECRANS);
const ecransOptions = options === null ? null : join(options, SOUS_DOSSIER_ECRANS);
const variantes: Legende[] = LEGENDES.filter((l) => l.nom === '1-question-du-jour')
  .flatMap((l) => (['texte', 'avis', 'raison'] as const).map((e) => ({ ...l, nom: `${l.nom}-${e}` })));
// Ce que l'outil va refaire est effacé d'abord, puis l'origine des textes est écrite avant le premier écran.
for (const [dossier, bruts, noms] of [
  [sortie, ecrans, LEGENDES.map((l) => l.nom)],
  ...(options !== null && ecransOptions !== null ? [[options, ecransOptions, [...variantes.map((l) => l.nom), 'option-le-cercle']] as const] : []),
] as const) {
  mkdirSync(bruts, { recursive: true });
  for (const nom of noms) {
    rmSync(join(dossier, `${nom}.png`), { force: true });
    rmSync(join(bruts, `ecran-${nom}.png`), { force: true });
  }
  writeFileSync(join(bruts, ORIGINE), texteDOrigine(TEXTES));
}

try {
  await capture(ecrans, '1-question-du-jour', { horloge: matin(JEUDI), aujourdhui: REPONDRE }, (page) => repondreJusqua(page, ECRAN_DE_LA_CAPTURE_1));
  await capture(ecrans, '2-deviner', { horloge: matin(DEVINE), aujourdhui: DEVINER }, async (page) => {
    await attendreEcran(page, 'deviner');
    await page.waitForSelector('.guess');
  });
  const aOuvrir = { ...ETAT, revelationAOuvrir: true };
  await capture(ecrans, '3-revelation-18h', { etat: aOuvrir, horloge: soir(DEVINE), aujourdhui: enAttendant(DEVINE.nom), revelation: REVELATION }, async (page) => {
    // La première carte de la révélation, en palette du soir (posée par l'application) : retournée, elle dit qui
    // c'était, et le verdict du pari.
    await attendreEcran(page, 'revelation_attribution');
    await page.locator('.rond-recto').click();
    await page.waitForSelector('.rond.retourne');
    await page.waitForTimeout(1200);
  });
  await capture(ecrans, '4-titres-du-dimanche', { etat: aOuvrir, horloge: soir(DIMANCHE), aujourdhui: enAttendant(DIMANCHE.nom), revelation: DIMANCHE_ENTIER },
    async (page) => {
      // Le premier titre de la semaine, en palette du soir (posée par l'application).
      await avancerJusqua(page, DIMANCHE_ENTIER, 't-devin', 'revelation_titre');
      await page.waitForTimeout(600);
    });

  if (ecransOptions !== null) {
    // La capture 1 sur chacun des trois écrans de Répondre, avec la légende de la capture 1. Avec un seul texte, une
    // réponse du joueur égale à celle de la première carte laisserait croire, sur l'avis ou la raison, qu'il devine sa
    // propre réponse (Juridique, captures-vrai-texte-juridique.md, partie 2) : l'outil le signale.
    const r = TEXTES.reponseDuJour;
    if (UN_SEUL_TEXTE && r.position === R1.position && r.raison === R1.raison) {
      process.stdout.write('options : à voir : la réponse du joueur est celle de la première carte de Deviner ; sur l’avis et la raison, il semblerait deviner sa propre réponse\n');
    }
    for (const l of variantes) {
      const e = l.nom.slice('1-question-du-jour-'.length) as EcranRepondre;
      await capture(ecransOptions, l.nom, { horloge: matin(JEUDI), aujourdhui: REPONDRE }, (page) => repondreJusqua(page, e));
    }
    // Le Cercle, en palette du jour, brut, le soir de la révélation.
    await capture(ecransOptions, 'option-le-cercle', { horloge: soir(DEVINE), aujourdhui: enAttendant(DEVINE.nom) }, async (page) => {
      await attendreEcran(page, 'en_attendant');
      await page.getByRole('button', { name: 'Le Cercle' }).click();
      await attendreEcranCharge(page, 'cercle');
    });
  }
} finally {
  await fermerLesNavigateurs();
}
await composerLesCaptures(sortie);
if (options !== null) await composer(options, variantes);
if (TEXTES.inventes) {
  process.stdout.write('\nTextes inventés : ces captures ne partent pas chez Apple. Les vrais textes déjà révélés se passent par --textes.\n');
}
