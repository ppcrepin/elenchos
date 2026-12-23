// Le portrait d'un joueur, tiré de toutes ses réponses (règles 17 à 19), tel que le bilan d'entrée et Moi le lisent.
// « Moi, réduit » (23 décembre 2026 ; rapports `docs/etape-6/rapports/premier-jour-ux.md`, partie 3, et
// `premier-jour-game-design.md`, partie 2) : ce calcul vivait dans la route du bilan (`GET /api/entree/bilan`,
// routes/entree.ts) ; il en sort pour que `GET /api/moi` (routes/moi.ts) lise exactement le même, sans copie.
// « Emporter mes données » (emporter.ts) garde le sien : il lit les réponses une fois pour tout son fichier.
//
// Il ne fait que lire, dans la transaction que la route a ouverte au nom du joueur (../transaction.ts) : ses réponses
// à lui, que la base lui rend toujours (`reponse_jeu_lecture`), et les textes.

import type pg from 'pg';
import { portrait } from '../regles/portrait.ts';
import type { CodeTension, Portrait, ReponseDatee } from '../regles/types.ts';
import { dechiffrerReponse } from './crypto.ts';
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
