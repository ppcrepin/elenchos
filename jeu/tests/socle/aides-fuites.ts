// Le décor des tests de fuite avant 18h (revue de code du 21 décembre 2026, B1 et B2 ; CONTRAT.md, 1.4) : un cercle de
// trois proches inventés, Marie, Paul et Hugo, qui ont répondu aux textes T05 (mardi) et T06 (mercredi) ; un serveur
// monté le mercredi 21 octobre 2026 à 10h ; une session pour chacun. Marie devine avec la seule API, comme le ferait un
// joueur curieux ; la vérité (qui a écrit chaque carte) n'est lue que par l'administrateur de la base d'essai, pour
// vérifier ce qu'elle aurait pu en déduire.

import assert from 'node:assert/strict';
import { enTransaction } from '../../src/base/connexion.ts';
import type { Aujourdhui, EtapeDeviner } from '../../src/contrat.ts';
import { b64url, chiffrerReponse } from '../../src/serveur/crypto.ts';
import { instantParis } from '../../src/serveur/horloge.ts';
import { ouvrirSession } from '../../src/serveur/sessions.ts';
import { baseDeTest, CLE_IDENTITES_TEST, CLE_REPONSES_TEST, contenuPublic, nouveauJoueur, type BaseDeTest, type Joueur } from './aides.ts';
import { serveurDeTest, type ServeurDeTest } from './aides-serveur.ts';

export const NOMS = ['Marie', 'Paul', 'Hugo'] as const;
export type Nom = (typeof NOMS)[number];

export type DecorFuites = {
  base: BaseDeTest;
  s: ServeurDeTest;
  cercle: string;
  /** Le membre de chacun dans le cercle. */
  membre: Record<Nom, string>;
  /** Le jeton de session de chacun. */
  jeton: Record<Nom, string>;
  /** Une demande au nom de l'un d'eux ; échoue si la réponse n'est pas 200. */
  post(nom: Nom, chemin: string, corps: unknown): Promise<any>;
  /** L'auteur de chaque carte (nom), lu par l'administrateur : la vérité que Marie ne doit pas pouvoir déduire. */
  verite(cartes: readonly string[]): Promise<Map<string, Nom>>;
  /** Marie ouvre sa manche du jour ; rend ses cartes. */
  ouvrirLaManche(): Promise<Extract<EtapeDeviner, { ouverte: true }>>;
  fin(): Promise<void>;
};

export async function decorFuites(suffixe: string, cercle: string): Promise<DecorFuites> {
  const base = await baseDeTest('roles');
  await contenuPublic(base);
  const J = {} as Record<Nom, Joueur>;
  for (const nom of NOMS) J[nom] = await nouveauJoueur(base, `${nom}-${suffixe}`, nom.charAt(0));
  await base.admin.query("INSERT INTO cercle (id, intitule, entree_1, entree_2, entree_3) VALUES ($1, $2, 'T01', 'T02', 'T03')", [cercle, `Famille-${suffixe}`]);
  const membre = {} as Record<Nom, string>;
  const nomDe = new Map<string, Nom>();
  for (const [i, nom] of NOMS.entries()) {
    const r = await base.admin.query<{ id: string }>(`INSERT INTO membre (id, cercle_id, joueur_id, rond, createur, arrive_le)
      VALUES (gen_random_uuid(), $1, $2, $3, $4, $5) RETURNING id`, [cercle, J[nom].id, J[nom].rond, i === 0, new Date(Date.UTC(2026, 9, 5, 8, 0, i))]);
    membre[nom] = (r.rows[0] as { id: string }).id;
    nomDe.set(membre[nom], nom);
  }
  // Trois réponses différentes à chaque texte : chaque carte n'a qu'un auteur possible.
  const reponses: Record<Nom, [{ position: 1 | 2 | 3 | 4 | 5; raison: 0 | 1 | 2 | 3 | 4 }, { position: 1 | 2 | 3 | 4 | 5; raison: 0 | 1 | 2 | 3 | 4 }]> = {
    Marie: [{ position: 3, raison: 2 }, { position: 3, raison: 2 }],
    Paul: [{ position: 4, raison: 1 }, { position: 5, raison: 1 }],
    Hugo: [{ position: 2, raison: 3 }, { position: 1, raison: 3 }],
  };
  for (const nom of NOMS) {
    for (const [i, texte] of (['T05', 'T06'] as const).entries()) {
      await base.admin.query("INSERT INTO reponse (joueur_id, texte_id, moment, chiffre, consentement_id) VALUES ($1, $2, 'jour', $3, $4)",
        [J[nom].id, texte, chiffrerReponse(CLE_REPONSES_TEST, J[nom].id, texte, reponses[nom][i] as { position: 1 | 2 | 3 | 4 | 5; raison: 0 | 1 | 2 | 3 | 4 }), J[nom].consentement]);
    }
  }
  const s = await serveurDeTest(base, instantParis('2026-10-21', 10, 0), { CLE_REPONSES: b64url(CLE_REPONSES_TEST), CLE_IDENTITES: b64url(CLE_IDENTITES_TEST) });
  const jeton = {} as Record<Nom, string>;
  for (const nom of NOMS) {
    jeton[nom] = await enTransaction(base.module('comptes'), {}, (c) => ouvrirSession(c, s.config.secretSession as Buffer, J[nom].id, new Date('2027-03-01T00:00:00Z')));
  }
  const post = async (nom: Nom, chemin: string, corps: unknown) => {
    const r = await s.demande('POST', chemin, { jeton: jeton[nom], corps });
    assert.equal(r.statut, 200, `${chemin} ${r.texte}`);
    return r.json.donnees;
  };
  return {
    base, s, cercle, membre, jeton, post,
    async verite(cartes) {
      const l = await base.admin.query<{ id: string; auteur: string }>('SELECT id, auteur_membre_id AS auteur FROM carte WHERE id = ANY ($1::uuid[])', [cartes]);
      return new Map(l.rows.map((x) => [x.id, nomDe.get(x.auteur) as Nom]));
    },
    async ouvrirLaManche() {
      const a = (await post('Marie', '/api/deviner/ouvrir', { cercle })) as Aujourdhui;
      const e = a.etape as EtapeDeviner;
      assert.ok(e.type === 'deviner' && e.ouverte, JSON.stringify(a).slice(0, 200));
      return e as Extract<EtapeDeviner, { ouverte: true }>;
    },
    fin: async () => { await s.fin(); await base.fin(); },
  };
}
