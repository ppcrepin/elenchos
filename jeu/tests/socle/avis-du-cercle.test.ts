// La ligne de l'avis du cercle, servie par le vrai serveur HTTP, sur une base d'essai (règle 10 ; D-130 point 3 ; avis
// de Contenu, regle-10-aussi-vote-contenu.md ; avis de Back-end, regle-10-aussi-vote-backend.md, partie 3) :
// - les six cas de la ligne, par la route de la révélation : « aussi » adopté, « aussi » rejeté, « lui » adopté,
//   « lui » rejeté, « partagé » sous un texte adopté, « partagé » sous un texte rejeté. Marie est dans trois cercles :
//   l'un penche vers l'adoption, l'autre vers le rejet, le troisième est partagé ;
// - la ligne et le vote affiché viennent du même texte, dans la même étape : à chaque lecture, « aussi » porte le verbe
//   du titre du vote, « lui » l'autre (Back-end, contrainte 1) ;
// - la ligne suit le dernier vote enregistré, à chaque lecture, jamais une version datée : un vote corrigé par un vrai
//   import (un erratum « revele », C30) dans les 24 heures fait passer la révélation relue (« Revoir la révélation »)
//   de « Texte adopté. » à « Texte rejeté. » puis « Ton cercle, lui, l'aurait adopté. », alors que l'ancien vote reste
//   rangé dans `texte_version`, daté pour un jour de jeu qui suit celui du texte (Back-end, contraintes 3 et 4) ;
// - la ligne n'est jamais rangée en base : aucune table ne la contient après ces lectures (Back-end, contrainte 2) ;
// - un rejet de procédure (une motion de rejet adoptée par les partisans du texte, que C9 admet encore) : la ligne suit
//   « Texte rejeté. », à la lettre de D-130. Ce test constate ; il ne tranche rien (le choix de ne plus servir ces
//   textes est ailleurs : avis de Contenu, partie 3).
// Textes, joueurs et réponses sont inventés (lot inventé, jamais le vrai lot).

import assert from 'node:assert/strict';
import { after, before, describe, test } from 'node:test';
import { enTransaction } from '../../src/base/connexion.ts';
import type { EtapeRevelation, FichierTextes, Revelation } from '../../src/contrat.ts';
import { empreinteDuTexte } from '../../src/serveur/controles-textes.ts';
import { b64url, chiffrerReponse } from '../../src/serveur/crypto.ts';
import { ajouterJours, instantParis } from '../../src/serveur/horloge.ts';
import { typographier } from '../../src/serveur/phrases.ts';
import { ouvrirSession } from '../../src/serveur/sessions.ts';
import { importerLot } from '../../src/serveur/textes.ts';
import { lotDeLancement, lotInvente } from '../../outils/lot-invente.ts';
import { baseDeTest, CLE_REPONSES_TEST, nouveauJoueur, type BaseDeTest, type Joueur } from './aides.ts';
import { serveurDeTest, type ServeurDeTest } from './aides-serveur.ts';

const P = '2026-10-12'; // un lundi : le texte de rang k est celui du jour de jeu P + k
// Le texte de rang 1, « T04 », est adopté dans le lot inventé ; son jour de jeu est le mardi 13 ; sa révélation, le
// mercredi 14 à 18h, vaut jusqu'au jeudi 18h. Aucun dimanche : pas de titres dans la révélation.
const TEXTE = 'T04';
const JOUR_DU_TEXTE = ajouterJours(P, 1);
const REVELE = ajouterJours(P, 2);
const LENDEMAIN = ajouterJours(REVELE, 1);
const A_PARIS = (jour: string, h: number, m = 0) => instantParis(jour, h, m);

type Vote = FichierTextes['textes'][number]['vote'];
const LIGNE = {
  aussiAdopte: "Ton cercle aussi l'aurait adopté.", aussiRejete: "Ton cercle aussi l'aurait rejeté.",
  luiAdopte: "Ton cercle, lui, l'aurait adopté.", luiRejete: "Ton cercle, lui, l'aurait rejeté.",
  partage: 'Ton cercle, lui, était partagé.',
} as const;

describe('la ligne de l’avis du cercle, servie par la révélation (règle 10 ; D-130 point 3)', () => {
  let base: BaseDeTest;
  let s: ServeurDeTest;
  let courant: FichierTextes;
  let jeton = '';
  const J: Record<string, Joueur> = {};
  // Marie répond Neutre : elle compte dans ses trois cercles sans pencher. Le milieu de « Pour-Q4 » (3, 4, 4, 5) est
  // Favorable ; celui de « Contre-Q4 » (1, 2, 2, 3), Défavorable ; celui de « Partage-Q4 » (2, 3, 4), Neutre.
  const CERCLES = [
    { id: '00000000-0000-4000-8000-0000000a4c01', nom: 'Pour-Q4', membres: [['Ana', 4], ['Ben', 4], ['Cy', 5]] },
    { id: '00000000-0000-4000-8000-0000000a4c02', nom: 'Contre-Q4', membres: [['Dan', 2], ['Eva', 2], ['Fil', 1]] },
    { id: '00000000-0000-4000-8000-0000000a4c03', nom: 'Partage-Q4', membres: [['Gil', 2], ['Hel', 4]] },
  ] as const;

  /** L'étape du vote de la révélation de Marie, lue à l'instant donné : le titre du vote, et la ligne de chaque cercle.
   *  À chaque lecture, la ligne s'accorde au titre qu'elle suit : « aussi » en porte le verbe, « lui » l'autre. */
  const vote = async (quand: Date) => {
    s.horloge.regler(quand);
    const r = await s.demande('GET', '/api/revelation', { jeton });
    assert.equal(r.statut, 200, r.texte);
    const e = (r.json.donnees as Revelation).etapes.find((x): x is Extract<EtapeRevelation, { type: 'vote' }> => x.type === 'vote');
    assert.ok(e, 'une étape du vote');
    const verbe = e.vote.titre === typographier('Texte adopté.') ? 'adopté' : 'rejeté';
    const autre = verbe === 'adopté' ? 'rejeté' : 'adopté';
    for (const a of e.avis) {
      const l = a.avis.ligne;
      assert.ok(l === typographier(LIGNE.partage) || l === typographier(`Ton cercle aussi l'aurait ${verbe}.`)
        || l === typographier(`Ton cercle, lui, l'aurait ${autre}.`), `« ${l} » sous « ${e.vote.titre} »`);
    }
    return { titre: e.vote.titre, lignes: Object.fromEntries(e.avis.map((a) => [a.cercle.nom, a.avis.ligne])) };
  };
  const attendu = (titre: string, pour: string, contre: string) =>
    ({ titre: typographier(titre), lignes: { 'Pour-Q4': typographier(pour), 'Contre-Q4': typographier(contre), 'Partage-Q4': typographier(LIGNE.partage) } });

  /** Corrige le vote du texte par un vrai import, à l'instant donné : un erratum « revele », qui laisse changer le vote
   *  d'un texte déjà ouvert (C30). Le lot importé devient le lot courant. */
  const corriger = async (maintenant: Date, nouveau: Vote, mot: string) => {
    const lot = structuredClone(courant) as any;
    const t = lot.textes.find((x: any) => x.id === TEXTE);
    t.vote = { ...nouveau };
    t.erratum = { date: maintenant.toISOString().slice(0, 10), sorte: 'revele', texte: `le vote inventé était ${mot}` };
    for (const x of lot.textes) x.empreinte = empreinteDuTexte(x);
    const r = await importerLot(base.module('proprietaire'), {
      octets: Buffer.from(JSON.stringify(lot)), confirmations: new Set(), premierJour: P, maintenant, enLigne: false,
    });
    assert.equal(r.issue, 'importe', r.issue === 'refuse' ? `${r.controle} ${r.motif}` : '');
    courant = lot as FichierTextes;
  };
  const voteDuLot = () => courant.textes.find((x) => x.id === TEXTE)?.vote as Vote;

  /** Les tables de la base dont une ligne contient une ligne de l'avis du cercle, droite ou typographiée. */
  const tablesAvecLaLigne = async () => {
    const tables = (await base.admin.query<{ t: string }>('SELECT tablename AS t FROM pg_tables WHERE schemaname = $1', [base.schema])).rows.map((x) => x.t);
    const motifs = ['%aurait adopt%', '%aurait rejet%', '%tait partag%', '%Ton cercle%'];
    const trouvees: string[] = [];
    for (const t of tables) {
      const n = (await base.admin.query<{ n: number }>(`SELECT count(*)::int AS n FROM "${t}" x WHERE x::text ILIKE ANY ($1::text[])`, [motifs])).rows[0]?.n ?? 0;
      if (n > 0) trouvees.push(t);
    }
    return trouvees;
  };

  before(async () => {
    base = await baseDeTest('roles');
    // Un lot de lancement de sept jours (D-075) : chaque premier mot de titre n'y sert qu'une fois, et un vote corrigé ne
    // fait pas d'une forme du titre une annonce du vote (C21), ce qu'il ferait dans un lot de 63 jours où les votes du
    // lot inventé alternent.
    courant = lotDeLancement(lotInvente({ premierJour: P }), 7);
    const r = await importerLot(base.module('proprietaire'), {
      octets: Buffer.from(JSON.stringify(courant)), confirmations: new Set(), premierJour: P, maintenant: new Date('2026-10-01T08:00:00Z'), enLigne: false,
    });
    assert.equal(r.issue, 'importe');
    assert.equal(voteDuLot().issue, 'adopte');
    await base.module('proprietaire').query('INSERT INTO carte_accord (version, empreinte, nouvel_accord) VALUES (1, $1, true)', ['c'.repeat(64)]);
    const repondre = async (j: Joueur, position: number) => base.admin.query(
      'INSERT INTO reponse (joueur_id, texte_id, moment, chiffre, consentement_id) VALUES ($1, $2, $3, $4, $5)',
      [j.id, TEXTE, 'jour', chiffrerReponse(CLE_REPONSES_TEST, j.id, TEXTE, { position, raison: 1 } as never), j.consentement]);
    J.Marie = await nouveauJoueur(base, 'Marie-Q4', 'M');
    await repondre(J.Marie, 3);
    for (const [i, k] of CERCLES.entries()) {
      await base.admin.query("INSERT INTO cercle (id, intitule, entree_1, entree_2, entree_3) VALUES ($1, $2, 'T01', 'T02', 'T03')", [k.id, k.nom]);
      const membres = [['Marie', 3], ...k.membres] as const;
      for (const [rang, [nom, position]] of membres.entries()) {
        if (J[nom] === undefined) {
          J[nom] = await nouveauJoueur(base, `${nom}-Q4`, nom[0] as string);
          await repondre(J[nom] as Joueur, position);
        }
        await base.admin.query('INSERT INTO membre (id, cercle_id, joueur_id, rond, createur, arrive_le) VALUES (gen_random_uuid(), $1, $2, $3, $4, $5)',
          [k.id, (J[nom] as Joueur).id, (J[nom] as Joueur).rond, rang === 0, new Date(Date.UTC(2026, 9, 5, 8, i, rang))]);
      }
    }
    s = await serveurDeTest(base, A_PARIS(REVELE, 8), { CLE_REPONSES: b64url(CLE_REPONSES_TEST) });
    jeton = await enTransaction(base.module('comptes'), {}, (c) =>
      ouvrirSession(c, s.config.secretSession as Buffer, (J.Marie as Joueur).id, new Date('2027-03-01T00:00:00Z')));
  });
  after(async () => {
    await s?.fin();
    await base?.fin();
  });

  test('les six cas, par la route ; le vote corrigé de « adopté » à « rejeté », la révélation relue donne la nouvelle ligne', async () => {
    // Le texte adopté : « aussi » pour le cercle qui penche vers l'adoption, « lui » pour l'autre, « partagé » inchangé.
    const avant = attendu('Texte adopté.', LIGNE.aussiAdopte, LIGNE.luiRejete);
    assert.deepEqual(await vote(A_PARIS(REVELE, 18, 5)), avant);
    // Relue, sans correction : la même.
    assert.deepEqual(await vote(A_PARIS(REVELE, 21)), avant);

    // Le jeudi à 9h, dans les 24 heures : le vote corrigé, le texte rejeté.
    await corriger(A_PARIS(LENDEMAIN, 9), { ...voteDuLot(), issue: 'rejete', etape: 'aucune' }, "une adoption, c'était un rejet");
    // L'ancien vote reste rangé, daté pour un jour de jeu qui suit celui du texte : une lecture par version (`texteAu`)
    // y trouverait encore « adopté » pour le jour du texte.
    const versions = (await base.admin.query<{ issue: string; le: string }>(
      "SELECT contenu->'vote'->>'issue' AS issue, remplacee_le::text AS le FROM texte_version WHERE texte_id = $1", [TEXTE])).rows;
    assert.equal(versions.length, 1);
    assert.equal(versions[0]?.issue, 'adopte');
    assert.ok((versions[0]?.le as string) > JOUR_DU_TEXTE, `${versions[0]?.le} après ${JOUR_DU_TEXTE}`);
    // « Revoir la révélation » relit la route : « Texte rejeté. » puis « Ton cercle, lui, l'aurait adopté. ».
    assert.deepEqual(await vote(A_PARIS(LENDEMAIN, 9, 5)), attendu('Texte rejeté.', LIGNE.luiAdopte, LIGNE.aussiRejete));

    // La ligne n'est rangée nulle part en base.
    assert.deepEqual(await tablesAvecLaLigne(), []);
    // Contre-épreuve de la recherche : une ligne rangée exprès dans une table est trouvée.
    await base.admin.query('UPDATE cercle SET intitule = $2 WHERE id = $1', [CERCLES[0].id, typographier(LIGNE.luiAdopte)]);
    assert.deepEqual(await tablesAvecLaLigne(), ['cercle']);
    await base.admin.query('UPDATE cercle SET intitule = $2 WHERE id = $1', [CERCLES[0].id, CERCLES[0].nom]);
  });

  test('un rejet de procédure : la ligne suit « Texte rejeté. », à la lettre de D-130 (constaté, rien de tranché)', async () => {
    // Une motion de rejet préalable adoptée par les partisans du texte (C9 n'admet `rejetDeProcedure` que pour elle). Le
    // scrutin dit « a adopté » (la motion) ; le vote enregistré, celui que l'écran écrit, est « rejeté » (le texte).
    await corriger(A_PARIS(LENDEMAIN, 10), { ...voteDuLot(), objet: 'motion', issue: 'rejete', etape: 'aucune', rejetDeProcedure: true },
      'une motion de rejet de procédure');
    assert.deepEqual(await vote(A_PARIS(LENDEMAIN, 10, 5)), attendu('Texte rejeté.', LIGNE.luiAdopte, LIGNE.aussiRejete));
  });
});
