// Origine : test-18h/src/garde-horaires.ts (REPRIS, 12 octobre 2026), copié tel quel ; seul le jour de la semaine suit
// désormais la convention du moteur (6 = dimanche ; horloge.ts, 16 octobre 2026).
// La règle des horaires de mise en ligne (D-043, D-054, CLAUDE.md) : aucune installation de 15h à 19h ni le dimanche,
// heure de Paris. Les vérifications automatiques échouent exprès dans ces créneaux : Scalingo refuse alors d'installer
// (fabrication en échec, ou vérification GitHub en échec). La même règle vaut pour les versions de l'application
// proposées aux testeurs (plan-jeu-entier-equipe.md, 2.2) : la fabrication pour TestFlight la tient par sa propre
// règle, plus stricte, écrite dans .github/workflows/app-testflight.yml (dès 14h), et non par ce module.
// La variable IGNORER_HORAIRES=oui lève la garde en local seulement : elle est refusée chez Scalingo et sur GitHub.
// D-075 (21 décembre 2026) suspend la règle jusqu'à la sortie sur l'App Store : `HORAIRES_SUSPENDUS` fait passer
// `verifierHoraires` à toute heure, avec son propre message. Le code de la règle reste entier et testé ; il suffit de
// remettre la constante à false à la sortie pour le rallumer, en même temps que REGLE_DES_HEURES dans
// .github/workflows/app-testflight.yml, dans .github/workflows/app-testflight-manuelle.yml (plan B, signature à la
// main) et dans .github/workflows/test-18h.yml (la vérification que Scalingo attend) : qui remet l'une remet les
// quatre.
// Celle-ci ne se lance plus d'elle-même jusqu'à la sortie : son déclencheur `push` sur mise-en-ligne est retiré, et ses
// cinq tests en échec depuis le 17 octobre 2026 sont à corriger avant de le remettre (son en-tête, « À LA SORTIE »).

import { partiesParis } from './horloge.ts';

export function fenetreInterdite(d: Date): boolean {
  const p = partiesParis(d);
  return p.jourSemaine === 6 || (p.heure >= 15 && p.heure < 19);
}

/** Les variables qui disent qu'on tourne chez Scalingo (fabrication ou conteneur) ou dans une vérification
 *  automatique (GitHub). Leur seule présence suffit, quelle que soit leur valeur. */
export const MARQUEURS_PROTEGES = ['SOURCE_VERSION', 'APP', 'CONTAINER', 'SCALINGO_POSTGRESQL_URL', 'STACK', 'CI', 'GITHUB_ACTIONS'] as const;

/** Vrai si l'on tourne chez Scalingo (fabrication ou conteneur) ou dans une vérification automatique (GitHub). */
export function environnementProtege(env: NodeJS.ProcessEnv): boolean {
  return MARQUEURS_PROTEGES.some((nom) => env[nom] !== undefined && env[nom] !== '');
}

/** D-075 : suspendue jusqu'à la sortie sur l'App Store ; à remettre à false à la sortie. */
export const HORAIRES_SUSPENDUS: boolean = true;

export type VerdictHoraires = { ok: boolean; message: string };

/** Le troisième paramètre ne sert qu'aux tests, qui vérifient la règle elle-même en le forçant à false. */
export function verifierHoraires(d: Date, env: NodeJS.ProcessEnv, suspendus: boolean = HORAIRES_SUSPENDUS): VerdictHoraires {
  if (suspendus) return { ok: true, message: "Horaires : règle suspendue jusqu'à la sortie (D-075)." };
  if (!fenetreInterdite(d)) return { ok: true, message: 'Horaires : installation permise.' };
  const demande = env.IGNORER_HORAIRES === 'oui';
  if (demande && !environnementProtege(env)) {
    return { ok: true, message: 'Horaires : créneau interdit, garde levée en local (IGNORER_HORAIRES=oui).' };
  }
  const refus = demande ? ' IGNORER_HORAIRES est refusé ici (Scalingo ou GitHub).' : '';
  return {
    ok: false,
    message: 'Horaires : aucune installation de 15h à 19h ni le dimanche, heure de Paris (D-043).' + refus,
  };
}
