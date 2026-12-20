// Le message de 18h : l'abonnement d'un appareil et la réception signalée par l'extension (CONTRAT.md, 2.13). Fait à
// l'étape 1 (travail D) ; travail 2-8 pour la suite (ce qui attend chaque joueur, ../planificateur.ts).
//
// - `POST /api/abonnement` : le jeton d'appareil d'Apple, lié à la session de cet appareil.
// - `POST /api/recu` (hors de `Routes` : 204 sans corps, `recu`) : la réception signalée par l'extension, sans session.

import { randomUUID } from 'node:crypto';
import { champsExacts } from '../routeur.ts';
import { aLHeure, avecSession, commeLeJoueur } from '../transaction.ts';
import type { DependancesRoutes } from './commun.ts';
import type { TableDuModule } from './index.ts';

/** Un jeton d'appareil d'Apple : de l'hexadécimal (64 caractères aujourd'hui ; Apple prévient qu'il peut s'allonger). */
const JETON_APPAREIL = /^[0-9a-fA-F]{64,200}$/;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

export function creerMessage(d: DependancesRoutes): { table: TableDuModule<'message'>; recu(corps: unknown, maintenant: Date): Promise<void> } {
  const table: TableDuModule<'message'> = {
    'POST /api/abonnement': {
      lire(corps) {
        if (!champsExacts(corps, ['jeton']) || typeof corps.jeton !== 'string') return undefined;
        return { jeton: corps.jeton };
      },
      async traiter(ctx, e) {
        if (!avecSession(ctx)) return { erreur: 'non_connecte' };
        if (d.config.apns === null) return { erreur: 'indisponible' };
        if (!JETON_APPAREIL.test(e.jeton)) return { erreur: 'abonnement_invalide' };
        const jeton = e.jeton.toLowerCase();
        // Un abonnement par session (par appareil). Le même jeton renvoyé ne change rien ; un jeton nouveau remplace
        // l'ancien sans effacer la ligne, donc sans effacer l'envoi du soir qui la verrouille (« jamais deux fois »).
        await commeLeJoueur(d.pools.jeu, ctx, (c) => c.query(
          `INSERT INTO abonnement (id, joueur_id, session_id, jeton) VALUES ($1, $2, $3, $4)
           ON CONFLICT (session_id) DO UPDATE SET jeton = EXCLUDED.jeton WHERE abonnement.jeton <> EXCLUDED.jeton`,
          [randomUUID(), ctx.session.joueur, ctx.session.id, jeton]));
        return { donnees: { abonne: true } };
      },
    },
  };

  /** `POST /api/recu { envoi }` : la réception d'un message, signalée par l'extension, sans session. L'heure est celle
   *  du serveur. Une réception compte une fois, et seulement pour le message de 18h (« message reçu », `produit.md`
   *  §8) ; elle est ajoutée au compteur du jour de cet envoi au nom du joueur de l'abonnement, pour que la base écarte
   *  celui qui a refusé qu'on compte ses gestes (D-066, point 3). Rien n'est répondu, quoi qu'il arrive : un numéro
   *  inconnu ne se distingue pas d'un bon (204). Sans session : la transaction déclare l'heure de la demande, puis le
   *  joueur de l'abonnement trouvé. */
  async function recu(corps: unknown, maintenant: Date): Promise<void> {
    const id = corps && typeof corps === 'object' && !Array.isArray(corps) ? (corps as { envoi?: unknown }).envoi : undefined;
    if (typeof id !== 'string' || !UUID.test(id) || Object.keys(corps as object).length !== 1) return;
    await aLHeure(d.pools.envoi, { maintenant, session: null, lecture: false }, async (c) => {
      const r = await c.query<{ sorte: string; jour: string; joueur_id: string }>(
        `UPDATE envoi e SET recu_a = $2 FROM abonnement a
          WHERE e.id = $1 AND e.recu_a IS NULL AND a.id = e.abonnement_id
          RETURNING e.sorte, e.jour::text AS jour, a.joueur_id`, [id, maintenant]);
      const l = r.rows[0];
      if (!l || l.sorte !== 'soir') return;
      await c.query("SELECT set_config('elenchos.joueur', $1, true)", [l.joueur_id]);
      await c.query("SELECT ajouter_compteur('message_recu', $1::date)", [l.jour]);
    });
  }

  return { table, recu };
}
