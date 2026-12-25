// La phrase de la semaine, un curseur devenu net par dimanche (règle 18, forme 1, précisée par D-122 ; src/regles/phrases.ts,
// src/serveur/badges.ts), sur une base d'essai et par le vrai serveur HTTP :
// - deux tensions devenues nettes la même semaine : l'une ce dimanche, l'autre le dimanche suivant, puis « Cette
//   semaine, … », sans redite (Ada) ;
// - trois d'un coup : une par dimanche, dans l'ordre de la règle (la plus éloignée de 1/2, puis le plus grand W, puis
//   l'ordre des tensions) ; un dimanche sans révélation ne garde rien et ne fait rien avancer (Bea) ;
// - une tension annoncée qui cesse d'être nette (un texte sorti des portraits, comme J10) sort de la lecture gardée ;
//   redevenue nette, elle est annoncée de nouveau (Cléo ; D-122, lecture retenue par délégation le 24 décembre) ;
// - un curseur net de centre exactement 1/2 n'entre pas en lice ; il y entre quand il s'en écarte (Dina). Relue, une
//   tension que la réponse en retard met exactement à 1/2 n'est pas redite, et reste annoncée (Odile ; revue du lot 3,
//   septième tour, remarque 3) ;
// - seule la première lecture du dimanche annonce une tension. Relue, la phrase redit cette tension, encore nette ; une
//   tension rendue nette par une réponse en retard attend le dimanche suivant (Éli ; Game design, 24 décembre, option 1).
//   Le même cas après un résumé de la semaine, Hugo, est dans badges.test.ts ;
// - la garde du retard (Game design, 24 décembre, la règle finale) : relue, la phrase ne redit pas une tension que la
//   réponse en retard du dimanche a fait changer de côté, et cette tension reste annoncée (Théo) ; le prix, une tension
//   lue après sa réponse en retard et qui, sans elle, était nette de l'autre côté, pas redite (Pia) ; sans cette
//   réponse, la tension n'était pas nette : redite, même passée de l'autre côté (le Hugo de Game design, précision de
//   Back-end) ; sans elle, la tension était nette mais de centre exactement 1/2 : redite, le côté n'est pas regardé
//   (Vera ; revue du lot 3, huitième tour, constat 2) ; une réponse en retard sur une autre tension ne fait rien taire
//   (Ugo) ; seule la réponse en retard de ce dimanche compte : une réponse en retard d'un jour plus ancien ne fait rien
//   taire (Wil), et ne sort pas du portrait sans elle quand le dimanche en a une (Xavier) ; revue du lot 3, neuvième
//   tour, constat 4 ;
// - une tension annoncée à 18h qui n'est plus nette à la relecture : aucune autre n'est annoncée ce dimanche-là (Kim) ;
// - « encore flou » à 18h05, puis une réponse en retard : relue, la révélation n'a plus de phrase, et sa reprise tient
//   (Léa) ;
// - deux lectures en même temps, rejouées pas à pas, sans minuterie : une lecture commencée avant la première lecture
//   qui annonce une tension, sur un portrait d'avant une réponse en retard, ne la retire pas (Ivo : deux premières
//   lectures) ; une relecture ne remet pas une tension qu'une autre vient de retirer (Jo) ; revue du lot 3, sixième
//   tour, constat 3, et septième tour, remarque 2 ;
// - une ligne que le code n'écrit pas (deux tensions du jour, ou sans liste d'avant) : relue, aucune tension n'est
//   annoncée (Rémi) ;
// - le même dimanche, une tension d'avant qui n'est plus nette sort aussi de la liste d'avant, qui reste ainsi parmi les
//   annoncées ; sans son droit, cette écriture échoue sans rien casser (Fanny ; Juridique, 24 décembre, partie 4) ;
// - « Emporter mes données » (`phrase_de_la_semaine`, Juridique, 24 décembre) : une tension plus nette y reste jusqu'au
//   dimanche ouvert suivant, puis en sort, des deux listes ; redevenue nette, elle y revient ; un dimanche sans
//   révélation ne change rien ; un premier dimanche qui donne « Cette semaine, … » laisse les deux listes vides (Gil) ;
// - une application d'avant, ou une page Chrome restée ouverte sur une version d'avant, ne reçoit pas la phrase sans
//   curseur ; la page de cette version la reçoit ; avec un curseur, tous la reçoivent ; la lecture du dimanche se garde
//   de même (Rosa, Omar, Paule ; Front-end, annonce-integration3-frontend.md, partie 2 ; Back-end,
//   annonce-integration3-backend.md, question 5).
// Chaque joueur est dans son cercle, avec deux membres qui ne répondent jamais (le cercle dort) : sa révélation existe
// parce qu'il a répondu au texte du samedi. Textes, joueurs et réponses sont inventés (lot inventé, jamais le vrai lot).

import assert from 'node:assert/strict';
import { after, before, describe, test } from 'node:test';
import type pg from 'pg';
import { enTransaction, nomRole } from '../../src/base/connexion.ts';
import type { EtapeRevelation, FichierTextes, Revelation } from '../../src/contrat.ts';
import type { CodeTension } from '../../src/regles/types.ts';
import { phraseDuDimanche, type PhraseDuDimanche } from '../../src/serveur/badges.ts';
import { connaitPhraseSansCurseur } from '../../src/serveur/routes/revelation.ts';
import { b64url, chiffrerReponse } from '../../src/serveur/crypto.ts';
import { instantParis } from '../../src/serveur/horloge.ts';
import { typographier } from '../../src/serveur/phrases.ts';
import { ouvrirSession } from '../../src/serveur/sessions.ts';
import { importerLot } from '../../src/serveur/textes.ts';
import { lotInvente } from '../../outils/lot-invente.ts';
import { baseDeTest, CLE_REPONSES_TEST, commeJoueur, nouveauJoueur, type BaseDeTest, type Joueur } from './aides.ts';
import { ADRESSE_PUBLIQUE, serveurDeTest, type ServeurDeTest } from './aides-serveur.ts';

/** `GET /api/revelation` est lue par une page de la porte web de cette version (CONTRAT.md, partie 12, C3) : un écran
 *  qui sait dessiner la phrase de la semaine sans curseur (`connaitPhraseSansCurseur`). Une application ou une page
 *  d'avant ne la reçoit pas : phrase-semaine.test.ts, « une application d'avant… ». */
const ENTETES_WEB = { 'elenchos-porte': 'web', 'elenchos-ecrans': '1', 'sec-fetch-site': 'same-origin' } as const;
const PAR_LA_PORTE = (chemin: string) => (chemin === '/api/revelation' ? { origine: ADRESSE_PUBLIQUE, entetes: ENTETES_WEB } : {});

// ------------------------------------------------------------------------------------------------------------------
// Le décor : le texte de rang k (« T{k+3} ») est celui du jour P + k ; P est un samedi, et le jour P + k est un dimanche
// quand k vaut 1, 8, 15, …, 57. Les textes du samedi (k multiple de 7) portent sur la décision locale (L), le remplissage :
// chacun en a au plus quatre, jamais net. Les autres tournent sur S, EM, P et T, deux ou une fois par semaine :
//   S : 1, 5, 10, 15, 19, 24, 29, 33, 38, 43, 47, 52, 57, 61
//   EM : 2, 6, 11, 16, 20, 25, 30, 34, 39, 44, 48, 53, 58, 62
//   P : 3, 8, 12, 17, 22, 26, 31, 36, 40, 45, 50, 54, 59
//   T : 4, 9, 13, 18, 23, 27, 32, 37, 41, 46, 51, 55, 60
// Seule Cléo répond aux textes T : le retrait de l'un d'eux ne touche qu'elle.

const P = '2026-10-17';
const JOUR = (n: number) => { const d = new Date(`${P}T12:00:00Z`); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
const T = (rang: number) => `T${String(rang + 3).padStart(2, '0')}`;
const A_PARIS = (jour: string, h: number, m = 0) => instantParis(jour, h, m);
const TENSION_DU_RANG = (k: number): CodeTension => (k % 7 === 0 ? 'L' : (['S', 'EM', 'P', 'T'] as const)[(k - Math.floor(k / 7) - 1) % 4] as CodeTension);
const RANGS = (t: CodeTension, jusqua: number) => Array.from({ length: jusqua }, (_x, i) => i + 1).filter((k) => TENSION_DU_RANG(k) === t);

/** Un arbitrage net vers le pôle 0 (Favorable · R1), vers le pôle 1 (Défavorable · R3). */
const POLE = [{ position: 4, raison: 1 }, { position: 2, raison: 3 }] as const;
/** Un penchant (w = 1/2, une raison sans pôle) vers le pôle 0 (Favorable · R2), vers le pôle 1 (Défavorable · R4). */
const PENCHANT = [{ position: 4, raison: 2 }, { position: 2, raison: 4 }] as const;
/** Une réponse : un arbitrage net vers le pôle 0 ou 1, ou un penchant vers l'un d'eux (« p0 », « p1 »). */
type Vers = 0 | 1 | 'p0' | 'p1';
const REPONSE = (v: Vers) => (v === 'p0' ? PENCHANT[0] : v === 'p1' ? PENCHANT[1] : POLE[v]);
/** Les tensions en huit bits, dans l'ordre des tensions (`portrait_dimanche`). */
const BIT = { S: 1, EM: 2, P: 8, T: 16 } as const;

/** Les tensions telles que les nomme « Emporter mes données » (emporter.ts). */
const NOM = {
  S: typographier('entre la sécurité et la liberté'),
  EM: typographier('entre l’égalité et le mérite'),
  P: typographier('entre la précaution et l’innovation'),
  T: typographier('entre la tradition et le changement'),
} as const;

const NETTE = {
  S: typographier('Entre sécurité et liberté, tu choisis le plus souvent la sécurité.'),
  EM: typographier('Entre égalité et mérite, tu choisis le plus souvent l’égalité.'),
  P: typographier('Entre précaution et innovation, tu choisis le plus souvent l’innovation.'),
  T: typographier('Entre tradition et changement, tu choisis le plus souvent la tradition.'),
} as const;

async function poserLesTextes(base: BaseDeTest): Promise<void> {
  const lot: FichierTextes = lotInvente({ premierJour: P });
  const r = await importerLot(base.module('proprietaire'), {
    octets: Buffer.from(JSON.stringify(lot)), confirmations: new Set(), premierJour: P, maintenant: new Date('2026-10-01T08:00:00Z'), enLigne: false,
  });
  assert.equal(r.issue, 'importe');
  for (let k = 1; k <= 63; k++) {
    const l = (await base.admin.query<{ contenu: Record<string, any> }>('SELECT contenu FROM texte WHERE id = $1', [T(k)])).rows[0];
    assert.ok(l);
    const c = l.contenu;
    (['pour', 'pour', 'contre', 'contre'] as const).forEach((cote, i) => { c.raisons[i].cote = cote; c.raisons[i].pole = [0, 'aucun', 1, 'aucun'][i]; });
    c.ordreRaisons = ['r1', 'r2', 'r3', 'r4'];
    c.titre = `Texte ${k}`;
    await base.admin.query('UPDATE texte SET tension = $3, sens = 0, contenu = $2 WHERE id = $1', [T(k), JSON.stringify(c), TENSION_DU_RANG(k)]);
  }
}

type Etape<K extends EtapeRevelation['type']> = Extract<EtapeRevelation, { type: K }>;

describe('la phrase de la semaine : un curseur devenu net par dimanche (D-122)', () => {
  let base: BaseDeTest;
  let s: ServeurDeTest;
  const J: Record<string, Joueur> = {};
  const jetons = new Map<string, string>();
  const n = (nom: string) => J[nom] as Joueur;

  const appel = async (nom: string, methode: 'GET' | 'POST', chemin: string, corps?: unknown) => {
    let jeton = jetons.get(nom);
    if (!jeton) {
      jeton = await enTransaction(base.module('comptes'), {}, (c) =>
        ouvrirSession(c, s.config.secretSession as Buffer, n(nom).id, new Date('2027-03-01T00:00:00Z')));
      jetons.set(nom, jeton);
    }
    return s.demande(methode, chemin, { jeton, ...(corps === undefined ? {} : { corps }), ...PAR_LA_PORTE(chemin) });
  };

  /** Un joueur dans son cercle endormi, avec deux membres à lui qui ne répondent jamais (trois cercles au plus chacun,
   *  règle 3), et ses réponses : [rang, pôle]. */
  const joueur = async (nom: string, i: number, reponses: readonly (readonly [number, Vers])[]) => {
    J[nom] = await nouveauJoueur(base, `${nom}-D122`, nom[0] as string);
    for (const [m, rond] of [[`${nom}-muet1`, 'M'], [`${nom}-muet2`, 'N']] as const) J[m] = await nouveauJoueur(base, `${m}-D122`, rond);
    const cercle = `00000000-0000-4000-8000-0000000f6d${String(i).padStart(2, '0')}`;
    await base.admin.query("INSERT INTO cercle (id, intitule, entree_1, entree_2, entree_3) VALUES ($1, $2, 'T01', 'T02', 'T03')", [cercle, `Dort-${i}`]);
    for (const [j, m] of [nom, `${nom}-muet1`, `${nom}-muet2`].entries()) {
      await base.admin.query('INSERT INTO membre (id, cercle_id, joueur_id, rond, createur, arrive_le) VALUES (gen_random_uuid(), $1, $2, $3, $4, $5)',
        [cercle, n(m).id, n(m).rond, j === 0, new Date(Date.UTC(2026, 9, 5, 13, i, j))]);
    }
    const repondre = async (l: readonly (readonly [number, Vers])[]) => {
      for (const [k, vers] of l) {
        await base.admin.query("INSERT INTO reponse (joueur_id, texte_id, moment, chiffre, consentement_id) VALUES ($1, $2, 'jour', $3, $4)",
          [n(nom).id, T(k), chiffrerReponse(CLE_REPONSES_TEST, n(nom).id, T(k), REPONSE(vers) as never), n(nom).consentement]);
      }
    };
    await repondre(reponses);
    return {
      repondre,
      /** La phrase de la révélation du dimanche k, lue à h:m ; null sans phrase ; 'rien_a_reveler' sans révélation. */
      lire: async (k: number, h = 18, m = 5): Promise<string | null> => {
        s.horloge.regler(A_PARIS(JOUR(k), h, m));
        const r = await appel(nom, 'GET', '/api/revelation');
        if (r.json.erreur === 'rien_a_reveler') return 'rien_a_reveler';
        assert.equal(r.statut, 200, r.texte);
        const e = (r.json.donnees as Revelation).etapes.find((x): x is Etape<'phrase_semaine'> => x.type === 'phrase_semaine');
        return e?.phrase ?? null;
      },
      gardee: async () => (await base.admin.query<{ jour: string; nettes: number; avant: number | null }>(
        'SELECT jour::text AS jour, nettes, nettes_avant AS avant FROM portrait_dimanche WHERE joueur_id = $1', [n(nom).id])).rows,
    };
  };
  const ligne = (k: number, annoncees: number, avant: number) => [{ jour: JOUR(k), nettes: annoncees, avant }];
  /** `phrase_de_la_semaine` dans « Emporter mes données », demandé au jour k, à 12h. */
  const fichier = async (nom: string, k: number) => {
    s.horloge.regler(A_PARIS(JOUR(k), 12));
    const r = await appel(nom, 'GET', '/api/reglages/donnees');
    assert.equal(r.statut, 200, r.texte);
    return JSON.parse((r.json.donnees as { contenu: string }).contenu).phrase_de_la_semaine;
  };
  const exporte = (k: number, annoncees: readonly string[], avant: readonly string[]) =>
    ({ dimanche: JOUR(k), tensions_deja_annoncees: annoncees, tensions_annoncees_avant_ce_dimanche: avant });
  const tout = (t: CodeTension, jusqua: number, pole: 0 | 1 = 0) => RANGS(t, jusqua).map((k) => [k, pole] as const);
  /** Une lecture de la phrase faite à part, comme la route la fait (badges.ts), dans sa propre transaction : sa phrase,
   *  son écriture, et l'écriture faite tout de suite si `ecrire`. `pause`, s'il est donné, s'exécute juste après la
   *  requête de ses réponses : ce qui s'y passe arrive entre deux de ses lectures. */
  const lectureAPart = async (nom: string, k: number, o: { pause?: () => Promise<void>; ecrire?: boolean } = {}) => {
    let pauses = 0;
    const r = await commeJoueur(base, n(nom).id, async (c) => {
      const vue = o.pause === undefined ? c : new Proxy(c, {
        get(cible, nomPropriete) {
          if (nomPropriete !== 'query') { const v = Reflect.get(cible, nomPropriete, cible); return typeof v === 'function' ? v.bind(cible) : v; }
          return async (...args: unknown[]) => {
            const resultat = await (cible.query as (...a: unknown[]) => Promise<unknown>)(...args);
            if (pauses === 0 && typeof args[0] === 'string' && /FROM reponse r JOIN texte/.test(args[0])) { pauses++; await o.pause?.(); }
            return resultat;
          };
        },
      });
      const ph: PhraseDuDimanche = await phraseDuDimanche(vue as pg.PoolClient, CLE_REPONSES_TEST, n(nom).id, JOUR(k));
      if (o.ecrire === true && ph.garde !== null) await c.query(ph.garde.texte, [...ph.garde.valeurs]);
      return ph;
    }, undefined, A_PARIS(JOUR(k), 18, 7));
    if (o.pause !== undefined) assert.equal(pauses, 1, 'la pause a eu lieu juste après la requête des réponses');
    return r;
  };
  /** L'écriture d'une lecture faite à part, plus tard, sur la ligne telle qu'elle est alors : ce que la base fait d'un
   *  UPDATE qui attend la fin d'un autre (READ COMMITTED). */
  const ecrire = (nom: string, g: PhraseDuDimanche['garde']) => g === null ? Promise.resolve()
    : commeJoueur(base, n(nom).id, async (c) => { await c.query(g.texte, [...g.valeurs]); });
  /** Répondre ouvert à 17h58 sur le texte du dimanche k ; la réponse en retard, envoyée à 18h08. */
  const ouvrir = async (nom: string, k: number) => {
    s.horloge.regler(A_PARIS(JOUR(k), 17, 58));
    assert.deepEqual((await appel(nom, 'POST', '/api/repondre/ouvrir', { texte: T(k) })).json.donnees, { note: true });
  };
  const enRetard = async (nom: string, k: number, pole: 0 | 1 = 0) => {
    s.horloge.regler(A_PARIS(JOUR(k), 18, 8));
    const r = await appel(nom, 'POST', '/api/repondre', { texte: T(k), position: POLE[pole].position, raison: POLE[pole].raison });
    assert.equal(r.statut, 200, r.texte);
    assert.notEqual(r.json.donnees.enRetard, null, 'acceptée, en retard');
  };

  before(async () => {
    base = await baseDeTest('roles');
    await poserLesTextes(base);
    await base.module('proprietaire').query('INSERT INTO carte_accord (version, empreinte, nouvel_accord) VALUES (1, $1, true)', ['c'.repeat(64)]);
    s = await serveurDeTest(base, A_PARIS(JOUR(1), 8), { CLE_REPONSES: b64url(CLE_REPONSES_TEST), VOIE_WEB: 'oui' });
  });
  after(async () => {
    await s?.fin();
    await base?.fin();
  });

  test('deux tensions devenues nettes la même semaine : l’une ce dimanche, l’autre le dimanche suivant, puis « Cette semaine, … », sans redite (Ada)', async () => {
    // Sécurité et égalité deviennent nettes la même semaine (leurs huitièmes réponses, aux rangs 33 et 34). Le 22 novembre
    // (rang 36), même éloignement de 1/2, même W : l'ordre des tensions dit sécurité.
    const x = await joueur('Ada', 1, [...tout('S', 62), ...tout('EM', 62), [35, 0], [42, 0], [49, 0]]);
    assert.equal(await x.lire(36), NETTE.S);
    assert.deepEqual(await x.gardee(), ligne(36, BIT.S, 0));
    // Relue le soir même, la phrase ne change pas : elle se compare toujours aux tensions annoncées d'avant ce dimanche.
    assert.equal(await x.lire(36, 21), NETTE.S);
    assert.deepEqual(await x.gardee(), ligne(36, BIT.S, 0));
    // Le dimanche suivant : l'égalité, qui attendait. Avant D-122, la ligne gardait toutes les tensions nettes, et
    // l'égalité n'était jamais dite.
    assert.equal(await x.lire(43), NETTE.EM);
    assert.deepEqual(await x.gardee(), ligne(43, BIT.S | BIT.EM, BIT.S));
    // Puis plus rien en lice : le résumé de la semaine (égalité : deux réponses, 44 et 48 ; sécurité : une, 47).
    assert.equal(await x.lire(50), typographier('Cette semaine, entre égalité et mérite, tu as le plus souvent choisi l’égalité.'));
    assert.deepEqual(await x.gardee(), ligne(50, BIT.S | BIT.EM, BIT.S | BIT.EM));
  });

  test('trois d’un coup : une par dimanche, dans l’ordre de la règle ; un dimanche sans révélation ne garde rien et ne fait rien avancer (Bea)', async () => {
    // Au 22 novembre (rang 36), trois curseurs nets, aucun annoncé : sécurité (W = 8, une liberté : c = 1/4), égalité
    // (W = 8, c = 1/6) et innovation (W = 8, c = 5/6). Égalité et innovation sont à 1/3 de 1/2, avec le même W : l'ordre
    // des tensions dit égalité. Sécurité, à 1/4, vient après elles, bien que première dans l'ordre des tensions.
    const x = await joueur('Bea', 2, [[1, 1], ...tout('S', 62).slice(1), ...tout('EM', 62), ...tout('P', 62, 1), [35, 0], [42, 0], [56, 0]]);
    assert.equal(await x.lire(29), 'rien_a_reveler');
    assert.deepEqual(await x.gardee(), []);
    assert.equal(await x.lire(36), NETTE.EM);
    assert.deepEqual(await x.gardee(), ligne(36, BIT.EM, 0));
    // Le 29 novembre : innovation (W = 9, c = 11/13, à 9/26 de 1/2) passe devant sécurité (W = 10, c = 3/14, à 2/7).
    assert.equal(await x.lire(43), NETTE.P);
    assert.deepEqual(await x.gardee(), ligne(43, BIT.EM | BIT.P, BIT.EM));
    assert.deepEqual(await fichier('Bea', 46), exporte(43, [NOM.EM, NOM.P], [NOM.EM]));
    // Le 6 décembre, pas de révélation (pas de réponse au texte du samedi) : rien n'est gardé, sécurité attend, et le
    // fichier ne change pas.
    assert.equal(await x.lire(50), 'rien_a_reveler');
    assert.equal(await x.lire(50, 21), 'rien_a_reveler');
    assert.deepEqual(await x.gardee(), ligne(43, BIT.EM | BIT.P, BIT.EM));
    assert.deepEqual(await fichier('Bea', 51), exporte(43, [NOM.EM, NOM.P], [NOM.EM]));
    // Le 13 décembre : sécurité.
    assert.equal(await x.lire(57), NETTE.S);
    assert.deepEqual(await x.gardee(), ligne(57, BIT.S | BIT.EM | BIT.P, BIT.EM | BIT.P));
  });

  test('une tension annoncée qui cesse d’être nette sort de la lecture gardée ; redevenue nette, elle est annoncée de nouveau (Cléo)', async () => {
    // Tradition : huit réponses (rangs 4 à 37), nette le 29 novembre (rang 43). Le 30, le texte du rang 4 sort des portraits
    // (règle 20, comme J10) : W = 7, plus nette au 6 décembre. Elle répond au rang 51 : W = 8, nette de nouveau au 13.
    const x = await joueur('Cleo', 3, [...tout('T', 37), [42, 0], [49, 0], [56, 0]]);
    assert.equal(await x.lire(43), NETTE.T);
    assert.deepEqual(await x.gardee(), ligne(43, BIT.T, 0));
    await base.admin.query('UPDATE texte SET retire_des_portraits_le = $2 WHERE id = $1', [T(4), JOUR(44)]);
    // Entre la perte et le dimanche ouvert suivant, la ligne n'est pas réécrite : la tradition y est encore, nette au
    // dimanche indiqué (Juridique, 24 décembre, partie 2, point 3).
    assert.deepEqual(await fichier('Cleo', 47), exporte(43, [NOM.T], []));
    // Plus aucun curseur net, et une seule réponse dans la semaine : « encore flou ». La ligne ne garde plus la tradition :
    // on ne garde jamais une tension qui n'est plus nette.
    assert.equal(await x.lire(50), typographier('Cette semaine, ton portrait est encore flou. Chaque réponse le précise.'));
    assert.deepEqual(await x.gardee(), ligne(50, 0, 0));
    // Elle sort des deux listes : annoncée avant ce dimanche, elle n'est pas dans la liste d'avant non plus.
    assert.deepEqual(await fichier('Cleo', 50), exporte(50, [], []));
    await x.repondre([[51, 0]]);
    // Redevenue nette : annoncée de nouveau (regles.md, J10 : « la phrase du dimanche dira de nouveau "devenue nette" »).
    assert.equal(await x.lire(57), NETTE.T);
    assert.deepEqual(await x.gardee(), ligne(57, BIT.T, 0));
    // Puis elle revient dans la liste.
    assert.deepEqual(await fichier('Cleo', 58), exporte(57, [NOM.T], []));
  });

  test('un curseur net de centre exactement 1/2 n’entre pas en lice ; il y entre quand il s’en écarte (Dina)', async () => {
    // Sécurité : quatre réponses de chaque côté (rangs 1 à 33), W = 8, c = 1/2. Le 22 novembre, rien en lice, une seule
    // réponse dans la semaine, un curseur net : pas de phrase. Puis une sécurité de plus (rang 38) : c = 6/13.
    const x = await joueur('Dina', 4, [...RANGS('S', 33).map((k, i) => [k, i < 4 ? 0 : 1] as const), [35, 0], [42, 0]]);
    assert.equal(await x.lire(36), null);
    assert.deepEqual(await x.gardee(), ligne(36, 0, 0));
    await x.repondre([[38, 0]]);
    assert.equal(await x.lire(43), NETTE.S);
    assert.deepEqual(await x.gardee(), ligne(43, BIT.S, 0));
  });

  test('seule la première lecture du dimanche annonce une tension : relue, la phrase la redit ; celle qu’une réponse en retard rend nette attend le dimanche suivant (Éli)', async () => {
    // Égalité : W = 8, une réponse vers le mérite, c = 1/4. Innovation : W = 7 avant le texte du dimanche 22 novembre (rang
    // 36, sur précaution / innovation).
    const x = await joueur('Eli', 5, [[2, 1], ...tout('EM', 34).slice(1), ...tout('P', 31, 1), [35, 0], [42, 0]]);
    // Répondre ouvert à 17h58 ; sa première lecture, à 18h05, annonce l'égalité.
    s.horloge.regler(A_PARIS(JOUR(36), 17, 58));
    assert.deepEqual((await appel('Eli', 'POST', '/api/repondre/ouvrir', { texte: T(36) })).json.donnees, { note: true });
    assert.equal(await x.lire(36), NETTE.EM);
    assert.deepEqual(await x.gardee(), ligne(36, BIT.EM, 0));
    // Sa réponse en retard, à 18h08 : innovation, W = 8, c = 5/6, à 1/3 de 1/2, devant l'égalité (à 1/4). Relue à 18h20,
    // la phrase redit l'égalité, et la ligne ne garde qu'elle. (Avant, la relecture annonçait l'innovation : s'il avait
    // déjà passé la phrase, elle n'était jamais dite.)
    await enRetard('Eli', 36, 1);
    assert.equal(await x.lire(36, 18, 20), NETTE.EM);
    assert.deepEqual(await x.gardee(), ligne(36, BIT.EM, 0));
    // Le dimanche suivant : l'innovation, qui attendait.
    assert.equal(await x.lire(43), NETTE.P);
    assert.deepEqual(await x.gardee(), ligne(43, BIT.EM | BIT.P, BIT.EM));
  });

  test('le même dimanche, une tension d’avant qui n’est plus nette sort aussi de la liste d’avant ; sans son droit, l’écriture échoue sans rien casser (Fanny)', async () => {
    // Sécurité : huit réponses (rangs 1 à 33), annoncée le 22 novembre. Égalité : neuf (rangs 2 à 39), annoncée le 29. Le 29
    // au soir, sa réponse du rang 33 sort de son portrait, effacée à la main (Juridique, 24 décembre, partie 4 ; depuis
    // les versions datées, aucune correction du jeu ne le fait plus, badges.ts, les quatre écritures) : sécurité n'est
    // plus nette. Sa relecture garde la même phrase, retire sécurité des deux listes, et la liste d'avant reste parmi les
    // annoncées.
    const x = await joueur('Fanny', 6, [...tout('S', 33), ...tout('EM', 39), [35, 0], [42, 0]]);
    const ecrites = () => s.journal.filter((l) => l.includes('"erreur":"lecture_gardee:42501"')).length;
    const role = nomRole('jeu');
    assert.equal(await x.lire(36), NETTE.S);
    assert.equal(await x.lire(43), NETTE.EM);
    assert.deepEqual(await x.gardee(), ligne(43, BIT.S | BIT.EM, BIT.S));
    await base.admin.query('DELETE FROM reponse WHERE joueur_id = $1 AND texte_id = $2', [n('Fanny').id, T(33)]);
    try {
      // Sans le droit sur `nettes_avant` (un code d'avant qui a démarré après celui-ci) : seule cette écriture le nomme ;
      // elle échoue, la révélation est servie, la ligne reste, une ligne au journal.
      await base.admin.query(`REVOKE UPDATE (nettes_avant) ON portrait_dimanche FROM ${role}`);
      const avant = ecrites();
      assert.equal(await x.lire(43, 20), NETTE.EM);
      assert.deepEqual(await x.gardee(), ligne(43, BIT.S | BIT.EM, BIT.S));
      assert.equal(ecrites() - avant, 1);
    } finally {
      await base.admin.query(`GRANT UPDATE (nettes_avant) ON portrait_dimanche TO ${role}`);
    }
    assert.equal(await x.lire(43, 21), NETTE.EM);
    assert.deepEqual(await x.gardee(), ligne(43, BIT.EM, 0));
    assert.deepEqual(await fichier('Fanny', 44), exporte(43, [NOM.EM], []));
  });

  test('une tension annoncée à 18h n’est plus nette à la relecture : aucune autre n’est annoncée ce dimanche-là ; elle attend le dimanche suivant (Kim)', async () => {
    // Sécurité et égalité nettes la même semaine (rangs 33 et 34). Le 22 novembre à 18h05 : la sécurité. Le soir, sa
    // réponse du rang 33 sort de son portrait, effacée à la main (depuis les versions datées, aucune correction du jeu ne
    // le fait plus) : la sécurité n'est plus nette. Relue à 21h, la phrase ne dit plus la sécurité, et ne dit pas
    // l'égalité non plus : le résumé de la semaine.
    const x = await joueur('Kim', 10, [...tout('S', 33), ...tout('EM', 34), [35, 0], [42, 0]]);
    assert.equal(await x.lire(36), NETTE.S);
    assert.deepEqual(await x.gardee(), ligne(36, BIT.S, 0));
    await base.admin.query('DELETE FROM reponse WHERE joueur_id = $1 AND texte_id = $2', [n('Kim').id, T(33)]);
    assert.equal(await x.lire(36, 21), typographier('Cette semaine, entre égalité et mérite, tu as le plus souvent choisi l’égalité.'));
    assert.deepEqual(await x.gardee(), ligne(36, 0, 0));
    // Le 29 novembre : l'égalité.
    assert.equal(await x.lire(43), NETTE.EM);
    assert.deepEqual(await x.gardee(), ligne(43, BIT.EM, 0));
  });

  test('« encore flou » à 18h05, puis une réponse en retard : relue, la révélation n’a plus de phrase ; sa reprise donne la dernière étape, rien ne casse (Léa)', async () => {
    // Innovation : sept réponses (rangs 3 à 31), pas nette. Le 6 décembre à 18h05, aucune tension nette, une seule réponse
    // dans la semaine (le samedi) : « encore flou ». Elle va jusqu'à la phrase. Sa réponse en retard au texte du jour
    // (rang 50, innovation) rend l'innovation nette. Relue à 18h20 : un curseur net, aucune tension annoncée ce
    // dimanche-là, deux réponses dans la semaine sur deux tensions : pas de phrase (forme 4).
    const x = await joueur('Lea', 11, [...tout('P', 31, 1), [49, 0]]);
    await ouvrir('Lea', 50);
    assert.equal(await x.lire(50), typographier('Cette semaine, ton portrait est encore flou. Chaque réponse le précise.'));
    assert.deepEqual(await x.gardee(), ligne(50, 0, 0));
    s.horloge.regler(A_PARIS(JOUR(50), 18, 6));
    const jour = ((await appel('Lea', 'GET', '/api/revelation')).json.donnees as Revelation).jour;
    assert.equal((await appel('Lea', 'POST', '/api/revelation/etape', { etape: 'phrase', jour })).statut, 200);
    await enRetard('Lea', 50, 1);
    s.horloge.regler(A_PARIS(JOUR(50), 18, 20));
    const r = await appel('Lea', 'GET', '/api/revelation');
    assert.equal(r.statut, 200, r.texte);
    const rev = r.json.donnees as Revelation;
    assert.ok(!rev.etapes.some((e) => e.type === 'phrase_semaine'), 'plus de phrase');
    // La marque reste sur « phrase », au dernier rang : la reprise donne la dernière étape qui reste, déjà vue.
    assert.equal(rev.reprise, rev.etapes.at(-1)?.id);
    assert.deepEqual(await x.gardee(), ligne(50, 0, 0));
    // Le 13 décembre : l'innovation.
    await x.repondre([[56, 0]]);
    assert.equal(await x.lire(57), NETTE.P);
    assert.deepEqual(await x.gardee(), ligne(57, BIT.P, 0));
  });

  test('deux premières lectures en même temps, de part et d’autre d’une réponse en retard : celle qui a lu la ligne du dimanche d’avant n’écrit rien sur celle que l’autre vient d’écrire, et ne retire pas sa tension ; la ligne se lit d’abord (Ivo, constat 3)', async () => {
    // Égalité annoncée le 22 novembre ; sécurité : sept réponses (rangs 1 à 29). Le 29 novembre, Répondre ouvert à 17h58.
    // Une lecture A lit sa ligne, celle du 22 : c'est donc une première lecture. Puis elle lit ses réponses ; juste après,
    // sa réponse en retard au texte du jour (rang 43, sécurité) rend la sécurité nette, et une autre première lecture B,
    // à 18h09, l'annonce et écrit la ligne du 29. A finit ensuite, sur un portrait d'avant la réponse : son écriture de
    // première lecture ne fait rien (la ligne n'est plus d'un dimanche d'avant). Si A lisait la ligne après ses réponses,
    // elle serait une relecture : elle y verrait la sécurité, pas nette à ses yeux, et la retirerait ; la sécurité, que
    // le joueur a lue, serait redite le 6 décembre (revue du lot 3, septième tour, remarque 2).
    const x = await joueur('Ivo', 12, [...tout('EM', 34), ...tout('S', 29), [35, 0], [42, 0], [49, 0]]);
    assert.equal(await x.lire(36), NETTE.EM);
    await ouvrir('Ivo', 43);
    await lectureAPart('Ivo', 43, {
      ecrire: true,
      pause: async () => {
        await enRetard('Ivo', 43);
        assert.equal(await x.lire(43, 18, 9), NETTE.S);
        assert.deepEqual(await x.gardee(), ligne(43, BIT.EM | BIT.S, BIT.EM));
      },
    });
    assert.deepEqual(await x.gardee(), ligne(43, BIT.EM | BIT.S, BIT.EM));
    assert.equal(await x.lire(50), null);
    assert.deepEqual(await x.gardee(), ligne(50, BIT.EM | BIT.S, BIT.EM | BIT.S));
  });

  test('deux relectures en même temps : celle qui écrit la dernière ne remet pas une tension que l’autre vient de retirer (Jo, constat 3)', async () => {
    // Sécurité annoncée le 22 novembre, égalité le 29. Le 6 décembre, rien de neuf : les deux sont d'avant. Puis, rejoués
    // pas à pas : sa réponse du rang 33 sort de son portrait (la sécurité n'est plus nette) ; une lecture A le voit et
    // prépare son écriture ; sa réponse du rang 34 sort aussi (l'égalité n'est plus nette) ; une lecture B voit les deux
    // et écrit ; l'écriture de A arrive ensuite. Une écriture qui poserait la valeur calculée par A remettrait l'égalité,
    // plus nette : redevenue nette, elle ne serait pas annoncée de nouveau.
    const x = await joueur('Jo', 13, [...tout('S', 33), ...tout('EM', 34), [35, 0], [42, 0], [49, 0], [56, 0]]);
    assert.equal(await x.lire(36), NETTE.S);
    assert.equal(await x.lire(43), NETTE.EM);
    assert.equal(await x.lire(50), null);
    assert.deepEqual(await x.gardee(), ligne(50, BIT.S | BIT.EM, BIT.S | BIT.EM));
    await base.admin.query('DELETE FROM reponse WHERE joueur_id = $1 AND texte_id = $2', [n('Jo').id, T(33)]);
    const a = await lectureAPart('Jo', 50);
    assert.notEqual(a.garde, null, 'A a quelque chose à écrire');
    await base.admin.query('DELETE FROM reponse WHERE joueur_id = $1 AND texte_id = $2', [n('Jo').id, T(34)]);
    await x.lire(50, 21);
    assert.deepEqual(await x.gardee(), ligne(50, 0, 0));
    await ecrire('Jo', a.garde);
    assert.deepEqual(await x.gardee(), ligne(50, 0, 0));
    // L'égalité redevient nette (rang 48) : le 13 décembre, elle est annoncée de nouveau.
    await x.repondre([[48, 0]]);
    assert.equal(await x.lire(57), NETTE.EM);
    assert.deepEqual(await x.gardee(), ligne(57, BIT.EM, 0));
  });

  test('une ligne que le code n’écrit pas : deux tensions du jour, ou pas de liste d’avant ; relue, aucune tension n’est annoncée (Rémi)', async () => {
    // Sécurité et égalité nettes. Les lignes sont posées à la main : aucun code ne les écrit (en tête de badges.ts).
    const x = await joueur('Remi', 14, [...tout('S', 33), ...tout('EM', 34), [42, 0], [49, 0]]);
    await base.admin.query('INSERT INTO portrait_dimanche (joueur_id, jour, nettes, nettes_avant) VALUES ($1, $2, $3, 0)',
      [n('Remi').id, JOUR(43), BIT.S | BIT.EM]);
    assert.equal(await x.lire(43, 18, 20), null);
    assert.deepEqual(await x.gardee(), ligne(43, BIT.S | BIT.EM, 0));
    await base.admin.query('UPDATE portrait_dimanche SET jour = $2, nettes = $3, nettes_avant = NULL WHERE joueur_id = $1',
      [n('Remi').id, JOUR(50), BIT.S]);
    assert.equal(await x.lire(50, 18, 20), null);
    assert.deepEqual(await x.gardee(), [{ jour: JOUR(50), nettes: BIT.S, avant: null }]);
  });

  // La garde du retard (Game design, 24 décembre, la règle finale ; Back-end, 24 décembre, point 1). Les sécurités et les
  // libertés de chacun, sur les textes S des rangs 1 à 38 ; le dimanche 29 novembre (rang 43) porte sur la sécurité. Un
  // penchant pèse 1/2 : c'est lui qui laisse un centre passer de l'autre côté de 1/2 en une réponse.
  const LIBERTE = typographier('Entre sécurité et liberté, tu choisis le plus souvent la liberté.');
  const SEMAINE_S = typographier('Cette semaine, entre sécurité et liberté, tu as le plus souvent choisi la sécurité.');
  /** W = 8,5, c = 6,5 / 12,5 = 0,52 : la liberté, de peu. */
  const PRES_DU_MILIEU: readonly (readonly [number, Vers])[] = [[1, 1], [5, 1], [10, 1], [15, 1], [19, 0], [24, 0], [29, 0], [33, 0], [38, 'p1'], [42, 0]];

  test('la relecture ne redit pas une tension que la réponse en retard a fait changer de côté ; elle reste annoncée, et le dimanche suivant ne la redit pas (Théo)', async () => {
    // Le cas de Game design : à 18h05, la liberté, de peu (c = 0,52). Sa réponse en retard, à 18h08, vers la sécurité :
    // c = 6,5 / 13,5 = 0,48. Sans elle, la tension était nette, de l'autre côté : relue à 21h, la phrase ne la redit pas,
    // et prend la forme 2. Avant, elle disait « la sécurité » trois heures après « la liberté ».
    const x = await joueur('Theo', 15, PRES_DU_MILIEU);
    await ouvrir('Theo', 43);
    assert.equal(await x.lire(43), LIBERTE);
    assert.deepEqual(await x.gardee(), ligne(43, BIT.S, 0));
    await enRetard('Theo', 43, 0);
    assert.equal(await x.lire(43, 21), SEMAINE_S);
    // Encore nette : elle reste annoncée, la ligne ne change pas.
    assert.deepEqual(await x.gardee(), ligne(43, BIT.S, 0));
    // Le 6 décembre : pas de redite (une seule réponse dans la semaine, un curseur net : pas de phrase).
    await x.repondre([[49, 0]]);
    assert.equal(await x.lire(50), null);
    assert.deepEqual(await x.gardee(), ligne(50, BIT.S, BIT.S));
  });

  test('le prix de la garde : lue après sa réponse en retard, une tension qui, sans elle, était nette de l’autre côté n’est pas redite (Pia)', async () => {
    // Les mêmes réponses que Théo, dans l'ordre normal : la réponse en retard à 18h08, la première lecture à 18h09, qui la
    // compte (la sécurité, c = 0,48). Sans elle, la liberté était nette : la relecture se tait, alors qu'elle n'aurait rien
    // contredit. Elle perd une phrase vraie, jamais elle ne se contredit (Game design, la règle finale, partie 1).
    const x = await joueur('Pia', 16, PRES_DU_MILIEU);
    await ouvrir('Pia', 43);
    await enRetard('Pia', 43, 0);
    assert.equal(await x.lire(43, 18, 9), NETTE.S);
    assert.deepEqual(await x.gardee(), ligne(43, BIT.S, 0));
    assert.equal(await x.lire(43, 21), SEMAINE_S);
    assert.deepEqual(await x.gardee(), ligne(43, BIT.S, 0));
  });

  test('sans sa réponse en retard, la tension n’était pas nette : la première lecture la comptait, la relecture la redit, même passée de l’autre côté (Hugo)', async () => {
    // Le cas de Game design : sans la réponse, W = 7,5 et c = 5,5 / 11,5 = 0,48 ; la réponse en retard, à 18h08, vers la
    // liberté : W = 8,5, c = 0,52. Lue à 18h09, la liberté. Relue à 21h, la phrase la redit : sans la réponse, aucune
    // première lecture n'aurait pu l'annoncer (Back-end, la précision acceptée par Game design).
    const x = await joueur('Hugo', 17, [[1, 0], [5, 0], [10, 0], [15, 0], [19, 1], [24, 1], [29, 1], [33, 'p1'], [42, 0]]);
    await ouvrir('Hugo', 43);
    await enRetard('Hugo', 43, 1);
    assert.equal(await x.lire(43, 18, 9), LIBERTE);
    assert.equal(await x.lire(43, 21), LIBERTE);
    assert.deepEqual(await x.gardee(), ligne(43, BIT.S, 0));
  });

  test('sans sa réponse en retard, la tension était nette mais de centre exactement 1/2 : la première lecture la comptait, la relecture la redit sans regarder le côté (Vera ; revue du lot 3, huitième tour, constat 2)', async () => {
    // La moitié « exactement à 1/2 » de la précision. Quatre sécurités et quatre libertés (rangs 1 à 33) : W = 8,
    // c = 6/12, nette mais exactement à 1/2 (elle n'entre pas en lice, Dina). La réponse en retard, à 18h08, vers la
    // liberté : W = 9, c = 7/13. Lue à 18h09, la liberté. Relue à 21h, la phrase la redit : sans la réponse, aucune
    // première lecture n'aurait pu l'annoncer, et 1/2 n'est d'aucun côté.
    const x = await joueur('Vera', 20, [[1, 0], [5, 0], [10, 0], [15, 0], [19, 1], [24, 1], [29, 1], [33, 1], [42, 0]]);
    await ouvrir('Vera', 43);
    await enRetard('Vera', 43, 1);
    assert.equal(await x.lire(43, 18, 9), LIBERTE);
    assert.deepEqual(await x.gardee(), ligne(43, BIT.S, 0));
    assert.equal(await x.lire(43, 21), LIBERTE);
    assert.deepEqual(await x.gardee(), ligne(43, BIT.S, 0));
  });

  /** Marque comme donnée en retard la réponse déjà rangée de ce joueur au texte de rang k (règle 6 : le jour où ce texte
   *  se fermait, de 18h à 18h10). */
  const marquerEnRetard = (nom: string, k: number) =>
    base.admin.query("UPDATE reponse SET en_retard = true WHERE joueur_id = $1 AND texte_id = $2 AND moment = 'jour'", [n(nom).id, T(k)]);

  test('une réponse en retard d’un jour plus ancien ne fait rien taire : sans réponse en retard ce dimanche, la relecture redit la tension (Wil ; revue du lot 3, neuvième tour, constat 4)', async () => {
    // La sonde de la revue : les réponses de Théo, plus une sécurité au rang 43, le texte du dimanche, donnée à l'heure.
    // W = 9,5, c = 6,5 / 13,5 = 0,48 : la sécurité, annoncée à 18h05. La sécurité du rang 19 avait été donnée en retard,
    // le jour où ce texte se fermait. Ce dimanche, aucune réponse en retard : relue à 21h, la phrase redit la sécurité.
    // Sans elle, le portrait serait à 0,52, la liberté : la garde qui la prendrait pour celle du dimanche se tairait.
    const x = await joueur('Wil', 21, [...PRES_DU_MILIEU, [43, 0]]);
    await marquerEnRetard('Wil', 19);
    assert.equal(await x.lire(43), NETTE.S);
    assert.deepEqual(await x.gardee(), ligne(43, BIT.S, 0));
    assert.equal(await x.lire(43, 21), NETTE.S);
    assert.deepEqual(await x.gardee(), ligne(43, BIT.S, 0));
  });

  test('deux réponses en retard, une d’un jour plus ancien et celle de ce dimanche : le portrait sans réponse en retard ne retire que celle du dimanche ; la relecture redit la tension (Xavier ; constat 4)', async () => {
    // Le dimanche 13 décembre (rang 57) porte sur la sécurité. Les réponses de Théo (rangs 1 à 38, la liberté à 0,52),
    // plus une sécurité au rang 47, donnée en retard le jour où ce texte se fermait : W = 9,5, c = 0,48, la sécurité,
    // annoncée à 18h05. Sa réponse en retard au texte du dimanche, à 18h08, vers la sécurité : W = 10,5, c = 6,5 / 14,5.
    // Sans elle, la sécurité, du même côté : relue à 21h, la phrase la redit. Sans les deux réponses en retard, la
    // liberté : la garde qui les retirerait toutes deux se tairait.
    const x = await joueur('Xavier', 22, [...PRES_DU_MILIEU.filter(([k]) => k !== 42), [47, 0], [56, 0]]);
    await marquerEnRetard('Xavier', 47);
    await ouvrir('Xavier', 57);
    assert.equal(await x.lire(57), NETTE.S);
    assert.deepEqual(await x.gardee(), ligne(57, BIT.S, 0));
    await enRetard('Xavier', 57, 0);
    assert.equal(await x.lire(57, 21), NETTE.S);
    assert.deepEqual(await x.gardee(), ligne(57, BIT.S, 0));
  });

  test('une réponse en retard sur une autre tension ne fait rien taire : la relecture redit la tension (Ugo)', async () => {
    // Sécurité nette (huit sécurités, rangs 1 à 33), annoncée à 18h05 le 22 novembre ; sa réponse en retard au texte du
    // dimanche (rang 36) porte sur précaution / innovation. Sans elle, la sécurité est la même : redite à 21h.
    const x = await joueur('Ugo', 18, [...tout('S', 33), [35, 0]]);
    await ouvrir('Ugo', 36);
    assert.equal(await x.lire(36), NETTE.S);
    await enRetard('Ugo', 36, 1);
    assert.equal(await x.lire(36, 21), NETTE.S);
    assert.deepEqual(await x.gardee(), ligne(36, BIT.S, 0));
  });

  test('relue, une tension dont la réponse en retard a mis le centre exactement à 1/2 n’est pas redite ; elle reste annoncée (Odile ; revue du lot 3, septième tour, remarque 3)', async () => {
    // Le cas de Game design (Rosa) : neuf réponses, cinq sécurités, quatre libertés (rangs 1 à 38), c = 6/13, à 0,46 :
    // annoncée à 18h05 le 29 novembre. Sa réponse en retard, à 18h08, vers la liberté : W = 10, c = 7/14, exactement 1/2.
    // Relue à 21h, « le plus souvent » serait faux : la forme 2 (une sécurité, le 38, et une liberté, le 43, dans la
    // semaine). Encore nette, elle reste annoncée : le dimanche suivant ne la dit pas de nouveau.
    const x = await joueur('Odile', 19, [[1, 0], [5, 0], [10, 0], [15, 0], [38, 0], [19, 1], [24, 1], [29, 1], [33, 1], [42, 0]]);
    await ouvrir('Odile', 43);
    assert.equal(await x.lire(43), NETTE.S);
    await enRetard('Odile', 43, 1);
    assert.equal(await x.lire(43, 21), typographier('Cette semaine, entre sécurité et liberté, tu as penché autant d’un côté que de l’autre.'));
    assert.deepEqual(await x.gardee(), ligne(43, BIT.S, 0));
    await x.repondre([[49, 0]]);
    assert.equal(await x.lire(50), null);
    assert.deepEqual(await x.gardee(), ligne(50, BIT.S, BIT.S));
  });

  test('un premier dimanche qui donne « Cette semaine, … » : rien n’est annoncé, les deux listes sont vides (Gil)', async () => {
    // Deux réponses sur égalité / mérite dans la semaine du 22 novembre (rangs 30 et 34), aucun curseur net.
    const x = await joueur('Gil', 7, [[30, 0], [34, 0], [35, 0]]);
    assert.equal(await x.lire(36), typographier('Cette semaine, entre égalité et mérite, tu as le plus souvent choisi l’égalité.'));
    assert.deepEqual(await x.gardee(), ligne(36, 0, 0));
    assert.deepEqual(await fichier('Gil', 37), exporte(36, [], []));
  });

  // Front-end (annonce-integration3-frontend.md, partie 2) et Back-end (annonce-integration3-backend.md, question 5) : un
  // écran d'avant cette version dessine toujours un curseur ; sans lui, son dessin échoue. Il ne reçoit pas l'étape de
  // la phrase quand elle n'a pas de curseur, et la reçoit quand elle en a un.
  test('une application d’avant, ou une page Chrome restée ouverte sur une version d’avant : la phrase sans curseur ne leur est pas servie, la page de cette version la reçoit ; avec un curseur, toutes la reçoivent ; la lecture du dimanche se garde de même', async () => {
    const FLOU = typographier('Cette semaine, ton portrait est encore flou. Chaque réponse le précise.');
    /** La révélation de `nom` au dimanche k, à 18h05, lue par cet écran. */
    const par = async (nom: string, k: number, ecran: 'page' | 'page_d_avant' | { fabrication?: string }): Promise<Revelation> => {
      s.horloge.regler(A_PARIS(JOUR(k), 18, 5));
      const jeton = jetons.get(nom) as string;
      const o = ecran === 'page' ? { origine: ADRESSE_PUBLIQUE, entetes: ENTETES_WEB }
        : ecran === 'page_d_avant' ? { origine: ADRESSE_PUBLIQUE, entetes: { 'elenchos-porte': 'web', 'sec-fetch-site': 'same-origin' }, fabrication: '0' }
          : ecran;
      const r = await s.demande('GET', '/api/revelation', { jeton, ...o });
      assert.equal(r.statut, 200, r.texte);
      return r.json.donnees as Revelation;
    };
    const phraseDe = (r: Revelation) => r.etapes.find((e): e is Etape<'phrase_semaine'> => e.type === 'phrase_semaine');
    const D_AVANT = ['page_d_avant', {}, { fabrication: '1' }, { fabrication: '24' }] as const;

    // Rosa : « encore flou » le 6 décembre, comme Léa. La page de cette version reçoit la phrase, sans curseur.
    const rosa = await joueur('Rosa', 30, [...tout('P', 31, 1), [49, 0]]);
    await appel('Rosa', 'GET', '/api/etat'); // sa session
    const page = await par('Rosa', 50, 'page');
    assert.deepEqual(phraseDe(page), { id: 'phrase', type: 'phrase_semaine', phrase: FLOU, curseur: null });
    for (const ecran of D_AVANT) {
      const avant = await par('Rosa', 50, ecran);
      assert.equal(phraseDe(avant), undefined, `${JSON.stringify(ecran)} : pas d’étape de la phrase`);
      assert.deepEqual(avant.etapes, page.etapes.filter((e) => e.id !== 'phrase'), 'les autres étapes, les mêmes');
      assert.deepEqual([avant.jour, avant.texte], [page.jour, page.texte]);
    }
    // À partir de la fabrication 25, l'application la reçoit, comme la page de cette version.
    for (const fabrication of ['25', '26']) {
      assert.deepEqual(phraseDe(await par('Rosa', 50, { fabrication })), { id: 'phrase', type: 'phrase_semaine', phrase: FLOU, curseur: null },
        `fabrication ${fabrication} : la phrase, sans curseur`);
    }
    assert.deepEqual(await rosa.gardee(), ligne(50, 0, 0));
    // La page de cette version a lu la phrase jusqu'au bout : l'application d'avant reprend à sa dernière étape.
    assert.equal((await appel('Rosa', 'POST', '/api/revelation/etape', { etape: 'phrase', jour: page.jour })).statut, 200);
    const reprise = await par('Rosa', 50, {});
    assert.equal(reprise.reprise, reprise.etapes.at(-1)?.id);

    // Omar, le même portrait, n'est lu que par une application d'avant : sa lecture du dimanche se garde comme celle de
    // Rosa, qui avait la phrase.
    const omar = await joueur('Omar', 31, [...tout('P', 31, 1), [49, 0]]);
    await appel('Omar', 'GET', '/api/etat');
    assert.equal(phraseDe(await par('Omar', 50, {})), undefined);
    assert.deepEqual(await omar.gardee(), ligne(50, 0, 0), 'gardée sans la phrase');
    assert.deepEqual(phraseDe(await par('Omar', 50, 'page')), { id: 'phrase', type: 'phrase_semaine', phrase: FLOU, curseur: null },
      'la même phrase, ensuite, à la page de cette version');

    // Paule : sécurité devient nette le 22 novembre, comme pour Ada. Sa phrase a un curseur : tous les écrans la
    // reçoivent, la même.
    const paule = await joueur('Paule', 32, [...tout('S', 62), ...tout('EM', 62), [35, 0], [42, 0], [49, 0]]);
    await appel('Paule', 'GET', '/api/etat');
    const avecCurseur = phraseDe(await par('Paule', 36, { fabrication: '1' }));
    assert.equal(avecCurseur?.phrase, NETTE.S);
    assert.notEqual(avecCurseur?.curseur, null, 'un curseur');
    for (const ecran of ['page', 'page_d_avant', {}, { fabrication: '999999999' }] as const) {
      assert.deepEqual(phraseDe(await par('Paule', 36, ecran)), avecCurseur, JSON.stringify(ecran));
    }
    assert.deepEqual(await paule.gardee(), ligne(36, BIT.S, 0));
  });

  test('`connaitPhraseSansCurseur` : une page de la porte web de cette version ; une application à partir de la première fabrication qui la sait dessiner ; sans numéro, jamais', () => {
    assert.equal(connaitPhraseSansCurseur({ porte: 'web', ecrans: 1 }), true);
    assert.equal(connaitPhraseSansCurseur({ porte: 'web', ecrans: 2 }), true);
    assert.equal(connaitPhraseSansCurseur({ porte: 'web' }), false, 'une page d’avant');
    assert.equal(connaitPhraseSansCurseur({ porte: 'web', fabrication: 999_999_999 }, 42), false, 'une page d’avant, quel que soit son numéro');
    assert.equal(connaitPhraseSansCurseur({ porte: 'web', ecrans: 1 }, null, 2), false);
    assert.equal(connaitPhraseSansCurseur({ ecrans: 1 }), false, 'sans la porte, la génération ne compte pas');
    assert.equal(connaitPhraseSansCurseur({}), false);
    assert.equal(connaitPhraseSansCurseur({ fabrication: 24 }), false, 'la fabrication 24, d’avant');
    assert.equal(connaitPhraseSansCurseur({ fabrication: 25 }), true, 'la fabrication 25, la première qui la sait dessiner');
    assert.equal(connaitPhraseSansCurseur({ fabrication: 999_999_999 }), true, 'toutes les suivantes');
    assert.equal(connaitPhraseSansCurseur({ fabrication: 41 }, 42), false);
    assert.equal(connaitPhraseSansCurseur({ fabrication: 42 }, 42), true);
    assert.equal(connaitPhraseSansCurseur({}, 42), false, 'sans numéro');
  });
});
