// Répondre et l'attente de 18h (CONTRAT.md, 2.8, « Répondre » et « En attendant » ; règles 3, 6, 7, 18 ; R1, R10).
// Travail 2-6 : seul auteur de ce fichier pendant l'étape 2.
//
// Les routes :
// - `POST /api/repondre/ouvrir { texte }` : l'écran Répondre du texte du jour s'est affiché. Le serveur note la
//   première fois, et son heure, rien d'autre : c'est la condition de la réponse en retard (règle 6) ;
// - `POST /api/repondre { texte, position, raison }` : la réponse du jour, une seule, valable dans tous ses cercles
//   (règle 3), définitive (règle 7). Pendant le jour de jeu du texte ; en retard, de 18h00 à 18h10 (18:10:00 exclu), si
//   l'écran Répondre s'était affiché avant 18h00 (le moteur : `reponseAcceptee`, regles/heure.ts). Acceptée en retard,
//   elle fait rejuger, dans la même transaction, les manches déjà ouvertes sur ce texte dans ses cercles
//   (`rejugerApresUnRetard`, routes/deviner.ts). Elle rend le nouvel Aujourd'hui, et, en retard, sa phrase du jour ;
// - `POST /api/duree-raison { secondes }` : la durée de l'écran de la raison (2.4), rangée aussitôt dans l'histogramme
//   de la semaine, sans joueur ni texte (P-40).
//
// Les parties d'Aujourd'hui (aujourdhui.ts) : `partie` (le texte du jour, s'il n'a pas encore de réponse, et le bandeau
// de 1.12) et `enAttendant` (la phrase du jour, le compte à rebours, « Déjà joué aujourd'hui »). Le compte à rebours suit
// la règle de ../attente.ts (2-8), titres du dimanche compris.
// Pour l'entrée dans un cercle (2-3, 2-4) : `compterLaReponseDejaDonnee`, Le Fidèle d'un joueur qui avait déjà répondu.
//
// Compter une fois par joueur et par texte, sans rien garder de plus sous la personne (CONTRAT.md, 2.15 et partie 9,
// point 11 ; D-066, point 4). Les seuils des compteurs (10 par jour, 70 par tranche et par semaine) supposent qu'un
// joueur n'y apporte qu'une fois par texte. Le verrou est la marque de l'écran Répondre (`repondre_ouvert`), qui existe
// déjà pour la règle 6 : une fois la réponse donnée, ou le texte fermé, elle ne sert plus à rien. On la « consomme » :
// son heure devient celle de la fermeture du texte (une heure que tout le monde connaît, et jamais « avant 18h00 » :
// elle n'ouvre aucun droit à la réponse en retard). La durée de la raison ne se compte que sur une marque pas encore
// consommée d'un texte répondu ; un refus après 18h, de même, sur la marque de ce texte. Le ménage efface la marque au
// plus tôt à 4h le lendemain de la fermeture (il ne tourne que de 4h à 17h30 : planificateur.ts) : on ne compte donc
// plus rien sur elle après cette heure, sans quoi une marque effacée puis recréée compterait deux fois.
//
// Ce qui n'est pas fait ici : Deviner avant Répondre n'est pas imposé par le serveur (l'écran le fait ; une réponse en
// retard doit pouvoir passer pendant la manche du jour suivant). Le compte de « aucune » passe par `compterReponse`,
// figé à faux pendant le test (D-066, point 2 ; base/totaux.ts).

import type pg from 'pg';
import type {
  ChoixRaison, EnvoiReponseDuJour, EtapeEnAttendant, EtapeRepondre, Position, ReponseFaite, Visage,
} from '../../contrat.ts';
import { ajouterCompteur, ajouterHistogramme, compterReponse } from '../../base/totaux.ts';
import { REGLES } from '../../regles/constantes.ts';
import type { Hasard } from '../../regles/index.ts';
import { reponseAcceptee } from '../../regles/heure.ts';
import { phraseDuJour } from '../../regles/phrases.ts';
import { chiffrerReponse, dechiffrerReponse, type ReponseClaire } from '../crypto.ts';
import { ajouterJours, dimancheDeLaSemaine, instantParis, jourDeDateISO } from '../horloge.ts';
import { typeErreur } from '../journal.ts';
import { typographier } from '../phrases.ts';
import { MENAGE_DEBUT_MINUTES } from '../planificateur.ts';
import { champsExacts } from '../routeur.ts';
import {
  fermetureDuTexte, jourADeviner, jourARepondre, jourDuTexte, lireTexte, ouvertureDuTexte, texteARepondre, texteDuJour,
  texteMoteur, type TexteGarde,
} from '../textes.ts';
import { avecSession, commeLeJoueur, type ContexteAvecSession } from '../transaction.ts';
import { ceQuiAttend, ceSoir, compteARebours } from '../attente.ts';
import type { LireAujourdhui, PartieEnAttendant, PartieRepondre, ResultatDeviner } from './aujourdhui.ts';
import type { DependancesRoutes } from './commun.ts';
import { rejugerApresUnRetard } from './deviner.ts';
import { accordAJour } from './etat.ts';
import type { TableDuModule } from './index.ts';
import { tirageDuServeur } from './revelation.ts';

const ID_TEXTE = /^T[0-9]{2,4}$/;

/** La durée de la raison est plafonnée à 600 secondes par l'application (contrat.ts, `EnvoiDureeRaison`). */
export const DUREE_RAISON_MAX = 600;

/** Les tranches de l'histogramme de la durée de la raison (P-40 ; `histogramme_raison.tranche`, 0 à 9), en secondes :
 *  [0, 2), [2, 5), [5, 10), [10, 15), [15, 20), [20, 30), [30, 45), [45, 60), [60, 120), [120, 600]. Assez fines là où
 *  tombent presque toutes les durées (quelques secondes à une minute) pour en lire la médiane (`produit.md`, section 8),
 *  sans aucune valeur exacte. Proposé. */
export const BORNES_DUREE = [2, 5, 10, 15, 20, 30, 45, 60, 120] as const;

export function trancheDeDuree(secondes: number): number {
  const i = BORNES_DUREE.findIndex((b) => secondes < b);
  return i === -1 ? BORNES_DUREE.length : i;
}

/** Après cette heure, on ne compte plus rien sur la marque d'un texte : 4h, heure de Paris, le lendemain de sa
 *  fermeture, le premier moment où le ménage peut l'effacer (en-tête). */
export function finDeLaMarque(jour: string): Date {
  return instantParis(ajouterJours(jour, 1), Math.floor(MENAGE_DEBUT_MINUTES / 60), MENAGE_DEBUT_MINUTES % 60);
}

/** Consomme la marque de l'écran Répondre d'un texte : son heure devient celle de la fermeture. Rend vrai la première
 *  fois seulement (une marque absente est posée déjà consommée). */
async function consommerMarque(c: pg.ClientBase, joueur: string, texte: string, fermeture: Date): Promise<boolean> {
  const r = await c.query(
    `INSERT INTO repondre_ouvert (joueur_id, texte_id, ouvert_le) VALUES ($1, $2, $3)
     ON CONFLICT (joueur_id, texte_id) DO UPDATE SET ouvert_le = EXCLUDED.ouvert_le
       WHERE repondre_ouvert.ouvert_le < EXCLUDED.ouvert_le`,
    [joueur, texte, fermeture]);
  return r.rowCount === 1;
}

async function aUnCercle(c: pg.ClientBase, joueur: string): Promise<boolean> {
  return (await c.query('SELECT 1 FROM membre WHERE joueur_id = $1 LIMIT 1', [joueur])).rowCount === 1;
}

async function aRepondu(c: pg.ClientBase, joueur: string, texte: string): Promise<boolean> {
  return (await c.query('SELECT 1 FROM reponse WHERE joueur_id = $1 AND texte_id = $2', [joueur, texte])).rowCount === 1;
}

/** La phrase du jour d'une réponse (règle 18, R1), typographiée. */
export function phraseDe(t: TexteGarde, r: { position: Position; raison: ChoixRaison }): string {
  return typographier(phraseDuJour(texteMoteur(t), { niveau: r.position, raison: r.raison }).phrase);
}

// Ce qui se révèle au prochain 18h (E1 ; CONTRAT.md, 2.13) : la règle vit dans ../attente.ts (2-8), une seule pour le
// compte à rebours, le message de 18h et la révélation (lecture de Game design, etape2-lectures-gd.md, 2-6 lecture 6).
export { ceQuiSeRevele } from '../attente.ts';

/**
 * Le Fidèle à l'entrée dans un cercle (règle 12 ; lecture de Game design, etape2-lectures-gd.md, 2-6 lecture 12). Le
 * compte se fait au moment de la réponse, dans les cercles où le joueur est déjà (`POST /api/repondre`). Un joueur qui a
 * déjà répondu au texte encore ouvert, puis entre dans un cercle avant sa fermeture, y sera membre à cette fermeture : sa
 * réponse y compte donc aussi pour Le Fidèle, comme elle y compte déjà pour les cartes et l'avis du cercle (règles 8 et
 * 10 : un texte se répond, se devine et se révèle entre les mêmes personnes). Exemple (inventé) : Hugo répond le matin,
 * puis rejoint « Amis » à 14h ; à 18h, « Amis » compte sa réponse, et Hugo peut y être Le Fidèle de la semaine.
 *
 * À appeler dans la transaction de l'entrée, au nom du joueur, juste après sa place (`insererPlace`, 2-4) : la création
 * d'un cercle (2-4), l'entrée d'un invité devenu compte et Rejoindre (2-3). Sans réponse au texte du jour, rien. Rejouée,
 * elle ne compte pas deux fois : la place est neuve, sa ligne de la semaine n'existe que par elle. Rend vrai si la
 * réponse a compté.
 */
export async function compterLaReponseDejaDonnee(c: pg.ClientBase, membre: string, maintenant: Date): Promise<boolean> {
  const jour = jourARepondre(maintenant);
  const r = await c.query(
    `INSERT INTO compte_semaine (cercle_id, membre_id, semaine, textes_repondus)
     SELECT m.cercle_id, m.id, $2::date, 1 FROM membre m
       JOIN calendrier k ON k.jour = $3::date
       JOIN reponse r ON r.joueur_id = m.joueur_id AND r.texte_id = k.texte_id AND r.moment = 'jour'
      WHERE m.id = $1 AND m.arrive_le < $4
     ON CONFLICT (membre_id, semaine) DO NOTHING`,
    [membre, dimancheDeLaSemaine(jour), jour, fermetureDuTexte(jour)]);
  return r.rowCount === 1;
}

/**
 * Le bandeau au-dessus du texte quand il n'y a rien à deviner (1.12, 5.12 ; `produit.md` §5, « Quand il n'y a rien à
 * montrer ») :
 * - `pour_l_instant_moins_de_trois` : aucun de ses cercles n'a trois membres (« dès que vous serez trois ») ;
 * - `pour_l_instant` : le premier jour (« à 18h, ton cercle pourra te deviner ») : pas de texte hier, ou, dans chacun
 *   de ses cercles de trois ou plus, il est arrivé après la fermeture du texte d'hier, ou le cercle n'avait pas encore
 *   trois membres à cette fermeture ;
 * - `aujourd_hui` sinon : personne n'a répondu hier (« Rien à deviner aujourd'hui. »).
 * null s'il y a quelque chose à deviner, ou si tout est déjà deviné.
 * `hierSansTexte` (D-198 point 5) : pas de texte hier, et il n'est pas le nouveau venu de `pour_l_instant` (un de ses
 * cercles de trois ou plus l'avait déjà, avec trois membres, à la fermeture d'hier) : « Rien à deviner : pas de texte
 * hier. ». Le bandeau reste `pour_l_instant`, pour une fabrication plus ancienne.
 */
async function bandeauRien(c: pg.ClientBase, ctx: ContexteAvecSession, deviner: ResultatDeviner): Promise<{
  rien: EtapeRepondre['rienADeviner']; hierSansTexte: boolean;
}> {
  if (deviner.etape !== null || deviner.repere.deviner !== 'rien') return { rien: null, hierSansTexte: false };
  const hier = jourADeviner(ctx.maintenant);
  const fermeture = fermetureDuTexte(hier);
  const places = (await c.query<{ arrive: Date; membres: number; avant: number }>(
    `SELECT m.arrive_le AS arrive,
            (SELECT count(*) FROM membre x WHERE x.cercle_id = m.cercle_id)::int AS membres,
            (SELECT count(*) FROM membre x WHERE x.cercle_id = m.cercle_id AND x.arrive_le < $2)::int AS avant
       FROM membre m WHERE m.joueur_id = $1`, [ctx.session.joueur, fermeture])).rows;
  const lances = places.filter((p) => p.membres >= REGLES.membresEveilles);
  if (lances.length === 0) return { rien: 'pour_l_instant_moins_de_trois', hierSansTexte: false };
  const neuf = (p: (typeof lances)[number]) => p.arrive.getTime() >= fermeture.getTime() || p.avant < REGLES.membresEveilles;
  if ((await texteDuJour(c, hier)) === null) return { rien: 'pour_l_instant', hierSansTexte: !lances.every(neuf) };
  return { rien: lances.every(neuf) ? 'pour_l_instant' : 'aujourd_hui', hierSansTexte: false };
}

/** « Déjà joué aujourd'hui » (E10) : dans chacun de ses cercles, dans l'ordre d'entrée, les autres membres qui ont
 *  répondu au texte du jour, par ordre d'arrivée ; un cercle où personne n'a joué n'y figure pas. La base ne rend que
 *  des identifiants de membres (`cloison_ont_repondu`, migration 0002) : jamais une position, jamais qui n'a pas joué. */
async function dejaJoue(c: pg.ClientBase, joueur: string, texte: string): Promise<EtapeEnAttendant['dejaJoue']> {
  const r = await c.query<{ cercle: string; nom: string | null; membre: string; pseudo: string | null; rond: string }>(
    `SELECT moi.cercle_id AS cercle, ce.intitule AS nom, autre.id AS membre, j.pseudo, autre.rond
       FROM membre moi
       JOIN cercle ce ON ce.id = moi.cercle_id
       JOIN membre autre ON autre.cercle_id = moi.cercle_id AND autre.id <> moi.id
       JOIN joueur j ON j.id = autre.joueur_id
      WHERE moi.joueur_id = $1 AND autre.id = ANY (cloison_ont_repondu($2))
      ORDER BY moi.arrive_le, moi.id, autre.arrive_le, autre.id`, [joueur, texte]);
  const groupes: { cercle: string; nom: string; visages: Visage[] }[] = [];
  for (const l of r.rows) {
    let g = groupes[groupes.length - 1];
    if (g?.cercle !== l.cercle) {
      g = { cercle: l.cercle, nom: l.nom ?? '', visages: [] };
      groupes.push(g);
    }
    g.visages.push({ id: l.membre, pseudo: l.pseudo ?? '', rond: l.rond });
  }
  return groupes.map((g) => ({ cercle: g.nom, visages: g.visages }));
}

export type DependancesRepondre = {
  /** Le nouvel Aujourd'hui, dans la transaction du geste (aujourdhui.ts). */
  readonly aujourdhui: LireAujourdhui;
};

export function creerRepondre(d: DependancesRoutes, x: DependancesRepondre): {
  table: TableDuModule<'repondre'>;
  partie: PartieRepondre;
  enAttendant: PartieEnAttendant;
} {
  const cle = (): Buffer => {
    if (d.config.cleReponses === null) throw new Error('clé des réponses absente');
    return d.config.cleReponses;
  };
  // Le tirage du serveur, celui de Deviner et de la révélation : les titres du dimanche se calculent comme à 18h. Il ne
  // départage que des titulaires ; qu'un titre tombe ou non n'en dépend pas.
  let tirage: Hasard | null = null;
  const hasard = (): Hasard => (tirage ??= tirageDuServeur(d.config.secretSession));

  // --- Les parties d'Aujourd'hui (des lectures : la transaction est en lecture seule) --------------------------------

  const partie: PartieRepondre = async (c, ctx, deviner) => {
    const t = await texteDuJour(c, jourARepondre(ctx.maintenant));
    if (t === null || await aRepondu(c, ctx.session.joueur, t.id)) return null;
    const { rien, hierSansTexte } = await bandeauRien(c, ctx, deviner);
    return { type: 'repondre', rienADeviner: rien, hierSansTexte, texte: texteARepondre(t) };
  };

  const enAttendant: PartieEnAttendant = async (c, ctx) => {
    const joueur = ctx.session.joueur;
    const t = await texteDuJour(c, jourARepondre(ctx.maintenant));
    let phrase: string | null = null;
    if (t !== null) {
      const l = (await c.query<{ chiffre: Buffer }>('SELECT chiffre FROM reponse WHERE joueur_id = $1 AND texte_id = $2', [joueur, t.id])).rows[0];
      if (l) {
        const r = dechiffrerReponse(cle(), joueur, t.id, l.chiffre);
        if (r === null) throw new Error('réponse du jour illisible');
        phrase = phraseDe(t, { position: r.position, raison: r.raison === 0 ? 'aucune' : r.raison });
      }
    }
    // La règle de ../attente.ts, la même que le message de 18h et la révélation (E1) : les cartes, le vote, et, le
    // dimanche, les titres (lecture de Game design, etape2-lectures-gd.md, 2-6 lecture 6).
    const attente = await ceQuiAttend(c, hasard(), joueur, ctx.maintenant, d.gardeDesBadges);
    // Un cercle de moins de trois, ou un cercle qui dort : la règle de `bandeauRien`, les membres comptés tous ; et le
    // nombre de ses cercles.
    const cercles = (await c.query<{ n: number; lances: number }>(
      `SELECT count(*)::int AS n,
              count(*) FILTER (WHERE (SELECT count(*) FROM membre x WHERE x.cercle_id = m.cercle_id) >= $2)::int AS lances
         FROM membre m WHERE m.joueur_id = $1`,
      [joueur, REGLES.membresEveilles])).rows[0];
    return {
      type: 'en_attendant',
      phraseDuJour: phrase,
      compteARebours: compteARebours(attente),
      ceSoir: ceSoir(attente),
      moinsDeTrois: (cercles?.lances ?? 0) === 0,
      nombreDeCercles: cercles?.n ?? 0,
      dejaJoue: t === null ? [] : await dejaJoue(c, joueur, t.id),
    };
  };

  // --- Les routes --------------------------------------------------------------------------------------------------

  const table: TableDuModule<'repondre'> = {
    'POST /api/repondre/ouvrir': {
      lire(corps) {
        if (!champsExacts(corps, ['texte']) || typeof corps.texte !== 'string' || !ID_TEXTE.test(corps.texte)) return undefined;
        return { texte: corps.texte };
      },
      async traiter(ctx, e) {
        if (!avecSession(ctx)) return { erreur: 'non_connecte' };
        if (ctx.session.etat !== 'compte') return { erreur: 'etape_incorrecte' };
        const joueur = ctx.session.joueur;
        const r = await commeLeJoueur(d.pools.jeu, ctx, async (c): Promise<'note' | 'etape_incorrecte' | 'texte_ferme'> => {
          if (!(await aUnCercle(c, joueur))) return 'etape_incorrecte';
          const jour = await jourDuTexte(c, e.texte);
          if (jour === null || ctx.maintenant.getTime() < ouvertureDuTexte(jour).getTime()) return 'etape_incorrecte';
          if (ctx.maintenant.getTime() >= fermetureDuTexte(jour).getTime()) return 'texte_ferme';
          // La première ouverture compte (règle 6) : une seconde ne change rien, une marque consommée non plus.
          await c.query('INSERT INTO repondre_ouvert (joueur_id, texte_id, ouvert_le) VALUES ($1, $2, $3) ON CONFLICT DO NOTHING',
            [joueur, e.texte, ctx.maintenant]);
          return 'note';
        });
        return r === 'note' ? { donnees: { note: true } } : { erreur: r };
      },
    },

    'POST /api/repondre': {
      lire(corps) {
        if (!champsExacts(corps, ['texte', 'position', 'raison']) || typeof corps.texte !== 'string' || !ID_TEXTE.test(corps.texte)) return undefined;
        const p = corps.position;
        if (typeof p !== 'number' || !Number.isInteger(p) || p < 1 || p > 5) return undefined;
        const r = corps.raison;
        if (r !== 'aucune' && (typeof r !== 'number' || !Number.isInteger(r) || r < 1 || r > 4)) return undefined;
        return { texte: corps.texte, position: p as Position, raison: r as ChoixRaison } satisfies EnvoiReponseDuJour;
      },
      async traiter(ctx, e) {
        if (!avecSession(ctx)) return { erreur: 'non_connecte' };
        if (ctx.session.etat !== 'compte') return { erreur: 'etape_incorrecte' };
        const joueur = ctx.session.joueur;
        const maintenant = ctx.maintenant;
        type Issue = ReponseFaite | 'etape_incorrecte' | 'deja_repondu' | 'texte_ferme' | 'accord_requis';
        try {
          const r = await commeLeJoueur(d.pools.jeu, ctx, async (c): Promise<Issue> => {
            if (!(await aUnCercle(c, joueur))) return 'etape_incorrecte';
            const jour = await jourDuTexte(c, e.texte);
            if (jour === null || maintenant.getTime() < ouvertureDuTexte(jour).getTime()) return 'etape_incorrecte';
            // Un renvoi, ou un second appareil : la réponse est déjà là (règle 7 : définitive).
            if (await aRepondu(c, joueur, e.texte)) return 'deja_repondu';
            const fermeture = fermetureDuTexte(jour);
            const ouvert = (await c.query<{ le: Date }>('SELECT ouvert_le AS le FROM repondre_ouvert WHERE joueur_id = $1 AND texte_id = $2',
              [joueur, e.texte])).rows[0]?.le ?? null;
            const accepte = reponseAcceptee({
              jourTexte: jourDeDateISO(jour), instantEnvoi: maintenant.getTime(), instantAffichageRepondre: ouvert?.getTime() ?? null,
            });
            if (!accepte.acceptee) {
              // Le refus après 18h, compté une fois par joueur et par texte, sans personne (2.15 ; en-tête).
              if (maintenant.getTime() < finDeLaMarque(jour).getTime() && await consommerMarque(c, joueur, e.texte, fermeture)) {
                await ajouterCompteur(c, 'reponse_refusee_apres_18h', jour);
              }
              return 'texte_ferme';
            }
            if (!(await accordAJour(c, joueur))) return 'accord_requis';
            const accord = (await c.query<{ id: string }>(
              `SELECT id FROM consentement WHERE joueur_id = $1 AND donne_le <= instant_du_jeu()
                 AND version >= coalesce((SELECT max(a.version) FROM carte_accord a WHERE a.nouvel_accord), 0)
               ORDER BY version DESC, donne_le DESC LIMIT 1`, [joueur])).rows[0];
            if (!accord) return 'accord_requis';
            const t = await lireTexte(c, e.texte);
            if (t === null) throw new Error('texte du calendrier introuvable');
            const clair: ReponseClaire = { position: e.position, raison: e.raison === 'aucune' ? 0 : e.raison };
            const ecrite = await c.query(
              `INSERT INTO reponse (joueur_id, texte_id, moment, chiffre, en_retard, consentement_id)
               VALUES ($1, $2, 'jour', $3, $4, $5) ON CONFLICT (joueur_id, texte_id) DO NOTHING`,
              [joueur, e.texte, chiffrerReponse(cle(), joueur, e.texte, clair), accepte.tardive, accord.id]);
            if (ecrite.rowCount !== 1) return 'deja_repondu';
            await compterReponse(c, e.texte, e.raison === 'aucune');
            if (accepte.tardive) {
              await ajouterCompteur(c, 'reponse_en_retard', jour);
              // Les manches déjà ouvertes sur ce texte, dans ses cercles, sont rejugées avec sa réponse (D-024 : elle
              // peut faire un jumeau ; lecture de Game design, etape2-lectures-gd.md, 2-5 lecture 7 ; routes/deviner.ts).
              await rejugerApresUnRetard(c, cle(), joueur, e.texte, maintenant);
            }
            // Le Fidèle (règle 12), tenu au moment du geste (D-043) : dans chacun de ses cercles où il était membre à la
            // fermeture du texte (règle 8 : un texte se répond, se devine et se révèle entre les mêmes personnes), pour
            // la semaine du texte. Une réponse en retard compte (règle 6).
            await c.query(
              `INSERT INTO compte_semaine (cercle_id, membre_id, semaine, textes_repondus)
               SELECT m.cercle_id, m.id, $2::date, 1 FROM membre m WHERE m.joueur_id = $1 AND m.arrive_le < $3
               ON CONFLICT (membre_id, semaine) DO UPDATE SET textes_repondus = compte_semaine.textes_repondus + 1`,
              [joueur, dimancheDeLaSemaine(jour), fermeture]);
            const aujourdhui = await x.aujourdhui(c, ctx);
            if (aujourdhui === null) throw new Error('Aujourd’hui sans cercle');
            return { aujourdhui, enRetard: accepte.tardive ? { phraseDuJour: phraseDe(t, e) } : null };
          });
          return typeof r === 'string' ? { erreur: r } : { donnees: r };
        } catch (err) {
          // L'accord retiré entre la lecture et l'écriture : la base garde la règle (P-34, EL034, migration 0002).
          if (typeErreur(err) === 'EL034') return { erreur: 'accord_requis' };
          throw err;
        }
      },
    },

    'POST /api/duree-raison': {
      lire(corps) {
        if (!champsExacts(corps, ['secondes'])) return undefined;
        const s = corps.secondes;
        if (typeof s !== 'number' || !Number.isInteger(s) || s < 0 || s > DUREE_RAISON_MAX) return undefined;
        return { secondes: s };
      },
      async traiter(ctx, e) {
        if (!avecSession(ctx)) return { erreur: 'non_connecte' };
        // Rien à compter pour qui n'a pas de compte : la réponse est la même, pour ne rien dire de plus (P-40).
        if (ctx.session.etat !== 'compte') return { donnees: { note: true } };
        const joueur = ctx.session.joueur;
        await commeLeJoueur(d.pools.jeu, ctx, async (c) => {
          // La durée d'une réponse donnée : celle du texte du jour, ou celle d'une réponse en retard au texte qui vient de
          // se fermer. Une seule fois par texte (en-tête).
          for (const jour of [jourARepondre(ctx.maintenant), jourADeviner(ctx.maintenant)]) {
            if (ctx.maintenant.getTime() >= finDeLaMarque(jour).getTime()) continue;
            const t = (await c.query<{ id: string }>('SELECT texte_id AS id FROM calendrier WHERE jour = $1', [jour])).rows[0];
            if (!t || !(await aRepondu(c, joueur, t.id))) continue;
            if (await consommerMarque(c, joueur, t.id, fermetureDuTexte(jour))) {
              await ajouterHistogramme(c, dimancheDeLaSemaine(jour), trancheDeDuree(e.secondes));
              return;
            }
          }
        });
        return { donnees: { note: true } };
      },
    },
  };

  return { table, partie, enAttendant };
}
