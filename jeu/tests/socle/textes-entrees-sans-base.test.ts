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
  cleDeFormes, controlerLot, declarer, ecrireEntrees, empreinteDuTexte, entreePasse, ligneDuConstat, lireEntrees, portePhraseFixe,
  registreDuLot, textesSautes, type OptionsControle,
} from '../../src/serveur/controles-textes.ts';
import { ajouterJours, instantParis, jourDeJeu } from '../../src/serveur/horloge.ts';
import { desaccordsDesSautes, jourDeJeuDuRang, lireReglagesTextes } from '../../src/serveur/textes.ts';
import { controlerLesTextes, ecrireLesInscriptions, optionsDeLaLigne } from '../../outils/controle-textes.ts';
import {
  casCommuns, ecrit, FICHIER_DES_CAS, fichierDesCas, idDuRang, lotDuCas, lotVieilli, P, PHRASE_INVENTEE, registreDe, rejouer, type Cas,
} from '../../outils/cas-communs-c21.ts';
import { lotDeLancement, lotInvente } from '../../outils/lot-invente.ts';

const CAS = casCommuns();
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
    // Le lot inventé passe toujours, avec ses deux notes seulement.
    assert.deepEqual(controlerLot(complet, { premierJour: P }).constats.map((x) => `${x.controle}:${x.sorte}`).sort(), ['C22:note', 'C4:note']);
  });

  test('2. une fenêtre vieillie : un texte qui ne porte pas la forme passe ; le même lot sans registre est refusé', () => {
    rejouerLesCas('2-');
    // Le registre du cas est celui qu'inscrit l'outil sur le lot de 28 jours, accepté par la règle d'avant.
    const l28 = lotVieilli(28);
    const v28 = controlerLot(l28, { premierJour: P });
    assert.equal(v28.ok, true, v28.constats.map(ligneDuConstat).join(' / '));
    assert.equal(ecrireEntrees(registreDuLot(v28, PHRASE_INVENTEE, null)!), cas('2-fenetre-vieillie').entrees);
    assert.equal(controlerLot(lotVieilli(29), { premierJour: P, entrees: lireEntrees(Buffer.from(cas('2-fenetre-vieillie').entrees!)) }).ok, true);
  });

  test('3. le frein : un texte du côté en excès est bloqué ; un texte du côté qui manque passe', () => rejouerLesCas('3-'));
  test('4. le seuil : avec lui, moins de trois occurrences, rien n’est exigé', () => rejouerLesCas('4-'));
  test('5. un tiers exact passe ; sous le tiers, le côté en excès est bloqué', () => rejouerLesCas('5-'));
  test('6. une fenêtre qui finit après le dernier rang : bloqué, même si la fenêtre qui finit à son rang passe', () => rejouerLesCas('6-'));
  test('7. un texte entré n’est jamais rejugé, et la note de vieillissement apparaît', () => rejouerLesCas('7-'));

  test('8. une nouvelle entrée est jugée (rang, premier mot, issue) ; une coquille ne l’est pas ; un déplacement déclaré non plus', () => {
    rejouerLesCas('8-');
    // Un déplacement ne se déclare que pour un texte dont aucune forme n'a changé.
    const issue = cas('8-issue-changee');
    const d = declarer(lireEntrees(Buffer.from(issue.entrees!))!, issue.lot, { deplacements: [idDuRang(3), 'T98'] });
    assert.equal(d.refus.length, 2);
    assert.ok(d.refus.every((x) => !x.toLowerCase().includes('tramways')));
    // Un échange où un compte de forme bouge n'est pas une dispense : refusé, et les deux textes sont rejugés.
    const echange = cas('8-rang-change');
    const e = declarer(lireEntrees(Buffer.from(echange.entrees!))!, echange.lot, { deplacements: [idDuRang(6), idDuRang(8)] });
    assert.deepEqual(e.refus.map((x) => x.split(' : ')[1]), ['échange déclaré qui fait bouger un compte de forme', 'échange déclaré qui fait bouger un compte de forme']);
    // Un texte servi ne se déplace pas, et rien ne se déplace vers un jour ouvert.
    const dec = cas('8-decalage-declare');
    const r29 = registreDe(lotVieilli(29), 29);
    assert.equal(declarer(r29, dec.lot, { deplacements: [idDuRang(6), idDuRang(7)] }, (rang) => rang <= 6).refus.length, 2);
    assert.equal(declarer(r29, dec.lot, { deplacements: [idDuRang(6), idDuRang(7)] }, (rang) => rang <= 5).refus.length, 0);
    // Un déplacement de plus d'un rang, seul, n'est ni un décalage ni un échange.
    const loin = muter(lotVieilli(29), (l) => { l.textes.find((t: any) => t.id === idDuRang(6)).rang = 9; l.textes.find((t: any) => t.id === idDuRang(9)).rang = 6; });
    assert.equal(declarer(registreDe(lotVieilli(29), 29), loin, { deplacements: [idDuRang(6)] }).refus.length, 1);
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
    const bon = { format: 'elenchos-entrees/1', phraseFixe: PHRASE_INVENTEE, entrees: [{ id: 'T04', rang: 1, cle: '0123abcd' }, { id: 'T05', rang: 2, cle: '89abcdef', saute: true }] };
    const lu = lireEntrees(Buffer.from(JSON.stringify(bon)));
    assert.ok(lu);
    assert.equal(lu.phraseFixe, PHRASE_INVENTEE);
    assert.deepEqual([...lu.entrees.values()], [{ id: 'T04', rang: 1, cle: '0123abcd', saute: false }, { id: 'T05', rang: 2, cle: '89abcdef', saute: true }]);
    assert.deepEqual(lireEntrees(Buffer.from(ecrireEntrees(lu))), lu);
    assert.ok(lireEntrees(Buffer.from(JSON.stringify({ ...bon, phraseFixe: null }))));
    const mauvais: unknown[] = [
      { ...bon, format: 'elenchos-entrees/2' }, { ...bon, phraseFixe: '' }, { ...bon, phraseFixe: 3 }, { format: bon.format, entrees: [] },
      { ...bon, autre: 1 }, { ...bon, entrees: [{ id: 'T04', rang: 1, cle: '0123abcd' }, { id: 'T04', rang: 2, cle: '0123abcd' }] },
      { ...bon, entrees: [{ id: 'T04', rang: 1, cle: '0123abcd' }, { id: 'T05', rang: 1, cle: '0123abcd' }] },
      { ...bon, entrees: [{ id: 'T4', rang: 1, cle: '0123abcd' }] }, { ...bon, entrees: [{ id: 'T04', rang: 0, cle: '0123abcd' }] },
      { ...bon, entrees: [{ id: 'T04', rang: 1, cle: '0123ABCD' }] }, { ...bon, entrees: [{ id: 'T04', rang: 1, cle: '0123abcd', saute: false }] },
      { ...bon, entrees: [{ id: 'T04', rang: 1, cle: '0123abcd', note: 'x' }] }, { ...bon, entrees: [{ id: 'T04', rang: 1 }] },
    ];
    for (const m of mauvais) assert.equal(lireEntrees(Buffer.from(JSON.stringify(m))), null, JSON.stringify(m));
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
    const registre = registreDe(lot, 29, phrase, { en_plus: [{ id: 'T98', rang: 98, cle: '0123abcd', saute: false }] });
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
        const r = controlerLesTextes({ fichiers: [join(dossier, 'lot.json')], premierJour: P, comptes });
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
    const deplace = { phraseFixe: registre.phraseFixe, entrees: new Map([...registre.entrees].map(([id, e]) => [id, id === idDuRang(32) ? { ...e, rang: 40 } : e])) };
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
        return controlerLesTextes({ ...optionsDeLaLigne(args), fichiers: [fLot] });
      };
      // Un premier registre demande la phrase fixe.
      let r = lancer(lotVieilli(28), ['--inscrire-entrees']);
      assert.ok(r.problemes.some((x) => x.includes('--phrase-fixe')));
      assert.equal(ecrireLesInscriptions(r), 0);
      assert.equal(existsSync(fEntrees), false);
      // Le socle : le lot de 28 jours, accepté par la règle d'avant.
      r = lancer(lotVieilli(28), ['--inscrire-entrees', '--phrase-fixe', PHRASE_INVENTEE]);
      assert.deepEqual(r.problemes, []);
      assert.equal(ecrireLesInscriptions(r), 1);
      assert.equal(readFileSync(fEntrees, 'utf8'), cas('2-fenetre-vieillie').entrees);
      // Le jour 29 entre : la règle d'avant l'aurait refusé ; le registre prend sa ligne.
      r = lancer(lotVieilli(29), ['--inscrire-entrees']);
      assert.deepEqual(r.problemes, []);
      assert.equal(ecrireLesInscriptions(r), 1);
      assert.equal(lireEntrees(readFileSync(fEntrees))?.entrees.size, 29);
      assert.equal(readFileSync(fEntrees, 'utf8'), ecrireEntrees(registreDe(lotVieilli(29), 29)));
      // Un texte bloqué : rien n'est inscrit, le registre ne bouge pas.
      const avant = readFileSync(fEntrees, 'utf8');
      r = lancer(cas('8-premier-mot-change').lot, ['--inscrire-entrees']);
      assert.ok(r.problemes.length > 0);
      assert.equal(ecrireLesInscriptions(r), 0);
      assert.equal(readFileSync(fEntrees, 'utf8'), avant);
      // La phrase du registre ne se change pas ici.
      r = lancer(lotVieilli(29), ['--inscrire-entrees', '--phrase-fixe', 'Une autre phrase inventée.']);
      assert.ok(r.problemes.some((x) => x.includes('ne se change pas')));
      // Un échange déclaré, où rien ne bouge : les textes ne sont pas rejugés, et leurs lignes prennent leurs rangs.
      r = lancer(cas('8-echange-declare').lot, ['--inscrire-entrees', '--deplacements', `${idDuRang(4)},${idDuRang(6)}`]);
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
    const fichier = JSON.parse(readFileSync(FICHIER_DES_CAS, 'utf8')) as { format: string; cas: any[] };
    assert.equal(fichier.format, 'elenchos-cas-c21/1');
    assert.equal(fichier.cas.length, CAS.length);
    for (const c of fichier.cas) {
      const lot = lotDuCas(c);
      const registre = c.entrees === null ? null : lireEntrees(Buffer.from(c.entrees));
      for (const t of lot.textes.filter((x) => x.role === 'jour')) assert.equal(c.attendu.cles[t.id], cleDeFormes(t, registre?.phraseFixe ?? null), `${c.nom} ${t.id}`);
      assert.deepEqual(rejouer(lot, c.entrees, c), c.attendu.c21, c.nom);
      assert.ok(!JSON.stringify(c).includes('a-ne-pas-ouvrir'));
    }
  });
});
