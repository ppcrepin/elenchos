// Le portrait d'un joueur, tiré de toutes ses réponses (règles 17 à 19), tel que le bilan d'entrée et Moi le lisent ;
// et le portrait que voit le cercle (`portraitsVus`, règle 19, lecture A), tel que Le Cercle, l'écran d'un proche et
// Deviner le lisent : une seule lecture, pour que ce soit le même curseur partout (règle 8 ; revue du lot 4, constat 5 :
// Deviner avait sa propre copie, `lireCurseursVus`, au même filtre ; intégration 2). Elle vivait dans routes/cercles.ts
// (lot 4) : elle en sort pour que Deviner la lise sans importer un module de routes qui l'importe déjà, par Répondre.
// « Moi, réduit » (23 décembre 2026 ; rapports `docs/etape-6/rapports/premier-jour-ux.md`, partie 3, et
// `premier-jour-game-design.md`, partie 2) : ce calcul vivait dans la route du bilan (`GET /api/entree/bilan`,
// routes/entree.ts) ; il en sort pour que `GET /api/moi` (routes/moi.ts) lise exactement le même, sans copie.
// « Emporter mes données » (emporter.ts) garde le sien : il lit les réponses une fois pour tout son fichier.
//
// Il ne fait que lire, dans la transaction que la route a ouverte au nom du joueur (../transaction.ts) : ses réponses
// à lui, que la base lui rend toujours (`reponse_jeu_lecture`), et les textes.

import type pg from 'pg';
import { portrait, portraitVu } from '../regles/portrait.ts';
import type { CodeTension, Portrait, ReponseDatee } from '../regles/types.ts';
import { dechiffrerReponse } from './crypto.ts';
import { ajouterJours, jourDeDateISO, jourDeJeu } from './horloge.ts';
import { lireTextes, texteMoteur } from './textes.ts';

export type PortraitDuJoueur = {
  /** Les huit curseurs du moteur. Un texte sorti des portraits (règle 20) n'y compte plus. */
  readonly portrait: Portrait;
  /** Les tensions des textes auxquels il a répondu, entrée comprise (`CurseurDeMoi.touche`, CONTRAT.md 2.11). Un texte
   *  sorti des portraits garde sa tension touchée : la réponse reste (règle 20), seul son poids part. */
  readonly touchees: ReadonlySet<CodeTension>;
  /** Le nombre de textes différents auxquels il a répondu, entrée comprise : les crans de la barre (règle 18). */
  readonly reponses: number;
};

export async function portraitDuJoueur(c: pg.ClientBase, cleReponses: Buffer, joueur: string): Promise<PortraitDuJoueur> {
  const lignes = (await c.query<{ texte: string; moment: 'entree' | 'jour'; chiffre: Buffer }>(
    'SELECT texte_id AS texte, moment, chiffre FROM reponse WHERE joueur_id = $1', [joueur])).rows;
  const textes = await lireTextes(c, lignes.map((l) => l.texte));
  const reponses: ReponseDatee[] = [];
  const touchees = new Set<CodeTension>();
  for (const l of lignes) {
    const t = textes.get(l.texte);
    const rc = dechiffrerReponse(cleReponses, joueur, l.texte, l.chiffre);
    if (!t || rc === null) throw new Error('réponse illisible');
    reponses.push({
      texte: texteMoteur(t), reponse: { niveau: rc.position, raison: rc.raison === 0 ? 'aucune' : rc.raison },
      entree: l.moment === 'entree', jour: 0, instant: 0,
    });
    touchees.add(t.tension);
  }
  return { portrait: portrait(reponses), touchees, reponses: lignes.length };
}

/** Les portraits que voit le cercle pendant le jour de jeu en cours, un par joueur donné (règle 19, lecture A ; P-27 a) :
 *  d'après son entrée et ses seules réponses déjà révélées. Pendant le jour de jeu D, ce sont les textes du jour
 *  jusqu'au jour D − 2 : le texte de la veille, fermé à 18h, ne se révèle qu'à la fin du jour D, et la base rendrait
 *  déjà la réponse d'un proche. La requête ne le demande donc pas, et le moteur (`portraitVu`) l'écarte encore. Un texte
 *  sorti des portraits (règle 20) n'y compte pas (le moteur). */
export async function portraitsVus(c: pg.ClientBase, cle: Buffer, joueurs: readonly string[], maintenant: Date): Promise<Map<string, Portrait>> {
  const jour = jourDeJeu(maintenant);
  const lignes = joueurs.length === 0 ? [] : (await c.query<{ joueur: string; texte: string; moment: 'entree' | 'jour'; chiffre: Buffer; jour: string | null }>(
    `SELECT r.joueur_id AS joueur, r.texte_id AS texte, r.moment, r.chiffre, k.jour::text AS jour
       FROM reponse r LEFT JOIN calendrier k ON k.texte_id = r.texte_id
      WHERE r.joueur_id = ANY ($1::uuid[]) AND (r.moment = 'entree' OR k.jour <= $2::date)`,
    [joueurs, ajouterJours(jour, -2)])).rows;
  const textes = await lireTextes(c, [...new Set(lignes.map((l) => l.texte))]);
  const parJoueur = new Map<string, ReponseDatee[]>(joueurs.map((j) => [j, []]));
  for (const l of lignes) {
    const t = textes.get(l.texte);
    const r = dechiffrerReponse(cle, l.joueur, l.texte, l.chiffre);
    if (t === undefined || r === null) throw new Error('cercle vu : une réponse ne s’ouvre pas');
    parJoueur.get(l.joueur)?.push({
      texte: texteMoteur(t), reponse: { niveau: r.position, raison: r.raison === 0 ? 'aucune' : r.raison },
      entree: l.moment === 'entree', jour: l.jour === null ? 0 : jourDeDateISO(l.jour), instant: 0,
    });
  }
  const D = jourDeDateISO(jour);
  return new Map(joueurs.map((j) => [j, portraitVu(parJoueur.get(j) ?? [], D)]));
}
