// L'alerte au porteur d'un jour sans ménage réussi (D-125 point 2 ; D-126 point 8 ; plan de Back-end,
// docs/etape-6/rapports/alerte-porteur-menage-backend.md ; lot 7, douzième tour). Un jour où aucun ménage n'a
// réussi, le porteur reçoit un texte fixe sur ses appareils, une seule fois ce jour-là : `MESSAGES_ALERTE`
// (contrat.ts), le texte d'UX. Le planificateur décide quand regarder (planificateur.ts : à partir de 9h, jusqu'à
// 17h30, après un essai du ménage par ce serveur) ; ce module fait le reste :
// - **qui** : le seul compte dont l'instant de création, au millième de seconde, vaut le réglage ALERTE_PORTEUR
//   (config.ts), parmi les vrais comptes, sans les joueurs inventés de la démonstration. Zéro compte ou deux : rien
//   ne part. Le texte ne doit jamais arriver chez un joueur, puisqu'il passe outre ses choix : rien dans le doute
//   (Juridique, docs/etape-6/rapports/alerte-porteur-menage-juridique.md, partie 1). Le journal le dit par le nom du
//   réglage, jamais par sa valeur. Lu sous le module du ménage ;
// - **la marque** : une ligne `('alerte_menage', jour)` de `tache_du_jour`, posée avant l'envoi, seulement s'il n'y a
//   ce jour-là ni ménage réussi ni marque, et après la fin d'un ménage en cours ailleurs (`poserLaMarque`). Elle
//   suit le verrou du ménage : après un redémarrage, ou avec deux serveurs, la marque trouvée fait qu'on n'envoie
//   rien. Le prix est celui de 18h : arrêté entre la marque et l'envoi, ou coupé (CONTRAT.md, partie 13), rien ne
//   part ce jour-là. Un ménage qui réussit n'empêche l'alerte que s'il a commencé avant la marque : commencé après,
//   sur ce serveur à un quart d'heure suivant ou sur un autre, il peut encore réussir ce jour-là, l'alerte déjà
//   partie. Cette fausse alerte reste rare pour un serveur qui tourne depuis la nuit : le ménage du jour peut tourner
//   dès 4 heures du matin, et à 9h il n'a toujours pas réussi ; c'est ce que tient le choix de 9h (revue de code du
//   douzième tour, remarque 3). Après une reprise, l'alerte peut partir après un seul échec du ménage : le
//   planificateur ne demande qu'un essai de ce serveur ce jour-là, et un serveur redémarré à 10h, ou un jeu rouvert à
//   midi après une coupure, n'en a fait qu'un (revue de code du treizième tour, remarque 1) ;
// - **à quels appareils** : ceux de ce compte, un message par appareil, lus sous le module de l'envoi, **hors des
//   filtres du message de 18h** : ni le message coupé, ni « sans cercle », ni la carte d'accord refusée (D-126
//   point 8, exception pour le seul compte du porteur). Vers l'iPhone (apns.ts) et vers Chrome (message-web.ts) si
//   la porte web est allumée ; l'échec de l'un n'arrête pas l'autre. Un appareil déclaré mort (410, ou 404 chez
//   Chrome) est retiré, comme à 18h ;
// - **une durée de vie de 8 heures** chez Apple et chez Google, au lieu des 30 minutes du message de 18h : un
//   téléphone éteint à 9h la reçoit en se rallumant dans la journée ;
// - **aucune ligne `envoi`** : le numéro d'envoi est tiré au hasard et ne correspond à rien ; `POST /api/recu`
//   répond 204 et ne compte rien ; les mesures et le fichier « Emporter mes données » ne changent pas (D-066 point 4).
// Chaque requête à la base a un délai de 5 secondes, comme la coupure. Une base muette fait échouer la vérification,
// que le planificateur retente un quart d'heure plus tard, jusqu'à 17h30 ; sans base, l'alerte ne part pas : la
// marque qui empêche deux alertes est en base (plan de Back-end, partie 3, dit franchement).
// L'essai du porteur (`essai`, outils/alerte-porteur.ts) envoie le même texte aux mêmes appareils, sans marque.
// La ligne « jours bientot epuises » du planificateur ne passe pas par ici : son alerte n'est pas décidée (D-126,
// « Ne décide pas »).
// Le journal ne reçoit ni le réglage, ni jeton, ni identifiant, ni texte.

import { randomUUID } from 'node:crypto';
import type pg from 'pg';
import { MESSAGES_ALERTE, type MessageApns } from '../contrat.ts';
import type { EnvoyeurApns } from './apns.ts';
import { typeErreur, type Journal } from './journal.ts';
import { messageWeb, type EnvoyeurWeb } from './message-web.ts';

/** Le nom du réglage qui désigne le compte du porteur. */
export const REGLAGE_ALERTE = 'ALERTE_PORTEUR';
/** À partir de 9h00, heure de Paris : le ménage, commencé à 4h, a échoué une vingtaine de fois ; il reste 8h30 avant la
 *  fin de son créneau (17h30, P-31) pour réparer. Pas plus tôt : une panne courte de la nuit se répare seule. */
export const ALERTE_DEBUT_MINUTES = 9 * 60;
/** La durée de vie de l'alerte chez Apple et chez Google : 8 heures. */
export const DUREE_DE_VIE_ALERTE_S = 8 * 3600;
/** Le délai de chaque requête de l'alerte à la base, comme celui de la coupure. */
export const DELAI_REQUETE_ALERTE_MS = 5_000;

/** Le contenu de l'alerte pour Apple : la forme du message de 18h, le texte de l'alerte, un numéro d'envoi tiré au
 *  hasard. */
export function messageDeLAlerte(envoi: string): MessageApns {
  const alert = { title: 'Elenchos' as const, body: MESSAGES_ALERTE[0] };
  return { aps: { alert, sound: 'default', 'mutable-content': 1 }, envoi };
}

export type DependancesAlerte = {
  /** `menage` : le compte et la marque ; `envoi` : les appareils. */
  pools: { envoi: pg.Pool; menage: pg.Pool };
  /** ALERTE_PORTEUR (config.ts) ; null : absent ou illisible, rien ne part. */
  creeLe: Date | null;
  /** null : pas de message vers l'iPhone (pas de clé, ou en local). */
  envoyeur: EnvoyeurApns | null;
  /** La porte web : l'envoyeur vers Chrome et l'adresse publique. Absent ou null : rien par le web. */
  web?: { envoyeur: EnvoyeurWeb; adressePublique: string } | null;
  journal: Journal;
};

/** Ce que l'essai a fait : envoyé à `envoye` appareils (au moins un a accepté), ou pas parti, avec sa raison :
 *  `reglage` (ALERTE_PORTEUR absent ou illisible), `compte` (zéro compte, ou plus d'un), `envoi` (ce serveur n'a
 *  pas les réglages pour envoyer), `appareil` (aucun appareil du compte), `refus` (Apple ou Google ont refusé pour
 *  chacun). */
export type IssueEssai = { envoye: number } | { echec: 'reglage' | 'compte' | 'envoi' | 'appareil' | 'refus' };

export type Alerte = {
  /** Le jour `jour` (« AAAA-MM-JJ », à Paris), sans ménage réussi vu par ce serveur : lit le compte et ses appareils,
   *  pose la marque, puis envoie. Ne rend rien ; lève si la base ne répond pas (le planificateur réessaie). `encore` :
   *  faux si le jeu a été coupé depuis le début du tour ; rien ne part alors. */
  verifier(jour: string, encore: () => boolean): Promise<void>;
  /** L'essai du porteur : le même texte aux mêmes appareils, sans marque. */
  essai(): Promise<IssueEssai>;
};

type Appareil = { id: string; jeton: string };
type Navigateur = { id: string; jeton_web: string; p256dh: string; auth: string };
type Cible = { echec: 'reglage' | 'compte'; nombre?: number } | { appareils: Appareil[]; navigateurs: Navigateur[] };

const requete = (text: string, values: unknown[] = []) => ({ text, values, query_timeout: DELAI_REQUETE_ALERTE_MS });

export function creerAlerte(d: DependancesAlerte): Alerte {
  const web = d.web ?? null;

  /** Le compte du porteur et ses appareils, sans rien écrire. */
  async function cible(): Promise<Cible> {
    if (d.creeLe === null) return { echec: 'reglage' };
    const comptes = await d.pools.menage.query<{ id: string }>(requete(
      `SELECT j.id FROM joueur j
        WHERE j.etat = 'compte' AND date_trunc('milliseconds', j.cree_le) = $1::timestamptz
          AND NOT EXISTS (SELECT 1 FROM demonstration_joueur x WHERE x.joueur_id = j.id)
        LIMIT 2`, [d.creeLe.toISOString()]));
    const compte = comptes.rows.length === 1 ? comptes.rows[0]?.id : undefined;
    if (compte === undefined) return { echec: 'compte', nombre: comptes.rows.length };
    // Un message par appareil : deux sessions du porteur sur un même iPhone (ou dans un même navigateur) portent le
    // même jeton ; un seul part. Aucun filtre du soir.
    const appareils = d.envoyeur === null ? [] : (await d.pools.envoi.query<Appareil>(requete(
      'SELECT DISTINCT ON (jeton) id, jeton FROM abonnement WHERE joueur_id = $1 ORDER BY jeton, id', [compte]))).rows;
    const navigateurs = web === null ? [] : (await d.pools.envoi.query<Navigateur>(requete(
      `SELECT DISTINCT ON (jeton_web) id, jeton_web, cle_publique AS p256dh, cle_auth AS auth FROM abonnement_web
        WHERE joueur_id = $1 ORDER BY jeton_web, id`, [compte]))).rows;
    return { appareils, navigateurs };
  }

  /** Pose la marque du jour : vrai si ce serveur l'a posée ; faux s'il y a déjà, ce jour-là, un ménage réussi ou une
   *  marque. Un ménage en cours sur un autre serveur tient sa ligne sans l'avoir encore validée : une simple lecture ne
   *  la verrait pas. On essaie donc de prendre cette ligne, ce qui attend la fin de ce ménage : s'il réussit, elle est
   *  là, et rien ne part ; sinon, on la rend aussitôt (le retour au point de sauvegarde), sans faire le ménage, puis on
   *  pose la marque. « S'il réussit, rien ne part » ne vaut que pour un ménage déjà commencé à ce moment : un ménage
   *  commencé après la marque peut encore réussir, l'alerte partie (en tête du fichier, « la marque »). */
  async function poserLaMarque(jour: string): Promise<boolean> {
    const c = await d.pools.menage.connect();
    let casse = false;
    try {
      await c.query(requete('BEGIN'));
      // L'attente d'un ménage en cours s'arrête dans la base elle-même avant le délai de la requête : rien ne reste en
      // attente derrière une connexion jetée. L'erreur fait réessayer le planificateur un quart d'heure plus tard.
      await c.query(requete("SET LOCAL lock_timeout = '4s'"));
      await c.query(requete('SAVEPOINT avant_le_verrou_du_menage'));
      const prendre = (tache: string) => c.query(requete(
        'INSERT INTO tache_du_jour (tache, jour) VALUES ($1, $2::date) ON CONFLICT (tache, jour) DO NOTHING RETURNING jour',
        [tache, jour]));
      const libre = (await prendre('menage')).rowCount === 1;
      await c.query(requete('ROLLBACK TO SAVEPOINT avant_le_verrou_du_menage'));
      const posee = libre && (await prendre('alerte_menage')).rowCount === 1;
      await c.query(requete('COMMIT'));
      return posee;
    } catch (e) {
      casse = true;
      throw e;
    } finally {
      // Après une erreur, la connexion est jetée, pas rendue : une requête arrêtée par son délai peut la laisser au
      // milieu d'une transaction.
      c.release(casse);
    }
  }

  /** Envoie l'alerte à chaque appareil, tant que `encore` ; rend le nombre d'envois acceptés. Un appareil mort est
   *  retiré ; un échec n'arrête pas les autres. */
  async function envoyer(c: { appareils: Appareil[]; navigateurs: Navigateur[] }, encore: () => boolean) {
    let acceptes = 0;
    // Un refus, au journal : le code du service et sa raison (une liste fermée), jamais le jeton.
    const refus = (detail: 'abonnement retire' | 'abonnement web retire' | 'service refuse',
      r: { statut: number | null; raison: string | null }) => d.journal.ecrire({
      evenement: 'alerte', detail, statut: r.statut ?? 0, ...(r.raison ? { erreur: r.raison } : {}),
    });
    const options = { dureeDeVieS: DUREE_DE_VIE_ALERTE_S };
    if (d.envoyeur !== null && c.appareils.length > 0) {
      for (const ab of c.appareils) {
        if (!encore()) break;
        try {
          const r = await d.envoyeur.envoyer(ab.jeton, messageDeLAlerte(randomUUID()), options);
          if (r.statut === 200) acceptes += 1;
          else refus(r.retirer ? 'abonnement retire' : 'service refuse', r);
          if (r.retirer) await d.pools.envoi.query(requete('DELETE FROM abonnement WHERE id = $1', [ab.id]));
        } catch (e) {
          d.journal.ecrire({ evenement: 'alerte', detail: 'envoi interrompu', erreur: typeErreur(e) });
        }
      }
      // Comme après le tour de 18h : la connexion à Apple est fermée, et rouverte au prochain envoi.
      d.envoyeur.fermer();
    }
    if (web !== null) {
      for (const ab of c.navigateurs) {
        if (!encore()) break;
        try {
          const r = await web.envoyeur.envoyer({ jetonWeb: ab.jeton_web, p256dh: ab.p256dh, auth: ab.auth },
            messageWeb(MESSAGES_ALERTE[0], randomUUID(), web.adressePublique), options);
          if (r.statut !== null && r.statut >= 200 && r.statut < 300) acceptes += 1;
          else refus(r.retirer ? 'abonnement web retire' : 'service refuse', r);
          if (r.retirer) await d.pools.envoi.query(requete('DELETE FROM abonnement_web WHERE id = $1', [ab.id]));
        } catch (e) {
          d.journal.ecrire({ evenement: 'alerte', detail: 'envoi interrompu', erreur: typeErreur(e) });
        }
      }
    }
    return acceptes;
  }

  return {
    async verifier(jour, encore) {
      // Le compte et ses appareils d'abord, sans rien écrire : une base qui ne répond pas ici ne pose pas la marque, et
      // l'essai suivant peut encore envoyer. Puis la marque ; puis, si le jeu n'a pas été coupé, l'envoi.
      const c = await cible();
      if (!(await poserLaMarque(jour))) return;
      if (!encore()) return;
      if ('echec' in c) {
        d.journal.ecrire({ evenement: 'alerte', detail: 'alerte sans compte', manquants: [REGLAGE_ALERTE],
          ...(c.nombre === undefined ? {} : { nombre: c.nombre }) });
        return;
      }
      // Sans envoyeur, ce serveur ne lit aucun appareil : la ligne le dit, comme l'essai, plutôt que « sans appareil ».
      if (d.envoyeur === null && web === null) {
        d.journal.ecrire({ evenement: 'alerte', detail: 'alerte sans envoyeur' });
        return;
      }
      if (c.appareils.length + c.navigateurs.length === 0) {
        d.journal.ecrire({ evenement: 'alerte', detail: 'alerte sans appareil' });
        return;
      }
      d.journal.ecrire({ evenement: 'alerte', detail: 'alerte envoyee', nombre: await envoyer(c, encore) });
    },
    async essai() {
      const c = await cible();
      if ('echec' in c) return { echec: c.echec };
      if (d.envoyeur === null && web === null) return { echec: 'envoi' };
      if (c.appareils.length + c.navigateurs.length === 0) return { echec: 'appareil' };
      const n = await envoyer(c, () => true);
      return n > 0 ? { envoye: n } : { echec: 'refus' };
    },
  };
}
