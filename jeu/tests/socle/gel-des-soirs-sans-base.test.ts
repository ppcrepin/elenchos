// Le gel des soirs vides (D-198 point 7 ; textes.ts, `soirFigeVide` ; FORMAT.md, partie 10, C30), sans base : la règle
// seule, puis l'import (`importerLot`) sur une petite base en mémoire, qui tient `texte` et `calendrier` et rejoue les
// requêtes de l'import, transaction comprise ; enfin la règle de C21 sur un texte déclaré sauté avant son jour. Aucun
// texte d'un lot : le lot inventé (outils/lot-invente.ts), coupé par `lotDeLancement`. Les mêmes chemins, sur une vraie
// base : lancement.test.ts.
//
// L'exemple suivi : premier jour le mardi 22 décembre 2026 ; le lot de lancement (7 textes du jour) couvre les jours de
// jeu du 23 au 29 ; son dernier texte s'ouvre le lundi 28 à 18h ; le mardi 29 à 18h, aucun texte ne s'ouvre. L'écran
// l'annonce pendant le jour de jeu du lundi 28 (« Mardi à 18h, pas de nouveau texte. », de dimanche 18h à lundi 18h),
// puis le dit pendant celui du mardi (« Pas de nouveau texte à 18h. »).

import assert from 'node:assert/strict';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import type pg from 'pg';
import type { FichierTextes } from '../../src/contrat.ts';
import { cleDeFormes, controlerLot, ecrireEntrees, estBloquant, type EntreeDuRegistre, type RegistreDesEntrees } from '../../src/serveur/controles-textes.ts';
import { instantParis } from '../../src/serveur/horloge.ts';
import { importerLot, jourDuGel, MARGE_DU_GEL_MS, soirFigeVide, type ResultatImport } from '../../src/serveur/textes.ts';
import { avecEmpreinte, lotDeLancement, lotInvente } from '../../outils/lot-invente.ts';
import {
  controlerLesTextes, echeanceDeLaRepetition, lireHeureDeMiseEnLigne, optionsDeLaLigne, repeterLImport, textesALHeurePres, textesSurUnJourOuvert,
} from '../../outils/controle-textes.ts';

const P = '2026-12-22'; // mardi
const COMPLET = lotInvente({ jours: 63, premierJour: P });
const L7 = lotDeLancement(COMPLET, 7);
const L8 = lotDeLancement(COMPLET, 8);
const L20 = lotDeLancement(COMPLET, 20);
const idDuRang = (rang: number) => `T${String(rang + 3).padStart(2, '0')}`;

// --- La règle -------------------------------------------------------------------------------------------------------

test('la règle : ce soir, et demain soir quand ce soir a un texte ; comptée depuis le jour de jeu une demi-heure plus tard', () => {
  assert.equal(MARGE_DU_GEL_MS, 30 * 60_000);
  const avecTexte = (jours: string[]) => (j: string) => jours.includes(j);
  // Le lundi 28 à 10h : le jour de jeu du 28 ; ce soir (lundi 18h) ouvre la ligne du 29, demain soir celle du 30.
  const lundi10h = instantParis('2026-12-28', 10, 0);
  assert.equal(jourDuGel(lundi10h), '2026-12-28');
  const lot7 = avecTexte(['2026-12-27', '2026-12-28', '2026-12-29']);
  assert.equal(soirFigeVide('2026-12-29', lot7, lundi10h), true, 'ce soir');
  assert.equal(soirFigeVide('2026-12-30', lot7, lundi10h), true, 'demain soir : ce soir a un texte, l’annonce est faite');
  assert.equal(soirFigeVide('2026-12-31', lot7, lundi10h), false, 'après-demain soir : rien n’est annoncé');
  // Une série : ce soir est déjà vide ; l'annonce ne se fait que devant le premier soir vide, demain soir reste libre.
  const serie = avecTexte(['2026-12-27', '2026-12-28']);
  assert.equal(soirFigeVide('2026-12-30', serie, lundi10h), false);
  // La demi-heure : à 17h29:59, le jour de jeu du 28 ; à 17h30, celui du 29.
  const avant = new Date(instantParis('2026-12-28', 17, 30).getTime() - 1);
  const pile = instantParis('2026-12-28', 17, 30);
  assert.deepEqual([jourDuGel(avant), jourDuGel(pile)], ['2026-12-28', '2026-12-29']);
  assert.equal(soirFigeVide('2026-12-31', avecTexte(['2026-12-30']), avant), false);
  assert.equal(soirFigeVide('2026-12-31', avecTexte(['2026-12-30']), pile), true, 'dès 17h30, le jour de jeu suivant compte');
  // Un jour déjà ouvert l'est aussi (C30 le garde de toute façon) ; le changement d'année ne change rien.
  assert.equal(soirFigeVide('2026-12-20', lot7, lundi10h), true);
  assert.equal(soirFigeVide('2027-01-01', avecTexte(['2026-12-31']), instantParis('2026-12-30', 12, 0)), true);
});

// --- L'import, sur une base en mémoire -------------------------------------------------------------------------------

type Ligne = { id: string; role: string; tension: string; sens: number; contenu: unknown; empreinte: string; erratum: unknown; retire: string | null };

/** Une base en mémoire pour `importerLot` : `texte` et `calendrier`, et la transaction (annulée, rien ne reste). */
function baseEnMemoire() {
  let textes = new Map<string, Ligne>();
  let calendrier = new Map<string, string>();
  let copie: { textes: Map<string, Ligne>; calendrier: Map<string, string> } | null = null;
  const rendre = (rows: unknown[]) => ({ rows, rowCount: rows.length }) as unknown as pg.QueryResult;
  const client = {
    async query(texte: string, v: unknown[] = []) {
      if (texte.startsWith('BEGIN')) { copie = { textes: new Map(textes), calendrier: new Map(calendrier) }; return rendre([]); }
      if (texte === 'COMMIT') { copie = null; return rendre([]); }
      if (texte === 'ROLLBACK') { if (copie) ({ textes, calendrier } = copie); copie = null; return rendre([]); }
      if (texte.startsWith('SELECT set_config') || texte.startsWith('SELECT pg_advisory_xact_lock')) return rendre([]);
      if (texte.startsWith('SELECT id, role, tension')) return rendre([...textes.values()].map((l) => structuredClone(l)));
      if (texte.startsWith('SELECT jour::text AS jour, texte_id FROM calendrier')) return rendre([...calendrier].map(([jour, texte_id]) => ({ jour, texte_id })));
      if (texte.startsWith('DELETE FROM calendrier')) { calendrier.delete(v[0] as string); return rendre([]); }
      if (texte.startsWith('DELETE FROM texte')) {
        if ([...calendrier.values()].includes(v[0] as string)) throw Object.assign(new Error('clé étrangère'), { code: '23503' });
        textes.delete(v[0] as string);
        return rendre([]);
      }
      if (texte.includes('INSERT INTO texte_version')) return rendre([]);
      if (texte.includes('INSERT INTO texte ')) {
        const [id, role, tension, sens, contenu, empreinte, erratum, retire] = v as [string, string, string, number, string, string, string | null, string | null];
        textes.set(id, { id, role, tension, sens, contenu: JSON.parse(contenu), empreinte, erratum: erratum === null ? null : JSON.parse(erratum), retire });
        return rendre([]);
      }
      if (texte.startsWith('INSERT INTO calendrier')) { calendrier.set(v[0] as string, v[1] as string); return rendre([]); }
      throw new Error(`requête inattendue : ${texte.slice(0, 50)}`);
    },
    release() {},
  };
  const pool = { connect: async () => client } as unknown as pg.Pool;
  const importer = (lot: FichierTextes, maintenant: Date, entrees?: RegistreDesEntrees): Promise<ResultatImport> =>
    importerLot(pool, { octets: Buffer.from(JSON.stringify(lot)), confirmations: new Set(), premierJour: P, maintenant, enLigne: false,
      ...(entrees ? { entrees } : {}) });
  return { importer, jours: () => [...calendrier.keys()].sort(), calendrier: () => calendrier, textes: () => textes };
}

const sautes = (r: ResultatImport) => (r.issue === 'refuse' ? null : r.sautes);
const MARDI_22_10H = instantParis('2026-12-22', 10, 0);

/** La base après le lot de lancement, importé le premier matin. */
async function apresLeLancement() {
  const b = baseEnMemoire();
  assert.equal((await b.importer(L7, MARDI_22_10H)).issue, 'importe');
  assert.deepEqual([b.jours()[0], b.jours().at(-1), b.jours().length], ['2026-12-23', '2026-12-29', 7]);
  return b;
}

test('l’allongement importé avant l’annonce (dimanche 27 à 17h) : aucun soir vide, aucun texte sauté', async () => {
  const b = await apresLeLancement();
  const r = await b.importer(L20, instantParis('2026-12-27', 17, 0));
  assert.equal(r.issue, 'importe');
  assert.equal(sautes(r), 0);
  assert.ok(b.jours().includes('2026-12-30'), 'le texte du mardi 18h est servi');
  assert.equal(b.jours().length, 20);
});

test('l’allongement importé après l’annonce (dimanche 17h45, lundi 10h) : le mardi 18h reste vide, son texte est sauté ; le mercredi reprend', async () => {
  for (const quand of [instantParis('2026-12-27', 17, 45), instantParis('2026-12-28', 10, 0), instantParis('2026-12-28', 17, 59)]) {
    const b = await apresLeLancement();
    const r = await b.importer(L20, quand);
    assert.equal(r.issue, 'importe', quand.toISOString());
    assert.equal(sautes(r), 1);
    assert.ok(!b.jours().includes('2026-12-30'), 'l’annonce n’est pas démentie');
    assert.equal(b.calendrier().get('2026-12-31'), idDuRang(9), 'le texte du mercredi 18h est servi');
    assert.ok(b.textes().has(idDuRang(8)), 'le texte sauté est rangé, jamais servi');
    assert.equal(b.jours().length, 19);
    // Relancé (un redémarrage), rien ne change, et le jour reste sauté.
    const relance = await b.importer(L20, new Date(quand.getTime() + 60_000));
    assert.deepEqual([relance.issue, sautes(relance)], ['inchange', 1]);
  }
});

test('plusieurs soirs vides : le mardi 29 à 10h, ce soir reste vide ; demain soir, qui n’a pas été annoncé, reçoit son texte', async () => {
  const b = await apresLeLancement();
  const r = await b.importer(L20, instantParis('2026-12-29', 10, 0));
  assert.deepEqual([r.issue, sautes(r)], ['importe', 1]);
  assert.ok(!b.jours().includes('2026-12-30'));
  assert.equal(b.calendrier().get('2026-12-31'), idDuRang(9));
  // Le mercredi 30 à 10h : le mardi est ouvert et vide, et ce soir (mercredi) aussi est figé ; jeudi reçoit le sien.
  const c = await apresLeLancement();
  const s = await c.importer(L20, instantParis('2026-12-30', 10, 0));
  assert.deepEqual([s.issue, sautes(s)], ['importe', 2]);
  assert.deepEqual(c.jours().filter((j) => j >= '2026-12-30' && j <= '2027-01-01'), ['2027-01-01']);
});

test('le tout premier import (calendrier vide) ne gèle rien : rien n’a encore été annoncé', async () => {
  const b = baseEnMemoire();
  const r = await b.importer(L20, instantParis('2026-12-28', 10, 0));
  assert.deepEqual([r.issue, sautes(r)], ['importe', 0]);
  assert.equal(b.jours().length, 20);
});

test('le gel ne retient que l’absence : un retrait qui vide ce soir passe, et le soir devient vide (D-164 point 3)', async () => {
  const b = baseEnMemoire();
  assert.equal((await b.importer(L8, MARDI_22_10H)).issue, 'importe');
  assert.ok(b.jours().includes('2026-12-30'));
  // Le mardi 29 à 10h, le texte de ce soir (rang 8) quitte le lot : il n'est pas encore ouvert.
  const r = await b.importer(L7, instantParis('2026-12-29', 10, 0));
  assert.deepEqual([r.issue, sautes(r)], ['importe', 0]);
  assert.ok(!b.jours().includes('2026-12-30') && !b.textes().has(idDuRang(8)));
  // Une fois figé vide, le soir le reste : le remettre dans le même jour de jeu le saute.
  const s = await b.importer(L8, instantParis('2026-12-29', 11, 0));
  assert.deepEqual([s.issue, sautes(s)], ['importe', 1]);
  assert.ok(!b.jours().includes('2026-12-30'));
});

// --- Le registre des entrées : le texte sauté se déclare (C21) ----------------------------------------------------------

/** Le registre du lot : une ligne par texte du jour, à son rang, et `saute` pour les rangs donnés. */
function registre(lot: FichierTextes, sautesAuxRangs: readonly number[]): RegistreDesEntrees {
  const entrees = new Map<string, EntreeDuRegistre>(lot.textes.filter((t) => t.role === 'jour').map((t) => [t.id, {
    id: t.id, rang: t.rang, rangEntree: t.rang, cle: cleDeFormes(t, null), saute: sautesAuxRangs.includes(t.rang),
  }]));
  return { phraseFixe: null, premierJour: P, entrees };
}

test('avec le registre : le texte figé vide se déclare sauté, comme celui d’un jour ouvert vide ; tout désaccord est refusé', async () => {
  const lundi = instantParis('2026-12-28', 10, 0);
  // Déclaré sauté : l'import passe.
  const b = await apresLeLancement();
  const ok = await b.importer(L20, lundi, registre(L20, [8]));
  assert.deepEqual([ok.issue, sautes(ok)], ['importe', 1]);
  // Non déclaré : refusé, la base reste telle qu'elle était.
  const c = await apresLeLancement();
  const non = await c.importer(L20, lundi, registre(L20, []));
  assert.deepEqual(non.issue === 'refuse' ? [non.controle, non.motif] : non.issue, ['C21', 'texte sauté non déclaré']);
  assert.equal(c.jours().length, 7);
  // Déclaré sauté trop tôt (le jeudi 18h, à trois jours de jeu du gel) : le contrôle le refuse, sans la base.
  const d = await apresLeLancement();
  const tot = await d.importer(L20, lundi, registre(L20, [8, 10]));
  assert.deepEqual(tot.issue === 'refuse' ? [tot.controle, tot.motif] : tot.issue, ['C21', 'sauté avant son jour']);
  // Déclaré sauté dans la fenêtre du gel, mais la base le servirait (ce soir est déjà vide : demain soir n'est pas
  // annoncé) : l'import le refuse.
  const e = await apresLeLancement();
  const mardi = instantParis('2026-12-29', 10, 0);
  const servi = await e.importer(L20, mardi, registre(L20, [8, 9]));
  assert.deepEqual(servi.issue === 'refuse' ? [servi.controle, servi.motif] : servi.issue, ['C21', 'texte servi déclaré sauté']);
  // Une base neuve reproduit la production : le registre dit le texte sauté, son soir figé reste vide.
  const f = baseEnMemoire();
  const neuve = await f.importer(L20, lundi, registre(L20, [8]));
  assert.deepEqual([neuve.issue, sautes(neuve)], ['importe', 1]);
  assert.ok(!f.jours().includes('2026-12-30'));
});

test('C21, sans base : un texte déclaré sauté avant son jour passe s’il vient au plus deux jours de jeu après celui du gel ; sans le gel, la règle d’avant', () => {
  const motifs = (o: Parameters<typeof controlerLot>[1]) => controlerLot(L20, o).constats.filter(estBloquant).map((x) => x.motif);
  const commun = { premierJour: P, jourDeJeuImport: '2026-12-28', entrees: registre(L20, [8]) };
  assert.deepEqual(motifs({ ...commun, jourDuGel: '2026-12-28' }), [], 'le 30, deux jours de jeu après le 28');
  assert.deepEqual(motifs(commun), ['sauté avant son jour'], 'sans le gel, la règle d’avant');
  assert.deepEqual(motifs({ ...commun, jourDuGel: '2026-12-27' }), ['sauté avant son jour'], 'trois jours de jeu : trop tôt');
});

// --- La répétition avant la mise en ligne (outils/controle-textes.ts ; revue de code, constat 3) ----------------------

test('la répétition, sans base : les textes que l’import sauterait à l’heure prévue, le même calcul que l’import', async () => {
  const lundi = instantParis('2026-12-28', 10, 0);
  assert.deepEqual(repeterLImport(L20, L7, null, P, instantParis('2026-12-27', 17, 0)), []);
  assert.deepEqual(repeterLImport(L20, L7, null, P, instantParis('2026-12-27', 17, 45)), [idDuRang(8)]);
  assert.deepEqual(repeterLImport(L20, L7, null, P, lundi), [idDuRang(8)]);
  assert.deepEqual(repeterLImport(L20, L7, null, P, instantParis('2026-12-30', 10, 0)), [idDuRang(8), idDuRang(9)]);
  // Ce que dit la répétition, l'import le fait.
  for (const quand of [instantParis('2026-12-27', 17, 0), lundi, instantParis('2026-12-30', 10, 0)]) {
    const b = await apresLeLancement();
    const r = await b.importer(L20, quand);
    assert.equal(sautes(r), repeterLImport(L20, L7, null, P, quand).length, quand.toISOString());
  }
  // Un rang déjà sauté au registre n'est pas au calendrier de la base.
  assert.deepEqual(repeterLImport(L20, L8, registre(L8, [8]), P, instantParis('2026-12-29', 10, 0)), [idDuRang(8)]);
  // La fenêtre : le dimanche 27 entre 17h15 et 18h05, le texte du mardi 18h dépend de l'heure exacte ; hors fenêtre, rien.
  assert.deepEqual(textesALHeurePres(L20, L7, null, P, instantParis('2026-12-27', 17, 20)), [idDuRang(8)]);
  assert.deepEqual(textesALHeurePres(L20, L7, null, P, instantParis('2026-12-27', 18, 4)), [idDuRang(8)]);
  assert.deepEqual(textesALHeurePres(L20, L7, null, P, instantParis('2026-12-27', 17, 14)), []);
  assert.deepEqual(textesALHeurePres(L20, L7, null, P, instantParis('2026-12-27', 18, 5)), []);
  assert.deepEqual(textesALHeurePres(L20, L20, null, P, instantParis('2026-12-27', 17, 20)), [], 'rien de nouveau : rien ne dépend de l’heure');
  // L'échéance : le dimanche à 10h, rien n'est sauté jusqu'à 17h30 ; le lundi à 10h, [T11] jusqu'au mardi 17h30.
  const e1 = echeanceDeLaRepetition(L20, L7, null, P, instantParis('2026-12-27', 10, 0));
  assert.deepEqual([e1?.jusquA.getTime(), e1?.sautes], [instantParis('2026-12-27', 17, 30).getTime(), [idDuRang(8)]]);
  const e2 = echeanceDeLaRepetition(L20, L7, null, P, lundi);
  assert.deepEqual([e2?.jusquA.getTime(), e2?.sautes], [instantParis('2026-12-29', 17, 30).getTime(), [idDuRang(8), idDuRang(9)]]);
  assert.equal(echeanceDeLaRepetition(L7, L7, null, P, lundi), null, 'rien de nouveau : aucune échéance');
  assert.equal(lireHeureDeMiseEnLigne('2026-12-27T17:45')?.getTime(), instantParis('2026-12-27', 17, 45).getTime());
  for (const mal of ['2026-12-27 17:45', '2026-12-32T10:00', '2026-12-27T24:00', '2026-12-27T17:60', '']) assert.equal(lireHeureDeMiseEnLigne(mal), null, mal);
});

/** L20, dont le texte du rang 8 est remplacé par un texte nouveau (le mercredi 30 à 18h). */
const REMPLACE: FichierTextes = { ...L20, textes: L20.textes.map((t) => (t.role === 'jour' && t.rang === 8 ? avecEmpreinte({ ...t, id: 'T99' }) : t)) };

test('la répétition, un remplacement : le jour ouvert qui a déjà son texte (C30) ; un sauté déclaré à tort à un rang que la base sert', async () => {
  const avecL8 = async () => {
    const b = baseEnMemoire();
    assert.equal((await b.importer(L8, MARDI_22_10H)).issue, 'importe');
    return b;
  };
  // Le mardi 29 à 10h, le remplacement passe ; à 18h10, le texte du mercredi est ouvert et quitte le lot : l'import le
  // refuse (C30).
  const dixHeures = instantParis('2026-12-29', 10, 0);
  const apres18h = instantParis('2026-12-29', 18, 10);
  assert.deepEqual(textesSurUnJourOuvert(REMPLACE, L8, null, P, dixHeures), []);
  assert.deepEqual(textesSurUnJourOuvert(REMPLACE, L8, null, P, apres18h), ['T99']);
  const refus = await (await avecL8()).importer(REMPLACE, apres18h);
  assert.deepEqual(refus.issue === 'refuse' ? [refus.controle, refus.motif] : refus.issue, ['C30', 'texte ouvert retiré']);
  assert.equal((await (await avecL8()).importer(REMPLACE, dixHeures)).issue, 'importe');
  // Dans la fenêtre, son sort dépend de l'heure exacte : servi avant 18h, refusé après.
  assert.ok(textesALHeurePres(REMPLACE, L8, null, P, instantParis('2026-12-29', 17, 20)).includes('T99'));
  // Déclaré sauté à tort : la base sert le rang 8 (T11 n'est pas sauté à son rang), la répétition ne le saute pas, et
  // l'import refuse la déclaration (revue de code 2, C).
  const lundi = instantParis('2026-12-28', 10, 0);
  assert.deepEqual(repeterLImport(REMPLACE, L8, registre(REMPLACE, [8]), P, lundi), []);
  const servi = await (await avecL8()).importer(REMPLACE, lundi, registre(REMPLACE, [8]));
  assert.deepEqual(servi.issue === 'refuse' ? [servi.controle, servi.motif] : servi.issue, ['C21', 'texte servi déclaré sauté']);
});

test('la répétition, en ligne de commande : l’heure prévue, les sautés attendus et déclarés ; l’outil échoue si l’import serait refusé, ou dans la fenêtre', () => {
  const dossier = mkdtempSync(join(tmpdir(), 'backend-gel-'));
  try {
    const fLot = join(dossier, 'lot.json');
    const fEnLigne = join(dossier, 'en-ligne.json');
    writeFileSync(fLot, JSON.stringify(L20));
    writeFileSync(fEnLigne, JSON.stringify(L7));
    const lancer = (heure: string, sautesAuxRangs: number[]) => {
      writeFileSync(join(dossier, 'entrees.json'), ecrireEntrees(registre(L20, sautesAuxRangs)));
      return controlerLesTextes(optionsDeLaLigne([fLot, '--premier-jour', P, '--mise-en-ligne', heure, '--lot-en-ligne', fEnLigne]));
    };
    const tot = lancer('2026-12-27T10:00', []);
    assert.deepEqual(tot.problemes, []);
    assert.ok(tot.lignes.includes('  Mise en ligne prévue le 2026-12-27 à 10:00 (heure de Paris) : textes sautés attendus [], déclarés au registre [].'), tot.lignes.join('\n'));
    // L'échéance, et l'heure déjà passée (l'horloge de la machine est après décembre 2026).
    assert.ok(tot.lignes.includes('  Échéance : ce résultat vaut jusqu’au 2026-12-27 à 17h30 ; au-delà, déclarer [T11] ; répéter à la nouvelle heure.'), tot.lignes.join('\n'));
    assert.ok(tot.lignes.includes('  Attention : l’heure prévue est déjà passée ; vérifier la date de --mise-en-ligne.'));
    const avant = controlerLesTextes({ ...optionsDeLaLigne([fLot, '--premier-jour', P, '--mise-en-ligne', '2026-12-27T10:00', '--lot-en-ligne', fEnLigne]),
      maintenant: instantParis('2026-12-26', 9, 0) });
    assert.ok(!avant.lignes.some((x) => x.includes('déjà passée')));
    // Le lundi à 10h, sans le sauté déclaré : l'import serait refusé.
    const tard = lancer('2026-12-28T10:00', []);
    assert.equal(tard.problemes.length, 1);
    assert.match(tard.problemes[0] as string, /l’import serait refusé \(C21\) : sautés attendus \[T11\], déclarés \[\]/);
    assert.deepEqual(lancer('2026-12-28T10:00', [8]).problemes, [], 'déclaré : l’import passe');
    // Déclaré trop tôt (une mise en ligne avancée au dimanche matin) : refusé aussi.
    assert.match(lancer('2026-12-27T10:00', [8]).problemes.join(' '), /sautés attendus \[\], déclarés \[T11\]/);
    // Dans la fenêtre : l'outil échoue, quel que soit le registre.
    assert.ok(lancer('2026-12-27T17:20', []).problemes.some((x) => x.includes('entre 17h15 et 18h05') && x.includes('[T11]')));
    assert.ok(lancer('2026-12-27T17:50', [8]).problemes.some((x) => x.includes('entre 17h15 et 18h05')));
    // Les options mal données.
    assert.match(controlerLesTextes(optionsDeLaLigne([fLot, '--premier-jour', P, '--mise-en-ligne', '2026-12-27'])).problemes.join(''), /pas une heure valide/);
    assert.match(controlerLesTextes(optionsDeLaLigne([fLot, '--premier-jour', P, '--mise-en-ligne', '2026-12-27T10:00'])).problemes.join(''), /--lot-en-ligne/);
    // Une base vide (le tout premier import) : rien n'est figé.
    assert.deepEqual(controlerLesTextes(optionsDeLaLigne([fLot, '--premier-jour', P, '--mise-en-ligne', '2026-12-28T10:00', '--lot-en-ligne', 'aucun'])).problemes
      .filter((x) => x.includes('serait refusé')), []);
    // Une base vide, le sauté déclaré dans la même commande : la répétition lit le registre que l'import recevra, après
    // la déclaration (revue de code 2, B).
    writeFileSync(join(dossier, 'entrees.json'), ecrireEntrees(registre(L20, [])));
    const vide = controlerLesTextes(optionsDeLaLigne([fLot, '--premier-jour', P, '--mise-en-ligne', '2026-12-28T10:00', '--lot-en-ligne', 'aucun', '--sautes', 'T11']));
    assert.deepEqual(vide.problemes, [], vide.problemes.join('\n'));
    assert.ok(vide.lignes.includes('  Mise en ligne prévue le 2026-12-28 à 10:00 (heure de Paris) : textes sautés attendus [T11], déclarés au registre [T11].'), vide.lignes.join('\n'));
  } finally {
    rmSync(dossier, { recursive: true, force: true });
  }
});
