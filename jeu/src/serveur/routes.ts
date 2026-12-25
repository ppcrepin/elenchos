// L'assemblage des routes (étape 2, travail 2-0). Ce fichier ne contient aucune route : il crée chaque module de
// `routes/`, branche les parties que les assemblages demandent (`GET /api/etat`, `GET /api/aujourdhui`, `POST /api/vu`),
// puis réunit les tables en une seule, en vérifiant que chaque module ne sert que ses routes (`assembler`).
//
// Qui écrit quoi : routes/index.ts (le registre). Un travail de l'étape 2 remplit son module et ses parties ; ce
// fichier ne change que si une partie nouvelle est demandée par un assemblage, ce qui passe par son gardien (2-0).
// Les routes `/dev/` ne sont montées qu'en local (dev.ts).
//
// Le jeu entier avant la sortie (plan-jeu-entier-avant-sortie.md, partie A, lot 0) : seuls le lot 0 et l'intégration
// écrivent ce fichier ; un lot qui a besoin d'une ligne de plus la donne dans son rapport. Le lot 0 a branché les
// modules `proche` (lot 4) et `quitter` (lot 7), et passé la partie `premierCercle` de `GET /api/etat` de moi.ts à
// quitter.ts. `quitter` reçoit, comme « Tout effacer », l'accroche des départs de Deviner.

import { creerRoutesDev } from './dev.ts';
import { PasEncoreConstruit, type NomRoute, type RouteServie, type TableDesRoutes } from './routeur.ts';
import { creerAujourdhui, type LireAujourdhui } from './routes/aujourdhui.ts';
import { creerCercles } from './routes/cercles.ts';
import type { DependancesRoutes } from './routes/commun.ts';
import { creerCompte } from './routes/compte.ts';
import { creerDeviner } from './routes/deviner.ts';
import { creerEntree } from './routes/entree.ts';
import { creerEtat } from './routes/etat.ts';
import { MODULES_DE_ROUTES, ROUTES_PAR_MODULE, type NomModule } from './routes/index.ts';
import { creerMessage } from './routes/message.ts';
import { creerMoi } from './routes/moi.ts';
import { creerProche } from './routes/proche.ts';
import { creerQuitter } from './routes/quitter.ts';
import { creerReglages } from './routes/reglages.ts';
import { creerRepondre } from './routes/repondre.ts';
import { creerRevelation } from './routes/revelation.ts';
import { creerVu } from './routes/vu.ts';
import { creerWeb } from './routes/web.ts';

export type { DependancesRoutes } from './routes/commun.ts';

/** Une erreur d'assemblage : un module sert une route qui n'est pas la sienne, ou une route l'est deux fois. Le
 *  serveur ne démarre pas (le message ne porte que des noms de routes et de modules, jamais une donnée). */
export class AssemblageFautif extends Error {
  override name = 'Error';
}

/** Réunit les tables des modules. Chaque route servie doit appartenir, d'après le registre, au module qui la sert. */
export function assembler(tables: Readonly<Record<NomModule, object>>): TableDesRoutes {
  const sortie: Record<string, RouteServie<NomRoute>> = {};
  for (const module of MODULES_DE_ROUTES) {
    for (const [route, servie] of Object.entries(tables[module])) {
      const proprietaire = (ROUTES_PAR_MODULE as Record<string, NomModule | undefined>)[route];
      if (proprietaire !== module) throw new AssemblageFautif(`assemblage : ${route} servie par « ${module} », qui n'en est pas l'auteur`);
      if (route in sortie) throw new AssemblageFautif(`assemblage : ${route} servie deux fois`);
      sortie[route] = servie as RouteServie<NomRoute>;
    }
  }
  return sortie as TableDesRoutes;
}

export function creerRoutes(d: DependancesRoutes): {
  table: TableDesRoutes;
  recu(corps: unknown, maintenant: Date): Promise<void>;
  /** La navigation `POST /connexion/google/retour` (2-3, connexion.ts) : l'adresse où mener la feuille du système. */
  retourGoogle(parametres: URLSearchParams, maintenant: Date): Promise<string>;
} {
  // Les gestes de la journée rendent le nouvel Aujourd'hui (2-6 ; 2-5 de même) : l'assemblage, créé plus bas à partir
  // de leurs parties, leur est passé par une référence tardive (ajout de 2-6).
  let lireAujourdhui: LireAujourdhui = () => Promise.reject(new PasEncoreConstruit('Aujourd’hui'));
  const entree = creerEntree(d);
  // Vu annoncé (D-115 point 22) : Le Cercle, l'écran d'un proche et Mes titres lisent ce que le joueur a vu de sa
  // révélation par celle-ci.
  const revelation = creerRevelation(d);
  const cercles = creerCercles(d, { ceQueLeJoueurAVu: revelation.ceQueLeJoueurAVu });
  // Le compte d'un invité, et Rejoindre, font partir l'annonce d'arrivée (2-3, avec l'accroche de 2-4).
  const compte = creerCompte(d, { arrivee: cercles.arrivee });
  const deviner = creerDeviner(d, { aujourdhui: (c, ctx) => lireAujourdhui(c, ctx) });
  const repondre = creerRepondre(d, { aujourdhui: (c, ctx) => lireAujourdhui(c, ctx) });
  const moi = creerMoi(d, { ceQueLeJoueurAVu: revelation.ceQueLeJoueurAVu });
  const proche = creerProche(d, { ceQueLeJoueurAVu: revelation.ceQueLeJoueurAVu });
  // « Tout effacer » et « Quitter » appellent l'accroche des départs de Deviner avant d'effacer les places (2-9, avec
  // 2-5 ; lot 7).
  const reglages = creerReglages(d, { avantDepart: deviner.avantDepart });
  const quitter = creerQuitter(d, { avantDepart: deviner.avantDepart });
  const message = creerMessage(d);
  const web = creerWeb(d);

  const etat = creerEtat(d, {
    parcoursProvisoire: entree.parcoursProvisoire,
    defi: compte.defi,
    annonces: cercles.annonces,
    revelationAOuvrir: revelation.aOuvrir,
    premierCercle: quitter.premierCercle,
    finDuTest: reglages.finDuTest,
  });
  const aujourdhui = creerAujourdhui(d, {
    deviner: deviner.partie,
    repondre: repondre.partie,
    enAttendant: repondre.enAttendant,
    journee: cercles.journee,
    revoir: revelation.revoir,
  });
  lireAujourdhui = aujourdhui.lireAujourdhui;
  const vu = creerVu(d, { ...cercles.vu, ...revelation.vu, ...moi.vu, ...reglages.vu });

  const table = assembler({
    etat: etat.table, entree: entree.table, compte: compte.table, cercles: cercles.table, aujourdhui: aujourdhui.table,
    deviner: deviner.table, repondre: repondre.table, revelation: revelation.table, vu: vu.table, reglages: reglages.table,
    message: message.table, web: web.table, moi: moi.table, proche: proche.table, quitter: quitter.table,
    // Local seulement : dans un environnement protégé, dev.ts ne rend rien (CONTRAT.md, partie 5).
    dev: creerRoutesDev(d).table,
  });
  return { table, recu: message.recu, retourGoogle: compte.retourGoogle };
}
