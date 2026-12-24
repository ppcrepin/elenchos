// Le registre des routes (étape 2, travail 2-0) : chaque route du contrat a un module, et chaque module un travail de
// l'étape 2 qui en est le seul auteur (docs/etape-6/plan-etape2.md, partie 3 : « Chaque travail possède ses
// fichiers »). Deux travaux n'écrivent donc jamais le même fichier : ils remplissent chacun le leur, et
// l'assemblage (routes.ts) ne change pas.
//
// La compilation tient le registre complet : `ROUTES_PAR_MODULE` doit nommer TOUTES les routes de `Routes`
// (contrat.ts), sans en inventer ; une route ajoutée au contrat sans module fait échouer `tsc`. À l'assemblage, un
// module qui servirait une route qui n'est pas la sienne, ou deux modules qui serviraient la même, arrêtent le
// démarrage (`assembler`, routes.ts ; testé).
//
// Les modules, leur fichier et leur travail :
//   etat        routes/etat.ts         2-0  l'assemblage de `GET /api/etat`, à partir des parties des autres modules
//   entree      routes/entree.ts       2-2  le lien, la carte, le défi ; la partie « parcours » d'un joueur provisoire
//   compte      routes/compte.ts       2-3  le compte, la connexion, Rejoindre ; la partie « défi en cours »
//   cercles     routes/cercles.ts      2-4  les cercles, l'invitation, le miroir ; les annonces, l'arrivée, le bandeau ;
//                                            les titres passés d'un cercle (lot 4)
//   aujourdhui  routes/aujourdhui.ts   2-0  l'assemblage de `GET /api/aujourdhui`, en trois parties
//   deviner     routes/deviner.ts      2-5  Deviner et ses gestes ; la partie « Deviner » d'Aujourd'hui
//   repondre    routes/repondre.ts     2-6  Répondre ; les parties « Répondre » et « En attendant »
//   revelation  routes/revelation.ts   2-7  la révélation, la fiche ; la partie « révélation à ouvrir »
//   vu          routes/vu.ts           2-0  `POST /api/vu`, qui passe chaque objet au module qui l'a
//   reglages    routes/reglages.ts     2-9  Réglages, droits, effacement, déconnexion
//   message     routes/message.ts      2-8  l'abonnement au message de 18h (fait à l'étape 1), et celui d'un navigateur
//                                            (la porte web, 22 décembre 2026) ; `POST /api/recu` à part
//   web         routes/web.ts          2-10 les compteurs des pages web ; les navigations web, hors de cette table
//   moi         routes/moi.ts          6    Moi : le portrait, ses titres, son historique (servi en partie à l'étape 3)
//   proche      routes/proche.ts       4    l'écran d'un proche (4.3)
//   quitter     routes/quitter.ts      7    quitter un cercle (5.7) ; la partie « premier cercle » de l'état
//   dev         ../dev.ts              2-0  les deux routes du développement local, jamais montées en ligne
//
// Le jeu entier avant la sortie (plan-jeu-entier-avant-sortie.md, partie A ; lot 0, le socle, 23 décembre 2026) : 4,
// 6 et 7, dans la colonne des travaux, sont les lots de ce plan. Le lot 0 a ouvert les modules `proche` et `quitter`,
// chacun avec son seul auteur, pour que les lots 4, 6 et 7 n'écrivent jamais le même fichier. Il a passé
// `POST /api/cercle/titres` (les titres passés, 5.5) au module `cercles`, que le lot 4 complète après les deux lignes
// du lot 2, et la partie `premierCercle` de `GET /api/etat` au module `quitter` (routes.ts).

import type { NomRoute, RouteServie } from '../routeur.ts';

export const MODULES_DE_ROUTES = [
  'etat', 'entree', 'compte', 'cercles', 'aujourdhui', 'deviner', 'repondre', 'revelation', 'vu', 'reglages', 'message', 'web',
  'moi', 'proche', 'quitter', 'dev',
] as const;
export type NomModule = (typeof MODULES_DE_ROUTES)[number];

/** Le travail de l'étape 2 (plan-etape2.md, partie 4), ou le lot du jeu entier (plan-jeu-entier-avant-sortie.md,
 *  partie A), qui écrit chaque module. */
export const TRAVAIL_DU_MODULE: Readonly<Record<NomModule, string>> = {
  etat: '2-0', entree: '2-2', compte: '2-3', cercles: '2-4', aujourdhui: '2-0', deviner: '2-5', repondre: '2-6',
  revelation: '2-7', vu: '2-0', reglages: '2-9', message: '2-8', web: '2-10', moi: 'lot 6', proche: 'lot 4', quitter: 'lot 7',
  dev: '2-0',
};

/** Le module de chaque route du contrat. Le type exige toutes les routes de `Routes`, et rien d'autre. */
export const ROUTES_PAR_MODULE = {
  'GET /api/etat': 'etat',
  'POST /api/lien': 'entree', 'POST /api/creer': 'entree', 'GET /api/accord': 'entree', 'POST /api/accord': 'entree', 'GET /api/entree': 'entree',
  'POST /api/entree/repondre': 'entree', 'GET /api/entree/bilan': 'entree',
  'GET /api/compte': 'compte', 'POST /api/compte/pseudo': 'compte', 'POST /api/connexion/debut': 'compte',
  'POST /api/connexion/apple': 'compte', 'POST /api/connexion/echanger': 'compte', 'POST /api/compte/email': 'compte',
  'POST /api/compte/code': 'compte', 'GET /api/rejoindre': 'compte', 'POST /api/rejoindre': 'compte',
  'GET /api/cercles': 'cercles', 'POST /api/cercle': 'cercles', 'POST /api/cercle/voir': 'cercles',
  'POST /api/inviter/voir': 'cercles', 'POST /api/inviter': 'cercles', 'GET /api/miroir': 'cercles',
  'POST /api/miroir/parier': 'cercles', 'POST /api/cercle/titres': 'cercles',
  'POST /api/proche': 'proche',
  'POST /api/cercle/quitter': 'quitter',
  'GET /api/aujourdhui': 'aujourdhui',
  'POST /api/deviner/ouvrir': 'deviner', 'POST /api/deviner/poser': 'deviner', 'POST /api/deviner/pourquoi': 'deviner',
  'POST /api/deviner/passer': 'deviner', 'POST /api/deviner/valider': 'deviner', 'POST /api/geste': 'deviner',
  'POST /api/repondre/ouvrir': 'repondre', 'POST /api/repondre': 'repondre', 'POST /api/duree-raison': 'repondre',
  'GET /api/revelation': 'revelation', 'POST /api/revelation/etape': 'revelation', 'POST /api/fiche': 'revelation',
  'POST /api/vu': 'vu',
  'GET /api/moi': 'moi', 'GET /api/moi/titres': 'moi', 'GET /api/moi/historique': 'moi',
  'GET /api/reglages': 'reglages', 'POST /api/message': 'reglages', 'GET /api/droits': 'reglages',
  'POST /api/tout-effacer': 'reglages', 'POST /api/deconnexion': 'reglages',
  'POST /api/reglages/pseudo': 'reglages', 'POST /api/reglages/mesures': 'reglages', 'GET /api/reglages/donnees': 'reglages',
  'POST /api/abonnement': 'message', 'POST /api/abonnement/web': 'message',
  'POST /api/compteur': 'web',
  'POST /dev/connexion': 'dev', 'POST /dev/horloge': 'dev',
} as const satisfies { readonly [R in NomRoute]: NomModule };

/** Les routes d'un module, d'après le registre (un type) : `RoutesDuModule<'entree'>` vaut `'POST /api/lien' | …`. */
export type RoutesDuModule<M extends NomModule> = { [R in NomRoute]: (typeof ROUTES_PAR_MODULE)[R] extends M ? R : never }[NomRoute];

/** La table d'un module : elle ne peut servir que les routes de ce module. Une route d'un autre module ne compile pas. */
export type TableDuModule<M extends NomModule> = { [R in RoutesDuModule<M>]?: RouteServie<R> };

/** Les lectures (CONTRAT.md, 1.3 et 1.5) : tout `GET`, et les lectures qui ont besoin d'un paramètre, faites par `POST`
 *  (l'ouverture d'un lien, un cercle, ses titres passés, un proche, l'écran Inviter, la fiche d'un texte). Le serveur
 *  les ouvre en lecture seule (transaction.ts) ; un test les rejoue toutes et vérifie que la base n'a pas bougé
 *  (tests/socle/lectures.test.ts). Une lecture ajoutée au contrat s'ajoute ici. */
export const LECTURES_PAR_POST = [
  'POST /api/lien', 'POST /api/cercle/voir', 'POST /api/cercle/titres', 'POST /api/proche', 'POST /api/inviter/voir', 'POST /api/fiche',
] as const satisfies readonly NomRoute[];

export function estUneLecture(route: NomRoute): boolean {
  return route.startsWith('GET ') || (LECTURES_PAR_POST as readonly string[]).includes(route);
}

/** Toutes les routes d'un module, dans l'ordre du registre. */
export function routesDuModule(module: NomModule): NomRoute[] {
  return (Object.keys(ROUTES_PAR_MODULE) as NomRoute[]).filter((r) => (ROUTES_PAR_MODULE[r] as NomModule) === module);
}
