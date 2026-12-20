// La révélation de 18h et les titres du dimanche, la fiche d'un texte (CONTRAT.md, 2.9 ; règles 4, 10 à 12 ; D-011,
// D-024, D-025, D-065 point 4, D-067 ; R4, R5, R6 ; E1, E3, E4, E5). Travail 2-7 : seul auteur de ce fichier pendant
// l'étape 2. Le moteur des règles (src/regles/) fait les calculs (`redistribuer`, `avisDuCercle`, `titresDuDimanche`) ;
// ce module les branche sur la base, et ne réécrit aucune règle.
//
// Routes servies : `GET /api/revelation`, `POST /api/revelation/etape`, `POST /api/fiche`.
// Parties fournies aux assemblages :
// - `aOuvrir`, pour `GET /api/etat` (etat.ts) : une révélation attend, et n'a pas encore été ouverte (E3) ;
// - `revoir`, pour `GET /api/aujourdhui` (aujourdhui.ts) : « Finir la révélation › », « Revoir la révélation › » ;
// - `vu`, pour `POST /api/vu` (vu.ts) : l'objet `revelation`, avec les compteurs « révélation ouverte » et « le soir
//   même » (D-066, point 4 ; ../mesures.ts).
// Et, pour le planificateur : `figerLesTitresEnAttente`, qui fige les titres du dernier dimanche avant le lundi 18h,
// même si personne n'ouvre le jeu (CONTRAT.md, partie 9, point 11).
//
// CE QUI SE RÉVÈLE, ET À QUI. La révélation tombée à 18h le jour d vaut du 18h au 18h suivant (CONTRAT.md, partie 3). Elle
// révèle les manches du jour de jeu d, qui devinaient le texte du jour de jeu d − 1 (« X »), fermé à 18h la veille. Elle
// a des étapes, dans l'ordre de D-011 et de la règle 10, ou n'existe pas (`rien_a_reveler`) :
// 1. les attributions, cercle par cercle, dans l'ordre d'entrée : les cartes de sa manche du jour d, si elle a été
//    ouverte (une manche jamais ouverte n'a pas de ligne en base, donc pas d'étape : R10) ;
// 2. le vote, si le joueur avait des cartes ou avait répondu à X (E1), avec l'avis de chacun de ses cercles qui compte
//    au moins trois réponses (D-025, règle 10, D-065 point 4) ;
// 3. les auteurs, dans le même cas ;
// 4. le dimanche, les titres de la semaine de chacun de ses cercles : Le Devin, Le Mystère, Le Fidèle, puis la surprise
//    de la semaine ; un titre sans titulaire n'a pas d'étape (R6).
// Les badges rares (3.2) et la phrase de la semaine (3.3e) viennent à l'étape 3 (plan-etape2.md, 2-7) : ce module n'en
// sert pas encore, et le contrat les porte déjà.
//
// Lectures tranchées ici (Game design, proposées, à faire relire) :
// - « Un texte se répond, se devine et se révèle entre les mêmes personnes » (CONTRAT.md, partie 3), appliqué à ce que
//   montre la révélation. L'avis d'un cercle se montre à qui y était membre à la fermeture de X, ou y a deviné X (le
//   nouveau venu de D-039, qui joue la manche du jour de son arrivée). Les titres d'un cercle se montrent à qui en était
//   membre à 18h le dimanche. Sans cela, un joueur qui crée son compte le lundi matin tomberait, avant sa première
//   manche, sur les titres d'une semaine qu'il n'a pas jouée ;
// - les verdicts sont ceux que Deviner a écrits au geste (2-5 ; CONTRAT.md, partie 3), jamais rejugés ici : un départ
//   après 18h les a déjà ajustés dans la base (D-067 : un « jumeau » devient « juste ») ;
// - une carte dont le membre désigné est parti après 18h garde son verdict, et son pari vaut `parti` : ni pseudo, ni
//   « un ancien membre », ni « … avait répondu la même chose. » (D-067) ;
// - les points du jour sont comptés sur les cartes encore là ; ceux de la semaine viennent des comptes tenus au geste
//   (`compte_semaine.points`). Si l'auteur d'une carte révélée part après 18h, sa carte part avec lui (règle 4 : « ses
//   réponses partent avec lui »), et le point du jour disparaît de l'écran ; celui de la semaine reste (« scores figés ») ;
// - les titres se figent à la première lecture de la révélation à partir de 18h10, et non 18h : une réponse en retard au
//   texte du dimanche, jusqu'à 18h10, compte pour Le Fidèle (règles 6 et 12). Entre 18h et 18h10, ils sont calculés de
//   la même façon, sans être écrits ; seul Le Fidèle peut encore y gagner un titulaire. Le planificateur les fige au plus
//   tard avant le ménage du lundi (`figerLesTitresEnAttente`). Le tirage des départages est celui du serveur : rejoué,
//   il rend le même titulaire ;
// - « éveillé » le dimanche, à l'étape 2, sans la pause (étape 3) : la ligne de `journee_cercle` si elle existe, sinon
//   trois membres arrivés avant la fermeture du texte du samedi, comme Deviner (2-5). Un cercle qui dormait n'a pas de
//   titres (règle 5), Le Fidèle compris ;
// - Le Fidèle se lit dans les comptes tenus à chaque réponse (`compte_semaine.textes_repondus`, 2-6), qui ne comptent un
//   texte que dans les cercles où le joueur était membre à sa fermeture : sept, c'est les sept textes de la semaine ;
// - l'identifiant d'une étape est fait de ce qui la place (le cercle et le rang de la carte, ou le titre), pour qu'une
//   étape disparue (un départ) se remplace par la suivante (E3, CONTRAT.md 2.9). Il ne dit rien de plus que ce que le
//   joueur sait déjà (ses cercles) ;
// - « Finir la révélation › » tant que la révélation n'a pas été lue jusqu'à 2.7f ; « Revoir la révélation › » ensuite.
//
// La fiche d'un texte (5.4) : un texte du calendrier déjà ouvert, ou un texte d'entrée auquel le joueur a répondu, se
// lit ; avant la révélation, seulement le texte et sa réponse (P-26). Un texte à venir ou de réserve : `pas_encore_revele`.

import type pg from 'pg';
import type {
  AvisCercle, CarteRevelee, CercleCourt, EtapeRevelation, Fiche, IdTexte, RaisonAffichee, RangRaison, ReponseAffichee,
  Revelation, Titre, Verdict, Visage,
} from '../../contrat.ts';
import { ajouterCompteur } from '../../base/totaux.ts';
import { REGLES } from '../../regles/constantes.ts';
import { jourDeJeu as jourDuMoteur, jourSemaine } from '../../regles/heure.ts';
import {
  avisDuCercle, creerTirage, redistribuer, titresDuDimanche, type ComptesAuteur, type ComptesDevineur, type ComptesTexte,
  type Hasard, type Jour, type MembreCercle, type Niveau, type ReponseMoteur,
} from '../../regles/index.ts';
import { dechiffrerPourquoi, dechiffrerReponse, deriverCle } from '../crypto.ts';
import { ajouterJours, dateCourteDe, dimancheDeLaSemaine, fermetureDuJour, jourDeDateISO, jourDeJeu, partiesParis } from './revelation-dates.ts';
import { typeErreur, type Journal } from '../journal.ts';
import { ouverteLeSoirMeme } from '../mesures.ts';
import {
  deputeDeLaFiche, pourCommencer, proposePar, reveleLe, taRaison, typographier, voteAffiche, voteEtAuteursA,
} from '../phrases.ts';
import { champsExacts, rien, type Contexte } from '../routeur.ts';
import {
  jourARepondre, jourDuTexte, lireTexte, raisonDeRang, raisonsAffichees, raisonsDansLOrdre, revelationDuTexte, texteDuJour,
  texteNomme, type TexteGarde,
} from '../textes.ts';
import { aLHeure, avecSession, commeJoueurDesigne, commeLeJoueur, type ContexteAvecSession } from '../transaction.ts';
import type { PartieRevoir } from './aujourdhui.ts';
import type { DependancesRoutes } from './commun.ts';
import type { TableDuModule } from './index.ts';
import type { GestesVu } from './vu.ts';
