// L'outil du lien de créateur (CONTRAT.md, 2.2 ; P-42). Étape 2, travail 2-2. Un geste du porteur, à son pas-à-pas :
// un lien par créateur, à usage unique, valable 7 jours, qu'il colle lui-même dans son message (N17). Le lien n'a ni
// cercle ni invitant : celui qui l'ouvre relève le défi d'un créateur (N16), puis nomme son cercle (5.1).
//
// Ce que fait l'outil, et rien d'autre :
// - il tire un jeton de 32 octets (43 caractères base64url) ;
// - il range, au nom du propriétaire de la base, le seul hachage de ce jeton (P-29), avec la sorte « createur » et son
//   échéance (7 jours) : la règle de la base ne laisse au propriétaire que ce geste-là (migration 0002,
//   `invitation_proprietaire`) ;
// - il affiche le lien, `{ADRESSE_PUBLIQUE}/invitation#lien={jeton}`, une seule fois. Le jeton n'est écrit nulle part
//   ailleurs : perdu, on en fabrique un autre.
// Il ne montre ni réponse, ni pseudo, ni adresse, ni compte (P-42) ; il ne lit rien de la base.
//
// Usage, chez l'hébergeur (là où sont les réglages SECRET_SESSION, ADRESSE_PUBLIQUE et la base) :
//   node outils/lien-createur.ts
// En local, avec les mêmes réglages que le serveur local.

import { randomUUID } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import type pg from 'pg';
import { creerPoolModule } from '../src/base/connexion.ts';
import { lireConfig } from '../src/serveur/config.ts';
import { jetonAuHasard } from '../src/serveur/crypto.ts';
import { DUREE_LIEN_CREATEUR_MS, empreinteDuLien } from '../src/serveur/routes/entree.ts';

/** Un lien de créateur vaut 7 jours (CONTRAT.md, partie 9, point 6) : la même durée que ceux de « Créer mon cercle »
 *  (`POST /api/creer`, entree.ts). */
export { DUREE_LIEN_CREATEUR_MS };

/** Fabrique un lien de créateur. `pool` : le module « proprietaire ». Rend l'adresse complète du lien. */
export async function fabriquerLienDeCreateur(pool: pg.Pool, o: { secret: Buffer; adressePublique: string; maintenant: Date }): Promise<string> {
  const jeton = jetonAuHasard();
  await pool.query(
    "INSERT INTO invitation (id, sorte, empreinte_jeton, expire_le) VALUES ($1, 'createur', $2, $3)",
    [randomUUID(), empreinteDuLien(o.secret, jeton), new Date(o.maintenant.getTime() + DUREE_LIEN_CREATEUR_MS)]);
  return `${o.adressePublique}/invitation#lien=${jeton}`;
}

async function principal(): Promise<void> {
  const config = lireConfig(process.env);
  if (config.urlBase === null || config.secretSession === null) {
    process.stderr.write('Il manque la base ou SECRET_SESSION : lancez l’outil là où tourne le serveur.\n');
    process.exit(1);
  }
  const pool = creerPoolModule(config.urlBase, 'proprietaire', config.modeRoles, { max: 1 });
  try {
    const lien = await fabriquerLienDeCreateur(pool, { secret: config.secretSession, adressePublique: config.adressePublique, maintenant: new Date() });
    process.stdout.write(`Le lien de créateur, valable 7 jours, pour une seule personne :\n${lien}\n`);
  } finally {
    await pool.end();
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  principal().catch(() => {
    process.stderr.write('Le lien n’a pas pu être fabriqué.\n');
    process.exit(1);
  });
}
