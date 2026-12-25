// L'essai de l'alerte au porteur d'un jour sans ménage (D-126 point 8 ; src/serveur/alerte.ts ; plan de Back-end,
// docs/etape-6/rapports/alerte-porteur-menage-backend.md, partie 2). Un geste, chez l'hébergeur, là où sont la base et
// les réglages du serveur, dont ALERTE_PORTEUR :
//
//   node outils/alerte-porteur.ts --essai
//
// Il envoie le texte de l'alerte aux appareils du compte que désigne ALERTE_PORTEUR, par le même chemin que l'alerte :
// le même compte, les mêmes appareils, hors des filtres du message de 18h, 8 heures de vie. Il ne pose pas la marque du
// jour : une vraie alerte peut encore partir le même jour. Il n'affiche que « Essai envoyé à N appareil(s). », ou la
// raison de l'échec ; jamais un pseudo, un numéro ni une date. Sans cet essai, le porteur découvrirait un réglage faux
// le jour d'une vraie panne. À refaire après un « Tout effacer » de son compte, et après une restauration (Juridique,
// docs/etape-6/rapports/alerte-porteur-menage-juridique.md, partie 4) : le guide le dira (à écrire ; D-126,
// « À aligner »).
//
// **Il ne se lance qu'après 18h30, heure de Paris, et avant minuit** (D-126 point 8 d, suggestion de Juridique retenue
// par délégation ; **à confirmer par UX et Back-end**). Après 17h30, aucune vraie alerte ne part : un message envoyé
// après 18h30 ne peut être que l'essai, ce qui réduit le seul cas ambigu du « sauf si c'est ton essai ». Avant 18h30,
// il refuse sans rien envoyer, et le dit. Limite : un téléphone éteint peut livrer tard une vraie alerte partie dans la
// journée.
//
// Il n'écrit rien au journal du serveur. Une erreur imprévue n'affiche pas son message, qui pourrait contenir une
// donnée. Une erreur à la fermeture des connexions, l'essai fini, ne change pas sa phrase (`essaiPuisFermeture`).

import { fileURLToPath } from 'node:url';
import type pg from 'pg';
import { creerPoolModule } from '../src/base/connexion.ts';
import { creerAlerte, REGLAGE_ALERTE, type IssueEssai } from '../src/serveur/alerte.ts';
import { creerEnvoyeurApns, type EnvoyeurApns } from '../src/serveur/apns.ts';
import { lireConfig, type Config } from '../src/serveur/config.ts';
import { horlogeSysteme, partiesParis } from '../src/serveur/horloge.ts';
import { creerEnvoyeurWeb, type EnvoyeurWeb } from '../src/serveur/message-web.ts';

/** Ce que l'outil affiche. Aucun ne porte de pseudo, de numéro ni de date. */
export const PHRASES_ESSAI = {
  envoye: 'Essai envoyé à {n} appareil.',
  envoyes: 'Essai envoyé à {n} appareils.',
  reglage: `Essai impossible : le réglage ${REGLAGE_ALERTE} manque, ou ne se lit pas. Rien n’a été envoyé.`,
  compte: `Essai impossible : aucun compte, ou plus d’un, n’a été créé à l’instant que donne ${REGLAGE_ALERTE}. Rien n’a été envoyé.`,
  envoi: 'Essai impossible : ce serveur n’a pas les réglages pour envoyer un message. Rien n’a été envoyé.',
  horsLigne: `Essai impossible : l’outil n’a pas reconnu Scalingo. Le réglage ${REGLAGE_ALERTE} est bon. Rien n’a été envoyé. Écrivez à l’équipe : « Scalingo pas reconnu. »`,
  appareil: 'Essai impossible : ce compte n’a aucun appareil qui reçoit les messages du jeu. Rien n’a été envoyé.',
  refus: 'Essai manqué : ni le service d’Apple ni celui de Chrome n’a accepté l’envoi, pour aucun appareil.',
  heure: 'L’essai se lance après 18h30, heure de Paris, et avant minuit. Rien n’a été envoyé.',
  panne: 'L’outil n’a pas pu faire ce geste. Rien n’a été envoyé.',
} as const;

/** Les marques que seul Scalingo pose dans ses conteneurs, et que personne ne recopie sur sa machine : l'outil n'envoie
 *  rien sans l'une d'elles. Ce n'est pas `MARQUEURS_PROTEGES` (garde-horaires.ts), qui sert à refuser les réglages
 *  dangereux : `SCALINGO_POSTGRESQL_URL` (que l'outil lit lui-même pour trouver la base, et qu'on recopie pour un tunnel
 *  ou une copie restaurée), `SOURCE_VERSION`, `CI` et `GITHUB_ACTIONS` n'y sont pas (revue de la seconde partie de
 *  l'intégration 3, constat 1). Leur seule présence compte, quelle que soit leur valeur. */
export const MARQUES_DE_SCALINGO = ['CONTAINER', 'APP', 'STACK'] as const;

/** Vrai si l'une des marques de Scalingo est là. */
export function chezScalingo(env: NodeJS.ProcessEnv): boolean {
  return MARQUES_DE_SCALINGO.some((nom) => env[nom] !== undefined && env[nom] !== '');
}

/** Vrai de 18h30 à minuit, heure de Paris. */
export function heureDeLEssai(maintenant: Date): boolean {
  const p = partiesParis(maintenant);
  return p.heure * 60 + p.minute >= 18 * 60 + 30;
}

/** La phrase d'une issue de l'essai. */
export function phraseDeLEssai(issue: IssueEssai): string {
  if ('envoye' in issue) return (issue.envoye === 1 ? PHRASES_ESSAI.envoye : PHRASES_ESSAI.envoyes).replace('{n}', String(issue.envoye));
  return PHRASES_ESSAI[issue.echec];
}

export type DependancesEssai = {
  config: Config;
  /** Les variables du processus, où l'outil cherche les marques de Scalingo (`MARQUES_DE_SCALINGO`). */
  env: NodeJS.ProcessEnv;
  maintenant: Date;
  /** Les deux connexions de l'outil ; elles restent ouvertes (l'appelant les ferme). */
  pools: { envoi: pg.Pool; menage: pg.Pool };
  /** Pour les tests : les envoyeurs à utiliser. Absents : ceux que les réglages permettent, comme principal.ts. */
  envoyeur?: EnvoyeurApns | null;
  web?: { envoyeur: EnvoyeurWeb; adressePublique: string } | null;
};

/** L'essai : la phrase à afficher, et vrai s'il est parti. Avant 18h30, rien n'est lu ni envoyé. */
export async function lancerLEssai(d: DependancesEssai): Promise<{ parti: boolean; phrase: string }> {
  if (!heureDeLEssai(d.maintenant)) return { parti: false, phrase: PHRASES_ESSAI.heure };
  // Rien ne part sans une marque de Scalingo (`MARQUES_DE_SCALINGO` : `CONTAINER`, celle du serveur, ou `APP`, ou
  // `STACK`, car le code ne prouve pas que `CONTAINER` existe dans le conteneur à part où l'outil se lance ; revue de
  // la première partie de l'intégration 3), ni sans les clés. Les autres marques de `protege` ne suffisent pas : sur
  // une machine qui les porte, rien ne part. Le serveur, lui, garde sa condition (principal.ts).
  const chezLHebergeur = chezScalingo(d.env);
  const apns = d.envoyeur === undefined ? d.config.apns : null;
  const vapid = d.web === undefined && d.config.voieWeb ? d.config.vapid : null;
  const envoyeur = d.envoyeur !== undefined ? d.envoyeur
    : apns && chezLHebergeur ? creerEnvoyeurApns({ ...apns, horloge: horlogeSysteme }) : null;
  const web = d.web !== undefined ? d.web
    : vapid && chezLHebergeur
      ? { envoyeur: creerEnvoyeurWeb({ vapid, adressePublique: d.config.adressePublique, horloge: horlogeSysteme }),
          adressePublique: d.config.adressePublique }
      : null;
  try {
    const issue = await creerAlerte({ pools: d.pools, creeLe: d.config.alertePorteur, envoyeur, web, journal: { ecrire() {} } }).essai();
    // Les clés sont là, mais l'outil ne reconnaît pas Scalingo : sa phrase à lui, plutôt que « pas les réglages ». Elle
    // dit « Le réglage ALERTE_PORTEUR est bon » : elle ne vient qu'après la vérification du réglage et du compte
    // (`essai`, alerte.ts : le compte, puis l'envoyeur), comme les autres échecs.
    if ('echec' in issue && issue.echec === 'envoi' && !chezLHebergeur && (apns !== null || vapid !== null)) {
      return { parti: false, phrase: PHRASES_ESSAI.horsLigne };
    }
    return { parti: 'envoye' in issue, phrase: phraseDeLEssai(issue) };
  } finally {
    envoyeur?.fermer();
  }
}

/** L'essai, puis la fermeture des connexions, toujours. Une erreur de l'essai remonte : l'outil dit alors « panne ».
 *  Une erreur à la fermeture, l'essai fini, ne change rien à ce qui est parti : son issue est rendue, et l'outil
 *  n'affiche pas « Rien n'a été envoyé » après « Essai envoyé » (Cohérence, rapport sur les textes du LISEZMOI et de
 *  l'alerte, correction 12). */
export async function essaiPuisFermeture<T>(essai: () => Promise<T>, fermer: () => Promise<unknown>): Promise<T> {
  try {
    return await essai();
  } finally {
    try {
      await fermer();
    } catch {
      // Sans effet sur ce qui est parti, ni sur la phrase.
    }
  }
}

async function principal(): Promise<number> {
  const config = lireConfig(process.env);
  if (process.argv[2] !== '--essai' || process.argv.length > 3) {
    process.stderr.write('Usage : node outils/alerte-porteur.ts --essai\n');
    return 1;
  }
  if (config.urlBase === null) {
    process.stderr.write('Il manque la base : lancez l’outil là où tourne le serveur.\n');
    return 1;
  }
  const envoi = creerPoolModule(config.urlBase, 'envoi', config.modeRoles, { max: 1 });
  const menage = creerPoolModule(config.urlBase, 'menage', config.modeRoles, { max: 1 });
  const r = await essaiPuisFermeture(
    () => lancerLEssai({ config, env: process.env, maintenant: horlogeSysteme.maintenant(), pools: { envoi, menage } }),
    () => Promise.all([envoi.end(), menage.end()]),
  );
  (r.parti ? process.stdout : process.stderr).write(`${r.phrase}\n`);
  return r.parti ? 0 : 1;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  principal().then((code) => { process.exitCode = code; }, () => {
    process.stderr.write(`${PHRASES_ESSAI.panne}\n`);
    process.exitCode = 1;
  });
}
