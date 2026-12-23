// Moi : le portrait, ses titres, son historique (CONTRAT.md, 2.11). Seul auteur : le lot 6 du jeu entier (« Moi en
// entier », docs/etape-6/plan-jeu-entier-avant-sortie.md, partie A), après « Moi, réduit ».
//
// Routes servies ici, les trois du module `moi` (routes/index.ts) :
// - `GET /api/moi`, depuis le 23 décembre 2026 (« Moi, réduit » ; rapports `docs/etape-6/rapports/premier-jour-ux.md`,
//   partie 3, et `premier-jour-game-design.md`, partie 2) ;
// - `GET /api/moi/titres` et `GET /api/moi/historique`, depuis le lot 6.
// L'écran d'un proche est au module `proche` (lot 4), les titres passés d'un cercle au module `cercles`, quitter un
// cercle et la partie `premierCercle` de `GET /api/etat` au module `quitter` (lot 7) : le lot 0 les y a passés.
//
// Partie fournie aux assemblages : `vu`, pour `POST /api/vu` (vu.ts), l'objet `barre_pleine`.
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
//
// `GET /api/moi/titres` (5.2 ; R7, règles 12 et 14) : ses tempéraments en tête, lus comme pour Moi ; puis ses titres et
// badges, semaine par semaine, de la plus récente à la plus ancienne, avec le nom de leur cercle. Lectures tranchées ici
// (proposées, à faire relire par Game design) :
// - un titre est à lui tant que la base le rattache à une de ses places (`titre.membre_id`), et ne se montre que pour
//   les cercles où il est encore : un filtre d'une ligne, dans `sesSemaines`, que la règle encore ouverte (CONTRAT.md,
//   partie 9, point 14) pourra retirer. Parti d'un cercle, il n'y a plus de place : les titres de ce cercle restent au
//   cercle, sous « un ancien membre » (règle 4, D-045) ; Le Pas de Côté, lui, est effacé (D-066, point 1). La surprise
//   de la semaine est un texte, pas un titre de personne : elle n'y est jamais ;
// - la semaine d'un titre est celle de son jour en base (`titre.jour`), ramenée à son dimanche (`dimancheDeLaSemaine`) :
//   le dimanche lui-même pour les titres de la semaine et Le Sans-Faute ; la semaine du soir de son annonce pour Le Pas
//   de Côté, qui peut tomber un autre jour (règle 14 ; lot 3) ;
// - dans une semaine : les cercles dans l'ordre d'arrivée, et dans chaque cercle Le Devin, Le Mystère, Le Fidèle, Le
//   Sans-Faute, Le Pas de Côté. Deux fois la même distinction dans le même cercle la même semaine (deux Pas de Côté) ne
//   s'écrit qu'une fois : sinon la liste compterait, et R7 interdit tout total ;
// - seuls les titres dont le jour de jeu est fini, à 18h (`fin_du_jour_de_jeu(t.jour) <= instant_du_jeu()`, la borne
//   du Cercle, routes/cercles.ts) : un titre écrit d'avance ne se montre pas avant son heure, quel que soit le travail
//   qui l'écrit (le calcul du dimanche, à 18h10 ; Le Pas de Côté à la révélation, routes/revelation.ts).
//
// `GET /api/moi/historique` (5.3 ; E6, règle 20) : chacune de ses réponses, de la plus récente à la plus ancienne. Les
// textes du jour par leur jour de jeu, du plus récent au plus ancien ; puis les trois textes d'entrée, à leur place (les
// plus anciens : on y répond avant tout texte du jour), du troisième au premier, sous « Pour commencer · {date} », le jour
// de son premier accord, comme la fiche (routes/revelation.ts). Pour chacune :
// - sa position, et pour un texte du jour sa phrase du jour, recalculée comme au soir de la réponse (`phraseDe`,
//   routes/repondre.ts) ; un texte d'entrée n'en a pas (règle 15) ;
// - « révélé vendredi à 18h » une fois le texte révélé (le lendemain de son jour de jeu, à 18h) ; rien avant, ni pour un
//   texte d'entrée, révélé aussitôt la réponse ;
// - `corrige` si le texte est sorti des portraits (règle 20 : un erratum `repondu` sur un texte déjà ouvert, daté par
//   `retire_des_portraits_le`). Limite, dite : la base ne garde que la version corrigée (`horsErratum`, textes.ts) ; le
//   titre et la phrase du jour sont donc ceux du texte corrigé, et non « ce que le joueur a lu » (règle 20). La réponse
//   n'a pas d'heure en base : une réponse donnée après le retrait, sur le texte déjà corrigé, porte la même mention.
// Une réponse dont le texte n'a pas de jour au calendrier (un texte de réserve ; cela n'arrive pas en jeu) ne se date
// pas : elle n'est pas dans l'historique. Une réponse illisible fait échouer la lecture, comme Moi.

import type pg from 'pg';
import type {
  Badge, CurseurDeMoi, Historique, LigneHistorique, MesTitres, Moi, Temperament, TemperamentAffiche, Titre,
} from '../../contrat.ts';
import { barre as barreDuPortrait, etatMoi, ordreMoi, unCurseurNet } from '../../regles/portrait.ts';
import { dechiffrerReponse } from '../crypto.ts';
import { dimancheDeLaSemaine, jourDeDateISO, partiesParis } from '../horloge.ts';
import { jourDuTexte as quandDuTexte, pourCommencer, reveleA18h, semaineDu, typographier } from '../phrases.ts';
import { portraitDuJoueur } from '../portrait-du-joueur.ts';
import { rien } from '../routeur.ts';
import { lireTextes, revelationDuTexte } from '../textes.ts';
import { avecSession, commeLeJoueur } from '../transaction.ts';
import type { DependancesRoutes } from './commun.ts';
import { curseurAffiche } from './entree.ts';
import type { TableDuModule } from './index.ts';
import { phraseDe } from './repondre.ts';
import type { GestesVu } from './vu.ts';

/** L'ordre des tempéraments dans Moi (règle 13, `dansMoi` du moteur), puis l'ordre d'entrée dans les cercles. */
const ORDRE_TEMPERAMENTS: readonly Temperament[] = ['original', 'pont', 'mesure', 'tranche'];
/** L'ordre des distinctions dans une semaine de Mes titres : les titres de la semaine (règle 12), puis les badges
 *  (règle 14), comme à la révélation. */
const ORDRE_DISTINCTIONS: readonly (Titre | Badge)[] = ['devin', 'mystere', 'fidele', 'sans_faute', 'pas_de_cote'];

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

/** Ses titres et badges (5.2), semaine par semaine (voir en tête). */
async function sesSemaines(c: pg.ClientBase, joueur: string): Promise<MesTitres['semaines']> {
  // Les titres que la base rattache à lui : ceux d'une de ses places.
  const sesTitres = (await c.query<{ sorte: Titre | Badge; jour: string; cercle: string; arrive: Date; cercle_id: string }>(
    `SELECT t.sorte, t.jour::text AS jour, k.intitule AS cercle, m.arrive_le AS arrive, k.id AS cercle_id
       FROM titre t
       JOIN membre m ON m.id = t.membre_id
       JOIN cercle k ON k.id = t.cercle_id
      WHERE m.joueur_id = $1 AND t.sorte <> 'surprise' AND fin_du_jour_de_jeu(t.jour) <= instant_du_jeu()`,
    [joueur])).rows;
  const ouIlEst = new Set((await c.query<{ id: string }>('SELECT cercle_id AS id FROM membre WHERE joueur_id = $1', [joueur])).rows.map((r) => r.id));
  // LE FILTRE « CERCLES OÙ IL EST ENCORE », en une ligne (CONTRAT.md 2.11 et partie 9, point 14 : la règle est encore
  // ouverte). Le retirer ne suffit pas à montrer les titres d'un cercle quitté : la base ne les rattache plus à lui
  // (`titre.membre_id` passe à null au départ, et la cloison des cercles ne lui laisse plus lire ce cercle, migration
  // 0002). Si la règle tranche pour les montrer, il faudra d'abord qu'un départ garde ce lien (une migration, lot 7) et
  // que `sesTitres` le lise ; ce filtre, lui, se retire alors seul.
  const lignes = sesTitres.filter((l) => ouIlEst.has(l.cercle_id));
  const parSemaine = new Map<string, typeof lignes>();
  for (const l of lignes) {
    const dimanche = dimancheDeLaSemaine(l.jour);
    parSemaine.set(dimanche, [...(parSemaine.get(dimanche) ?? []), l]);
  }
  return [...parSemaine.entries()]
    .sort(([a], [b]) => jourDeDateISO(b) - jourDeDateISO(a))
    .map(([dimanche, ls]) => {
      const tries = [...ls].sort((a, b) => a.arrive.getTime() - b.arrive.getTime() || a.cercle_id.localeCompare(b.cercle_id)
        || ORDRE_DISTINCTIONS.indexOf(a.sorte) - ORDRE_DISTINCTIONS.indexOf(b.sorte));
      const vus = new Set<string>();
      const titres = tries.filter((l) => {
        const cle = `${l.cercle_id}:${l.sorte}`;
        if (vus.has(cle)) return false;
        vus.add(cle);
        return true;
      }).map((l) => ({ distinction: l.sorte, cercle: l.cercle }));
      return { semaine: semaineDu(dimanche), titres };
    });
}

/** Son historique (5.3), de la plus récente à la plus ancienne (voir en tête). */
async function sonHistorique(c: pg.ClientBase, cle: Buffer, joueur: string, maintenant: Date): Promise<LigneHistorique[]> {
  const reponses = (await c.query<{ texte: string; chiffre: Buffer; jour: string | null }>(
    `SELECT r.texte_id AS texte, r.chiffre, k.jour::text AS jour
       FROM reponse r LEFT JOIN calendrier k ON k.texte_id = r.texte_id
      WHERE r.joueur_id = $1`,
    [joueur])).rows;
  const textes = await lireTextes(c, reponses.map((r) => r.texte));
  const accord = (await c.query<{ jour: Date | null }>('SELECT min(donne_le) AS jour FROM consentement WHERE joueur_id = $1', [joueur]))
    .rows[0]?.jour ?? null;
  const pourCommencerLe = accord === null ? typographier('Pour commencer') : pourCommencer(partiesParis(accord).dateISO);
  const lignes: { ligne: LigneHistorique; cleDeTri: number }[] = [];
  for (const r of reponses) {
    const t = textes.get(r.texte);
    const rc = dechiffrerReponse(cle, joueur, r.texte, r.chiffre);
    if (!t || rc === null) throw new Error('réponse illisible');
    const commun = { texte: t.id, titre: typographier(t.titre), position: rc.position, corrige: t.retireDesPortraitsLe !== null };
    if (t.role === 'entree') {
      // Les textes d'entrée après tous les textes du jour, le troisième d'abord.
      lignes.push({ ligne: { ...commun, quand: pourCommencerLe, phraseDuJour: null, revelation: null }, cleDeTri: -10 + t.rang });
      continue;
    }
    if (r.jour === null) continue;
    const revele = maintenant.getTime() >= revelationDuTexte(r.jour).getTime();
    lignes.push({
      ligne: {
        ...commun, quand: quandDuTexte(r.jour),
        phraseDuJour: phraseDe(t, { position: rc.position, raison: rc.raison === 0 ? 'aucune' : rc.raison }),
        revelation: revele ? reveleA18h(r.jour) : null,
      },
      cleDeTri: jourDeDateISO(r.jour),
    });
  }
  return lignes.sort((a, b) => b.cleDeTri - a.cleDeTri).map((x) => x.ligne);
}

export function creerMoi(d: DependancesRoutes): {
  table: TableDuModule<'moi'>;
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
    'GET /api/moi/titres': {
      lire: rien,
      async traiter(ctx) {
        if (!avecSession(ctx)) return { erreur: 'non_connecte' };
        if (ctx.session.etat !== 'compte') return { erreur: 'etape_incorrecte' };
        const joueur = ctx.session.joueur;
        const donnees = await commeLeJoueur(d.pools.jeu, ctx, async (c): Promise<MesTitres> => ({
          temperaments: await sesTemperaments(c, joueur), semaines: await sesSemaines(c, joueur),
        }));
        return { donnees };
      },
    },
    'GET /api/moi/historique': {
      lire: rien,
      async traiter(ctx) {
        if (!avecSession(ctx)) return { erreur: 'non_connecte' };
        if (ctx.session.etat !== 'compte') return { erreur: 'etape_incorrecte' };
        const joueur = ctx.session.joueur;
        const donnees = await commeLeJoueur(d.pools.jeu, ctx, async (c): Promise<Historique> => ({
          lignes: await sonHistorique(c, cleReponses(), joueur, ctx.maintenant),
        }));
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

  return { table, vu };
}
