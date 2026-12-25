// `POST /api/proche`, l'écran d'un proche (4.3 ; CONTRAT.md, 2.10). Seul auteur : le lot 4 du jeu entier
// (docs/etape-6/plan-jeu-entier-avant-sortie.md, partie A). Le cercle vu se lit dans routes/cercles.ts : cet écran
// montre du proche exactement ce que Le Cercle en montre, plus ses surprises.
//
// Ce qu'il rend, et ses sources :
// - son visage et ses distinctions, les mêmes que sous son visage dans Le Cercle (`sousLesVisages` : titres et badges de
//   la semaine, puis tempéraments, R9 et règle 13) ;
// - les huit paires de curseurs, toi et lui superposés (D-010, question 2 ; maquette 4.3) : d'abord les tensions où vous
//   êtes nets tous les deux, puis les autres, chaque groupe dans l'ordre fixe (règle 16). Ton curseur est ton portrait
//   entier (`portraitDuJoueur`, comme Moi) ; le sien, celui que voit le cercle, d'après son entrée et ses seules
//   réponses déjà révélées (règle 19, lecture A ; `portraitsVus`, comme Le Cercle) ;
// - ses surprises (règle 19, R12, D-024), de la plus récente à la plus ancienne : dans mes manches de ce cercle déjà
//   révélées, les cartes dont il est l'auteur après la redistribution entre cartes identiques (R4 ; le moteur,
//   `redistribuer`, comme la révélation), où j'avais posé un visage dont la réponse différait. C'est le critère du
//   moteur (`sesSurprises`) appliqué au verdict écrit au geste (« faux ») : ni passe, ni texte d'entrée (jamais dans une
//   manche), ni jumeau (« juste » pour la règle 11). Pour chacune : le texte, sa réponse avec sa raison, toujours écrite
//   (E10), et le visage que j'avais posé, ou null si cette personne a quitté le cercle depuis (« un ancien membre »,
//   D-045 point 2 : la base vide le visage et garde le verdict, D-067).
//   Une surprise du soir n'y paraît qu'une fois son verdict vu dans ma révélation, ou au plus tard au 18h suivant
//   (D-115 point 22 ; `ceQueLeJoueurAVu`, routes/revelation.ts) : refermée avant d'avoir retourné la carte de Hugo, je
//   ne lis pas encore, sur l'écran de Hugo, sa réponse à côté de mon pari faux. Ses distinctions suivent la même règle
//   (`sousLesVisages`).
//
// La ligne rouge (Juridique ; CONTRAT.md, 1.2 et 1.4) : ce que montre l'écran d'un proche ne dépasse jamais ce que les
// règles montrent au cercle. Rien d'une manche pas encore révélée (ni la mienne du jour, ni celle d'un autre devineur),
// aucune réponse non révélée dans son curseur, aucun « pourquoi » que j'aurais deviné, rien d'un autre cercle (ni ses
// manches, ni ses titres, ni ses tempéraments de cercle). Jamais un chiffre d'accord, un tri par écart, un nombre de
// surprises. Mon propre visage n'ouvre pas cet écran (il ouvre Moi, E3) : il répond `introuvable`, comme un membre
// inconnu ou un cercle qui n'est pas le mien.

import type pg from 'pg';
import type { Proche, ReponseAffichee, SurpriseProche } from '../../contrat.ts';
import { redistribuer } from '../../regles/revelation.ts';
import { ORDRE_TENSIONS } from '../../regles/tensions.ts';
import type { ReponseMoteur } from '../../regles/types.ts';
import { dechiffrerReponse, type ReponseClaire } from '../crypto.ts';
import { curseurAffiche } from '../curseurs.ts';
import { portraitDuJoueur, portraitsVus } from '../portrait-du-joueur.ts';
import { champsExacts } from '../routeur.ts';
import { lireTextes, raisonsAffichees, texteNomme, type TexteGarde } from '../textes.ts';
import { avecSession, commeLeJoueur, type ContexteAvecSession } from '../transaction.ts';
import { maPlace, membresDuCercle, sousLesVisages, visageDe, type LireLeVu, type MembreLu, type Place } from './cercles.ts';
import { creerRevelation, vuALaDemande, type VuALaDemande } from './revelation.ts';
import type { DependancesRoutes } from './commun.ts';
import type { TableDuModule } from './index.ts';

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
/** Un numéro tel que l'application le renvoie (cercles.ts et vu.ts : la même forme). */
const NUMERO = /^[A-Za-z0-9_-]{1,64}$/;

const reponseMoteur = (r: ReponseClaire): ReponseMoteur => ({ niveau: r.position, raison: r.raison === 0 ? 'aucune' : r.raison });

/** Une réponse telle qu'on la montre : la position, et la raison écrite comme à l'écran (« aucune » sinon). */
function reponseAffichee(t: TexteGarde, r: ReponseClaire): ReponseAffichee {
  if (r.raison === 0) return { position: r.position, raison: 'aucune' };
  const raison = raisonsAffichees(t)[r.raison - 1];
  if (raison === undefined) throw new Error('proche : raison introuvable dans le lot');
  return { position: r.position, raison };
}

/** Ses surprises, vues par moi dans ce cercle (voir l'en-tête), de la plus récente à la plus ancienne. Une manche se
 *  révèle à la fin de son jour de jeu (18h) : avant, elle n'est pas lue. Une carte de la manche du soir ne compte
 *  qu'une fois son verdict vu (`vu.verdict`), ou au 18h suivant. */
async function sesSurprisesPourMoi(c: pg.ClientBase, cle: Buffer, place: Place, membres: readonly MembreLu[], lui: MembreLu,
  vu: VuALaDemande): Promise<SurpriseProche[]> {
  const manches = (await c.query<{ id: string; texte: string; jour: string }>(
    `SELECT m.id, m.texte_id AS texte, m.jour::text AS jour FROM manche m
      WHERE m.devineur_membre_id = $1 AND fin_du_jour_de_jeu(m.jour) <= instant_du_jeu()
        AND EXISTS (SELECT 1 FROM carte k WHERE k.manche_id = m.id AND k.auteur_membre_id = $2)
      ORDER BY m.jour DESC, m.id`, [place.membre, lui.membre])).rows;
  if (manches.length === 0) return [];
  // Toutes les cartes de ces manches : la redistribution entre cartes identiques (R4) peut lui en donner une autre que
  // la sienne. Une carte dont l'auteur est parti est partie avec lui (clé étrangère).
  const cartes = (await c.query<{ manche: string; ordre: number; auteur: string; visage: string | null; verdict: string | null }>(
    `SELECT k.manche_id AS manche, k.ordre, k.auteur_membre_id AS auteur, k.visage_membre_id AS visage, k.verdict
       FROM carte k WHERE k.manche_id = ANY ($1::uuid[]) ORDER BY k.ordre, k.id`, [manches.map((m) => m.id)])).rows;
  const parMembre = new Map(membres.map((m) => [m.membre, m]));
  const textes = [...new Set(manches.map((m) => m.texte))];
  // Les réponses des auteurs à ces textes, déjà fermés : la base les rend (P-26).
  const reponses = new Map<string, ReponseClaire>();
  for (const l of (await c.query<{ joueur: string; texte: string; chiffre: Buffer }>(
    'SELECT joueur_id AS joueur, texte_id AS texte, chiffre FROM reponse WHERE texte_id = ANY ($1::text[]) AND joueur_id = ANY ($2::uuid[])',
    [textes, membres.map((m) => m.joueur)])).rows) {
    const r = dechiffrerReponse(cle, l.joueur, l.texte, l.chiffre);
    if (r === null) throw new Error('proche : une réponse ne s’ouvre pas');
    reponses.set(`${l.joueur} ${l.texte}`, r);
  }
  const lus = await lireTextes(c, textes);
  const ordreArrivee = membres.map((m) => m.joueur);
  const candidates: { readonly jour: string; readonly ordre: number; readonly surprise: SurpriseProche }[] = [];
  for (const manche of manches) {
    const texte = lus.get(manche.texte);
    if (texte === undefined) throw new Error('proche : texte introuvable');
    // Une carte dont la réponse manque sort de la manche, comme dans Deviner et à la révélation.
    const ici = cartes.filter((k) => k.manche === manche.id).flatMap((k) => {
      const auteur = parMembre.get(k.auteur);
      const r = auteur === undefined ? undefined : reponses.get(`${auteur.joueur} ${manche.texte}`);
      return auteur === undefined || r === undefined ? [] : [{ carte: k, auteur, r }];
    });
    const comptes = redistribuer(ici.map((x) => ({
      auteur: x.auteur.joueur, reponse: reponseMoteur(x.r),
      designe: x.carte.visage === null ? null : (parMembre.get(x.carte.visage)?.joueur ?? null),
    })), ordreArrivee);
    const sienne = reponses.get(`${lui.joueur} ${manche.texte}`);
    ici.forEach((x, i) => {
      if (comptes[i] !== lui.joueur || x.carte.verdict !== 'faux' || sienne === undefined) return;
      const pose = x.carte.visage === null ? undefined : parMembre.get(x.carte.visage);
      candidates.push({ jour: manche.jour, ordre: x.carte.ordre,
        surprise: { texte: texteNomme(texte), reponse: reponseAffichee(texte, sienne), tuPensais: pose === undefined ? null : visageDe(pose) } });
    });
  }
  // La marque, seulement s'il reste une surprise du soir à juger (`vuALaDemande`).
  const lu = await vu(candidates.map((x) => x.jour));
  return candidates.filter((x) => lu.verdict(place.cercle.id, x.jour, x.ordre)).map((x) => x.surprise);
}

/** `ceQueLeJoueurAVu` : comme pour Le Cercle (`creerCercles`). */
export function creerProche(d: DependancesRoutes, o: { readonly ceQueLeJoueurAVu?: LireLeVu } = {}): { table: TableDuModule<'proche'> } {
  const lireLeVu: LireLeVu = o.ceQueLeJoueurAVu ?? creerRevelation(d).ceQueLeJoueurAVu;
  const cleReponses = (): Buffer => {
    if (d.config.cleReponses === null) throw new Error('proche : clé des réponses absente');
    return d.config.cleReponses;
  };

  /** L'écran d'un proche, ou null : un cercle qui n'est pas le mien, un membre qui n'en est pas (ou plus), moi-même. */
  async function procheVu(c: pg.PoolClient, ctx: ContexteAvecSession, e: { cercle: string; membre: string }): Promise<Proche | null> {
    const place = await maPlace(c, ctx.session.joueur, e.cercle);
    if (place === null || !UUID.test(e.membre)) return null;
    const membres = await membresDuCercle(c, place.cercle.id, ctx.session.joueur);
    const lui = membres.find((m) => m.membre === e.membre && !m.moi);
    if (lui === undefined) return null;
    const cle = cleReponses();
    const vu = vuALaDemande(lireLeVu, c, ctx.session.joueur, ctx.maintenant);
    const distinctions = (await sousLesVisages(c, place.cercle.id, [lui], ctx.maintenant, vu)).distinctions.get(lui.membre) ?? [];
    const toi = (await portraitDuJoueur(c, cle, ctx.session.joueur)).portrait;
    const sien = (await portraitsVus(c, cle, [lui.joueur], ctx.maintenant)).get(lui.joueur);
    if (sien === undefined) throw new Error('proche : portrait introuvable');
    const tousDeuxNets = ORDRE_TENSIONS.filter((t) => toi[t].net && sien[t].net);
    const curseurs = [...tousDeuxNets, ...ORDRE_TENSIONS.filter((t) => !tousDeuxNets.includes(t))]
      .map((t) => ({ toi: curseurAffiche(t, toi[t]), lui: curseurAffiche(t, sien[t]) }));
    return {
      cercle: place.cercle,
      visage: visageDe(lui),
      distinctions,
      curseurs,
      surprises: await sesSurprisesPourMoi(c, cle, place, membres, lui, vu),
    };
  }

  const table: TableDuModule<'proche'> = {
    'POST /api/proche': {
      lire(corps) {
        if (!champsExacts(corps, ['cercle', 'membre']) || typeof corps.cercle !== 'string' || typeof corps.membre !== 'string') return undefined;
        if (!NUMERO.test(corps.cercle) || !NUMERO.test(corps.membre)) return undefined;
        return { cercle: corps.cercle, membre: corps.membre };
      },
      async traiter(ctx, e) {
        if (!avecSession(ctx)) return { erreur: 'non_connecte' };
        const r = await commeLeJoueur(d.pools.jeu, ctx, (c) => procheVu(c, ctx, e));
        return r === null ? { erreur: 'introuvable' } : { donnees: r };
      },
    },
  };
  return { table };
}
