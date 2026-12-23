// Moi (le portrait, les titres, l'historique), l'écran d'un proche, les titres passés d'un cercle, quitter un cercle
// (CONTRAT.md, 2.6, 2.10, 2.11). Étape 3 ; « Quitter un cercle » peut venir plus tôt, avec 2-14 si la voie rapide est
// retenue (plan-etape2.md, partie 9). Seul auteur : le travail qui le construit.
//
// Routes à servir ici : `GET /api/moi`, `GET /api/moi/titres`, `GET /api/moi/historique`, `POST /api/proche`,
// `POST /api/cercle/titres`, `POST /api/cercle/quitter`.
// Servie depuis le 23 décembre 2026 (« Moi, réduit » ; rapports `docs/etape-6/rapports/premier-jour-ux.md`, partie 3,
// et `premier-jour-game-design.md`, partie 2) : `GET /api/moi`. Les autres répondent `introuvable` (partie 6).
//
// Parties fournies aux assemblages :
// - `premierCercle`, pour `GET /api/etat` (etat.ts) : vrai tant que « Quitter » n'existe pas (aucune date de départ
//   n'est gardée : la marque viendra avec 2-14, migration 0007 réservée, src/base/LISEZMOI.md) ;
// - `vu`, pour `POST /api/vu` (vu.ts) : l'objet `barre_pleine`.
//
// `GET /api/moi`, ce que le serveur calcule (CONTRAT.md 1.1 : l'application dessine) :
// - les huit curseurs, dans l'ordre de Moi (règle 19), chacun avec `touche` (CONTRAT.md 2.11) ; le portrait est celui
//   du bilan d'entrée, lu par le même calcul (../portrait-du-joueur.ts) ;
// - la barre et sa ligne (règle 18 ; `etatMoi`, src/regles/portrait.ts) : la barre pleine se montre une fois, puis
//   l'application note `barre_pleine` vu, et la barre ne revient plus ;
// - les tempéraments (R9, règle 13), lus dans la table `temperament`, où le calcul du dimanche les écrira. Ils ne se
//   calculent pas ici : un tempérament obtenu se garde tant que sa part reste aux 4/5 du seuil, ce qui demande les
//   dimanches précédents. Aucun travail n'écrit encore cette table, et la règle 13 demande une première réponse vieille
//   de 56 jours et 20 réponses : la liste est vide pour tous aujourd'hui, et le restera au moins huit semaines après
//   les premières réponses. Lire la table, plutôt que rendre une liste vide écrite en dur, fait que Moi les
//   servira le jour où le calcul du dimanche les écrira, sans toucher à cette route.

import type pg from 'pg';
import type { CurseurDeMoi, Moi, Temperament, TemperamentAffiche } from '../../contrat.ts';
import { barre as barreDuPortrait, etatMoi, ordreMoi, unCurseurNet } from '../../regles/portrait.ts';
import { portraitDuJoueur } from '../portrait-du-joueur.ts';
import { rien } from '../routeur.ts';
import { avecSession, commeLeJoueur, type ContexteAvecSession } from '../transaction.ts';
import type { DependancesRoutes } from './commun.ts';
import { curseurAffiche } from './entree.ts';
import type { TableDuModule } from './index.ts';
import type { GestesVu } from './vu.ts';

/** L'ordre des tempéraments dans Moi (règle 13, `dansMoi` du moteur), puis l'ordre d'entrée dans les cercles. */
const ORDRE_TEMPERAMENTS: readonly Temperament[] = ['original', 'pont', 'mesure', 'tranche'];

/** Ses tempéraments, tels que la table les garde : L'Original et Le Pont par place dans un cercle, avec son nom ; Le
 *  Mesuré et Le Tranché pour la personne. La base n'en rend pas d'autres (`temperament_jeu`, migration 0002). */
async function sesTemperaments(c: pg.ClientBase, joueur: string): Promise<TemperamentAffiche[]> {
  const lignes = (await c.query<{ sorte: Temperament; nom: string | null; par_cercle: boolean }>(
    `SELECT t.sorte, k.intitule AS nom, t.membre_id IS NOT NULL AS par_cercle
       FROM temperament t
       LEFT JOIN membre m ON m.id = t.membre_id
       LEFT JOIN cercle k ON k.id = t.cercle_id
      WHERE t.joueur_id = $1 OR m.joueur_id = $1
      ORDER BY array_position($2::text[], t.sorte), m.arrive_le NULLS FIRST, t.id`,
    [joueur, ORDRE_TEMPERAMENTS])).rows;
  return lignes.map((l) => ({ temperament: l.sorte, cercle: l.par_cercle ? l.nom ?? '' : null }));
}

export function creerMoi(d: DependancesRoutes): {
  table: TableDuModule<'moi'>;
  premierCercle(c: pg.PoolClient, ctx: ContexteAvecSession): Promise<boolean>;
  vu: GestesVu<'barre_pleine'>;
} {
  const cleReponses = (): Buffer => {
    if (d.config.cleReponses === null) throw new Error('clé des réponses absente');
    return d.config.cleReponses;
  };

  const table: TableDuModule<'moi'> = {
    'GET /api/moi': {
      lire: rien,
      async traiter(ctx) {
        if (!avecSession(ctx)) return { erreur: 'non_connecte' };
        if (ctx.session.etat !== 'compte') return { erreur: 'etape_incorrecte' };
        const joueur = ctx.session.joueur;
        const donnees = await commeLeJoueur(d.pools.jeu, ctx, async (c): Promise<Moi> => {
          const pseudo = (await c.query<{ pseudo: string | null }>('SELECT pseudo FROM joueur WHERE id = $1', [joueur])).rows[0]?.pseudo ?? '';
          const { portrait: p, touchees, reponses } = await portraitDuJoueur(c, cleReponses(), joueur);
          const curseurs = ordreMoi(p).map((x): CurseurDeMoi => ({ ...curseurAffiche(x, p[x]), touche: touchees.has(x) }));
          const montree = ((await c.query("SELECT 1 FROM vu WHERE joueur_id = $1 AND objet = 'barre_pleine'", [joueur])).rowCount ?? 0) > 0;
          const e = etatMoi({ reponses, barrePleineDejaMontree: montree, unCurseurNet: unCurseurNet(p) });
          const b = barreDuPortrait(reponses);
          return {
            pseudo, curseurs, temperaments: await sesTemperaments(c, joueur),
            barre: e.barre === 'disparue' ? null : { crans: b.crans, total: b.sur },
            ligne: e.barre === 'pleine_a_montrer' ? 'barre_pleine'
              : e.portraitPasEncoreForme ? 'pas_encore_forme'
                : e.ligneSansCurseurNet ? 'se_precisent' : null,
          };
        });
        return { donnees };
      },
    },
  };

  const vu: GestesVu<'barre_pleine'> = {
    // La barre pleine, montrée une fois (règle 18). Seulement pour un compte dont la barre est pleine : avant, l'objet
    // n'a pas de sens pour lui, et le noter ferait disparaître la barre avant son heure.
    async barre_pleine(c, ctx, cercle) {
      if (cercle !== null || ctx.session.etat !== 'compte') return 'introuvable';
      const joueur = ctx.session.joueur;
      const n = (await c.query<{ n: number }>('SELECT count(*)::int AS n FROM reponse WHERE joueur_id = $1', [joueur])).rows[0]?.n ?? 0;
      if (!barreDuPortrait(n).pleine) return 'introuvable';
      await c.query("INSERT INTO vu (joueur_id, objet) VALUES ($1, 'barre_pleine') ON CONFLICT DO NOTHING", [joueur]);
      return 'note';
    },
  };

  return { table, premierCercle: async () => true, vu };
}
