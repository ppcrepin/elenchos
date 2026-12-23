// @ts-check
// Tous les mots fixes de l'application (CONTRAT.md, 1.6), rangés par famille d'écrans dans textes/ (étape 2, travail
// 2-0) : chaque famille a un seul travail pour gardien, pour que deux travaux n'écrivent jamais le même fichier.
//
//   commun.js      2-0   positions, boutons, onglets, tensions, titres, réseau, erreurs, mise à jour, appareil
//   accueil.js     2-0   N1 dans l'application, l'écran provisoire d'un compte
//   entree.js      2-2   le lien, la carte, le défi (1.2 à 1.7, N5, N12, N13, N15, N16, 5.14)
//   compte.js      2-3   le compte, la connexion, Rejoindre (1.8, 1.9, N7, N15)
//   cercles.js     2-4   les cercles, l'invitation, le miroir (5.1, 5.6, 4.2, 1.14, 1.15, 5.13, 1.11)
//   deviner.js     2-5   Deviner, le repère de la journée (2.1, 2.2, 5.8)
//   repondre.js    2-6   Répondre, l'attente de 18h, le bloc N10 (1.12, 1.13, 2.3 à 2.5, 5.10, 5.12)
//   revelation.js  2-7   la révélation, les titres, la fiche (2.7a à 2.7f, 3.2, 3.3a à 3.3e, 5.4)
//   reglages.js    2-9   Réglages, N6, N14, les réglages nouveaux
//   pages.js       2-10  les pages web du serveur (N1 et N2 en page web, l'invitation sans l'application), et le
//                        texte de N6, le même dans l'application et à /confidentialite (CONTRAT.md, 1.6)
//   moi.js         Moi   le portrait (4.1, 5.11) : créée le 23 décembre 2026 avec « Moi, réduit » ; l'écran d'un
//                        proche et les titres passés la rejoindront à l'étape 3
//   web.js         porte web  les mots de la porte web (D-094), et d'elle seule : chacun remplace un mot d'une autre
//                        famille dans un navigateur ; ceux de l'application iPhone ne changent pas
//
// Un mot qui manque vaut exactement « A_ECRIRE » : la fabrication pour TestFlight refuse de partir tant qu'il en
// reste ; celle du simulateur l'accepte, pour qu'on voie les écrans avant les mots. Une exception, par nécessité : les
// mots de la vue de secours sont dans index.html, puisqu'elle s'affiche quand ce script n'a pas pu démarrer.

import { ACCUEIL } from './textes/accueil.js';
import { CERCLES } from './textes/cercles.js';
import { COMMUN } from './textes/commun.js';
import { COMPTE } from './textes/compte.js';
import { DEVINER } from './textes/deviner.js';
import { ENTREE } from './textes/entree.js';
import { MOI } from './textes/moi.js';
import { PAGES } from './textes/pages.js';
import { REGLAGES } from './textes/reglages.js';
import { REPONDRE } from './textes/repondre.js';
import { REVELATION } from './textes/revelation.js';
import { WEB } from './textes/web.js';

export const TEXTES = Object.freeze({
  commun: COMMUN,
  accueil: ACCUEIL,
  entree: ENTREE,
  compte: COMPTE,
  cercles: CERCLES,
  deviner: DEVINER,
  repondre: REPONDRE,
  revelation: REVELATION,
  reglages: REGLAGES,
  moi: MOI,
  pages: PAGES,
  web: WEB,
});
