// Les aides des tests du brouillon de la raison écrite (lot 3). Le lanceur ne lit pas le brouillon
// (src/base/migrations.ts : le seul dossier src/base/migrations, sans ses sous-dossiers) : ces tests le jouent
// explicitement, après les migrations en service, puis donnent aux rôles les droits du brouillon en plus des autres.

import { createHash, randomBytes, randomUUID } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import type pg from 'pg';
import { avecLaRaisonEcrite, type GardeDeLaPhrase } from '../../src/base/brouillons/raison-ecrite.ts';
import { jouerMigrations, lireMigrations, type Migration } from '../../src/base/migrations.ts';
import { appliquerDroits, creerRoles, DROITS } from '../../src/base/roles.ts';
import type { ModeRoles } from '../../src/serveur/config.ts';
import { chiffrerEcrite } from '../../src/serveur/crypto.ts';
import type { PhraseEcrite } from '../../src/serveur/raison-ecrite.ts';
import { baseDeTest, CLE_REPONSES_TEST, commeJoueur, type BaseDeTest, type Joueur } from './aides.ts';

export const FICHIER_DU_BROUILLON = join(import.meta.dirname, '..', '..', 'src', 'base', 'brouillons', '0023-raison-ecrite.sql');

/** Le brouillon, comme le lanceur lirait une migration : numéro 23 (provisoire), nom, texte, empreinte. */
export function brouillonDeLaRaisonEcrite(): Migration {
  const sql = readFileSync(FICHIER_DU_BROUILLON, 'utf8');
  return { numero: 23, nom: '0023-raison-ecrite.sql', sql, empreinte: createHash('sha256').update(sql).digest('hex') };
}

/** Une base d'essai, ses migrations en service, puis le brouillon ; en mode « roles », les droits avec ceux du brouillon. */
export async function baseAvecLeBrouillon(mode: ModeRoles, garde?: GardeDeLaPhrase): Promise<BaseDeTest> {
  const base = await baseDeTest(mode);
  const proprietaire = base.module('proprietaire');
  const migrations = lireMigrations();
  if (migrations.length !== 22) throw new Error('le brouillon suit la migration 0022 : renuméroter avant de fusionner');
  await jouerMigrations(proprietaire, [...migrations, brouillonDeLaRaisonEcrite()]);
  if (mode === 'roles') {
    const client = await proprietaire.connect();
    try {
      await client.query('BEGIN');
      await client.query('SELECT pg_advisory_xact_lock(6202611)');
      await creerRoles(client);
      await appliquerDroits(client, avecLaRaisonEcrite(DROITS, garde));
      await client.query('COMMIT');
    } catch (e) {
      await client.query('ROLLBACK').catch(() => undefined);
      throw e;
    } finally {
      client.release();
    }
  }
  return base;
}

/** Chaque chiffré de phrase envoyé à la base par ces tests : à chercher là où il ne doit pas être (un refus, le
 *  journal de PostgreSQL). */
export const CHIFFRES_ENVOYES: Buffer[] = [];

/** Une phrase reconnaissable (le traceur), chiffrée comme le serveur le fera. */
export function chiffrerLaPhrase(joueur: string, texte: string, phrase: string): Buffer {
  const c = chiffrerEcrite(CLE_REPONSES_TEST, joueur, texte, phrase as PhraseEcrite);
  CHIFFRES_ENVOYES.push(c);
  return c;
}

/** La ligne de la trace, telle que le serveur l'enverra : un numéro tiré au hasard et 69 octets chiffrés (ici, tirés
 *  au hasard aussi : le chiffrement de la trace est celui du lot 7). */
export function uneTrace(): { numero: string; chiffre: Buffer } {
  return { numero: randomUUID(), chiffre: randomBytes(69) };
}

/** Dans une transaction déjà ouverte au nom du joueur : sa réponse au texte du jour (en retard ou non), puis sa raison
 *  écrite par la fonction de la base. N'accepte pas les règles : `accepter` le fait. */
export async function repondreEtEcrire(c: pg.ClientBase, j: Joueur, texte: string, phrase: string,
  o: { enRetard?: boolean; version?: number; trace?: { numero: string; chiffre: Buffer } | null } = {}): Promise<void> {
  await c.query(`INSERT INTO reponse (joueur_id, texte_id, moment, chiffre, consentement_id, en_retard) VALUES ($1, $2, 'jour', $3, $4, $5)`,
    [j.id, texte, randomBytes(31), j.consentement, o.enRetard === true]);
  const t = o.trace === undefined ? uneTrace() : o.trace;
  await c.query('SELECT cloison_ecrire_raison($1, $2::smallint, $3, $4, $5)',
    [texte, o.version ?? 1, chiffrerLaPhrase(j.id, texte, phrase), t?.numero ?? null, t?.chiffre ?? null]);
}

/** L'acceptation des règles d'écriture, sous le module du jeu, datée du jour de `instant`. */
export async function accepter(base: BaseDeTest, j: Joueur, version: number, instant: Date): Promise<void> {
  await commeJoueur(base, j.id, (c) => c.query(
    `INSERT INTO regles_ecrite_acceptee (joueur_id, version, acceptee_le)
     VALUES ($1, $2, ($3::timestamptz AT TIME ZONE 'Europe/Paris')::date) ON CONFLICT DO NOTHING`, [j.id, version, instant]), undefined, instant);
}

/** Une manche du devineur, au jour `jour`, sur le texte `texte`, avec une carte de chaque auteur. Écrite par
 *  l'administrateur : la route Deviner n'est pas l'objet de ces tests. Rend les cartes, auteur → carte. */
export async function uneManche(base: BaseDeTest, cercle: { id: string; membres: Map<string, string> }, devineur: Joueur,
  jour: string, texte: string, auteurs: readonly Joueur[]): Promise<Map<string, string>> {
  const manche = randomUUID();
  await base.admin.query('INSERT INTO manche (id, cercle_id, devineur_membre_id, jour, texte_id) VALUES ($1, $2, $3, $4, $5)',
    [manche, cercle.id, cercle.membres.get(devineur.id), jour, texte]);
  const cartes = new Map<string, string>();
  let ordre = 1;
  for (const a of auteurs) {
    const id = randomUUID();
    await base.admin.query(
      'INSERT INTO carte (id, manche_id, cercle_id, ordre, auteur_membre_id, qui_et_pourquoi) VALUES ($1, $2, $3, $4, $5, false)',
      [id, manche, cercle.id, ordre++, cercle.membres.get(a.id)]);
    cartes.set(a.id, id);
  }
  return cartes;
}

/** Le code d'une erreur de la base, ou le nombre de lignes. */
export function issue(p: Promise<pg.QueryResult>): Promise<number | string> {
  return p.then((r) => r.rowCount ?? 0, (e: { code?: string }) => e.code ?? 'sans code');
}
