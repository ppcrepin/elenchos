// Le message de 18h : l'abonnement d'un appareil et la réception signalée par l'extension (CONTRAT.md, 2.13). Fait à
// l'étape 1 (travail D) ; travail 2-8 pour la suite (ce qui attend chaque joueur, ../planificateur.ts).
//
// - `POST /api/abonnement` : le jeton d'appareil d'Apple, lié à la session de cet appareil.
// - `POST /api/abonnement/web` : l'abonnement d'un navigateur (la porte web, D-094 ; CONTRAT.md, partie 12, C7), lié de
//   même à la session : son adresse chez le service de Chrome, dont seul le chemin est gardé, et ses deux clés.
//   Seulement sur la porte web, avec les deux clés VAPID ; réglage VOIE_WEB éteint, la route n'existe pas (serveur.ts).
// - `POST /api/recu` (hors de `Routes` : 204 sans corps, `recu`) : la réception signalée par l'extension, sans session,
//   ou par le service worker de la page (porte web).

import { randomUUID } from 'node:crypto';
import { cheminDuService, clesDuNavigateur } from '../message-web.ts';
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

    'POST /api/abonnement/web': {
      lire(corps) {
        if (!champsExacts(corps, ['adresse', 'cles']) || typeof corps.adresse !== 'string') return undefined;
        const cles = corps.cles;
        if (!cles || typeof cles !== 'object' || Array.isArray(cles)) return undefined;
        const c = cles as Record<string, unknown>;
        if (!champsExacts(c, ['p256dh', 'auth']) || typeof c.p256dh !== 'string' || typeof c.auth !== 'string') return undefined;
        return { adresse: corps.adresse, cles: { p256dh: c.p256dh, auth: c.auth } };
      },
      async traiter(ctx, e) {
        if (!avecSession(ctx)) return { erreur: 'non_connecte' };
        // Ni hors de la porte web (l'application a sa route), ni sans les deux clés VAPID (C5).
        if (ctx.porte !== 'web' || d.config.vapid === null) return { erreur: 'indisponible' };
        // Le seul service permis, celui de Chrome (C7 ; Juridique) ; les deux clés à leur taille exacte.
        const chemin = cheminDuService(e.adresse);
        const cles = clesDuNavigateur(e.cles.p256dh, e.cles.auth);
        if (chemin === null || cles === null) return { erreur: 'abonnement_invalide' };
        // Un abonnement par session (par appareil), comme pour Apple : renvoyé, il ne change rien ; nouveau, il remplace
        // l'ancien sans effacer la ligne, donc sans effacer l'envoi du soir qui la verrouille (« jamais deux fois »).
        await commeLeJoueur(d.pools.jeu, ctx, (c) => c.query(
          `INSERT INTO abonnement_web (id, joueur_id, session_id, jeton_web, cle_publique, cle_auth) VALUES ($1, $2, $3, $4, $5, $6)
           ON CONFLICT (session_id) DO UPDATE
             SET jeton_web = EXCLUDED.jeton_web, cle_publique = EXCLUDED.cle_publique, cle_auth = EXCLUDED.cle_auth
             WHERE (abonnement_web.jeton_web, abonnement_web.cle_publique, abonnement_web.cle_auth)
                   IS DISTINCT FROM (EXCLUDED.jeton_web, EXCLUDED.cle_publique, EXCLUDED.cle_auth)`,
          [randomUUID(), ctx.session.joueur, ctx.session.id, chemin, cles.p256dh, cles.auth]));
        return { donnees: { abonne: true } };
      },
    },
  };

  /** `POST /api/recu { envoi }` : la réception d'un message, signalée par l'extension, sans session. L'heure est celle
   *  du serveur. Une réception compte une fois, et seulement pour le message de 18h (« message reçu », `produit.md`
   *  §8) ; elle est ajoutée au compteur du jour de cet envoi au nom du joueur de l'abonnement, pour que la base écarte
   *  celui qui a refusé qu'on compte ses gestes (D-066, point 3). Rien n'est répondu, quoi qu'il arrive : un numéro
   *  inconnu ne se distingue pas d'un bon (204). Sans session : la transaction déclare l'heure de la demande, puis le
   *  joueur de l'abonnement trouvé. Porte web allumée, un numéro inconnu d'Apple est cherché parmi les envois par le
   *  web (le service worker de la page) ; réglage éteint, jamais. */
  async function recu(corps: unknown, maintenant: Date): Promise<void> {
    const id = corps && typeof corps === 'object' && !Array.isArray(corps) ? (corps as { envoi?: unknown }).envoi : undefined;
    if (typeof id !== 'string' || !UUID.test(id) || Object.keys(corps as object).length !== 1) return;
    await aLHeure(d.pools.envoi, { maintenant, session: null, lecture: false }, async (c) => {
      const r = await c.query<{ sorte: string; jour: string; joueur_id: string }>(
        `UPDATE envoi e SET recu_a = $2 FROM abonnement a
          WHERE e.id = $1 AND e.recu_a IS NULL AND a.id = e.abonnement_id
          RETURNING e.sorte, e.jour::text AS jour, a.joueur_id`, [id, maintenant]);
      let l = r.rows[0];
      if (!l && d.config.voieWeb) {
        l = (await c.query<{ sorte: string; jour: string; joueur_id: string }>(
          `UPDATE envoi_web e SET recu_a = $2 FROM abonnement_web a
            WHERE e.id = $1 AND e.recu_a IS NULL AND a.id = e.abonnement_web_id
            RETURNING e.sorte, e.jour::text AS jour, a.joueur_id`, [id, maintenant])).rows[0];
      }
      if (!l || l.sorte !== 'soir') return;
      await c.query("SELECT set_config('elenchos.joueur', $1, true)", [l.joueur_id]);
      await c.query("SELECT ajouter_compteur('message_recu', $1::date)", [l.jour]);
    });
  }

  return { table, recu };
}
