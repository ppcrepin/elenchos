// `GET /api/aujourdhui` (CONTRAT.md, 2.8), assemblé en trois parties (étape 2, travail 2-0 ;
// docs/etape-6/plan-etape2.md, 4.2) :
//   Deviner       deviner.ts (2-5)    la manche à jouer, ou aucune ; le repère de Deviner et la ligne des cercles
//   Répondre      repondre.ts (2-6)   le texte du jour, s'il n'a pas encore de réponse ; le bandeau de 1.12 et 5.12
//   En attendant  repondre.ts (2-6)   la phrase du jour, le compte à rebours, « Déjà joué aujourd'hui »
// et deux morceaux de l'en-tête, pris aux modules qui les connaissent :
//   journee       cercles.ts (2-4)    « Il faut trois joueurs pour deviner. », « Tu as rejoint {nom}. »
//   revoir        revelation.ts (2-7) « Finir la révélation › », « Revoir la révélation › »
//
// La règle de l'assemblage (`assemblerAujourdhui`, sans base, testée seule) :
// - l'étape : la manche à deviner s'il en reste une, sinon le texte à répondre, sinon En attendant (règle 3 : Deviner
//   puis Répondre) ;
// - le repère (D-038) : Deviner tel que le dit sa partie ; Répondre « fait » une fois la réponse donnée, sinon « à
//   venir » tant qu'une manche reste à deviner, et « en cours » quand c'est son tour ;
// - le jour : le jour civil à Paris, en mots (« jeudi »), comme le dit aujourd'hui le contrat (`Aujourdhui.jour`) ;
//   UX tranche le jour écrit entre 18h et minuit (CONTRAT.md, partie 9, point 9), et seul `jourAffiche` changera ;
// - les soirs sans texte (D-198 points 4 et 5 ; lus par `soirsAutour`, ../textes.ts, une requête) : rien à répondre ce
//   jour de jeu (`Repere.rienARepondre`), pas de texte à son 18h (`Repere.soirSansTexte`), et l'annonce du soir vide
//   qui suit un soir avec texte (`annonceSansTexte`). Des faits du calendrier, les mêmes pour tous ce jour-là.
// Tant qu'une partie n'est pas construite (`partieAConstruire`, commun.ts), la route n'est pas montée et répond
// `introuvable`, avec ou sans session : jamais un écran à moitié faux. Une lecture : la transaction est en lecture
// seule (transaction.ts). Une seule écriture la précède, dans une courte transaction à part qui le dit
// (`figerUnCalcul`) : à partir de 18h11, l'éveil du jour de chacun de ses cercles, s'il n'est pas encore figé (règle 5 ;
// ../eveil.ts, lot 2 du jeu entier). Rejouée, la lecture ne change rien.

import type pg from 'pg';
import type { Aujourdhui, EtapeDeviner, EtapeEnAttendant, EtapeRepondre, Repere } from '../../contrat.ts';
import { eveilFigeable, figerLesEveils } from '../eveil.ts';
import { ajouterJours, jourDeJeu, partiesParis } from '../horloge.ts';
import { jourEnMots } from '../phrases.ts';
import { soirsAutour, type SoirsAutour } from '../textes.ts';
import { PasEncoreConstruit, rien } from '../routeur.ts';
import { avecSession, commeLeJoueur, type ContexteAvecSession } from '../transaction.ts';
import { estAConstruire, type DependancesRoutes } from './commun.ts';
import type { PartieJournee } from './cercles.ts';
import type { TableDuModule } from './index.ts';

/** Ce que rend la partie Deviner : la manche à jouer maintenant (null : toutes validées, ou aucune ce jour-là), et le
 *  repère de Deviner avec la ligne des cercles (vide avec un seul cercle). */
export type ResultatDeviner = {
  readonly etape: EtapeDeviner | null;
  readonly repere: { readonly deviner: Repere['deviner']; readonly cercles: Repere['cercles'] };
};

export type PartieDeviner = (c: pg.PoolClient, ctx: ContexteAvecSession) => Promise<ResultatDeviner>;
/** null : le texte du jour a déjà sa réponse. Reçoit ce qu'a rendu Deviner, pour le bandeau de 1.12 et 5.12. */
export type PartieRepondre = (c: pg.PoolClient, ctx: ContexteAvecSession, deviner: ResultatDeviner) => Promise<EtapeRepondre | null>;
export type PartieEnAttendant = (c: pg.PoolClient, ctx: ContexteAvecSession) => Promise<EtapeEnAttendant>;
export type PartieRevoir = (c: pg.PoolClient, ctx: ContexteAvecSession) => Promise<Aujourdhui['revoirRevelation']>;

export type PartiesAujourdhui = {
  deviner: PartieDeviner;
  repondre: PartieRepondre;
  enAttendant: PartieEnAttendant;
  journee: PartieJournee;
  revoir: PartieRevoir;
};

/** Le jour en mots de l'en-tête « Aujourd'hui · jeudi » : le jour civil à Paris (CONTRAT.md, 2.8 ; partie 9, point 9). */
export function jourAffiche(maintenant: Date): string {
  return jourEnMots(partiesParis(maintenant).dateISO);
}

/** L'annonce du soir vide (D-198 point 4) : pendant un jour de jeu dont le 18h a un texte et dont le 18h suivant n'en a
 *  pas, ce soir suivant, par sa date et son nom (« jeudi ») ; null sinon. */
export function annonceDuSoirVide(s: SoirsAutour): Aujourdhui['annonceSansTexte'] {
  if (!s.ceSoir || s.demain) return null;
  const date = ajouterJours(s.jourDeJeu, 1);
  return { date, jour: jourEnMots(date) };
}

/** L'assemblage, sans base. La partie Répondre est toujours demandée (le repère en a besoin) ; En attendant, seulement
 *  s'il n'y a ni manche à deviner, ni texte à répondre. */
export function assemblerAujourdhui(m: {
  jour: string;
  deviner: ResultatDeviner;
  repondre: EtapeRepondre | null;
  enAttendant: EtapeEnAttendant | null;
  journee: Pick<Aujourdhui, 'bandeau' | 'arrivee'>;
  revoir: Aujourdhui['revoirRevelation'];
  soirs: SoirsAutour;
}): Aujourdhui {
  const etape = m.deviner.etape ?? m.repondre ?? m.enAttendant;
  if (etape === null) throw new Error('Aujourd’hui : aucune étape');
  // Sans texte ce jour-là, `repondre` reste `fait`, ce que dessine une fabrication d'avant `rienARepondre`.
  const repondre: Repere['repondre'] = m.repondre === null ? 'fait' : m.deviner.etape !== null ? 'a_venir' : 'en_cours';
  return {
    jour: m.jour,
    repere: {
      deviner: m.deviner.repere.deviner, repondre, cercles: m.deviner.repere.cercles,
      rienARepondre: !m.soirs.aujourdhui, soirSansTexte: !m.soirs.ceSoir,
    },
    bandeau: m.journee.bandeau,
    arrivee: m.journee.arrivee,
    revoirRevelation: m.revoir,
    annonceSansTexte: annonceDuSoirVide(m.soirs),
    etape,
  };
}

/** Aujourd'hui, assemblé dans une transaction déjà ouverte au nom du joueur ; null s'il n'a aucun cercle. Les gestes de
 *  la journée le rendent dans leur réponse (`ReponseFaite.aujourdhui`, 2-6 ; le nouvel `Aujourdhui` des gestes de
 *  Deviner, 2-5). Tant qu'une partie manque, il lève `PasEncoreConstruit` : le geste répond `introuvable` et sa
 *  transaction est annulée, comme la route (ajout de 2-6). */
export type LireAujourdhui = (c: pg.PoolClient, ctx: ContexteAvecSession) => Promise<Aujourdhui | null>;

export function creerAujourdhui(d: DependancesRoutes, parties: PartiesAujourdhui): { table: TableDuModule<'aujourdhui'>; lireAujourdhui: LireAujourdhui } {
  const aConstruire = Object.values(parties).some(estAConstruire);
  const lireAujourdhui: LireAujourdhui = async (c, ctx) => {
    if (aConstruire) throw new PasEncoreConstruit('Aujourd’hui : une partie manque');
    const n = (await c.query<{ n: number }>('SELECT count(*)::int AS n FROM membre WHERE joueur_id = $1', [ctx.session.joueur])).rows[0]?.n ?? 0;
    if (n === 0) return null;
    const deviner = await parties.deviner(c, ctx);
    const repondre = await parties.repondre(c, ctx, deviner);
    const enAttendant = deviner.etape === null && repondre === null ? await parties.enAttendant(c, ctx) : null;
    return assemblerAujourdhui({
      jour: jourAffiche(ctx.maintenant), deviner, repondre, enAttendant,
      journee: await parties.journee(c, ctx), revoir: await parties.revoir(c, ctx), soirs: await soirsAutour(c, ctx.maintenant),
    });
  };
  if (aConstruire) return { table: {}, lireAujourdhui };
  const table: TableDuModule<'aujourdhui'> = {
    'GET /api/aujourdhui': {
      lire: rien,
      async traiter(ctx) {
        if (!avecSession(ctx)) return { erreur: 'non_connecte' };
        if (ctx.session.etat !== 'compte') return { erreur: 'etape_incorrecte' };
        // L'éveil du jour (règle 5) se fige à la première lecture à partir de 18h11, dans une courte transaction à part
        // qui le dit (`figerUnCalcul`) : la lecture elle-même reste en lecture seule (../eveil.ts ; CONTRAT.md, partie 3).
        if (eveilFigeable(jourDeJeu(ctx.maintenant), ctx.maintenant)) {
          await commeLeJoueur(d.pools.jeu, ctx, (c) => figerLesEveils(c, ctx.session.joueur, ctx.maintenant), { figerUnCalcul: true });
        }
        const r = await commeLeJoueur(d.pools.jeu, ctx, (c) => lireAujourdhui(c, ctx));
        return r === null ? { erreur: 'etape_incorrecte' } : { donnees: r };
      },
    },
  };
  return { table, lireAujourdhui };
}
