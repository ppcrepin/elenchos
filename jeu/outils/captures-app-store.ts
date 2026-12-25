// Les captures d'écran de la fiche de l'App Store (Front-end, 21 décembre 2026 ; D-075 ; rapport
// docs/etape-6/rapports/sortie-iphone.md). Adaptées au jeu complet le 26 décembre 2026 (D-110 : le jeu entier part
// avant la sortie ; docs/etape-6/chemin-app-store.md, parties 3.6 et 5, ligne 13). Elles sont prises dans Chromium,
// sur la page embarquée de l'application, avec le harnais des tests (tests/navigateur/harnais.ts) et un répondeur à la
// place du serveur : aucune base. Le répondeur sert ce que sert le serveur du jeu complet : un cercle avec ses titres,
// un badge rare, des tempéraments et ses barres « Où chacun se place », une révélation entière (trois cartes, le vote,
// les auteurs), un dimanche entier (les titres, la surprise de la semaine, la phrase de la semaine). Les points de
// progression de la révélation en comptent donc autant que dans le jeu.
//
// Les textes : ceux de captures-app-store-textes.ts, inventés par défaut ; ces captures-là ne partent pas chez Apple
// (règle 2.3.7, des métadonnées exactes). Les vrais textes déjà révélés viennent de Contenu, vus par Juridique, dans
// un fichier passé par --textes (forme et exemple : captures-app-store-textes.ts). L'outil ne lit jamais le lot du jeu
// (jeu/textes/, D-070 point 2) : le porteur joue, il ne doit rien voir à l'avance. Les proches et leurs réponses
// restent inventés.
//
// Les quatre captures, celles de la fiche (docs/etape-6/sortie/fiche-app-store-textes.md, partie 2), dans l'ordre :
// 1. Répondre. Depuis le 24 décembre 2026, Répondre se fait en trois écrans (D-114, point 1) : le texte, l'avis, la
//    raison. Aucun ne montre seul ce que montrait l'ancien écran unique (l'étiquette, le texte, les cinq positions, les
//    raisons). `ECRAN_DE_LA_CAPTURE_1` dit lequel est pris ; le choix revient à UX et à la Direction artistique. Par
//    défaut, le texte : c'est le seul où se lit l'étiquette « Un vrai texte de l'Assemblée nationale », que la fiche
//    garde à l'écran.
// 2. Deviner, la manche en cours : deux visages posés, la carte « qui et pourquoi » encore à attribuer.
// 3. La révélation de 18h : la première carte, retournée.
// 4. Le dimanche à 18h : le premier titre de la semaine, « Le Devin : Camille ».
// Montrer le portrait ou Le Cercle en vitrine est un choix de la Direction artistique et de Juridique
// (chemin-app-store.md, 3.6) : aucune des quatre ne le fait. Avec --options <dossier>, l'outil prépare à part, hors du
// dossier envoyé à Apple, de quoi choisir : la capture 1 sur chacun des trois écrans de Répondre, légendée comme la
// capture 1 ; et l'écran Le Cercle, brut, sans légende (la fiche n'en a pas pour lui : ses mots seraient d'UX).
//
// Format : 1290 × 2796 pixels (430 × 932 points, écran 3×), celui de l'iPhone de 6,7 pouces, qu'App Store Connect
// accepte pour l'emplacement de 6,9 pouces ; PNG en RVB, sans couche de transparence (règle d'Apple).
//
// Deux temps : les écrans bruts, pris ici, vont dans <dossier>/ecrans/ecran-<nom>.png, avec origine-des-textes.txt ;
// puis legendes-app-store.ts pose sur chacun sa légende de la fiche et écrit les quatre captures à envoyer à Apple,
// <dossier>/<nom>.png, au même format.
//
// Usage (machine de l'équipe : PLAYWRIGHT_BROWSERS_PATH=/opt/pw-browsers), lancé dans jeu/ :
//   node outils/captures-app-store.ts <dossier de sortie> [--textes <fichier.json>] [--options <dossier des options>]
// Chromium écrit des PNG en RVB, sans couche de transparence : rien à convertir ensuite (vérifié le 21 décembre 2026 ;
// tests/socle/legendes-app-store.test.ts le vérifie, sur un autre dossier avec ELENCHOS_CAPTURES=<dossier>).

import { mkdirSync, writeFileSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';
import { parseArgs } from 'node:util';
import type { Page } from 'playwright-core';
import type {
  Aujourdhui, CarteADeviner, Cercle, CodeTension, EtapeRevelation, Etat, Position, RaisonAffichee, Revelation, TexteARepondre, Visage,
} from '../src/contrat.ts';
import { attendreEcran, attendreEcranCharge, enveloppe, erreur, fermerLesNavigateurs, ouvrirPage, verifierEcran, type Demande } from '../tests/navigateur/harnais.ts';
import { lireLesTextes, type TexteMontre } from './captures-app-store-textes.ts';
import { composer, composerLesCaptures, LEGENDES, SOUS_DOSSIER_ECRANS, type Legende } from './legendes-app-store.ts';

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
if (options !== null && !relative(sortie, options).startsWith('..')) {
  throw new Error('--options : un dossier hors du dossier des captures, qui part tel quel chez Apple');
}
const TEXTES = lireLesTextes(drapeaux.textes);

const LARGEUR = 430;
const HAUTEUR = 932;

const ETAT: Etat = {
  session: 'compte', parcours: { etape: 'jeu' }, accordAJour: true, revelationAOuvrir: false, annonces: [], defi: null,
  voies: { apple: true, google: false, email: false }, message: { disponible: true },
};
const FAMILLE = { id: 'c-famille', nom: 'Famille' };
const v = (id: string, pseudo: string, rond: string): Visage => ({ id, pseudo, rond });
const MOI = v('m-moi', 'Lucie', 'L');
const CAMILLE = v('m-camille', 'Camille', 'C');
const HUGO = v('m-hugo', 'Hugo', 'H');
const INES = v('m-ines', 'Inès', 'I');
const PAUL = v('m-paul', 'Paul', 'P');
const SACHA = v('m-sacha', 'Sacha', 'S');

const raisonsDe = (t: TexteMontre): RaisonAffichee[] => t.raisons.map((texte, i) => ({ rang: (i + 1) as RaisonAffichee['rang'], texte }));

// Le texte du jour : ce que le joueur lit puis juge (capture 1).
const TEXTE_DU_JOUR: TexteARepondre = { id: 'X12', titre: TEXTES.duJour.titre, lignes: TEXTES.duJour.lignes, raisons: raisonsDe(TEXTES.duJour) };
// Le texte d'hier : celui dont on devine les réponses (capture 2), puis qu'on découvre à 18h (capture 3).
const HIER = { id: 'X11', titre: TEXTES.hier.titre, lignes: TEXTES.hier.lignes };
const RAISONS_HIER = raisonsDe(TEXTES.hier);
const raisonHier = (rang: RaisonAffichee['rang']): RaisonAffichee => RAISONS_HIER[rang - 1]!;
const [R1, R2, R3] = TEXTES.reponsesHier;
// Les raisons de la carte « qui et pourquoi », jamais montrées : deux autres que celles des deux premières cartes.
const [PARI_POURQUOI, SA_RAISON] = ([1, 2, 3, 4] as const).filter((r) => r !== R1.raison && r !== R2.raison).map(raisonHier);

const aujourdhuiBase = (etape: Aujourdhui['etape'], repere: Aujourdhui['repere']): Aujourdhui => ({
  jour: 'jeudi', repere, bandeau: null, arrivee: null, revoirRevelation: null, etape,
});

// 1. Répondre au texte du jour.
const REPONDRE = aujourdhuiBase(
  { type: 'repondre', rienADeviner: null, texte: TEXTE_DU_JOUR },
  { deviner: 'fait', repondre: 'en_cours', cercles: [] },
);

// 2. Deviner, la manche en cours : deux visages posés, une carte encore à attribuer.
const cartes: CarteADeviner[] = [
  { id: 'k1', position: R1.position, raison: raisonHier(R1.raison), pose: INES.id, pourquoi: null, passee: false },
  { id: 'k2', position: R2.position, raison: raisonHier(R2.raison), pose: PAUL.id, pourquoi: null, passee: false },
  { id: 'k3', position: R3.position, raison: 'cachee', pose: null, pourquoi: null, passee: false },
];
const DEVINER = aujourdhuiBase(
  { type: 'deviner', ouverte: true, cercle: FAMILLE, rang: 1, total: 1, texteHier: HIER, cartes, proposes: [CAMILLE, HUGO, INES, PAUL], raisonsHier: RAISONS_HIER },
  { deviner: 'en_cours', repondre: 'a_venir', cercles: [] },
);

// 3. La révélation de 18h, entière : les trois cartes de la manche, le vote, les auteurs (l'ordre de D-011 et de la
// règle 10). La capture montre la première : une carte attribuée à Inès, et c'était bien elle. Sa raison est visible
// dans Deviner (capture 2) : on ne parie pas sur le « pourquoi » d'une telle carte (règle 9, D-038), d'où un pari sans
// pourquoi et le verdict « juste » (relecture de Cohérence du 22 décembre 2026, B1). Les étapes suivantes ne se voient
// pas : elles ne font que compter dans les points de progression, comme dans le jeu. Leur vote et leur auteur sont
// inventés, et jamais montrés.
const ETAPES: EtapeRevelation[] = [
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
  { id: 'v', type: 'vote', vote: { titre: 'Texte adopté.', ligne: 'Vote inventé, jamais montré.' }, avis: [] },
  { id: 'x', type: 'auteurs', auteurTexte: 'Auteur inventé, jamais montré.', taRaison: null },
];
const REVELATION: Revelation = { texte: { id: HIER.id, titre: HIER.titre }, etapes: ETAPES, reprise: null, jour: '2026-12-15' };
const APRES_REVELATION = aujourdhuiBase(
  { type: 'en_attendant', phraseDuJour: null, compteARebours: 'revelation', dejaJoue: [] },
  { deviner: 'fait', repondre: 'fait', cercles: [] },
);

// Le Cercle du jeu complet (src/serveur/routes/cercles.ts, `sousLesVisages`) : six proches ; sous chaque visage, les
// titres du dimanche (règle 12), puis un badge rare (règle 14), puis les tempéraments (règle 13 : L'Original et Le Pont
// de ce cercle, Le Mesuré de la personne) ; la surprise de la semaine ; les huit barres « Où chacun se place », sur
// leur page ; les titres passés. Il sert de décor aux quatre captures, et à la capture en option.
const ORDRE: CodeTension[] = ['S', 'EM', 'SR', 'P', 'T', 'SO', 'EP', 'L'];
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
  barres: ORDRE.map((tension, i) => ({
    tension,
    nets: i % 3 === 0 ? [{ membre: CAMILLE.id, centre: 250 }, { membre: MOI.id, centre: 780 }] : i % 3 === 1 ? [{ membre: HUGO.id, centre: 300 }] : [],
    flous: [INES.id, PAUL.id, SACHA.id],
  })),
  lance: true, complet: false, bandeau: null, titresPasses: true,
};

// 4. Le dimanche à 18h, entier : un dimanche sans texte révélé pour ce joueur, trois titres dans le cercle Famille
// (3.3a à 3.3c), la surprise de la semaine (3.3d), sa phrase de la semaine (3.3e ; la forme du portrait encore flou,
// src/regles/phrases.ts). La capture montre le premier titre, Le Devin, à un seul titulaire (son visage en grand).
const TITRES_DU_DIMANCHE: Revelation = {
  texte: null,
  etapes: [
    { id: 't-devin', type: 'titre', cercle: FAMILLE, titre: 'devin', titulaires: [CAMILLE] },
    { id: 't-mystere', type: 'titre', cercle: FAMILLE, titre: 'mystere', titulaires: [HUGO] },
    { id: 't-fidele', type: 'titre', cercle: FAMILLE, titre: 'fidele', titulaires: [MOI, INES] },
    { id: 's', type: 'surprise_semaine', cercle: FAMILLE, texte: { id: 'X09', titre: TEXTES.surpriseDeLaSemaine } },
    { id: 'p', type: 'phrase_semaine', phrase: 'Cette semaine, ton portrait est encore flou. Chaque réponse le précise.', curseur: null },
  ],
  reprise: null, jour: '2026-12-13',
};

type Scene = { etat?: Etat; aujourdhui: Aujourdhui; revelation?: Revelation };

function repondeur(s: Scene) {
  let etat = s.etat ?? ETAT;
  return (d: Demande) => {
    switch (d.route) {
      case 'GET /api/etat': return enveloppe(etat);
      case 'GET /api/aujourdhui': return enveloppe(s.aujourdhui);
      case 'GET /api/revelation': return s.revelation ? enveloppe(s.revelation) : erreur('rien_a_reveler', 409);
      case 'GET /api/cercles': return enveloppe({ cercles: [FAMILLE], peutCreer: true });
      case 'POST /api/cercle/voir': return enveloppe(CERCLE);
      case 'POST /api/deviner/ouvrir': return enveloppe(s.aujourdhui);
      case 'POST /api/vu': etat = { ...etat, revelationAOuvrir: false }; return enveloppe({ note: true });
      case 'POST /api/repondre/ouvrir': case 'POST /api/revelation/etape': case 'POST /api/geste': case 'POST /api/duree-raison':
        return enveloppe({ note: true });
      default: return erreur('introuvable', 404);
    }
  };
}

async function capture(dossier: string, nom: string, scene: Scene, geste: (page: Page) => Promise<void>) {
  const o = await ouvrirPage({ taille: 'iphone15', theme: 'clair', pont: { jeton: 'j'.repeat(43), accord: 'granted' }, api: repondeur(scene) });
  try {
    await o.page.setViewportSize({ width: LARGEUR, height: HAUTEUR });
    await geste(o.page);
    await o.page.evaluate('document.fonts.ready.then(() => undefined)');
    await o.page.waitForTimeout(400);
    const problemes = await verifierEcran(o.page);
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

const ecrans = join(sortie, SOUS_DOSSIER_ECRANS);
mkdirSync(ecrans, { recursive: true });
const ecransOptions = options === null ? null : join(options, SOUS_DOSSIER_ECRANS);
if (ecransOptions !== null) mkdirSync(ecransOptions, { recursive: true });
const origine = `Textes de ces captures : ${TEXTES.origine}\n`;
const variantes: Legende[] = [];

try {
  await capture(ecrans, '1-question-du-jour', { aujourdhui: REPONDRE }, (page) => repondreJusqua(page, ECRAN_DE_LA_CAPTURE_1));
  await capture(ecrans, '2-deviner', { aujourdhui: DEVINER }, async (page) => {
    await attendreEcran(page, 'deviner');
    await page.waitForSelector('.guess');
  });
  await capture(ecrans, '3-revelation-18h', { etat: { ...ETAT, revelationAOuvrir: true }, aujourdhui: APRES_REVELATION, revelation: REVELATION }, async (page) => {
    // La première carte de la révélation, en palette du soir (posée par l'application) : retournée, elle dit qui
    // c'était, et le verdict du pari.
    await attendreEcran(page, 'revelation_attribution');
    await page.locator('.rond-recto').click();
    await page.waitForSelector('.rond.retourne');
    await page.waitForTimeout(1200);
  });
  await capture(ecrans, '4-titres-du-dimanche', { etat: { ...ETAT, revelationAOuvrir: true }, aujourdhui: APRES_REVELATION, revelation: TITRES_DU_DIMANCHE },
    async (page) => {
      // Le premier titre de la semaine, en palette du soir (posée par l'application).
      await attendreEcran(page, 'revelation_titre');
      await page.waitForTimeout(600);
    });
  writeFileSync(join(ecrans, 'origine-des-textes.txt'), origine);

  if (ecransOptions !== null) {
    // La capture 1 sur chacun des trois écrans de Répondre, avec la légende de la capture 1.
    const legende1 = LEGENDES.find((l) => l.nom === '1-question-du-jour')!;
    for (const e of ['texte', 'avis', 'raison'] as const) {
      const nom = `1-question-du-jour-${e}`;
      await capture(ecransOptions, nom, { aujourdhui: REPONDRE }, (page) => repondreJusqua(page, e));
      variantes.push({ ...legende1, nom });
    }
    // Le Cercle, en palette du jour, brut.
    await capture(ecransOptions, 'option-le-cercle', { aujourdhui: APRES_REVELATION }, async (page) => {
      await attendreEcran(page, 'en_attendant');
      await page.getByRole('button', { name: 'Le Cercle' }).click();
      await attendreEcranCharge(page, 'cercle');
    });
    writeFileSync(join(ecransOptions, 'origine-des-textes.txt'), origine);
  }
} finally {
  await fermerLesNavigateurs();
}
await composerLesCaptures(sortie);
if (options !== null) await composer(options, variantes);
if (TEXTES.inventes) {
  process.stdout.write('\nTextes inventés : ces captures ne partent pas chez Apple. Les vrais textes déjà révélés se passent par --textes.\n');
}
