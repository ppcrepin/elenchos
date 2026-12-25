// L'outil du lien de relecture, pour la personne d'Apple qui relit le jeu (CONTRAT.md, 2.16 ; DECISIONS-TECHNIQUES
// 1.16 ; docs/etape-6/donnees.md, P-19 a ; P-42). Étape 2, travail 2-10. Trois gestes du porteur, à son pas-à-pas :
//
// 1. `node outils/lien-relecture.ts` : fabrique un lien de relecture, valable 30 jours, et l'affiche une seule fois. Le
//    porteur le colle dans les notes de relecture du formulaire d'Apple. Il sert plusieurs fois (plusieurs relecteurs,
//    plusieurs relectures) ; chaque ouverture fait naître un cercle de démonstration neuf, à la première réponse
//    (src/serveur/demonstration.ts). Pour le renouveler, en fabriquer un autre : l'ancien vaut jusqu'à son échéance.
// 2. `node outils/lien-relecture.ts --retirer` : retire tous les liens de relecture ; ils ne s'ouvrent plus (« Ce lien
//    ne marche pas »). Les cercles déjà nés ne changent pas.
// 3. `node outils/lien-relecture.ts --effacer` : après la relecture, efface les comptes des relecteurs (et les joueurs
//    provisoires qui n'avaient pas fini leur défi), comme « Tout effacer » ; leurs cercles de démonstration et leurs
//    membres inventés partent avec eux (migration 0009). Sans ce geste, chaque compte part au plus 30 jours après la
//    naissance de son cercle (le module du matin). Un relecteur qui a quitté son cercle est effacé lui aussi, par l'un
//    comme par l'autre : la marque posée à la naissance le retrouve (migration 0022).
//
// Ce que fait l'outil, et rien d'autre : il range le seul hachage du jeton (P-29), avec la sorte « relecture » et son
// échéance, au nom du propriétaire de la base, à qui la règle ne laisse que ces gestes sur les liens de relecture
// (migration 0009) ; il efface sous le module du ménage. Il ne montre ni réponse, ni pseudo, ni adresse, ni compte
// (P-42) : seulement le lien, ou des nombres.
//
// Usage, chez l'hébergeur (là où sont les réglages SECRET_SESSION, ADRESSE_PUBLIQUE et la base) ; en local, avec les
// mêmes réglages que le serveur local.

import { randomUUID } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import type pg from 'pg';
import { creerPoolModule, enTransaction } from '../src/base/connexion.ts';
import { lireConfig } from '../src/serveur/config.ts';
import { jetonAuHasard } from '../src/serveur/crypto.ts';
import { effacerLesRelecteurs } from '../src/serveur/demonstration.ts';
import { empreinteDuLien } from '../src/serveur/routes/entree.ts';

/** Un lien de relecture vaut 30 jours (CONTRAT.md, 2.16 et partie 9, point 6 ; D-065, point 3). */
export const DUREE_LIEN_RELECTURE_MS = 30 * 24 * 3_600_000;

/** Fabrique un lien de relecture. `pool` : le module « proprietaire ». Rend l'adresse complète du lien. */
export async function fabriquerLienDeRelecture(pool: pg.Pool, o: { secret: Buffer; adressePublique: string; maintenant: Date }): Promise<string> {
  const jeton = jetonAuHasard();
  await pool.query(
    "INSERT INTO invitation (id, sorte, empreinte_jeton, expire_le) VALUES ($1, 'relecture', $2, $3)",
    [randomUUID(), empreinteDuLien(o.secret, jeton), new Date(o.maintenant.getTime() + DUREE_LIEN_RELECTURE_MS)]);
  return `${o.adressePublique}/invitation#lien=${jeton}`;
}

/** Retire tous les liens de relecture. `pool` : le module « proprietaire ». Rend leur nombre. */
export async function retirerLesLiensDeRelecture(pool: pg.Pool): Promise<number> {
  return (await pool.query("DELETE FROM invitation WHERE sorte = 'relecture'")).rowCount ?? 0;
}

/** Efface les comptes de tous les relecteurs, comme « Tout effacer » (demonstration.ts). `pool` : le module du ménage. */
export async function effacerTousLesRelecteurs(pool: pg.Pool, maintenant: Date): Promise<number> {
  return enTransaction(pool, { instant: maintenant }, (c) => effacerLesRelecteurs(c, { neesAvant: null, maintenant }));
}

async function principal(): Promise<void> {
  const config = lireConfig(process.env);
  if (config.urlBase === null || config.secretSession === null) {
    process.stderr.write('Il manque la base ou SECRET_SESSION : lancez l’outil là où tourne le serveur.\n');
    process.exit(1);
  }
  const geste = process.argv[2] ?? '';
  if (!['', '--retirer', '--effacer'].includes(geste) || process.argv.length > 3) {
    process.stderr.write('Usage : node outils/lien-relecture.ts [--retirer | --effacer]\n');
    process.exit(1);
  }
  if (geste === '--effacer') {
    const pool = creerPoolModule(config.urlBase, 'menage', config.modeRoles, { max: 1 });
    try {
      const n = await effacerTousLesRelecteurs(pool, new Date());
      process.stdout.write(`Comptes de relecture effacés : ${n}. Leurs cercles de démonstration sont partis avec eux.\n`);
    } finally {
      await pool.end();
    }
    return;
  }
  const pool = creerPoolModule(config.urlBase, 'proprietaire', config.modeRoles, { max: 1 });
  try {
    if (geste === '--retirer') {
      const n = await retirerLesLiensDeRelecture(pool);
      process.stdout.write(`Liens de relecture retirés : ${n}. Ils ne s’ouvrent plus.\n`);
      return;
    }
    const lien = await fabriquerLienDeRelecture(pool, { secret: config.secretSession, adressePublique: config.adressePublique, maintenant: new Date() });
    process.stdout.write(`Le lien de relecture, valable 30 jours, pour la personne d’Apple qui relit le jeu :\n${lien}\n`);
  } finally {
    await pool.end();
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  principal().catch(() => {
    process.stderr.write('L’outil n’a pas pu faire ce geste.\n');
    process.exit(1);
  });
}
