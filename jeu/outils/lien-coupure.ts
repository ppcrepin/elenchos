// L'outil du lien de coupure (D-102 ; CONTRAT.md, partie 13 ; src/serveur/coupure.ts ; migration 0013 ; le guide du
// porteur : docs/etape-6/sortie/lien-coupure.md). Deux gestes, chez l'hébergeur, là où sont la base et ADRESSE_PUBLIQUE :
//
// 1. `node outils/lien-coupure.ts` : fabrique le lien qui coupe le jeu et remplace l'ancien (un seul lien vaut à la
//    fois). Avant de l'afficher, une seule fois, il le vérifie sous le rôle du serveur, par le même code que
//    `POST /coupure` : le lien serait accepté, et l'état se lit. Il affiche alors le lien, puis « Lien prêt. Le jeu est
//    ouvert. » (ou l'heure de la coupure, si le jeu est coupé). Le porteur s'envoie le lien par e-mail. Si un pas échoue
//    après le remplacement (la vérification, par exemple), il remet l'ancienne empreinte, et dit « Rien n'a changé. » ;
//    s'il ne peut pas la remettre, il dit « Plus aucun lien ne vaut : refaites la ligne. » (revue de code de la
//    coupure, constat 3 : avant, l'ancien lien mourait sans que le porteur le sache).
// 2. `node outils/lien-coupure.ts --retirer` : plus aucun lien ne vaut (la page dit « Ce lien n'a pas marché. »). S'il
//    échoue, il ne sait pas si le retrait est fait, et le dit : « Le lien est peut-être déjà retiré : vérifiez avec
//    l'équipe. » (seconde revue de code de la coupure, constat F : avant, « Rien n'a changé. », qui pouvait être faux).
//
// Il ne coupe ni ne rouvre jamais le jeu, et n'a pas besoin des clés du serveur : la base ne garde que l'empreinte
// SHA-256 du jeton, sans clé. Il range cette empreinte au nom du propriétaire de la base, seul à pouvoir la changer
// (migration 0013) ; il vérifie sous le module des comptes, celui du serveur. Il ne montre rien d'autre que le lien et
// l'état du jeu.

import { fileURLToPath } from 'node:url';
import type pg from 'pg';
import { creerPoolModule } from '../src/base/connexion.ts';
import { lireConfig } from '../src/serveur/config.ts';
import { creerCoupure, empreinteDuLienDeCoupure, heureDeLaCoupure, MOTS_COUPURE } from '../src/serveur/coupure.ts';
import { jetonAuHasard } from '../src/serveur/crypto.ts';
import { horlogeSysteme, type Horloge } from '../src/serveur/horloge.ts';

/** Le lien n'a pas été fait, ou n'a pas passé sa vérification : il ne doit pas servir. `ancienRemis` : vrai si la base
 *  garde l'empreinte d'avant (l'ancien lien vaut comme avant, ou aucun s'il n'y en avait pas) ; faux si l'outil n'a pas
 *  pu la remettre : le lien que le porteur garde ne vaut plus. `cause` : l'erreur d'origine. */
export class LienNonVerifie extends Error {
  override name = 'LienNonVerifie';
  readonly ancienRemis: boolean;
  constructor(raison: string, ancienRemis = true, cause?: unknown) {
    super(raison, cause === undefined ? undefined : { cause });
    this.ancienRemis = ancienRemis;
  }
}

/** Le retrait a échoué en chemin : la base garde peut-être encore l'empreinte, peut-être plus. `cause` : l'erreur
 *  d'origine. */
export class RetraitNonVerifie extends Error {
  override name = 'RetraitNonVerifie';
  constructor(raison: string, cause?: unknown) {
    super(raison, cause === undefined ? undefined : { cause });
  }
}

/** Les phrases d'un échec : deux pour la fabrication, selon que l'ancien lien vaut encore ou non ; une pour le retrait. */
export const ECHEC_LIEN = {
  rienNAChange: 'L’outil n’a pas pu faire ce geste. Rien n’a changé.',
  plusAucunLien: 'L’outil n’a pas pu faire ce geste. Plus aucun lien ne vaut : refaites la ligne.',
  retraitIncertain: 'L’outil n’a pas pu faire ce geste. Le lien est peut-être déjà retiré : vérifiez avec l’équipe.',
} as const;

const silencieux = { ecrire() { /* l'outil n'écrit pas au journal du serveur */ } };

/** Ce que `POST /coupure` répondrait à ce jeton, sous le module des comptes. */
async function verifier(comptes: pg.Pool, jeton: string, horloge: Horloge) {
  return creerCoupure({ pool: comptes, journal: silencieux, horloge }).traiter({ jeton, action: 'lire' });
}

/** Fabrique le lien et remplace l'ancien, puis le vérifie sous le module des comptes. `proprietaire` et `comptes` : les
 *  deux modules. Rend le lien et la phrase d'état. Lève `LienNonVerifie` si un pas échoue ; après le remplacement,
 *  l'ancienne empreinte est d'abord remise, si la base le permet (`ancienRemis`). */
export async function fabriquerLienDeCoupure(proprietaire: pg.Pool, comptes: pg.Pool, o: { adressePublique: string; horloge?: Horloge }):
  Promise<{ lien: string; etat: string }> {
  const horloge = o.horloge ?? horlogeSysteme;
  const jeton = jetonAuHasard();
  const nouvelle = empreinteDuLienDeCoupure(jeton);
  let ancienne: string | null;
  try {
    const avant = await proprietaire.query<{ empreinte_lien: string | null }>('SELECT empreinte_lien FROM coupure');
    const l = avant.rows[0];
    if (avant.rows.length !== 1 || l === undefined) throw new LienNonVerifie('ligne absente');
    ancienne = l.empreinte_lien;
  } catch (e) {
    throw e instanceof LienNonVerifie ? e : new LienNonVerifie('lecture', true, e);
  }
  try {
    const r = await proprietaire.query('UPDATE coupure SET empreinte_lien = $1', [nouvelle]);
    if (r.rowCount !== 1) throw new LienNonVerifie('ligne absente');
    const v = await verifier(comptes, jeton, horloge);
    if (v.statut !== 200) throw new LienNonVerifie('refuse');
    const etat = v.corps.etat === 'ouvert'
      ? `Lien prêt. ${MOTS_COUPURE.ouvert}`
      : `Lien prêt. ${MOTS_COUPURE.coupe.replace('{heure}', heureDeLaCoupure(await coupeDepuis(comptes), horloge.maintenant()))}`;
    return { lien: `${o.adressePublique}/coupure#${jeton}`, etat };
  } catch (e) {
    // L'ancienne empreinte, remise seulement si la base garde encore la nouvelle (ou ne l'a jamais prise).
    let remis = false;
    try {
      await proprietaire.query('UPDATE coupure SET empreinte_lien = $1 WHERE empreinte_lien IS NOT DISTINCT FROM $2', [ancienne, nouvelle]);
      const apres = await proprietaire.query<{ empreinte_lien: string | null }>('SELECT empreinte_lien FROM coupure');
      remis = apres.rows.length === 1 && apres.rows[0]?.empreinte_lien === ancienne;
    } catch { /* la base ne répond plus : l'ancien lien ne vaut peut-être plus */ }
    throw new LienNonVerifie(e instanceof LienNonVerifie ? e.message : 'echec', remis, e instanceof LienNonVerifie ? undefined : e);
  }
}

async function coupeDepuis(comptes: pg.Pool): Promise<Date> {
  const r = await comptes.query<{ coupe_depuis: Date | null }>('SELECT coupe_depuis FROM coupure');
  const d = r.rows[0]?.coupe_depuis;
  if (!(d instanceof Date)) throw new LienNonVerifie('etat');
  return d;
}

/** Retire le lien : plus aucun ne vaut. Vérifie, sous le module des comptes, que la base n'en garde plus. Lève
 *  `RetraitNonVerifie` si un pas échoue, quel qu'il soit. */
export async function retirerLeLienDeCoupure(proprietaire: pg.Pool, comptes: pg.Pool): Promise<void> {
  try {
    const r = await proprietaire.query('UPDATE coupure SET empreinte_lien = NULL');
    if (r.rowCount !== 1) throw new RetraitNonVerifie('ligne absente');
    const v = await comptes.query<{ empreinte_lien: string | null }>('SELECT empreinte_lien FROM coupure');
    if (v.rows.length !== 1 || v.rows[0]?.empreinte_lien !== null) throw new RetraitNonVerifie('retrait');
  } catch (e) {
    throw e instanceof RetraitNonVerifie ? e : new RetraitNonVerifie('retrait', e);
  }
}

/** La phrase d'un échec de l'outil, sur sa sortie d'erreur. */
export function phraseDEchec(e: unknown): string {
  if (e instanceof RetraitNonVerifie) return ECHEC_LIEN.retraitIncertain;
  if (e instanceof LienNonVerifie) return e.ancienRemis ? ECHEC_LIEN.rienNAChange : ECHEC_LIEN.plusAucunLien;
  return 'L’outil n’a pas pu faire ce geste.';
}

async function principal(): Promise<void> {
  const config = lireConfig(process.env);
  if (config.urlBase === null) {
    process.stderr.write('Il manque la base : lancez l’outil là où tourne le serveur.\n');
    process.exit(1);
  }
  const geste = process.argv[2] ?? '';
  if (!['', '--retirer'].includes(geste) || process.argv.length > 3) {
    process.stderr.write('Usage : node outils/lien-coupure.ts [--retirer]\n');
    process.exit(1);
  }
  const proprietaire = creerPoolModule(config.urlBase, 'proprietaire', config.modeRoles, { max: 1 });
  const comptes = creerPoolModule(config.urlBase, 'comptes', config.modeRoles, { max: 1 });
  try {
    if (geste === '--retirer') {
      await retirerLeLienDeCoupure(proprietaire, comptes);
      process.stdout.write('Lien de coupure retiré : il ne marche plus.\n');
      return;
    }
    const { lien, etat } = await fabriquerLienDeCoupure(proprietaire, comptes, { adressePublique: config.adressePublique });
    process.stdout.write(`Le lien pour couper Elenchos, à vous envoyer par e-mail :\n${lien}\n${etat}\n`);
  } finally {
    await proprietaire.end();
    await comptes.end();
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  principal().catch((e: unknown) => {
    process.stderr.write(`${phraseDEchec(e)}\n`);
    process.exit(1);
  });
}
