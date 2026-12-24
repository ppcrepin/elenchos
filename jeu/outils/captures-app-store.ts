// Les captures d'écran de la fiche de l'App Store (Front-end, 21 décembre 2026 ; D-075 ; rapport
// docs/etape-6/rapports/sortie-iphone.md). Elles sont prises dans Chromium, sur la page embarquée de l'application,
// avec le harnais des tests (tests/navigateur/harnais.ts) et un répondeur à la place du serveur : aucune base, aucun
// vrai texte. Les textes, les raisons et les proches montrés ici sont inventés pour les captures, et ne viennent pas du
// lot du jeu (jeu/textes/a-ne-pas-ouvrir/, jamais lu ici) : le porteur joue, il ne doit rien voir à l'avance.
// Elles ne montrent que ce que la version 1.0 contient (D-075) : ni portrait (« Où chacun se place »), ni tempérament,
// ni badge rare (Le Sans-Faute, Le Pas de Côté), qui arrivent par mises à jour. La capture 4 montre donc la semaine
// comme la 1.0 la montre : un titre du dimanche à la révélation (« Le Devin : Camille »), sans classement ni chiffre
// (§9). Le Cercle de la 1.0, sans les barres du portrait, laisserait les trois quarts de l'écran vides : il sert ici de
// décor (le répondeur le donne tel que le serveur de la 1.0 le sert), pas de capture.
// À remplacer avant l'envoi à Apple (règle 2.3.7, des métadonnées exactes) : les titres et les lignes inventés qui
// paraissent sous l'étiquette « Un vrai texte de l'Assemblée nationale », ou comme le texte du jour (rapport
// docs/etape-6/rapports/sortie-integration-application.md, partie 6).
//
// Format : 1290 × 2796 pixels (430 × 932 points, écran 3×), celui de l'iPhone de 6,7 pouces, qu'App Store Connect
// accepte pour l'emplacement de 6,9 pouces ; PNG en RVB, sans couche de transparence (règle d'Apple).
//
// Deux temps : les écrans bruts, pris ici, vont dans <dossier>/ecrans/ecran-<nom>.png ; puis legendes-app-store.ts pose
// sur chacun sa légende de la fiche (docs/etape-6/sortie/fiche-app-store-textes.md, partie 2) et écrit les quatre
// captures à envoyer à Apple, <dossier>/<nom>.png, au même format.
//
// Usage (machine de l'équipe : PLAYWRIGHT_BROWSERS_PATH=/opt/pw-browsers), lancé dans jeu/ :
//   node outils/captures-app-store.ts <dossier de sortie>
// Chromium écrit des PNG en RVB, sans couche de transparence : rien à convertir ensuite (vérifié le 21 décembre 2026).

import { mkdirSync } from 'node:fs';
import { join, resolve } from 'node:path';
import type { Aujourdhui, CarteADeviner, Cercle, EtapeRevelation, Etat, Revelation, Visage } from '../src/contrat.ts';
import { attendreEcran, enveloppe, erreur, fermerLesNavigateurs, ouvrirPage, verifierEcran, type Demande } from '../tests/navigateur/harnais.ts';
import { composerLesCaptures, SOUS_DOSSIER_ECRANS } from './legendes-app-store.ts';

const sortie = resolve(process.argv[2] ?? 'captures');
const ecrans = join(sortie, SOUS_DOSSIER_ECRANS);
mkdirSync(ecrans, { recursive: true });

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

// Le texte du jour (inventé) : ce que le joueur lit puis juge.
const TEXTE_DU_JOUR = {
  id: 'X12', titre: 'Des places pour les vélos dans les trains',
  lignes: [
    'Chaque train régional neuf aurait au moins huit places pour les vélos.',
    'Les régions paieraient l’aménagement des rames.',
    'La règle vaudrait pour les trains commandés dès 2028.',
  ],
  raisons: [
    { rang: 1, texte: 'Le vélo puis le train, c’est le trajet le moins polluant.' },
    { rang: 2, texte: 'Aux heures de pointe, les places assises manquent déjà.' },
    { rang: 3, texte: 'Chaque région connaît mieux ses lignes que l’État.' },
    { rang: 4, texte: 'Sans place prévue, on laisse son vélo à la maison.' },
  ],
} as const;

// Le texte d'hier (inventé) : celui dont on devine les réponses, puis qu'on découvre à 18h.
const HIER = {
  id: 'X11', titre: 'Une heure de sport en plus au collège',
  lignes: [
    'Les collégiens auraient cinq heures de sport par semaine au lieu de quatre.',
    'Les heures viendraient du temps d’étude du soir.',
    'Les collèges sans gymnase seraient aidés pour louer une salle.',
  ] as const,
};
const RAISONS_HIER = [
  { rang: 1, texte: 'Bouger chaque jour aide aussi à mieux apprendre.' },
  { rang: 2, texte: 'Les journées des collégiens sont déjà trop longues.' },
  { rang: 3, texte: 'Le sport se pratique surtout dans les clubs.' },
  { rang: 4, texte: 'Chaque collège devrait choisir selon ses moyens.' },
] as const;

const aujourdhuiBase = (etape: Aujourdhui['etape'], repere: Aujourdhui['repere']): Aujourdhui => ({
  jour: 'jeudi', repere, bandeau: null, arrivee: null, revoirRevelation: null, etape,
});

// 1. Deviner, la manche en cours : deux visages posés, une carte encore à attribuer.
const cartes: CarteADeviner[] = [
  { id: 'k1', position: 4, raison: RAISONS_HIER[0], pose: INES.id, pourquoi: null, passee: false },
  { id: 'k2', position: 2, raison: RAISONS_HIER[1], pose: PAUL.id, pourquoi: null, passee: false },
  { id: 'k3', position: 3, raison: 'cachee', pose: null, pourquoi: null, passee: false },
];
const DEVINER = aujourdhuiBase(
  { type: 'deviner', ouverte: true, cercle: FAMILLE, rang: 1, total: 1, texteHier: HIER, cartes, proposes: [CAMILLE, HUGO, INES, PAUL], raisonsHier: [...RAISONS_HIER] },
  { deviner: 'en_cours', repondre: 'a_venir', cercles: [] },
);

// 2. Répondre au texte du jour.
const REPONDRE = aujourdhuiBase(
  { type: 'repondre', rienADeviner: null, texte: TEXTE_DU_JOUR },
  { deviner: 'fait', repondre: 'en_cours', cercles: [] },
);

// 3. La révélation de 18h : une carte attribuée à Inès, et c'était bien elle. Sa raison est visible dans Deviner
// (capture 2) : on ne parie pas sur le « pourquoi » d'une telle carte (règle 9, D-038), d'où un pari sans pourquoi et le
// verdict « juste » (relecture de Cohérence du 22 décembre 2026, B1).
const ETAPES: EtapeRevelation[] = [
  {
    id: 'a-1', type: 'attribution', cercle: FAMILLE, rang: 1, total: 3, points: null,
    carte: { position: 4, raison: RAISONS_HIER[0], pari: { visage: INES, pourquoi: null }, auteur: INES, verdict: 'juste', saRaison: null },
  },
  {
    id: 'a-2', type: 'attribution', cercle: FAMILLE, rang: 2, total: 3, points: null,
    carte: { position: 2, raison: RAISONS_HIER[1], pari: { visage: PAUL, pourquoi: null }, auteur: HUGO, verdict: 'faux', saRaison: null },
  },
];
const REVELATION: Revelation = { texte: { id: HIER.id, titre: HIER.titre }, etapes: ETAPES, reprise: null, jour: '2026-12-15' };
const APRES_REVELATION = aujourdhuiBase(
  { type: 'en_attendant', phraseDuJour: null, compteARebours: 'revelation', dejaJoue: [] },
  { deviner: 'fait', repondre: 'fait', cercles: [] },
);

// Le Cercle, tel que la 1.0 le montre : six proches, les titres du dimanche sous leurs visages (Le Devin, Le Mystère,
// Le Fidèle : règle 12), la surprise de la semaine ; pas de barres (le portrait vient par une mise à jour), pas de badge
// rare (src/serveur/routes/cercles.ts : `barres: []`).
const CERCLE: Cercle = {
  cercle: FAMILLE,
  membres: [
    { visage: MOI, moi: true, distinctions: ['fidele'] },
    { visage: CAMILLE, moi: false, distinctions: ['devin'] },
    { visage: HUGO, moi: false, distinctions: ['mystere'] },
    { visage: INES, moi: false, distinctions: ['fidele'] },
    { visage: PAUL, moi: false, distinctions: [] },
    { visage: SACHA, moi: false, distinctions: [] },
  ],
  surpriseSemaine: { id: 'X09', titre: 'La semaine de quatre jours à l’école' },
  barres: [],
  lance: true, complet: false, bandeau: null, titresPasses: false,
};

// 4. Le dimanche à 18h, les titres de la semaine (3.3a à 3.3c) : un dimanche sans texte révélé pour ce joueur, trois
// titres dans le cercle Famille ; la capture montre le premier, Le Devin, à un seul titulaire (son visage en grand).
const TITRES_DU_DIMANCHE: Revelation = {
  texte: null,
  etapes: [
    { id: 't-devin', type: 'titre', cercle: FAMILLE, titre: 'devin', titulaires: [CAMILLE] },
    { id: 't-mystere', type: 'titre', cercle: FAMILLE, titre: 'mystere', titulaires: [HUGO] },
    { id: 't-fidele', type: 'titre', cercle: FAMILLE, titre: 'fidele', titulaires: [MOI, INES] },
  ],
  reprise: null, jour: '2026-12-15',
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

async function capture(nom: string, scene: Scene, geste: (page: import('playwright-core').Page) => Promise<void>, theme: 'clair' | 'soir' = 'clair') {
  const o = await ouvrirPage({ taille: 'iphone15', theme, pont: { jeton: 'j'.repeat(43), accord: 'granted' }, api: repondeur(scene) });
  try {
    await o.page.setViewportSize({ width: LARGEUR, height: HAUTEUR });
    await geste(o.page);
    await o.page.evaluate('document.fonts.ready.then(() => undefined)');
    await o.page.waitForTimeout(400);
    const problemes = await verifierEcran(o.page);
    if (problemes.length > 0) process.stdout.write(`${nom} : à voir : ${problemes.join(' ; ')}\n`);
    if (o.erreurs.length > 0 || o.refusees.length > 0) throw new Error(`${nom} : ${[...o.erreurs, ...o.refusees].join(' ; ')}`);
    await o.page.screenshot({ path: join(ecrans, `ecran-${nom}.png`), fullPage: false });
    process.stdout.write(`${nom} : écran pris\n`);
  } finally {
    await o.fermer();
  }
}

try {
  await capture('1-question-du-jour', { aujourdhui: REPONDRE }, async (page) => {
    // Répondre en trois écrans depuis le 24 décembre 2026 (D-114, point 1) : la capture montre l'écran de l'avis.
    await attendreEcran(page, 'repondre');
    await page.getByRole('button', { name: 'Donner mon avis' }).click();
    await attendreEcran(page, 'avis');
    await page.getByRole('button', { name: 'Favorable', exact: true }).click();
  });
  await capture('2-deviner', { aujourdhui: DEVINER }, async (page) => {
    await attendreEcran(page, 'deviner');
    await page.waitForSelector('.guess');
  });
  await capture('3-revelation-18h', { etat: { ...ETAT, revelationAOuvrir: true }, aujourdhui: APRES_REVELATION, revelation: REVELATION }, async (page) => {
    // La première carte de la révélation, en palette du soir (posée par l'application) : retournée, elle dit qui
    // c'était, et le verdict du pari.
    await attendreEcran(page, 'revelation_attribution');
    await page.locator('.rond-recto').click();
    await page.waitForSelector('.rond.retourne');
    await page.waitForTimeout(1200);
  });
  await capture('4-titres-du-dimanche', { etat: { ...ETAT, revelationAOuvrir: true }, aujourdhui: APRES_REVELATION, revelation: TITRES_DU_DIMANCHE },
    async (page) => {
      // Le premier titre de la semaine, en palette du soir (posée par l'application).
      await attendreEcran(page, 'revelation_titre');
      await page.waitForTimeout(600);
    });
} finally {
  await fermerLesNavigateurs();
}
await composerLesCaptures(sortie);
