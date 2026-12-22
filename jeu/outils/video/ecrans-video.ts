// Les écrans de la vidéo de découverte (22 décembre 2026 ; découpage d'UX, docs/etape-6/rapports/video-decoupage-2.md).
// Ils sont pris dans Chromium, sur la page embarquée de l'application, avec le harnais des tests et un répondeur à la
// place du serveur, comme les captures de l'App Store (outils/captures-app-store.ts) : aucune base, aucun vrai texte.
// Le texte montré est T01 du lot d'exemple, entièrement inventé (textes/exemple.json) ; les proches sont inventés
// (Marie, Hugo, Inès). Rien ne vient du lot du jeu (textes/a-ne-pas-ouvrir/, jamais lu ici).
//
// Pour chaque moment du scénario, l'outil garde le HTML de l'écran (#application), tel que l'application l'a construit,
// et une image de contrôle : la vidéo pose ce HTML dans son téléphone dessiné, avec la feuille de style du jeu, et le
// Vérificateur compare les deux.
//
// Usage, lancé dans jeu/ : node outils/video/ecrans-video.ts <dossier de sortie>

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import type { Aujourdhui, CarteADeviner, EtapeRevelation, Etat, Revelation, Visage } from '../../src/contrat.ts';
import { phraseDuJour } from '../../src/regles/phrases.ts';
import type { TexteMoteur } from '../../src/regles/types.ts';
import { typographier } from '../../src/serveur/phrases.ts';
import { attendreEcran, enveloppe, erreur, fermerLesNavigateurs, ouvrirPage, verifierEcran, type Demande } from '../../tests/navigateur/harnais.ts';

const sortie = resolve(process.argv[2] ?? 'ecrans-video');
mkdirSync(sortie, { recursive: true });

// La taille de l'écran du téléphone dessiné, en points : la largeur de l'iPhone 15, la hauteur que laisse le dessin.
const LARGEUR = 393;
const HAUTEUR = 826;

const ETAT: Etat = {
  session: 'compte', parcours: { etape: 'jeu' }, accordAJour: true, revelationAOuvrir: false, annonces: [], defi: null,
  voies: { apple: true, google: false, email: false }, message: { disponible: true },
};
const FAMILLE = { id: 'c-famille', nom: 'Famille' };
const v = (id: string, pseudo: string, rond: string): Visage => ({ id, pseudo, rond });
const MARIE = v('m-marie', 'Marie', 'M');
const HUGO = v('m-hugo', 'Hugo', 'H');
const INES = v('m-ines', 'Inès', 'I');

// T01 du lot d'exemple, inventé, typographié comme le serveur le sert (apostrophes courbes).
const T01 = {
  id: 'T01', titre: 'Robots de livraison sur les trottoirs',
  lignes: [
    'Des robots de livraison pourraient rouler sur les trottoirs des villes volontaires.',
    'Leur vitesse serait limitée à 6\u202Fkm/h.',
    'L’essai durerait trois ans, puis serait évalué.',
  ],
  raisons: [
    { rang: 1, texte: 'Une ville qui n’essaie rien prend du retard.' },
    { rang: 2, texte: 'Moins de camionnettes, ce sont des rues moins encombrées.' },
    { rang: 3, texte: 'Un trottoir doit rester sûr pour les enfants et les personnes âgées.' },
    { rang: 4, texte: 'Les communes n’ont pas les moyens de contrôler ces engins.' },
  ],
} as const;
const R = T01.raisons;

// La réponse de « Toi » (version 2, Game design, rapports/video-tensions-game-design.md, 1.2) : Favorable, pour la
// première raison. Sa phrase du jour est celle que le serveur calculerait (règle 18), à partir de la tension et des
// valeurs de T01 lues dans le lot d'exemple, jamais recopiée à la main.
const EXEMPLE = JSON.parse(readFileSync(resolve(import.meta.dirname, '../../textes/exemple.json'), 'utf-8')) as
  { textes: { id: string; tension: TexteMoteur['tension']; sens: TexteMoteur['sens']; raisons: { cote: 'pour' | 'contre'; pole: 0 | 1 | 'aucun' }[] }[] };
const T01_MOTEUR = ((t) => ({
  id: t.id, tension: t.tension, sens: t.sens,
  raisons: t.raisons.map((r, i) => ({ rang: (i + 1) as 1 | 2 | 3 | 4, cote: r.cote, pole: r.pole })),
}) as unknown as TexteMoteur)(EXEMPLE.textes.find((t) => t.id === 'T01')!);
const RAISON_DE_TOI = R[0];
const PHRASE_DE_TOI = typographier(phraseDuJour(T01_MOTEUR, { niveau: 4, raison: RAISON_DE_TOI.rang }).phrase);
// La raison d'Inès : la deuxième, pour que la carte à deviner ne porte jamais celle de « Toi ».
const RAISON_D_INES = R[1];

const base = (etape: Aujourdhui['etape'], repere: Aujourdhui['repere']): Aujourdhui => ({
  jour: 'jeudi', repere, bandeau: null, arrivee: null, revoirRevelation: null, etape,
});

const REPONDRE = base({ type: 'repondre', rienADeviner: null, texte: T01 }, { deviner: 'rien', repondre: 'en_cours', cercles: [] });

// Le lendemain : les trois réponses des proches, sans nom, dans un ordre tiré au sort (la sienne n'y est jamais).
const cartes = (pose: string | null): CarteADeviner[] => [
  { id: 'k1', position: 5, raison: RAISON_D_INES, pose, pourquoi: null, passee: false },
  { id: 'k2', position: 2, raison: R[3], pose: null, pourquoi: null, passee: false },
  { id: 'k3', position: 4, raison: 'cachee', pose: null, pourquoi: null, passee: false },
];
const deviner = (pose: string | null) => base(
  { type: 'deviner', ouverte: true, cercle: FAMILLE, rang: 1, total: 1, texteHier: { id: T01.id, titre: T01.titre, lignes: T01.lignes }, cartes: cartes(pose), proposes: [MARIE, HUGO, INES], raisonsHier: [...R] },
  { deviner: 'en_cours', repondre: 'a_venir', cercles: [] },
);

// 18h : la première carte. Pari sur Hugo ; c'était Inès.
const ETAPES = (avecAvis: boolean): EtapeRevelation[] => [
  {
    id: 'a-1', type: 'attribution', cercle: FAMILLE, rang: 1, total: 3, points: null,
    carte: { position: 5, raison: RAISON_D_INES, pari: { visage: HUGO, pourquoi: null }, auteur: INES, verdict: 'faux', saRaison: null },
  },
  {
    id: 'v', type: 'vote', vote: { titre: 'Texte rejeté.', ligne: 'Le 12 novembre 2025.' },
    avis: avecAvis ? [{ cercle: FAMILLE, avis: { ligne: 'Ton cercle, lui, l’aurait adopté.', comptes: [0, 1, 0, 2, 1], milieu: [4] } }] : [],
  },
];
const revelation = (avecAvis: boolean): Revelation => ({ texte: { id: T01.id, titre: T01.titre }, etapes: ETAPES(avecAvis), reprise: null });
const APRES = base({ type: 'en_attendant', phraseDuJour: null, compteARebours: 'revelation', dejaJoue: [] }, { deviner: 'fait', repondre: 'fait', cercles: [] });

type Scene = { etat?: Etat; aujourdhui: Aujourdhui; revelation?: Revelation; horloge?: string };

function repondeur(s: Scene) {
  let etat = s.etat ?? ETAT;
  return (d: Demande) => {
    switch (d.route) {
      case 'GET /api/etat': return enveloppe(etat);
      case 'GET /api/aujourdhui': return enveloppe(s.aujourdhui, s.horloge ? { instant: s.horloge } : {});
      case 'GET /api/revelation': return s.revelation ? enveloppe(s.revelation) : erreur('rien_a_reveler', 409);
      case 'GET /api/cercles': return enveloppe({ cercles: [FAMILLE], peutCreer: true });
      case 'POST /api/deviner/ouvrir': return enveloppe(s.aujourdhui);
      case 'POST /api/vu': etat = { ...etat, revelationAOuvrir: false }; return enveloppe({ note: true });
      case 'POST /api/repondre/ouvrir': case 'POST /api/revelation/etape': case 'POST /api/geste': case 'POST /api/duree-raison':
        return enveloppe({ note: true });
      default: return erreur('introuvable', 404);
    }
  };
}

type Page = import('playwright-core').Page;
const gardes: Record<string, { palette: string | null; html: string }> = {};

async function garder(page: Page, nom: string) {
  await page.evaluate('document.fonts.ready.then(() => undefined)');
  await page.waitForTimeout(700);
  const problemes = await verifierEcran(page);
  if (problemes.length > 0) process.stdout.write(`${nom} : à voir : ${problemes.join(' ; ')}\n`);
  const r = await page.evaluate(`({
    palette: document.documentElement.getAttribute('data-palette'),
    html: document.getElementById('application').outerHTML,
  })`) as { palette: string | null; html: string };
  gardes[nom] = r;
  writeFileSync(join(sortie, `${nom}.html`), r.html);
  await page.screenshot({ path: join(sortie, `${nom}.png`) });
  process.stdout.write(`${nom} : gardé${r.palette ? ` (palette ${r.palette})` : ''}\n`);
}

async function scene(s: Scene, theme: 'clair' | 'soir', gestes: (page: Page) => Promise<void>) {
  const o = await ouvrirPage({ taille: 'iphone15', theme, pont: { jeton: 'j'.repeat(43), accord: 'granted' }, api: repondeur(s) });
  try {
    await o.page.setViewportSize({ width: LARGEUR, height: HAUTEUR });
    await gestes(o.page);
    if (o.erreurs.length > 0 || o.refusees.length > 0) throw new Error([...o.erreurs, ...o.refusees].join(' ; '));
  } finally {
    await o.fermer();
  }
}

try {
  await scene({ aujourdhui: REPONDRE }, 'clair', async (page) => {
    await attendreEcran(page, 'repondre');
    await garder(page, '1-repondre');
    await page.getByRole('button', { name: 'Favorable', exact: true }).click();
    await garder(page, '2-repondre-favorable');
    await page.getByRole('button', { name: 'Suivant', exact: true }).click();
    await page.getByRole('button', { name: RAISON_DE_TOI.texte }).waitFor();
    await garder(page, '3-raison');
    await page.getByRole('button', { name: RAISON_DE_TOI.texte }).click();
    await garder(page, '4-raison-choisie');
  });
  // Juste après « Valider » : l'écran « En attendant 18h » et sa phrase du jour (2.5). L'horloge dit 12 h 30 à Paris,
  // comme la barre d'état de la vidéo sur Répondre : la révélation est dans 5 h 30 (le compte à rebours arrondit à la minute du dessus).
  for (const [nom, deja] of [['4b-attente', []], ['4c-attente-deja-joue', [{ cercle: FAMILLE.nom, visages: [MARIE, HUGO] }]]] as const) {
    const attente = base({ type: 'en_attendant', phraseDuJour: PHRASE_DE_TOI, compteARebours: 'revelation', dejaJoue: [...deja] }, { deviner: 'rien', repondre: 'fait', cercles: [] });
    await scene({ aujourdhui: attente, horloge: '2026-12-16T11:30:15.000Z' }, 'clair', async (page) => {
      await attendreEcran(page, 'en_attendant');
      await garder(page, nom);
    });
  }
  process.stdout.write(`phrase du jour de Toi : ${PHRASE_DE_TOI}\n`);
  await scene({ aujourdhui: deviner(null) }, 'clair', async (page) => {
    await attendreEcran(page, 'deviner');
    await page.waitForSelector('.guess');
    await garder(page, '5-deviner');
  });
  await scene({ aujourdhui: deviner(HUGO.id) }, 'clair', async (page) => {
    await attendreEcran(page, 'deviner');
    await page.waitForSelector('.guess');
    await garder(page, '6-deviner-hugo');
  });
  for (const avecAvis of [false, true]) {
    await scene({ etat: { ...ETAT, revelationAOuvrir: true }, aujourdhui: APRES, revelation: revelation(avecAvis) }, 'clair', async (page) => {
      await attendreEcran(page, 'revelation_attribution');
      if (!avecAvis) await garder(page, '7-revelation-fermee');
      await page.locator('.rond-recto').click();
      await page.waitForSelector('.rond.retourne');
      await page.waitForTimeout(900);
      if (!avecAvis) await garder(page, '8-revelation-ouverte');
      await page.getByRole('button', { name: 'Suivant', exact: true }).click();
      await attendreEcran(page, 'revelation_vote');
      await garder(page, avecAvis ? '9-vote-avec-avis' : '9-vote');
    });
  }
  writeFileSync(join(sortie, 'ecrans.json'), JSON.stringify(gardes, null, 1));
} finally {
  await fermerLesNavigateurs();
}
