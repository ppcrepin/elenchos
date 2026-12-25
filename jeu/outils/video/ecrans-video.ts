// Les écrans de la vidéo de découverte (22 décembre 2026 ; découpage d'UX, docs/etape-6/rapports/video-decoupage-2.md).
// Ils sont pris dans Chromium, sur la page embarquée de l'application, avec le harnais des tests et un répondeur à la
// place du serveur, comme les captures de l'App Store (outils/captures-app-store.ts) : aucune base.
// Depuis le 23 décembre 2026 (D-098 point 3), le texte montré est un vrai texte : l'encadrement des loyers, d'après la
// fiche arrêtée par Contenu (docs/etape-6/video-loyers-fiche.md), recopiée ici mot pour mot. Ce texte est exclu du lot
// du jeu tant que la vidéo circule ; rien ne vient du lot (textes/a-ne-pas-ouvrir/, jamais lu ici). Les proches et leurs
// réponses sont inventés (Marie, Hugo, Inès). Aucun député n'est nommé : ni la fiche ici, ni aucun écran gardé.
//
// Pour chaque moment du scénario, l'outil garde le HTML de l'écran (#application), tel que l'application l'a construit,
// et une image de contrôle : la vidéo pose ce HTML dans son téléphone dessiné, avec la feuille de style du jeu, et le
// Vérificateur compare les deux. La phrase du jour, la ligne du vote et la ligne de l'avis du cercle sont calculées par
// les règles du jeu (phraseDuJour, voteAffiche, avisDuCercle), jamais recopiées à la main. L'outil écrit aussi, sous la
// clé « video » d'ecrans.json, ce que la vidéo dessine hors du téléphone à partir du texte : les deux mentions de
// Juridique (rapports/video-clivant-juridique.md, partie 4), la tension du premier curseur du portrait et, depuis le
// 24 décembre 2026 (D-130), la barre de l'avis du cercle.
//
// Usage, lancé dans jeu/ : node outils/video/ecrans-video.ts <dossier de sortie> [--cercle-penche]
// --cercle-penche (D-133 point 3, 24 décembre 2026) : le cercle inventé penche du côté favorable, la carte 3 passe de
// « Très défavorable » à « Favorable ». C'est le cas de la vidéo avec la barre, deuxième version ; sans ce paramètre,
// le cercle partagé des vidéos d'avant.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import type { Aujourdhui, CarteADeviner, EtapeRevelation, Etat, Revelation, VoteDuTexte, Visage } from '../../src/contrat.ts';
import { phraseDuJour } from '../../src/regles/phrases.ts';
import { avisDuCercle } from '../../src/regles/revelation.ts';
import { MOTS_TENSIONS, sansArticle } from '../../src/regles/tensions.ts';
import type { CodeTension, Niveau, Pole, PoleRaison, TexteMoteur } from '../../src/regles/types.ts';
import { dateLongue, typographier, voteAffiche } from '../../src/serveur/phrases.ts';
import { attendreEcran, enveloppe, erreur, fermerLesNavigateurs, ouvrirPage, verifierEcran, type Demande } from '../../tests/navigateur/harnais.ts';

const sortie = resolve(process.argv.slice(2).find((a) => !a.startsWith('--')) ?? 'ecrans-video');
const PENCHE = process.argv.includes('--cercle-penche');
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

// La fiche arrêtée des loyers (docs/etape-6/video-loyers-fiche.md), en typographie simple : `typographier` donne les
// apostrophes courbes et les espaces insécables, comme le serveur. Les raisons sont dans l'ordre d'affichage ; la
// première est celle de « Toi », la deuxième celle d'Inès, la troisième celle de la carte 2 ; celle de la carte 3 reste
// cachée (ce serait la quatrième : sur la carte 2, elle prend trois lignes et la carte 3 passe sous « Valider »).
const FICHE: {
  readonly titre: string;
  readonly lignes: readonly [string, string, string];
  readonly tension: CodeTension;
  readonly sens: Pole;
  readonly raisons: readonly { readonly texte: string; readonly cote: 'pour' | 'contre'; readonly pole: PoleRaison }[];
  readonly vote: VoteDuTexte;
  readonly scrutin: number;
  readonly cercle: { readonly toi: Niveau; readonly ines: Niveau; readonly carte2: Niveau; readonly carte3: Niveau; readonly autres: readonly Niveau[] };
} = {
  titre: "Prolonger de deux ans l'encadrement des loyers",
  lignes: [
    "À Paris, Lyon ou Lille, le loyer d'un nouveau bail resterait plafonné jusqu'en 2028.",
    'Les villes concernées resteraient les mêmes ; chacune pourrait demander à en sortir.',
    'Partout en France, les loyers seraient à déclarer aux impôts dès 2027, au lieu de 2029.',
  ],
  // L'État ou le privé ; « favorable » sert l'État.
  tension: 'EP', sens: 0,
  raisons: [
    { texte: 'Tant que les loyers restent élevés, la loi doit les contrôler.', cote: 'pour', pole: 0 },
    { texte: "Mieux vaut deux ans de plus qu'un arrêt sec, sans transition.", cote: 'pour', pole: 'aucun' },
    { texte: 'Le propriétaire est un épargnant, et sans rendement il vend.', cote: 'contre', pole: 1 },
    { texte: 'Il manque des logements : il faut en construire, pas plafonner les loyers.', cote: 'contre', pole: 'aucun' },
  ],
  // Le vote sur l'ensemble, en deuxième lecture, adopté sans modification : le vote définitif du Parlement.
  vote: { objet: 'texte', issue: 'adopte', etape: 'definitif', date: '2026-11-19', suite: null, rejetDeProcedure: false },
  scrutin: 10062,
  // Les réponses inventées du cercle (Toi, Inès, puis les deux autres cartes de Deviner). Dans les deux cas, au moins
  // un proche a l'autre avis : la carte 2, « Défavorable » (Juridique, condition 5).
  // - Sans paramètre, la carte 3 est « Très défavorable » : le cercle est partagé.
  // - Avec --cercle-penche, elle est « Favorable » : le cercle penche du côté favorable, et l'avis du cercle tombe sur
  //   « Favorable » (D-133 point 3, qui s'écarte là du conseil de Juridique de montrer un cercle partagé).
  // - Avec --cercle-penche, le cercle compte aussi quatre proches qui ne sont pas sur les cartes (une manche a trois
  //   cartes au plus, un cercle jusqu'à dix) : Très défavorable, Neutre, Favorable et Très favorable. La barre a ainsi
  //   ses cinq nuances, penche nettement (TD 1, D 1, N 1, F 3, TF 2) et tombe sur « Favorable », le trait au cœur du
  //   morceau Favorable (demande du porteur du 24 décembre : « un truc asymétrique », « les 5 couleurs »).
  cercle: { toi: 4, ines: 5, carte2: 2, carte3: PENCHE ? 4 : 1, autres: PENCHE ? [1, 3, 4, 5] : [] },
};

const TEXTE = {
  id: 'video-loyers', titre: typographier(FICHE.titre),
  lignes: FICHE.lignes.map((l) => typographier(l)) as unknown as readonly [string, string, string],
  raisons: FICHE.raisons.map((r, i) => ({ rang: (i + 1) as 1 | 2 | 3 | 4, texte: typographier(r.texte) })),
};
const R = TEXTE.raisons;
const MOTEUR: TexteMoteur = {
  id: TEXTE.id, tension: FICHE.tension, sens: FICHE.sens,
  raisons: FICHE.raisons.map((r, i) => ({ rang: (i + 1) as 1 | 2 | 3 | 4, cote: r.cote, pole: r.pole })),
};

// La réponse de « Toi » : Favorable, pour la première raison. Sa phrase du jour est celle que le serveur calculerait
// (règle 18), à partir de la tension, du sens et des pôles de la fiche, jamais recopiée à la main.
const RAISON_DE_TOI = R[0]!;
const DU_JOUR = phraseDuJour(MOTEUR, { niveau: FICHE.cercle.toi, raison: RAISON_DE_TOI.rang });
const PHRASE_DE_TOI = typographier(DU_JOUR.phrase);
// La raison d'Inès : la deuxième, pour que la carte à deviner ne porte jamais celle de « Toi ».
const RAISON_D_INES = R[1]!;
// La ligne du vote (E4) et l'avis du cercle (règle 10), calculés par les règles du jeu sur les réponses du cercle.
const VOTE = voteAffiche(FICHE.vote);
// Les noms des cinq positions et les mots de la barre, ceux de l'application (chargés comme le fait le serveur,
// src/serveur/pages.ts).
const { COMMUN } = (await import(pathToFileURL(resolve(import.meta.dirname, '../../public/textes/commun.js')).href)) as { COMMUN: { positions: readonly string[] } };
const POSITIONS = COMMUN.positions;
const { REVELATION } = (await import(pathToFileURL(resolve(import.meta.dirname, '../../public/textes/revelation.js')).href)) as { REVELATION: { avis: { leMilieuDuCercle: string } } };
// Le cercle entier, et l'issue du vote : la phrase au-dessus de la barre en dépend (« aussi » du côté du vote, « lui »
// de l'autre ; D-130 point 3, D-134 point 5).
const AVIS = avisDuCercle([FICHE.cercle.toi, FICHE.cercle.ines, FICHE.cercle.carte2, FICHE.cercle.carte3, ...FICHE.cercle.autres], FICHE.vote.issue);
if (AVIS === null) throw new Error('avis du cercle absent : moins de trois réponses');

// Ce que la vidéo dessine hors du téléphone, à partir du texte (clé « video » d'ecrans.json).
// - Les mentions de Juridique (rapports/video-clivant-juridique.md, partie 4 ; rapports/video-loyers-juridique.md,
//   point 5), adaptées par l'équipe (D-102 ; rapports/video-loyers-coherence.md, corrections 2 et 8). La source du
//   vote, en deux lignes, sur les plans du texte ; elle dit l'issue, la vidéo n'ayant plus de plan du vote. « Proches et
//   réponses inventés. », depuis la réponse de « Toi » jusqu'à la fin de la barre de l'avis du cercle, avec laquelle elle
//   sort ; elle ne sort jamais avant la barre (D-103 point 3, D-132).
// - Le premier curseur du portrait : la tension du texte, dans l'ordre de ses deux valeurs (E2), et le pôle vers lequel
//   la réponse de « Toi » le fait pencher.
// - La barre de l'avis du cercle (plan 10 de la version « cercle » ; D-128 point 1, D-130 points 1 et 4) : les comptes,
//   le milieu et le mot sous le trait, calculés par avisDuCercle sur les réponses du cercle. Le mot est toujours un seul
//   niveau, jamais « entre … et … » : entre deux réponses, celui du tableau de D-134 (`motDuMilieu`) ; l'écran du jeu
//   écrit le même (public/ecrans/revelation.js, `motSousLeTrait`). Son nom et « le milieu du cercle » sont ceux du jeu
//   (public/textes/commun.js, public/textes/revelation.js).
const majuscule = (s: string): string => s.charAt(0).toUpperCase() + s.slice(1);
// L'issue dite par la mention : seulement pour un texte adopté au vote définitif (le seul cas de la vidéo).
if (FICHE.vote.issue !== 'adopte' || FICHE.vote.etape !== 'definitif') throw new Error('la mention de la vidéo suppose un texte adopté définitivement');
const ISSUE = 'Adopté définitivement';
const VIDEO = {
  mentions: {
    scrutin: [
      typographier(`${ISSUE} le ${dateLongue(FICHE.vote.date)} · Scrutin n°\u00A0${FICHE.scrutin}`),
      typographier('Source : Assemblée nationale'),
    ],
    proches: typographier('Proches et réponses inventés.'),
  },
  portrait: {
    mots: [majuscule(sansArticle(MOTS_TENSIONS[FICHE.tension].pole0)), majuscule(sansArticle(MOTS_TENSIONS[FICHE.tension].pole1))],
    pole: DU_JOUR.classement.pole,
  },
  cercle: {
    comptes: AVIS.comptes,
    milieu: AVIS.milieu,
    auDessus: typographier(REVELATION.avis.leMilieuDuCercle),
    nom: typographier(POSITIONS[AVIS.mot - 1]!),
  },
};
if (VIDEO.portrait.pole === null) throw new Error('la réponse de « Toi » ne penche pas : le portrait de la vidéo suppose un pôle');

const base = (etape: Aujourdhui['etape'], repere: Aujourdhui['repere']): Aujourdhui => ({
  jour: 'jeudi', repere, bandeau: null, arrivee: null, revoirRevelation: null, etape,
});

const REPONDRE = base({ type: 'repondre', rienADeviner: null, texte: TEXTE }, { deviner: 'rien', repondre: 'en_cours', cercles: [] });

// Le lendemain : les trois réponses des proches, sans nom, dans un ordre tiré au sort (la sienne n'y est jamais).
const cartes = (pose: string | null): CarteADeviner[] => [
  { id: 'k1', position: FICHE.cercle.ines, raison: RAISON_D_INES, pose, pourquoi: null, passee: false },
  { id: 'k2', position: FICHE.cercle.carte2, raison: R[2]!, pose: null, pourquoi: null, passee: false },
  { id: 'k3', position: FICHE.cercle.carte3, raison: 'cachee', pose: null, pourquoi: null, passee: false },
];
const deviner = (pose: string | null) => base(
  { type: 'deviner', ouverte: true, cercle: FAMILLE, rang: 1, total: 1, texteHier: { id: TEXTE.id, titre: TEXTE.titre, lignes: TEXTE.lignes }, cartes: cartes(pose), proposes: [MARIE, HUGO, INES], raisonsHier: [...R] },
  { deviner: 'en_cours', repondre: 'a_venir', cercles: [] },
);

// 18h : la première carte. Pari sur Hugo ; c'était Inès.
const ETAPES = (avecAvis: boolean): EtapeRevelation[] => [
  {
    id: 'a-1', type: 'attribution', cercle: FAMILLE, rang: 1, total: 3, points: null,
    carte: { position: FICHE.cercle.ines, raison: RAISON_D_INES, pari: { visage: HUGO, pourquoi: null }, auteur: INES, verdict: 'faux', saRaison: null },
  },
  {
    id: 'v', type: 'vote', vote: VOTE,
    avis: avecAvis ? [{ cercle: FAMILLE, avis: { ligne: typographier(AVIS.phrase), comptes: AVIS.comptes, milieu: AVIS.milieu } }] : [],
  },
];
const revelation = (avecAvis: boolean): Revelation => ({ texte: { id: TEXTE.id, titre: TEXTE.titre }, etapes: ETAPES(avecAvis), reprise: null, jour: '2026-12-15' });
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
    // Répondre en trois écrans depuis le 24 décembre 2026 (D-114, point 1) : le texte, puis l'avis. Le montage de la
    // vidéo (scenario.js) suppose encore deux écrans : à reprendre par qui la refait.
    await page.getByRole('button', { name: 'Donner mon avis' }).click();
    await attendreEcran(page, 'avis');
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
  process.stdout.write(`phrase du jour de Toi : ${PHRASE_DE_TOI}\nvote : ${VOTE.titre} ${VOTE.ligne}\navis du cercle : ${AVIS.phrase} (comptes ${JSON.stringify(AVIS.comptes)}, milieu ${JSON.stringify(AVIS.milieu)})\nmentions : ${VIDEO.mentions.scrutin} | ${VIDEO.mentions.proches}\nportrait : ${VIDEO.portrait.mots.join(' · ')}, vers le pôle ${VIDEO.portrait.pole}\nbarre du cercle : ${VIDEO.cercle.auDessus} | ${VIDEO.cercle.nom}\n`);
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
  writeFileSync(join(sortie, 'ecrans.json'), JSON.stringify({ ...gardes, video: VIDEO }, null, 1));
} finally {
  await fermerLesNavigateurs();
}
