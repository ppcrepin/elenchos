// C21 avec le registre des entrées (D-162 ; src/serveur/controles-textes.ts, `jugerLesEntrees` ; Back-end,
// `textes-formes-a-l-entree-backend.md`, partie 2, tests 1 à 15, et partie 6, le jour sauté ; Game design,
// `textes-trois-lectures-game-design.md`). Sans base. Aucun texte d'un lot : le lot inventé (outils/lot-invente.ts) et
// les cas communs (outils/cas-communs-c21.ts), dont chaque verdict attendu est compté à la main. La phrase fixe des
// tests est inventée.

import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, test } from 'node:test';
import type { FichierTextes } from '../../src/contrat.ts';
import {
  cleDeFormes, controlerLot, declarer, ecartDeForme, ecartsMaximaux, ecrireEntrees, empreinteDuTexte, entreePasse, ligneDuConstat,
  lireEntrees, MARGE_DE_LA_MESURE, portePhraseFixe, registreDuLot, textesEnRetard, textesSautes, type OptionsControle, type RegistreDesEntrees,
} from '../../src/serveur/controles-textes.ts';
import { ajouterJours, instantParis, jourDeJeu } from '../../src/serveur/horloge.ts';
import { desaccordsDesSautes, jourDeJeuDuRang, lireReglagesTextes, RACINE_DU_JEU } from '../../src/serveur/textes.ts';
import { assainir } from '../../src/serveur/journal.ts';
import { controlerLesTextes, ecrireLesInscriptions, optionsDeLaLigne } from '../../outils/controle-textes.ts';
import {
  casCommuns, ecrit, FICHIER_DES_CAS, fichierDesCas, idDuRang, lotDuCas, lotVieilli, ouvertAu, P, PHRASE_INVENTEE, reduit, registreDe, rejouer, type Cas,
} from '../../outils/cas-communs-c21.ts';
import { lotDeLancement, lotInvente } from '../../outils/lot-invente.ts';

const CAS = casCommuns();
/** Un instant fixe, la veille du premier jour : aucun texte n'est servi, quelle que soit l'horloge de la machine. Sans
 *  lui, l'outil lirait l'horloge, et ces tests échoueraient dès que s'ouvrirait un jour du lot inventé (seconde revue,
 *  D8 : la fabrication chez l'hébergeur les lance). */
const AVANT_P = instantParis(ajouterJours(P, -1), 12, 0);
const cas = (nom: string): Cas => {
  const c = CAS.find((x) => x.nom === nom);
  assert.ok(c, nom);
  return c;
};
/** Rejoue chaque cas dont le nom commence par `prefixe`, et compare ses constats de C21 aux attendus. */
function rejouerLesCas(prefixe: string): void {
  const choisis = CAS.filter((c) => c.nom.startsWith(prefixe));
  assert.ok(choisis.length > 0, prefixe);
  for (const c of choisis) assert.deepEqual(rejouer(c.lot, c.entrees, c), c.attendu, `${c.nom} : ${c.explication}`);
}
const raisons = (d: { refus: string[] }) => d.refus.map((x) => x.split(' : ')[1]);
const rejugeeDe = (id: string) => `note|${id}|entrees:cle|entrée rejugée`;

const PAS_UN_DECALAGE = "déplacement déclaré qui n'est ni un décalage d'un rang depuis son rang d'entrée ni un échange déclaré";
const c21 = (lot: FichierTextes, o: OptionsControle) => controlerLot(lot, o).constats.filter((x) => x.controle === 'C21').map(ecrit);
function muter(lot: FichierTextes, f: (l: any) => void): FichierTextes {
  const copie = structuredClone(lot) as any;
  f(copie);
  for (const t of copie.textes) t.empreinte = empreinteDuTexte(t);
  return copie as FichierTextes;
}

describe('C21 avec le registre des entrées (D-162)', () => {
  test('1. sans registre, le verdict est celui d’avant D-162, constat pour constat', () => {
    const complet = lotInvente({ premierJour: P });
    const lots = [complet, lotDeLancement(complet, 7), lotVieilli(29), cas('6-fenetre-apres-le-dernier-rang').lot,
      muter(complet, (l) => { for (const r of [1, 3, 5]) l.textes.find((t: any) => t.role === 'jour' && t.rang === r).titre = `Tramways de l'essai numéro ${r}`; })];
    for (const lot of lots) {
      const avant = controlerLot(lot, { premierJour: P }).constats;
      // Les réglages du registre ne changent rien sans registre.
      assert.deepEqual(controlerLot(lot, { premierJour: P, jourDeJeuImport: jourDeJeuDuRang(P, 40), lectures: { entreeChangee: 'bloquee', servisExemptes: false } }).constats, avant);
      // Un registre illisible : la même règle, et une note de plus.
      const illisible = controlerLot(lot, { premierJour: P, entrees: null }).constats;
      assert.deepEqual(illisible.filter((x) => x.motif !== 'registre des entrées illisible'), avant);
      assert.equal(illisible.filter((x) => x.motif === 'registre des entrées illisible' && x.sorte === 'note').length, 1);
    }
    // L'instantané du code d'avant D-162 (commit f0f84e79), versé au dépôt : les mêmes constats de C21, sans registre.
    const ancien = JSON.parse(readFileSync(join(RACINE_DU_JEU, 'tests', 'socle', 'c21-ancien-chemin.json'), 'utf8')) as { verdicts: Record<string, unknown[]> };
    const dujour = (l: any, r: number) => l.textes.find((t: any) => t.role === 'jour' && t.rang === r);
    const titres = (lot: FichierTextes, rangs: number[]) => muter(lot, (l) => { for (const r of rangs) dujour(l, r).titre = `Tramways de l'essai numéro ${r}`; });
    const sansP = lotInvente();
    const huit: Record<string, FichierTextes> = {
      invente: sansP, tramways: titres(sansP, [1, 3, 5]),
      amendements: muter(sansP, (l) => { for (const r of [2, 4, 6]) Object.assign(dujour(l, r).vote, { objet: 'amendement' }); }),
      lancement7: lotDeLancement(sansP, 7), lancement7tram: titres(lotDeLancement(sansP, 7), [2, 4, 6]),
      lancement20tram: titres(lotDeLancement(sansP, 20), [2, 4, 6, 8, 10, 12, 14]),
      lancement29vieilli: titres(lotDeLancement(sansP, 29), [1, 2, 3, 4, 6]), lancement31: lotDeLancement(sansP, 31),
    };
    let vus = 0;
    for (const [nom, lot] of Object.entries(huit)) {
      for (const o of [{ premierJour: P }, {}, { premierJour: P, jourImport: '2027-03-01' }]) {
        const attendu = ancien.verdicts[`${nom}:${JSON.stringify(o)}`];
        assert.ok(attendu, nom);
        assert.deepEqual(JSON.parse(JSON.stringify(controlerLot(lot, o).constats.filter((x) => x.controle === 'C21'))), attendu, nom);
        vus += 1;
      }
    }
    assert.equal(vus, Object.keys(ancien.verdicts).length);
    // Le lot inventé passe toujours, avec ses deux notes seulement.
    assert.deepEqual(controlerLot(complet, { premierJour: P }).constats.map((x) => `${x.controle}:${x.sorte}`).sort(), ['C22:note', 'C4:note']);
  });

  test('2. une fenêtre vieillie : un texte qui ne porte pas la forme passe ; le même lot sans registre est refusé', () => {
    rejouerLesCas('2-');
    // Le registre du cas est celui qu'inscrit l'outil sur le lot de 28 jours, accepté par la règle d'avant.
    const l28 = lotVieilli(28);
    const v28 = controlerLot(l28, { premierJour: P });
    assert.equal(v28.ok, true, v28.constats.map(ligneDuConstat).join(' / '));
    assert.equal(ecrireEntrees(registreDuLot(v28, { phraseFixe: PHRASE_INVENTEE, premierJour: P }, null)!), cas('2-fenetre-vieillie').entrees);
    assert.equal(controlerLot(lotVieilli(29), { premierJour: P, entrees: lireEntrees(Buffer.from(cas('2-fenetre-vieillie').entrees!)) }).ok, true);
  });

  test('3. le frein : un texte du côté en excès est bloqué ; un texte du côté qui manque passe', () => rejouerLesCas('3-'));
  test('4. le seuil : avec lui, moins de trois occurrences, rien n’est exigé', () => rejouerLesCas('4-'));
  test('5. un tiers exact passe ; sous le tiers, le côté en excès est bloqué', () => rejouerLesCas('5-'));
  test('6. une fenêtre qui finit après le dernier rang n’est pas jugée : seule celle qui finit à son rang l’est (D-170 point 2)', () => rejouerLesCas('6-'));
  test('7. un texte entré n’est jamais rejugé, et la note de vieillissement apparaît', () => rejouerLesCas('7-'));

  test('8. une nouvelle entrée est jugée (rang, premier mot, issue) ; une coquille ne l’est pas ; un déplacement déclaré non plus', () => {
    rejouerLesCas('8-');
    // Un déplacement ne se déclare que pour un texte dont aucune forme n'a changé.
    const issue = cas('8-issue-changee');
    const d = declarer(lireEntrees(Buffer.from(issue.entrees!))!, issue.lot, { deplacements: [idDuRang(3), 'T98'] });
    assert.equal(d.refus.length, 2);
    assert.ok(d.refus.every((x) => !x.toLowerCase().includes('tramways')));
  });

  test('9. une réserve devenue texte du jour est jugée ; la ligne du texte qu’elle remplace se retire, explicitement', () => {
    rejouerLesCas('9-');
    const c = cas('9-reserve-promue-retrait-declare');
    const r = registreDe(lotVieilli(29, 3), 29);
    // Un retrait ne se déclare que pour un texte qui n'est plus un texte du jour, et qui a une ligne.
    assert.deepEqual(declarer(r, c.lot, { retraits: ['T67', 'T33', 'T32', 'T32'] }).refus.map((x) => x.split(' : ')[0]), ['T67', 'T33', 'T32']);
    assert.equal(declarer(r, c.lot, { retraits: ['T32'] }).refus.length, 0);
  });
  test('10. plusieurs entrées : dans l’ordre des rangs, quel que soit l’ordre du fichier', () => rejouerLesCas('10-'));

  test('11. le registre : une ligne orpheline bloque ; illisible, la règle d’avant revient ; un doublon le rend illisible', () => {
    rejouerLesCas('11-');
    const bon = {
      format: 'elenchos-entrees/1', phraseFixe: PHRASE_INVENTEE, premierJour: P,
      entrees: [{ id: 'T04', rang: 1, rangEntree: 2, cle: '0123abcd' }, { id: 'T05', rang: 2, rangEntree: 2, cle: '89abcdef', saute: true }],
    };
    const lu = lireEntrees(Buffer.from(JSON.stringify(bon)));
    assert.ok(lu);
    assert.equal(lu.phraseFixe, PHRASE_INVENTEE);
    assert.deepEqual([...lu.entrees.values()], [
      { id: 'T04', rang: 1, rangEntree: 2, cle: '0123abcd', saute: false }, { id: 'T05', rang: 2, rangEntree: 2, cle: '89abcdef', saute: true },
    ]);
    // La phrase relue est en NFC.
    assert.equal(lireEntrees(Buffer.from(JSON.stringify({ ...bon, phraseFixe: 'E\u0301cluse inventée.' })))?.phraseFixe, 'Écluse inventée.');
    assert.deepEqual(lireEntrees(Buffer.from(ecrireEntrees(lu))), lu);
    assert.ok(lireEntrees(Buffer.from(JSON.stringify({ ...bon, phraseFixe: null }))));
    const l = (x: object) => ({ ...bon, entrees: [{ id: 'T04', rang: 1, rangEntree: 1, cle: '0123abcd', ...x }] });
    const mauvais: unknown[] = [
      { ...bon, format: 'elenchos-entrees/2' }, { ...bon, phraseFixe: '' }, { ...bon, phraseFixe: 3 }, { format: bon.format, entrees: [] },
      { ...bon, autre: 1 },
      { ...bon, entrees: [{ id: 'T04', rang: 1, rangEntree: 1, cle: '0123abcd' }, { id: 'T04', rang: 2, rangEntree: 2, cle: '0123abcd' }] },
      { ...bon, entrees: [{ id: 'T04', rang: 1, rangEntree: 1, cle: '0123abcd' }, { id: 'T05', rang: 1, rangEntree: 1, cle: '0123abcd' }] },
      l({ id: 'T4' }), l({ rang: 0 }), l({ rangEntree: 0 }), l({ rangEntree: 1.5 }), l({ rangEntree: '1' }), l({ cle: '0123ABCD' }),
      l({ saute: false }), l({ note: 'x' }), { ...bon, entrees: [{ id: 'T04', rang: 1, cle: '0123abcd' }] },
      { ...bon, entrees: [{ id: 'T04', rang: 1, rangEntree: 1 }] },
    ];
    // Le premier jour : une date valide « AAAA-MM-JJ », toujours là (seconde revue, D6).
    const { premierJour: _p, ...sansPremierJour } = bon;
    mauvais.push(sansPremierJour, { ...bon, premierJour: null }, { ...bon, premierJour: '2027-02-30' }, { ...bon, premierJour: '15-02-2027' },
      { ...bon, premierJour: 20270215 });
    for (const m of mauvais) assert.equal(lireEntrees(Buffer.from(JSON.stringify(m))), null, JSON.stringify(m));
    assert.equal(lu.premierJour, P);
    assert.equal(lireEntrees(Buffer.from('{')), null);
    assert.equal(lireEntrees(new Uint8Array([0xff, 0xfe])), null);
  });

  test('12. un rejet de procédure n’est jugé pour aucune forme ; C9 tient toujours', () => {
    rejouerLesCas('12-');
    // Un rejet de procédure mal formé reste refusé par C9, avec ou sans registre.
    const c = cas('12-rejet-de-procedure');
    const faux = muter(c.lot, (l) => { Object.assign(l.textes.find((t: any) => t.id === idDuRang(30)).vote, { objet: 'texte' }); });
    assert.ok(controlerLot(faux, { premierJour: P, entrees: lireEntrees(Buffer.from(c.entrees!)) }).constats.some((x) => x.controle === 'C9' && x.sorte === 'bloquant'));
  });

  test('13. un texte servi, corrigé par erratum, ne déclenche jamais C21 ; l’horloge dit ce qui est servi, à 18h près', () => {
    rejouerLesCas('13-');
    const c = cas('13-servi-corrige');
    // La règle d'avant bloquait ce cas.
    assert.ok(rejouer(c.lot, null, c).some((x) => x.startsWith('bloquant|')));
    // Le jour du rang 10 (P + 10) s'ouvre à 18h le jour civil P + 9.
    const veille = ajouterJours(P, 9);
    const a1759 = jourDeJeu(new Date(instantParis(veille, 17, 59).getTime() + 59_000));
    const a1800 = jourDeJeu(instantParis(veille, 18, 0));
    assert.ok(rejouer(c.lot, c.entrees, { ...c, jourDeJeuImport: a1759 }).some((x) => x.startsWith(`bloquant|${idDuRang(10)}|`)));
    assert.deepEqual(rejouer(c.lot, c.entrees, { ...c, jourDeJeuImport: a1800 }), c.attendu);
    // Sans premier jour, rien n'est servi : le texte est jugé.
    assert.ok(c21(c.lot, { entrees: lireEntrees(Buffer.from(c.entrees!)), jourDeJeuImport: a1800 }).some((x) => x.startsWith('bloquant|')));
  });

  test('14. aucun constat ni aucune note ne cite la forme ni la phrase', () => {
    const TRACE = 'Zorglub';
    const phrase = `${TRACE} retirerait tout l'article inventé.`;
    const lot = muter(lotVieilli(30), (l) => {
      const duJour = (r: number) => l.textes.find((t: any) => t.role === 'jour' && t.rang === r);
      for (const r of [1, 2, 3, 4, 6]) duJour(r).titre = `${TRACE} de l'essai numéro ${r}`;
      for (const r of [2, 3, 4, 6, 30]) duJour(r).lignes[2] = phrase;
    });
    const registre = registreDe(lot, 29, phrase, { en_plus: [{ id: 'T98', rang: 98, rangEntree: 98, cle: '0123abcd', saute: false }] });
    for (const o of [{ premierJour: P, entrees: registre }, { premierJour: P }, { premierJour: P, entrees: null }] as OptionsControle[]) {
      const v = controlerLot(lot, o);
      const tout = JSON.stringify(v.constats) + v.constats.map(ligneDuConstat).join('\n');
      assert.ok(!tout.toLowerCase().includes(TRACE.toLowerCase()), tout);
      assert.ok(v.constats.some((x) => x.controle === 'C21'));
    }
    const dossier = mkdtempSync(join(tmpdir(), 'backend-entrees-'));
    try {
      writeFileSync(join(dossier, 'lot.json'), JSON.stringify(lot));
      writeFileSync(join(dossier, 'entrees.json'), ecrireEntrees(registre));
      for (const comptes of [false, true]) {
        const r = controlerLesTextes({ fichiers: [join(dossier, 'lot.json')], premierJour: P, comptes, maintenant: AVANT_P });
        assert.ok(!(r.lignes.join('\n') + r.problemes.join('\n')).toLowerCase().includes(TRACE.toLowerCase()));
      }
    } finally {
      rmSync(dossier, { recursive: true, force: true });
    }
  });

  test('la phrase fixe : la ligne entière, en NFC, et seulement pour les textes qui la portent', () => {
    rejouerLesCas('phrase-');
    const t = (l3: string) => ({ lignes: ['Une ligne inventée.', 'Une autre.', l3] as const });
    assert.equal(portePhraseFixe(t(PHRASE_INVENTEE), PHRASE_INVENTEE), true);
    assert.equal(portePhraseFixe(t(`Ainsi, ${PHRASE_INVENTEE}`), PHRASE_INVENTEE), false);
    assert.equal(portePhraseFixe(t(PHRASE_INVENTEE.slice(0, -1)), PHRASE_INVENTEE), false);
    assert.equal(portePhraseFixe(t(PHRASE_INVENTEE.replace('é', 'e\u0301')), PHRASE_INVENTEE), true);
    assert.equal(portePhraseFixe(t(PHRASE_INVENTEE.toUpperCase()), PHRASE_INVENTEE), false);
    assert.equal(portePhraseFixe({ lignes: [PHRASE_INVENTEE, 'b', 'c'] }, PHRASE_INVENTEE), true);
    assert.equal(portePhraseFixe(t(''), ''), false);
  });

  test('la clé de formes : le calcul écrit dans FORMAT.md, refait ici sans le code du serveur', () => {
    const sha8 = (s: string) => createHash('sha256').update(s, 'utf8').digest('hex').slice(0, 8);
    const texte = { titre: "Robots de l'essai numéro 1", lignes: ['a', 'b', 'c'] as const, vote: { objet: 'texte', issue: 'adopte', rejetDeProcedure: false } } as any;
    assert.equal(cleDeFormes(texte, PHRASE_INVENTEE), sha8('["elenchos-formes/1","robots","texte","adopte",false]'));
    assert.equal(cleDeFormes({ ...texte, lignes: ['a', 'b', PHRASE_INVENTEE] }, PHRASE_INVENTEE), sha8('["elenchos-formes/1","robots","texte","adopte",true]'));
    assert.equal(cleDeFormes({ ...texte, lignes: ['a', 'b', PHRASE_INVENTEE] }, null), sha8('["elenchos-formes/1","robots","texte","adopte",false]'));
    assert.equal(cleDeFormes({ ...texte, vote: { objet: 'motion', issue: 'rejete', rejetDeProcedure: true } }, null), sha8('["elenchos-formes/1","robots","motion",null,false]'));
    assert.equal(cleDeFormes({ ...texte, titre: "Écluses d'été" }, null), sha8('["elenchos-formes/1","écluses","texte","adopte",false]'));
    // Une coquille hors du premier mot ne change pas la clé.
    assert.equal(cleDeFormes({ ...texte, titre: "Robots de l'essai n° 1" }, null), cleDeFormes(texte, null));
  });

  test('les trois clauses de D-155 point 1, en entiers', () => {
    assert.equal(entreePasse(0, 1, false), true); // deux occurrences avec lui
    assert.equal(entreePasse(0, 2, false), false); // 0 A pour 3 R
    assert.equal(entreePasse(0, 2, true), true); // 1 A pour 2 R : un tiers exact
    assert.equal(entreePasse(2, 4, false), false); // 2 A pour 5 R
    assert.equal(entreePasse(1, 5, true), true); // 2 A pour 5 R, mais la part des adoptés monte : 1/6 à 2/7
    assert.equal(entreePasse(0, 3, true), true); // 1 A pour 3 R : 0/3 à 1/4
    assert.equal(entreePasse(3, 0, true), false); // 4 A pour 0 R
    assert.equal(entreePasse(3, 0, false), true); // 3 A pour 1 R : la part des rejetés monte
    assert.equal(entreePasse(4, 2, false), true); // 4 A pour 3 R
    assert.equal(entreePasse(10, 4, true), false); // 11 A pour 4 R : le côté en excès
  });
});

describe('les déclarations de Contenu : le décalage d’un rang, l’échange, le retrait (D-166 point 1)', () => {
  const l29 = lotVieilli(29);
  const r29 = registreDe(l29, 29);
  const placer = (lot: FichierTextes, places: Record<string, number>) => muter(lot, (l) => {
    for (const [id, rang] of Object.entries(places)) l.textes.find((t: any) => t.id === id).rang = rang;
  });
  const avecLignes = (r: RegistreDesEntrees, lignes: Record<string, { rang: number; rangEntree: number }>, lot: FichierTextes): RegistreDesEntrees => {
    const entrees = new Map(r.entrees);
    for (const [id, x] of Object.entries(lignes)) {
      const t = lot.textes.find((y) => y.id === id)!;
      entrees.set(id, { id, ...x, cle: cleDeFormes(t, r.phraseFixe), saute: false });
    }
    return { ...r, entrees };
  };

  test('refusés : un texte qui n’a pas bougé, un texte servi ou vers un jour ouvert, un texte à deux rangs de son rang d’entrée', () => {
    assert.deepEqual(raisons(declarer(r29, l29, { deplacements: [idDuRang(5)] })), ['déplacement déclaré d\'un texte qui n\'a pas bougé depuis sa ligne']);
    const decale = cas('8-decalage-declare').lot;
    assert.deepEqual(raisons(declarer(r29, decale, { deplacements: ['T32'] }, (rang) => rang <= 29)), ['déplacement déclaré d\'un texte servi, ou vers un jour ouvert']);
    assert.deepEqual(raisons(declarer(r29, decale, { deplacements: ['T32'] }, (rang) => rang <= 28)), []);
    const loin = placer(l29, { [idDuRang(6)]: 9, [idDuRang(9)]: 6 });
    assert.deepEqual(raisons(declarer(r29, loin, { deplacements: [idDuRang(6)] })),
      [PAS_UN_DECALAGE]);
  });

  test('le rang d’entrée : un second décalage dans le même sens est refusé ; le retour au rang d’entrée est un décalage', () => {
    // T32 est entré au rang 29, puis a été décalé au rang 30 (sa ligne : rang 30, rang d'entrée 29). T33 a sa ligne au 29.
    const l31 = lotVieilli(31);
    const apres1 = avecLignes(r29, { T32: { rang: 30, rangEntree: 29 }, T33: { rang: 29, rangEntree: 29 } }, l31);
    const marche = placer(l31, { T32: 31, T33: 29, T34: 30 });
    assert.deepEqual(raisons(declarer(apres1, marche, { deplacements: ['T32'] })),
      [PAS_UN_DECALAGE]);
    const retour = placer(l31, { T32: 29, T34: 30, T33: 31 });
    const d = declarer(apres1, retour, { deplacements: ['T32'] });
    assert.deepEqual(raisons(d), []);
    assert.deepEqual(d.registre.entrees.get('T32'), { ...apres1.entrees.get('T32'), rang: 29 });
  });

  test('deux voisins qui échangent leurs rangs forment un échange, pas deux décalages ; chacun prend le rang d’entrée de l’autre', () => {
    const c = cas('8-voisins-echange-declare');
    assert.deepEqual(raisons(declarer(r29, c.lot, { deplacements: [idDuRang(6), idDuRang(7)] })),
      ['échange déclaré qui fait bouger un compte de forme', 'échange déclaré qui fait bouger un compte de forme']);
    const lu = lireEntrees(Buffer.from(cas('8-voisins-echange-ou-rien-ne-bouge').entrees!))!;
    assert.deepEqual([lu.entrees.get(idDuRang(4)), lu.entrees.get(idDuRang(5))].map((e) => [e?.rang, e?.rangEntree]), [[5, 5], [4, 4]]);
    // Un échange lointain aussi : chaque texte emporte le rang d'entrée de l'autre (Game design, précision 1).
    const loin = cas('8-echange-declare');
    const r = lireEntrees(Buffer.from(loin.entrees!))!;
    assert.deepEqual([r.entrees.get(idDuRang(4)), r.entrees.get(idDuRang(6))].map((e) => [e?.rang, e?.rangEntree]), [[6, 6], [4, 4]]);
  });

  test('la condition du décalage (option C) : refusé si une fenêtre passe à un écart de deux', () => {
    // Le frein : « Tramways » à 2, 4, 6, 8, 10 (R) et 3 (A) ; T32, « Tramways », rejeté, inscrit au rang 29. [1..28] compte
    // 1 A pour 5 R (écart 1). T32 décalé au rang 28 : [1..28] passe à 1 A pour 6 R, écart 2 : refusé.
    const frein = cas('3-frein-cote-en-exces').lot;
    const r = registreDe(frein, 29);
    const decale = placer(frein, { T32: 28, T31: 29 });
    assert.deepEqual(raisons(declarer(r, decale, { deplacements: ['T32'] })), ['décalage déclaré qui fait monter un écart de forme']);
    // Le même décalage du texte d'à côté (T31, qui ne porte pas « Tramways ») passe.
    assert.deepEqual(raisons(declarer(r, decale, { deplacements: ['T31'] })), []);
    // La variante stricte refuserait aussi un écart qui passe de zéro à un ; l'outil le dit, sans rien décider. Sur le lot
    // vieilli de 31 jours, T34 prend « Tramways », rejeté, au rang 31, puis passe au rang 30 : [3..30] passe de 1 A pour
    // 2 R (écart 0) à 1 A pour 3 R (écart 1). La condition le laisse passer ; la variante stricte non.
    const l31 = muter(lotVieilli(31), (l) => {
      const t = l.textes.find((x: any) => x.id === 'T34');
      t.titre = "Tramways de l'essai numéro 31";
      Object.assign(t.vote, { issue: 'rejete', etape: 'aucune' });
    });
    const d31 = declarer(registreDe(l31, 31), placer(l31, { T34: 30, T33: 31 }), { deplacements: ['T34'] });
    assert.deepEqual([raisons(d31), d31.stricte], [[], ['T34']]);
  });

  test('après un retrait urgent, un second décalage dans le même sens qui comble la case passe, s’il est déclaré (`--apres-retrait`)', () => {
    // T15 est entré au rang 12 et T14 au rang 11 ; un premier décalage les a mis au 11 et au 12. Le retrait de T13 (rang 10)
    // laisse sa case : T15 passe au 10 (deux rangs de son rang d'entrée, dans le même sens), T14 revient au 11, T67 entre au 12.
    const l0 = lotVieilli(29, 3);
    const l1 = placer(l0, { T15: 11, T14: 12 });
    const r1 = avecLignes(registreDe(l1, 29), { T15: { rang: 11, rangEntree: 12 }, T14: { rang: 12, rangEntree: 11 } }, l1);
    const l2 = muter(l1, (l) => {
      Object.assign(l.textes.find((t: any) => t.id === 'T13'), { role: 'reserve', rang: 1 });
      Object.assign(l.textes.find((t: any) => t.id === 'T67'), { role: 'jour', rang: 12 });
      l.textes.find((t: any) => t.id === 'T15').rang = 10;
      l.textes.find((t: any) => t.id === 'T14').rang = 11;
    });
    const ok = declarer(r1, l2, { retraits: ['T13'], deplacements: ['T14'], apresRetrait: ['T15'] });
    assert.deepEqual(raisons(ok), []);
    assert.deepEqual([ok.registre.entrees.get('T15')?.rang, ok.registre.entrees.get('T15')?.rangEntree, ok.registre.entrees.has('T13')], [10, 12, false]);
    const sansDeclaration = PAS_UN_DECALAGE;
    assert.deepEqual(raisons(declarer(r1, l2, { retraits: ['T13'], deplacements: ['T14', 'T15'] })), [sansDeclaration]);
    assert.deepEqual(raisons(declarer(r1, l2, { deplacements: ['T14'], apresRetrait: ['T15'] })), [sansDeclaration]);
    assert.deepEqual(optionsDeLaLigne(['--apres-retrait', 'T15,T16']).apresRetrait, ['T15', 'T16']);
  });

  test('seule compte la distance au rang d’entrée ; le second décalage ne passe que si une chaîne de décalages mène à la case (D-166 point 1, précisé ; seconde revue, D4)', () => {
    // La sonde de la seconde revue (D3) : la ligne au rang 4, le rang d'entrée 5, le texte déclaré au rang 6, à un rang de
    // son rang d'entrée et à deux de sa ligne : un décalage, sous la condition C (Game design). Sa ligne prend le rang 6,
    // son rang d'entrée reste 5. Les cas communs `8-decalage-de-l-autre-cote` (accepté) et `-refuse` (refusé par C).
    const x = idDuRang(5);
    const saut = placer(l29, { [x]: 6, [idDuRang(6)]: 4, [idDuRang(4)]: 5 });
    const rSaut = avecLignes(r29, { [x]: { rang: 4, rangEntree: 5 }, [idDuRang(4)]: { rang: 5, rangEntree: 4 } }, l29);
    const d3 = declarer(rSaut, saut, { deplacements: [x] });
    assert.deepEqual(raisons(d3), []);
    assert.deepEqual([d3.registre.entrees.get(x)?.rang, d3.registre.entrees.get(x)?.rangEntree], [6, 5]);
    // À deux rangs de son rang d'entrée, toujours refusé.
    const loin = placer(l29, { [x]: 7, [idDuRang(7)]: 4, [idDuRang(4)]: 5 });
    assert.deepEqual(raisons(declarer(rSaut, loin, { deplacements: [x] })), [PAS_UN_DECALAGE]);
    const refuse = cas('8-decalage-de-l-autre-cote-refuse').declarations!;
    assert.deepEqual(raisons({ refus: [...refuse.refus] }), ['décalage déclaré qui fait monter un écart de forme']);
    assert.deepEqual(cas('8-decalage-de-l-autre-cote').declarations!.refus, []);
    // D4 : T14 est entré au rang 10, décalé une fois au rang 11. La case du rang 25 (T28) est retirée et reprise par une
    // réserve ; T14 passe au rang 12. Aucune chaîne de décalages ne mène de 12 à 25 : refusé.
    const l0 = lotVieilli(29, 3);
    const r0 = avecLignes(registreDe(l0, 29), { T14: { rang: 11, rangEntree: 10 } }, l0);
    const reserveA25 = muter(placer(l0, { T14: 12, T15: 11 }), (l) => {
      Object.assign(l.textes.find((t: any) => t.id === 'T28'), { role: 'reserve', rang: 1 });
      Object.assign(l.textes.find((t: any) => t.id === 'T67'), { role: 'jour', rang: 25 });
    });
    assert.deepEqual(raisons(declarer(r0, reserveA25, { retraits: ['T28'], apresRetrait: ['T14'] })), [PAS_UN_DECALAGE]);
    // La case du rang 14 (T17) retirée ; T15 (ligne 12) et T16 (ligne 13) avancent d'un rang, déclarés : la chaîne mène
    // de 12 à 14, le second décalage de T14 passe. La réserve entre au rang 11.
    const chaine = muter(placer(l0, { T14: 12, T15: 13, T16: 14 }), (l) => {
      Object.assign(l.textes.find((t: any) => t.id === 'T17'), { role: 'reserve', rang: 1 });
      Object.assign(l.textes.find((t: any) => t.id === 'T67'), { role: 'jour', rang: 11 });
    });
    const ok = declarer(r0, chaine, { retraits: ['T17'], deplacements: ['T15', 'T16'], apresRetrait: ['T14'] });
    assert.deepEqual(raisons(ok), []);
    assert.deepEqual([ok.registre.entrees.get('T14')?.rang, ok.registre.entrees.get('T14')?.rangEntree], [12, 10]);
    // Sans T16 dans la chaîne, refusé.
    assert.ok(raisons(declarer(r0, chaine, { retraits: ['T17'], deplacements: ['T15'], apresRetrait: ['T14'] })).includes(PAS_UN_DECALAGE));
  });

  test('le rang d’entrée inscrit : remis à son rang au socle, gardé par un décalage, renouvelé par un jugement à l’entrée', () => {
    const socle = registreDuLot(controlerLot(lotVieilli(28), { premierJour: P }), { phraseFixe: PHRASE_INVENTEE, premierJour: P }, null)!;
    assert.ok([...socle.entrees.values()].every((e) => e.rangEntree === e.rang));
    const c = cas('8-decalage-declare');
    const declare = lireEntrees(Buffer.from(c.entrees!))!;
    const v = controlerLot(c.lot, { premierJour: P, entrees: declare });
    assert.equal(v.ok, true, v.constats.filter((x) => x.sorte === 'bloquant').map(ligneDuConstat).join(' / '));
    const r = registreDuLot(v, { phraseFixe: PHRASE_INVENTEE, premierJour: P }, declare)!;
    assert.deepEqual([r.entrees.get('T32')?.rang, r.entrees.get('T32')?.rangEntree, r.entrees.get('T33')?.rangEntree], [30, 29, 29]);
    // Une entrée rejugée repart de son rang ; un texte servi, corrigé, garde le sien.
    const issue = cas('8-issue-changee-qui-passe');
    const avant = avecLignes(r29, { [idDuRang(4)]: { rang: 4, rangEntree: 3 } }, l29);
    const vi = controlerLot(issue.lot, { premierJour: P, entrees: avant });
    assert.equal(registreDuLot(vi, { phraseFixe: PHRASE_INVENTEE, premierJour: P }, avant)?.entrees.get(idDuRang(4))?.rangEntree, 4);
    const corrige = cas('13-servi-corrige');
    const avant13 = avecLignes(r29, { [idDuRang(10)]: { rang: 10, rangEntree: 11 } }, l29);
    const vc = controlerLot(corrige.lot, { premierJour: P, jourDeJeuImport: corrige.jourDeJeuImport, entrees: avant13 });
    assert.equal(registreDuLot(vc, { phraseFixe: PHRASE_INVENTEE, premierJour: P }, avant13, (rang) => rang <= 12)?.entrees.get(idDuRang(10))?.rangEntree, 11);
    // Un lot provisoire n'est pas inscrit.
    const provisoire = muter(lotVieilli(28), (l) => { l.lot.etat = 'provisoire'; });
    assert.equal(registreDuLot(controlerLot(provisoire, { premierJour: P }), { phraseFixe: PHRASE_INVENTEE, premierJour: P }, null), null);
  });
});

describe('l’écart (D-164 point 5 ; D-166 point 2)', () => {
  test('deux pour six, quatre pour dix ; un écart nul est une fenêtre dans les bornes de C21', () => {
    assert.deepEqual([ecartDeForme(2, 4), ecartDeForme(1, 5), ecartDeForme(0, 6)], [0, 1, 2]);
    assert.deepEqual([ecartDeForme(4, 6), ecartDeForme(3, 7), ecartDeForme(2, 8), ecartDeForme(8, 2)], [0, 1, 2, 2]);
    assert.deepEqual([ecartDeForme(0, 2), ecartDeForme(0, 3), ecartDeForme(1, 3), ecartDeForme(0, 4), ecartDeForme(1, 6)], [0, 1, 1, 2, 2]);
    for (let a = 0; a <= 15; a++) {
      for (let r = 0; r <= 15; r++) {
        const n = a + r;
        assert.equal(ecartDeForme(a, r) === 0, n < 3 || (3 * a >= n && 3 * a <= 2 * n), `${a}/${r}`);
      }
    }
  });

  test('l’écart maximal lit aussi les fenêtres qui finissent dans les 7 jours après le dernier rang ; une note à deux ou plus', () => {
    assert.deepEqual(ecartsMaximaux(cas('3-frein-cote-en-exces').lot.textes, PHRASE_INVENTEE).get('titre:tramways'), { ecart: 2, fenetre: 2 });
    // « Tramways » à 1 et 3 (A), 24, 26, 28 et 30 (R), sur 30 rangs : les fenêtres pleines ont un écart de 1 au plus ;
    // [4..31], écrite jusqu'au rang 30, compte 0 A pour 4 R : écart 2.
    const lot = muter(lotDeLancement(lotInvente({ premierJour: P }), 30), (l) => {
      for (const r of [1, 3, 24, 26, 28, 30]) l.textes.find((t: any) => t.role === 'jour' && t.rang === r).titre = `Tramways de l'essai numéro ${r}`;
    });
    assert.deepEqual(ecartsMaximaux(lot.textes, null).get('titre:tramways'), { ecart: 2, fenetre: 4 });
    const constats = c21(lot, { premierJour: P, entrees: registreDe(lot, 30) });
    assert.ok(constats.includes('note||premier mot du titre:fenetre:4:ecart:2|écart de deux textes ou plus'), constats.join(' / '));
    assert.ok(!constats.some((x) => x.startsWith('bloquant')));
    // Sans registre, l'ancien chemin ne la donne pas (il reste identique).
    assert.ok(!c21(lot, { premierJour: P }).some((x) => x.includes('écart')));
    // Un texte sauté ne compte dans aucune fenêtre de l'écart.
    assert.equal(ecartsMaximaux(lot.textes, null, new Set([idDuRang(30)])).get('titre:tramways')?.ecart, 1);
  });
});

describe('les fenêtres complètes, à l’entrée ; celles de la mesure ; celles de l’échange (D-170)', () => {
  test('à l’entrée : jamais avant le jour 1 ; un jour sauté compte comme placé ; au milieu du lot, toutes les fenêtres complètes', () => {
    rejouerLesCas('complete-');
    // Deux fenêtres contraires : le texte du milieu est refusé quelle que soit son issue, chaque fois à une autre fenêtre.
    const bloque = (nom: string) => rejouer(cas(nom).lot, cas(nom).entrees, cas(nom)).filter((x) => x.startsWith(`bloquant|${idDuRang(17)}|`));
    assert.deepEqual([bloque('complete-milieu-contraires-adopte'), bloque('complete-milieu-contraires-rejete')].map((x) => x.length), [1, 1]);
    assert.notEqual(bloque('complete-milieu-contraires-adopte')[0], bloque('complete-milieu-contraires-rejete')[0]);
    // Le jour sauté : si son texte comptait, le texte suivant passerait.
    const s = cas('complete-jour-saute');
    assert.ok(!rejouer(s.lot, ecrireEntrees(registreDe(s.lot, 32)), { ...s, jourDeJeuImport: null, declarations: null }).some((x) => x.startsWith(`bloquant|${idDuRang(33)}|`)));
  });

  test('un rang placé avant la passe le reste, rejugé ou retiré ; des textes qui entrent ensemble ont le verdict de leur entrée texte par texte (seconde revue, D1 ; Game design)', () => {
    // Rejugé ou retiré dans la même passe, le rang 40 reste placé : T38 a le même verdict que seul.
    const bloquants = (nom: string) => rejouer(cas(nom).lot, cas(nom).entrees, cas(nom)).filter((x) => x.startsWith('bloquant|'));
    for (const nom of ['complete-rang-place-rejuge', 'complete-rang-place-retire']) assert.deepEqual(bloquants(nom), bloquants('complete-rang-place-seul'), nom);
    const retire = cas('complete-rang-place-retire');
    assert.deepEqual([retire.declarations?.refus, retire.declarations?.rangsRetires], [[], [40]]);
    // Le registre écrit ne garde pas le rang retiré : sans lui, la fenêtre [13..40] ne serait pas jugée.
    assert.ok(!lireEntrees(Buffer.from(retire.entrees!))!.entrees.has(idDuRang(40)));
    assert.deepEqual(rejouer(retire.lot, retire.entrees, { ...retire, declarations: null }).filter((x) => x.startsWith('bloquant|')), []);
    // Deux entrées du milieu : le même verdict que seul.
    assert.deepEqual(bloquants('complete-deux-du-milieu'), bloquants('complete-deux-du-milieu-seul'));
    // Le milieu et un groupe de fin : le même verdict qu'en deux passes, le texte du milieu sur 30 jours (avec le registre
    // du cas), puis les trois textes de fin, le texte du milieu inscrit.
    const groupe = cas('complete-milieu-et-groupe-de-fin');
    const passe1 = rejouer(lotDeLancement(groupe.lot, 30), groupe.entrees, { ...groupe, declarations: null });
    const passe2 = rejouer(groupe.lot, ecrireEntrees(registreDe(groupe.lot, 30)), { ...groupe, declarations: null });
    assert.deepEqual([...passe1, ...passe2].filter((x) => x.startsWith('bloquant|')), bloquants(groupe.nom));
    assert.deepEqual(passe1, [rejugeeDe(idDuRang(10))]);
    // Le rejet de procédure du groupe ne déplace pas la borne ; un texte placé au rang 30, si.
    const rp = cas('complete-groupe-rejet-de-procedure');
    const avec30 = ecrireEntrees(registreDe(rp.lot, 30, PHRASE_INVENTEE, { sans: [idDuRang(29)] }));
    assert.deepEqual(rejouer(rp.lot, avec30, rp).filter((x) => x.startsWith('bloquant|')), [`bloquant|${idDuRang(29)}|premier mot du titre:fenetre:3|forme qui annonce le vote`]);
  });

  test('un lot de moins de 28 jours placés n’est jugé à l’entrée pour aucune forme ; la mesure lit [1..28] dès trois semaines écrites', () => {
    for (const jours of [20, 21]) {
      const c = cas(`complete-lancement-${jours}-jours`);
      assert.ok(!rejouer(c.lot, c.entrees, c).some((x) => x.startsWith('bloquant|')), c.nom);
    }
    // À 28 jours placés, [1..28] est complète : le même texte, au rang 28, est jugé, et bloqué.
    const l28 = muter(lotDeLancement(lotInvente({ premierJour: P }), 28), (l) => {
      for (const r of [2, 4, 6, 8, 28]) l.textes.find((t: any) => t.role === 'jour' && t.rang === r).titre = `Tramways de l'essai numéro ${r}`;
    });
    assert.deepEqual(c21(l28, { premierJour: P, entrees: registreDe(l28, 27) }).filter((x) => x.startsWith('bloquant|')),
      [`bloquant|${idDuRang(28)}|premier mot du titre:fenetre:1|forme qui annonce le vote`]);
    assert.equal(ecartsMaximaux(cas('complete-lancement-20-jours').lot.textes, PHRASE_INVENTEE).size, 0);
    assert.deepEqual(ecartsMaximaux(cas('complete-lancement-21-jours').lot.textes, PHRASE_INVENTEE).get('titre:tramways'), { ecart: 2, fenetre: 1 });
  });

  test('la mesure, la condition du décalage et la note : les fenêtres complètes et celles qui finissent dans les 7 jours', () => {
    assert.equal(MARGE_DE_LA_MESURE, 7);
    rejouerLesCas('mesure-');
    // [11..38] finit 8 jours après le dernier rang : elle n'est pas lue, même avec un écart de deux.
    assert.deepEqual(ecartsMaximaux(cas('mesure-sept-jours-au-plus').lot.textes, PHRASE_INVENTEE).get('titre:tramways'), { ecart: 1, fenetre: 1 });
    // Un lot plus long d'un jour la fait entrer dans la mesure : la note vient.
    const plusLong = muter(cas('mesure-sept-jours-au-plus').lot, (l) => {
      const t = structuredClone(l.textes.find((x: any) => x.role === 'jour' && x.rang === 30));
      Object.assign(t, { id: 'T96', rang: 31, titre: "Écluses de l'essai numéro 31" });
      l.textes.push(t);
    });
    assert.deepEqual(ecartsMaximaux(plusLong.textes, PHRASE_INVENTEE).get('titre:tramways'), { ecart: 2, fenetre: 11 });
  });

  test('l’échange où rien ne bouge lit toutes les fenêtres, finies ou non', () => {
    rejouerLesCas('echange-');
    const lot = cas('echange-fenetre-pas-finie').lot;
    const d = declarer(registreDe(lotDeLancement(lotInvente({ premierJour: P }), 30), 30), lot, { deplacements: [idDuRang(26), idDuRang(28)] });
    assert.deepEqual(raisons(d), ['échange déclaré qui fait bouger un compte de forme', 'échange déclaré qui fait bouger un compte de forme']);
    // Les fenêtres de la mesure, elles, ne bougent pas.
    assert.deepEqual(ecartsMaximaux(lot.textes, PHRASE_INVENTEE), ecartsMaximaux(lotDeLancement(lotInvente({ premierJour: P }), 30).textes, PHRASE_INVENTEE));
  });
});

describe('le premier mot : minuscules, NFD, espace insécable (revue, B3 ; D-166 point 4)', () => {
  test('NFD : la même clé que NFC ; une espace insécable : une autre clé ; C2 refuse les deux titres', () => {
    const sha8 = (x: string) => createHash('sha256').update(x, 'utf8').digest('hex').slice(0, 8);
    const cle = (nom: string) => cleDeFormes(cas(`premier-mot-${nom}`).lot.textes.find((t) => t.id === 'T32')!, PHRASE_INVENTEE);
    assert.equal(cle('majuscule-accentuee'), sha8('["elenchos-formes/1","écluses","texte","adopte",false]'));
    assert.equal(cle('titre-en-nfd'), cle('majuscule-accentuee'));
    assert.equal(cle('espace-insecable'), sha8('["elenchos-formes/1","écluses\u00a0de","texte","adopte",false]'));
    const c2 = (nom: string) => controlerLot(cas(`premier-mot-${nom}`).lot, { premierJour: P }).constats.filter((x) => x.controle === 'C2').map((x) => x.motif);
    assert.deepEqual(c2('majuscule-accentuee'), []);
    assert.ok(c2('titre-en-nfd').includes('pas en NFC'));
    assert.ok(c2('espace-insecable').includes('espace insécable'));
  });
});

describe('le journal d’un refus d’import (D-166 point 3)', () => {
  test('le motif du refus, tiré de la liste fermée, jamais une valeur', () => {
    assert.deepEqual(assainir({ evenement: 'demarrage', detail: 'textes refuses', erreur: 'C21', motif: 'texte sauté non déclaré' }),
      { evenement: 'demarrage', detail: 'textes refuses', erreur: 'C21', motif: 'texte sauté non déclaré' });
    assert.equal(assainir({ evenement: 'demarrage', detail: 'textes refuses', erreur: 'C21', motif: 'Tramways' }).motif, 'autre');
  });
});

describe('le jour sauté (Back-end, partie 6 ; Game design, parties 3 à 5)', () => {
  test('lot fini au rang 31, puis T35 sauté au rang 32 et T36 au rang 33, après l’ouverture du jour 32 : T35 n’est ni jugé ni compté', () => {
    rejouerLesCas('saute-');
    // Deux passes, T35 adopté puis rejeté : le verdict de T36 est le même, dans les deux configurations.
    for (const config of ['x', 'y']) {
      const a = cas(`saute-${config}-adopte`);
      const r = cas(`saute-${config}-rejete`);
      const deT36 = (c: Cas) => rejouer(c.lot, c.entrees, c).filter((x) => x.includes(`|${idDuRang(33)}|`));
      assert.deepEqual(deT36(a), deT36(r));
      for (const c of [a, r]) {
        assert.ok(!rejouer(c.lot, c.entrees, c).some((x) => x.includes(`|${idDuRang(32)}|`)), 'T35 n’est pas jugé');
        assert.equal(controlerLot(c.lot, { premierJour: P, jourDeJeuImport: c.jourDeJeuImport, entrees: lireEntrees(Buffer.from(c.entrees!)) })
          .constats.filter((x) => x.controle === 'C21' && x.sorte === 'bloquant').length, 0);
      }
    }
    // Un texte d'un jour ouvert sans ligne à son rang est signalé, par une note : peut-être un texte sauté à déclarer.
    assert.ok(rejouer(cas('saute-non-declare').lot, cas('saute-non-declare').entrees, cas('saute-non-declare')).includes(`note|${idDuRang(32)}|entrees|jour ouvert sans ligne`));
    // Le lot de 31 jours passe la règle d'avant : c'est lui qui donne le registre.
    const x = cas('saute-x-adopte');
    const l31 = { ...x.lot, textes: x.lot.textes.filter((t) => t.role !== 'jour' || t.rang <= 31) };
    assert.equal(controlerLot(l31, { premierJour: P }).ok, true);
    // L'horloge : à 18h05 le jour civil P + 31, le jour de jeu est P + 32, celui du rang 32.
    assert.equal(x.jourDeJeuImport, jourDeJeuDuRang(P, 32));
  });

  test('servi ou sauté : le registre le dit, et l’import refuse tout désaccord avec le calendrier de la base', () => {
    const x = cas('saute-x-adopte');
    const registre = lireEntrees(Buffer.from(x.entrees!))!;
    assert.deepEqual([...textesSautes(x.lot, registre)], [idDuRang(32)]);
    const jour32 = jourDeJeuDuRang(P, 32);
    const calVoulu = new Map([[jourDeJeuDuRang(P, 31), idDuRang(31)], [jour32, idDuRang(32)], [jourDeJeuDuRang(P, 33), idDuRang(33)]]);
    assert.equal(desaccordsDesSautes(new Set([idDuRang(32)]), new Set([jour32]), calVoulu), null);
    assert.equal(desaccordsDesSautes(new Set(), new Set([jour32]), calVoulu), 'texte sauté non déclaré');
    assert.equal(desaccordsDesSautes(new Set([idDuRang(32)]), new Set(), calVoulu), 'texte servi déclaré sauté');
    assert.equal(desaccordsDesSautes(new Set(), new Set(), calVoulu), null);
    // Une ligne `saute` à un autre rang ne vaut pas pour le texte déplacé.
    const deplace = { ...registre, entrees: new Map([...registre.entrees].map(([id, e]) => [id, id === idDuRang(32) ? { ...e, rang: 40 } : e])) };
    assert.equal(textesSautes(x.lot, deplace).size, 0);
  });
});

describe('l’outil : inscrire les entrées, seulement si le verdict est bon', () => {
  test('le socle, puis une entrée, un refus, des déclarations ; le registre se lit à côté du lot', () => {
    const dossier = mkdtempSync(join(tmpdir(), 'backend-entrees-'));
    try {
      const fLot = join(dossier, 'lot.json');
      const fEntrees = join(dossier, 'entrees.json');
      const lancer = (lot: FichierTextes, args: string[]) => {
        writeFileSync(fLot, JSON.stringify(lot));
        return controlerLesTextes({ ...optionsDeLaLigne(args), fichiers: [fLot], maintenant: AVANT_P });
      };
      // Un premier registre demande la phrase fixe.
      let r = lancer(lotVieilli(28), ['--inscrire-entrees']);
      assert.ok(r.problemes.some((x) => x.includes('--phrase-fixe')));
      assert.equal(ecrireLesInscriptions(r), 0);
      assert.equal(existsSync(fEntrees), false);
      // Le socle demande aussi le premier jour, que le registre garde (seconde revue, D6).
      assert.ok(lancer(lotVieilli(28), ['--inscrire-entrees', '--phrase-fixe', PHRASE_INVENTEE]).problemes.some((x) => x.includes('--premier-jour')));
      // Une date mal écrite, ou absente après l'option, est refusée : rien n'est contrôlé ni inscrit (seconde revue, D5).
      for (const date of [['15-02-2027'], ['2027-02-30'], ['2027-2-15'], ['2027-02-15T00:00'], ['']]) {
        r = lancer(lotVieilli(28), ['--inscrire-entrees', '--phrase-fixe', PHRASE_INVENTEE, '--premier-jour', ...date]);
        assert.deepEqual(r.problemes, ['textes : --premier-jour n’est pas une date valide (AAAA-MM-JJ)'], date.join());
        assert.equal(ecrireLesInscriptions(r), 0);
      }
      assert.deepEqual(lancer(lotVieilli(28), ['--inscrire-entrees', '--phrase-fixe', PHRASE_INVENTEE, '--premier-jour']).problemes,
        ['textes : --premier-jour n’est pas une date valide (AAAA-MM-JJ)']);
      assert.deepEqual(lancer(lotVieilli(28), ['--premier-jour', '--comptes']).problemes, ['textes : --premier-jour n’est pas une date valide (AAAA-MM-JJ)']);
      assert.equal(existsSync(fEntrees), false);
      // Le socle : le lot de 28 jours, accepté par la règle d'avant.
      r = lancer(lotVieilli(28), ['--inscrire-entrees', '--phrase-fixe', PHRASE_INVENTEE, '--premier-jour', P]);
      assert.deepEqual(r.problemes, []);
      assert.equal(ecrireLesInscriptions(r), 1);
      assert.equal(readFileSync(fEntrees, 'utf8'), cas('2-fenetre-vieillie').entrees);
      // Le jour 29 entre : la règle d'avant l'aurait refusé ; le registre prend sa ligne.
      // Sans inscription, un registre qui ne suit pas le lot fait échouer l'outil.
      assert.deepEqual(lancer(lotVieilli(28), []).problemes, []);
      assert.ok(lancer(lotVieilli(29), []).problemes.some((x) => x.includes('registre des entrées pas à jour, 1 textes')));
      // En retard aussi par le rang (deux lignes échangées) ou par la clé ; l'import refuse les mêmes lots (seconde revue,
      // D7 et D11 ; tests/socle/textes-entrees.test.ts).
      const socle = readFileSync(fEntrees, 'utf8');
      const r29 = registreDe(lotVieilli(29), 29);
      const avecLigne = (id: string, x: object) => ({ ...r29, entrees: new Map([...r29.entrees].map(([i, e]) => [i, i === id ? { ...e, ...x } : e])) });
      const parRang = { ...r29, entrees: new Map([...avecLigne(idDuRang(7), { rang: 8 }).entrees].map(([i, e]) => [i, i === idDuRang(8) ? { ...e, rang: 7 } : e])) };
      const parCle = avecLigne(idDuRang(9), { cle: '0123abcd' });
      assert.deepEqual(textesEnRetard(lotVieilli(29), parRang), [idDuRang(7), idDuRang(8)]);
      assert.deepEqual(textesEnRetard(lotVieilli(29), parCle), [idDuRang(9)]);
      assert.deepEqual(textesEnRetard(lotVieilli(29), r29), []);
      for (const [reg, n] of [[parRang, 2], [parCle, 1]] as const) {
        writeFileSync(fEntrees, ecrireEntrees(reg));
        assert.ok(lancer(lotVieilli(29), []).problemes.some((x) => x.includes(`registre des entrées pas à jour, ${n} textes`)), String(n));
      }
      writeFileSync(fEntrees, socle);
      // Sur un registre qui existe, l'inscription demande le premier jour, pour savoir quels textes sont servis.
      assert.ok(lancer(lotVieilli(29), ['--inscrire-entrees']).problemes.some((x) => x.includes('--premier-jour')));
      r = lancer(lotVieilli(29), ['--inscrire-entrees', '--premier-jour', P]);
      assert.deepEqual(r.problemes, []);
      assert.equal(ecrireLesInscriptions(r), 1);
      assert.equal(lireEntrees(readFileSync(fEntrees))?.entrees.size, 29);
      assert.equal(readFileSync(fEntrees, 'utf8'), ecrireEntrees(registreDe(lotVieilli(29), 29)));
      assert.equal(lireEntrees(readFileSync(fEntrees))?.premierJour, P);
      // Un autre premier jour que celui du registre est refusé, et rien n'est inscrit (seconde revue, D6) : dix jours
      // trop tôt, il ferait tenir pour servis des textes qui ne le sont pas.
      const garde = readFileSync(fEntrees, 'utf8');
      r = lancer(lotVieilli(29), ['--inscrire-entrees', '--premier-jour', ajouterJours(P, -10)]);
      assert.ok(r.problemes.some((x) => x.includes('premier jour différent du registre')));
      assert.equal(ecrireLesInscriptions(r), 0);
      assert.equal(readFileSync(fEntrees, 'utf8'), garde);
      // L'outil écrit ce qu'il tient pour servi, en nombres : rien la veille du premier jour ; douze textes à 18h05 le
      // onzième jour après lui (le jour du rang 12 vient de s'ouvrir).
      const servis = (n: number) => `  Servis : ${n} textes tenus pour servis, jusqu’au rang ${n}, et 0 textes sautés, au premier jour donné et à l’heure du contrôle.`;
      assert.ok(lancer(lotVieilli(29), ['--premier-jour', P]).lignes.includes(servis(0)));
      assert.ok(controlerLesTextes({ fichiers: [fLot], premierJour: P, maintenant: instantParis(ajouterJours(P, 11), 18, 5) }).lignes.includes(servis(12)));
      assert.ok(!lancer(lotVieilli(29), []).lignes.some((x) => x.includes('Servis')));
      // Un texte bloqué : rien n'est inscrit, le registre ne bouge pas.
      const avant = readFileSync(fEntrees, 'utf8');
      r = lancer(cas('8-premier-mot-change').lot, ['--inscrire-entrees', '--premier-jour', P]);
      assert.ok(r.problemes.length > 0);
      assert.equal(ecrireLesInscriptions(r), 0);
      assert.equal(readFileSync(fEntrees, 'utf8'), avant);
      // La phrase du registre ne se change pas ici.
      r = lancer(lotVieilli(29), ['--inscrire-entrees', '--premier-jour', P, '--phrase-fixe', 'Une autre phrase inventée.']);
      assert.ok(r.problemes.some((x) => x.includes('ne se change pas')));
      // Un échange déclaré, où rien ne bouge : les textes ne sont pas rejugés, et leurs lignes prennent leurs rangs.
      r = lancer(cas('8-echange-declare').lot, ['--inscrire-entrees', '--premier-jour', P, '--deplacements', `${idDuRang(4)},${idDuRang(6)}`]);
      assert.deepEqual(r.problemes, []);
      assert.ok(r.lignes.some((x) => x.includes(`déplacements déclarés [${idDuRang(4)}, ${idDuRang(6)}]`)));
      ecrireLesInscriptions(r);
      assert.equal(lireEntrees(readFileSync(fEntrees))?.entrees.get(idDuRang(6))?.rang, 4);
      // Sans déclaration, le même échange est jugé.
      writeFileSync(fEntrees, avant);
      assert.ok(lancer(cas('8-echange-declare').lot, []).problemes.length > 0);
      // Le socle retrouve les textes à phrase du registre de Contenu, aux mêmes rangs ; toute différence bloque.
      const ph = cas('phrase-portee').lot;
      const aPhrase = [2, 3, 4, 6, 30].map((rg) => `${idDuRang(rg)}:${rg}`).join(',');
      rmSync(fEntrees);
      assert.ok(lancer(ph, ['--phrase-fixe', PHRASE_INVENTEE, '--phrase-attendue', aPhrase]).lignes.some((x) => x.includes('5 textes la portent')));
      for (const faux of [aPhrase.replace(':30', ':29'), aPhrase.split(',').slice(1).join(',')]) {
        assert.ok(lancer(ph, ['--phrase-fixe', PHRASE_INVENTEE, '--phrase-attendue', faux]).problemes.some((x) => x.includes('phrase fixe')));
      }
      assert.ok(!lancer(ph, ['--phrase-fixe', PHRASE_INVENTEE, '--phrase-attendue', aPhrase, '--comptes']).lignes.join('\n').includes(PHRASE_INVENTEE));
      // Une phrase vide, absente ou faite d'espaces est refusée ; une phrase en NFD est inscrite en NFC (revue, B1).
      for (const args of [['--phrase-fixe'], ['--phrase-fixe', ''], ['--phrase-fixe', '   '], ['--phrase-fixe', '--comptes']]) {
        r = lancer(lotVieilli(28), ['--inscrire-entrees', ...args]);
        assert.ok(r.problemes.some((x) => x.includes('phrase fixe vide')), args.join(' '));
        assert.equal(ecrireLesInscriptions(r), 0);
      }
      assert.equal(existsSync(fEntrees), false);
      r = lancer(lotVieilli(28), ['--inscrire-entrees', '--premier-jour', P, '--phrase-fixe', "E\u0301cluse inventée de l'essai."]);
      assert.deepEqual(r.problemes, []);
      ecrireLesInscriptions(r);
      assert.equal(lireEntrees(readFileSync(fEntrees))?.phraseFixe, "Écluse inventée de l'essai.");
      assert.ok(readFileSync(fEntrees, 'utf8').includes('Écluse inventée'));
      assert.deepEqual(lancer(lotVieilli(28), ['--inscrire-entrees', '--premier-jour', P, '--phrase-fixe', "E\u0301cluse inventée de l'essai."]).problemes, []);
      // Un lot provisoire n'est pas inscrit (revue, B4).
      r = lancer(muter(lotVieilli(28), (l) => { l.lot.etat = 'provisoire'; }), ['--inscrire-entrees', '--premier-jour', P]);
      assert.ok(r.problemes.some((x) => x.includes('lot provisoire')));
      rmSync(fEntrees);
      // Un registre illisible fait échouer l'outil, pour qu'on le voie.
      writeFileSync(fEntrees, '{');
      r = lancer(lotVieilli(28), []);
      assert.ok(r.problemes.some((x) => x.includes('registre des entrées illisible')));
    } finally {
      rmSync(dossier, { recursive: true, force: true });
    }
  });

  test('un texte sauté déclaré garde sa marque d’une inscription à l’autre ; l’horloge de la machine dit ce qui est servi', () => {
    const dossier = mkdtempSync(join(tmpdir(), 'backend-entrees-'));
    try {
      const c = cas('saute-y-rejete');
      const fLot = join(dossier, 'lot.json');
      const fEntrees = join(dossier, 'entrees.json');
      writeFileSync(fLot, JSON.stringify(c.lot));
      writeFileSync(fEntrees, ecrireEntrees(registreDe(c.lot, 31)));
      const maintenant = instantParis(ajouterJours(P, 31), 18, 5);
      let r = controlerLesTextes({ fichiers: [fLot], premierJour: P, maintenant, inscrireEntrees: true, sautes: [idDuRang(32)] });
      assert.deepEqual(r.problemes, []);
      ecrireLesInscriptions(r);
      assert.equal(lireEntrees(readFileSync(fEntrees))?.entrees.get(idDuRang(32))?.saute, true);
      r = controlerLesTextes({ fichiers: [fLot], premierJour: P, maintenant, inscrireEntrees: true });
      assert.deepEqual(r.problemes, []);
      ecrireLesInscriptions(r);
      assert.equal(lireEntrees(readFileSync(fEntrees))?.entrees.get(idDuRang(32))?.saute, true);
      // Sans déclaration, un texte d'un jour ouvert sans ligne fait échouer l'inscription (revue, B2).
      writeFileSync(fEntrees, ecrireEntrees(registreDe(c.lot, 31)));
      r = controlerLesTextes({ fichiers: [fLot], premierJour: P, maintenant, inscrireEntrees: true });
      assert.ok(r.problemes.some((x) => x.includes('à déclarer sauté')));
      assert.equal(ecrireLesInscriptions(r), 0);
      // À 17h59, le jour 32 n'est pas ouvert : un texte sauté y est refusé.
      r = controlerLesTextes({ fichiers: [fLot], premierJour: P, maintenant: instantParis(ajouterJours(P, 31), 17, 59) });
      assert.ok(r.problemes.length > 0);
    } finally {
      rmSync(dossier, { recursive: true, force: true });
    }
  });

  test('le registre se lit à côté du lot, chez l’hébergeur comme en local', () => {
    assert.equal(lireReglagesTextes({ FICHIER_TEXTES: '/tmp/x/lot.json' }, { enLigne: false }).entrees, '/tmp/x/entrees.json');
  });
});

describe('15. les cas communs, pour les outils Python de Contenu', () => {
  test('le fichier JSON est celui que tire l’outil des cas', () => {
    assert.equal(readFileSync(FICHIER_DES_CAS, 'utf8'), fichierDesCas(), 'relancer : node outils/cas-communs-c21.ts');
  });

  test('chaque cas du fichier, rejoué depuis ce qu’il contient, rend ses clés et ses constats', () => {
    const fichier = JSON.parse(readFileSync(FICHIER_DES_CAS, 'utf8')) as { format: string; base: any[]; clesDeBase: Record<string, string>; cas: any[] };
    assert.equal(fichier.format, 'elenchos-cas-c21/1');
    assert.equal(fichier.cas.length, CAS.length);
    for (const c of fichier.cas) {
      // Les textes du cas, comme les refait un outil qui ne lit que le fichier : le lot de base, puis les textes récrits.
      const recrits = new Map(c.textes.map((t: any) => [t.id, t]));
      const duFichier = fichier.base.filter((t) => (t.role === 'jour' && t.rang <= c.jours) || (t.role === 'reserve' && t.rang <= c.reserves))
        .map((t) => recrits.get(t.id) ?? t);
      const lot = lotDuCas(c);
      const parId = (l: readonly any[]) => [...l].sort((a, b) => (a.id < b.id ? -1 : 1));
      assert.deepEqual(parId(duFichier), parId(lot.textes.filter((t) => t.role !== 'entree').map(reduit)), c.nom);
      const entrees = c.entrees === null ? null : JSON.stringify(c.entrees);
      const registre = entrees === null ? null : lireEntrees(Buffer.from(entrees));
      for (const t of lot.textes.filter((x) => x.role === 'jour')) {
        assert.equal(c.attendu.cles[t.id] ?? fichier.clesDeBase[t.id], cleDeFormes(t, registre?.phraseFixe ?? null), `${c.nom} ${t.id}`);
      }
      const sautes = registre ? textesSautes(lot, registre) : new Set<string>();
      assert.deepEqual(c.attendu.ecarts, Object.fromEntries([...ecartsMaximaux(lot.textes, registre?.phraseFixe ?? null, sautes)].map(([f, m]) => [f, m.ecart])), c.nom);
      const options = {
        premierJour: c.premierJour, jourDeJeuImport: c.jourDeJeuImport, ...(c.lectures ? { lectures: c.lectures } : {}),
        ...(c.jourDuGel ? { jourDuGel: c.jourDuGel } : {}), // le gel des soirs vides (D-198 point 7), absent sinon
      };
      // Les déclarations (seconde revue, D2) : rejouées depuis le registre d'avant, elles rendent le registre du cas, ses
      // refus et ses rangs retirés ; un outil qui ne les rejoue pas lit le registre du cas et les rangs retirés, et rend
      // les mêmes constats.
      if ('declarations' in c) {
        const { avant, ...declarees } = c.declarations;
        const d = declarer(lireEntrees(Buffer.from(JSON.stringify(avant)))!, lot, declarees, ouvertAu(c.premierJour, c.jourDeJeuImport));
        assert.deepEqual(JSON.parse(ecrireEntrees(d.registre)), c.entrees, c.nom);
        assert.deepEqual({ refus: d.refus, stricte: d.stricte, rangsRetires: [...(d.registre.rangsRetires ?? [])].sort((a, b) => a - b) },
          c.attendu.declarations, c.nom);
        assert.deepEqual(c21(lot, { ...options, entrees: d.registre }), c.attendu.c21, c.nom);
        const sansRejeu = { ...registre!, rangsRetires: new Set<number>(c.attendu.declarations.rangsRetires) };
        assert.deepEqual(c21(lot, { ...options, entrees: sansRejeu }), c.attendu.c21, c.nom);
      } else {
        assert.equal(c.attendu.declarations, undefined, c.nom);
        assert.deepEqual(rejouer(lot, entrees, { ...options, declarations: null }), c.attendu.c21, c.nom);
      }
      assert.ok(!JSON.stringify(c).includes('a-ne-pas-ouvrir'));
    }
  });
});
