// Ce que reçoit chaque module de routes (étape 2, travail 2-0) : les connexions à la base, les réglages, le
// vérificateur d'Apple, le journal, et, en local seulement, l'horloge réglable du développement (dev.ts).
// Un module n'ouvre jamais de connexion lui-même, et ne parle à la base que par l'aide des transactions
// (../transaction.ts).

import type pg from 'pg';
import type { EnvoyeurApns } from '../apns.ts';
import type { Config } from '../config.ts';
import type { DependancesConnexion } from '../connexion.ts';
import type { Horloge } from '../horloge.ts';
import type { Journal } from '../journal.ts';
import type { EnvoyeurWeb } from '../message-web.ts';
import { PasEncoreConstruit } from '../routeur.ts';

export type DependancesRoutes = DependancesConnexion & {
  // `menage` : ajouté par 2-9. « Tout effacer » efface le joueur sous le module du ménage (src/base/effacement.ts), le
  // seul qui le peut ; absent (des tests qui n'en ont pas besoin), `POST /api/tout-effacer` ne peut pas aboutir.
  pools: { jeu: pg.Pool; comptes: pg.Pool; envoi: pg.Pool; menage?: pg.Pool };
  // `cleReponses` et `adressePublique` : ajoutés par 2-4 (le miroir ouvre les réponses d'entrée de l'invité ; le lien
  // d'invitation porte l'adresse publique). `responsable` : ajouté par 2-2 (la carte de consentement nomme le
  // responsable, D-061 point 1). `revocation`, `prenom`, `contact` : ajoutés par 2-9 (la révocation chez Apple ; les
  // blancs de « Qui, durée, droits »).
  config: DependancesConnexion['config'] & Pick<Config, 'apns' | 'protege' | 'local' | 'cleReponses' | 'adressePublique' | 'responsable'
    | 'revocation' | 'prenom' | 'contact' | 'vapid'>;
  journal: Journal;
  /** L'envoyeur vers Apple, pour l'annonce d'arrivée (2-4, CONTRAT.md 2.7) ; null ou absent : aucun message ne part
   *  (pas de clé des messages, ou en local, comme pour le message de 18h : principal.ts). */
  envoyeur?: EnvoyeurApns | null;
  /** L'envoyeur vers les navigateurs (la porte web, message-web.ts ; CONTRAT.md, partie 12, C8) ; null ou absent :
   *  rien ne part par le web (réglage VOIE_WEB éteint, pas de clés VAPID, ou en local : principal.ts). */
  envoyeurWeb?: EnvoyeurWeb | null;
  /** L'horloge du serveur quand on peut la régler (développement local, tests) : elle sert `POST /dev/horloge`. Absente,
   *  la route répond `introuvable`. Jamais en ligne : les routes `/dev/` n'y sont pas montées (dev.ts). */
  horlogeReglable?: Horloge & { regler(d: Date): void };
  /** Vrai si le jeu est coupé (coupure.ts, `estCoupe` ; CONTRAT.md, partie 13). Seul le message d'arrivée le lit : il
   *  part après la demande qui l'a fait naître, sans être attendu, et la revoit avant chaque appareil (revue de code de
   *  l'intégration 1, constat 4). Les demandes, elles, sont arrêtées par le serveur, avant toute route. Obligatoire :
   *  facultatif, son oubli dans principal.ts passait le typage et les tests, et le message d'arrivée serait reparti jeu
   *  coupé (revue des corrections de l'intégration 1, constat B). Les tests qui n'en ont pas besoin passent
   *  `() => false`. */
  estCoupe: () => boolean;
  /** Le premier jour des badges rares (badges.ts, en tête, `avantLesBadges` ; Game design, 24 décembre) : le jour de jeu
   *  du premier 18h qui suit le premier démarrage de cette version, relevé par principal.ts au démarrage
   *  (`lireLePremierJourDesBadges`, src/base/installation.ts). Avant lui, aucun Pas de Côté ni Sans-Faute ne se calcule
   *  ni ne s'écrit. null : aucune borne, pour les tests et le serveur local seulement. Obligatoire, comme `estCoupe` :
   *  facultatif, son oubli dans principal.ts passerait le typage et les tests. */
  badgesDepuis: string | null;
};

// --- Les parties pas encore construites --------------------------------------------------------------------------

const A_CONSTRUIRE: unique symbol = Symbol('partie à construire');

/** Une partie d'un assemblage qu'un travail n'a pas encore construite : appelée, elle lève `PasEncoreConstruit` (la
 *  route répond `introuvable`). Un assemblage qui en reçoit une ne monte pas sa route du tout : une route à moitié
 *  construite répond `introuvable` à tous, avec ou sans session, comme à l'étape 1 (CONTRAT.md, partie 6). Le travail
 *  qui construit la partie remplace simplement cet appel par sa fonction. */
export function partieAConstruire<F extends (...a: never[]) => Promise<unknown>>(quoi: string): F {
  const f = async (): Promise<never> => { throw new PasEncoreConstruit(quoi); };
  return Object.assign(f, { [A_CONSTRUIRE]: true }) as unknown as F;
}

/** Vrai si la partie est encore à construire. */
export function estAConstruire(f: unknown): boolean {
  return typeof f === 'function' && (f as unknown as Record<symbol, unknown>)[A_CONSTRUIRE] === true;
}
