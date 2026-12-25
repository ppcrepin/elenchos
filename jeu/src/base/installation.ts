// Préparer la base au démarrage : les migrations, puis, en mode « roles », les rôles et leurs droits.
// Tout se fait sous le propriétaire des tables, avant que le moindre module n'ouvre une connexion.

import type { ModeRoles } from '../serveur/config.ts';
import { jourDeJeu } from '../serveur/horloge.ts';
import type { Journal } from '../serveur/journal.ts';
import { creerPoolModule, type OptionsPool } from './connexion.ts';
import { jouerMigrations, lireMigrations } from './migrations.ts';
import { appliquerDroits, creerRoles } from './roles.ts';

/** Le propriétaire échappe aux règles de cloisonnement (superutilisateur, ou BYPASSRLS) : en mode « repli », où tous
 *  les modules se connectent sous son nom, plus rien ne cloisonnerait. Le serveur refuse alors de démarrer. */
export class RepliSansCloison extends Error {
  override name = 'Error';
  constructor() { super('repli impossible : le propriétaire échappe aux règles de cloisonnement'); }
}

/** La migration qui est venue avec le calcul des badges rares (le lot 3 : la lecture d'avant de la phrase du dimanche).
 *  Nommée sans son numéro, qui n'est écrit que dans le nom de son fichier (D-126 point 5 e). */
const MIGRATION_DES_BADGES = '-lecture-d-avant.sql';

/** La marge avant 18h : un premier démarrage moins de quinze minutes avant 18h compte comme après. L'ancienne version
 *  sert encore le temps que la nouvelle démarre ; mieux vaut un premier jour trop tardif que trop précoce (Game design,
 *  24 décembre). */
const MARGE_AVANT_18H_MS = 15 * 60 * 1000;

/**
 * Le premier jour des badges rares (src/serveur/badges.ts, en tête ; Game design, 24 décembre, décidé par délégation) :
 * le jour de jeu du premier 18h qui suit le premier démarrage de cette version. Relevé par le serveur lui-même, sans
 * constante écrite à la main : c'est l'heure à laquelle la base a joué la migration venue avec le calcul des badges
 * (`migration.jouee_le`), c'est-à-dire le premier démarrage d'une version qui les calcule, puisque le serveur joue ses
 * migrations en démarrant (`installerBase`). Si la mise en ligne glisse, la date glisse avec elle ; un redémarrage ne
 * la change plus. Un démarrage à 10h donne le jour même (la révélation de 18h est la première qui les calcule) ; à 20h,
 * le lendemain ; à 17h50, le lendemain aussi (la marge). Lu au nom du propriétaire, après `installerBase` : aucun
 * module n'a de droit sur la table `migration`.
 *
 * Limite : un retour à l'ancienne version ne laisse aucune trace que celle-ci puisse lire. S'il enjambe un 18h, la
 * remise en ligne garde le premier jour de la première mise en ligne (DECISIONS-TECHNIQUES.md, 1.10).
 */
export async function lireLePremierJourDesBadges(url: string, mode: ModeRoles, options: OptionsPool = {}): Promise<string> {
  const pool = creerPoolModule(url, 'proprietaire', mode, { ...options, max: 1 });
  try {
    const l = (await pool.query<{ jouee: Date }>(
      "SELECT jouee_le AS jouee FROM migration WHERE right(nom, length($1)) = $1", [MIGRATION_DES_BADGES])).rows;
    if (l.length !== 1 || l[0] === undefined) throw new Error('premier jour des badges : la migration des badges manque');
    return jourDeJeu(new Date(l[0].jouee.getTime() + MARGE_AVANT_18H_MS));
  } finally {
    await pool.end();
  }
}

export async function installerBase(url: string, mode: ModeRoles, options: OptionsPool = {}, journal?: Journal): Promise<void> {
  const pool = creerPoolModule(url, 'proprietaire', mode, { ...options, max: 1 });
  try {
    const qui = await pool.query<{ rolsuper: boolean; rolbypassrls: boolean }>(
      'SELECT rolsuper, rolbypassrls FROM pg_roles WHERE rolname = current_user');
    const echappe = qui.rows[0] === undefined || qui.rows[0].rolsuper || qui.rows[0].rolbypassrls;
    if (mode === 'repli' && echappe) throw new RepliSansCloison();
    const n = await jouerMigrations(pool, lireMigrations());
    journal?.ecrire({ evenement: 'migration', detail: 'migrations jouees', nombre: n });
    if (mode === 'repli') {
      journal?.ecrire({ evenement: 'roles', detail: 'repli' });
      return;
    }
    const client = await pool.connect();
    try {
      await client.query('BEGIN');
      await client.query('SELECT pg_advisory_xact_lock(6202611)');
      await creerRoles(client);
      await appliquerDroits(client);
      await client.query('COMMIT');
    } catch (e) {
      await client.query('ROLLBACK').catch(() => undefined);
      throw e;
    } finally {
      client.release();
    }
    journal?.ecrire({ evenement: 'roles', detail: 'roles prets' });
  } finally {
    await pool.end();
  }
}
