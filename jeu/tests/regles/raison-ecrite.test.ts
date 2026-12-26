// La raison écrite, lot 1 : le moteur (D-153 point 1 ; D-154 point 1 ; plan de Back-end,
// docs/etape-6/rapports/raison-ecrite-plan-backend.md, parties 3 et 5.1 ; Game design,
// docs/etape-6/rapports/raison-ecrite-choix-de-jeu.md, partie 1).
//
// Une réponse peut porter la marque « raison écrite » (`ecrite: true`), toujours avec la raison « aucune ». Le moteur ne
// voit jamais la phrase : il ne lit que la marque, la même que la phrase soit lue, retirée ou masquée. Ce fichier montre :
// - pas de jumeau pour une raison écrite : seul son auteur est juste sur sa carte, et il n'est juste sur aucune autre ;
// - une carte à raison écrite n'est jamais échangée avec une autre à la révélation ;
// - le cas injuste, accepté par Game design, écrit en clair ;
// - la même définition au tirage (R4), au hasard d'une manche (D-041), aux titres et à « ses surprises » ; R3, R8 et la
//   carte « qui et pourquoi » (règle 9) ne lisent pas la marque ;
// - le portrait ne lit jamais la marque (partie 3 du plan).
// Sans aucune marque, rien ne change : raison-ecrite-invariance.test.ts. Personnes et textes : tout est fictif.

import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import {
  appliquerGeste,
  choisirCartes,
  classer,
  clesChoix,
  comptesDeLaSemaine,
  creerTirage,
  curseur,
  F,
  identiques,
  justeSurLaCarte,
  nouvelleManche,
  ordonnerCartes,
  phraseDuJour,
  redistribuer,
  revelerManche,
  servirLaJournee,
  sesSurprises,
  type CercleDuJour,
  type ChoixRaison,
  type Curseur,
  type EtatManche,
  type Geste,
  type IdMembre,
  type MancheRevelee,
  type MancheServie,
  type Niveau,
  type RangRaison,
  type ReponseDuJour,
  type ReponseMoteur,
} from '../../src/regles/index.ts';
import { alea, graineHex, rep } from './aides.ts';
import { DIMANCHE, historique, jouerLaSemaine, lesPortraits, mondeAuHasard, TOUTES, texteAuHasard, type Monde } from './monde-au-hasard.ts';

/** Défavorable. */
const D: Niveau = 2;
const aucune = (niveau: Niveau): ReponseMoteur => ({ niveau, raison: 'aucune' });
/** Une réponse avec une raison écrite : la marque seule ; la phrase n'entre jamais dans le moteur. */
const ecrite = (niveau: Niveau): ReponseMoteur => ({ niveau, raison: 'aucune', ecrite: true });
const sansMarque = (r: ReponseMoteur): ReponseMoteur => ({ niveau: r.niveau, raison: r.raison });

/** Le jour de la manche : un mercredi de la semaine qui finit à DIMANCHE. */
const JOUR = DIMANCHE - 4;
/** Le cercle de Marie, dans l'ordre d'arrivée. */
const FAMILLE = ['Ines', 'Paul', 'Hugo', 'Thomas'];

/** Une manche de Marie dans « Famille » : les cartes servies, un visage posé sur chacune (null : passée), puis 18h. */
function reveler(
  cartes: readonly (readonly [IdMembre, ReponseMoteur])[],
  poses: readonly (IdMembre | null)[],
  reponses: Readonly<Record<IdMembre, ReponseMoteur>>,
  visages: readonly IdMembre[] = FAMILLE,
): MancheRevelee {
  const servie: MancheServie = {
    cercle: 'Famille',
    statut: 'cartes',
    cartes: cartes.map(([auteur, reponse]) => ({ auteur, reponse, cachee: false })),
    visages,
    detail: null,
  };
  let etat: EtatManche = nouvelleManche(servie);
  const gestes: Geste[] = [{ type: 'ouvrir' }];
  poses.forEach((v, i) => gestes.push(v === null ? { type: 'passer', carte: i } : { type: 'poser', carte: i, visage: v }));
  gestes.push({ type: 'valider' });
  for (const g of gestes) {
    const x = appliquerGeste(etat, g);
    if ('refus' in x) throw new Error(`geste refusé : ${x.refus}`);
    etat = x.etat;
  }
  return revelerManche({ etat, jour: JOUR, texte: 'X', devineur: 'Marie', reponses: new Map(Object.entries(reponses)), ordreArrivee: FAMILLE });
}

const lire = (m: MancheRevelee) => m.cartes.map((c) => [c.auteur, c.designe, c.verdict]);

// ------------------------------------------------------------------------------------------------------------------

describe('D-154 point 1 · Pas de jumeau pour une raison écrite', () => {
  // L'exemple de Game design : le texte porte sur l'ouverture des commerces le dimanche. Inès répond « Défavorable » et
  // écrit : « Le dimanche, c'est le seul jour où on mange tous ensemble. » Paul répond « Défavorable · aucune ».
  const reponses = { Ines: ecrite(D), Paul: aucune(D), Hugo: rep('F · R1'), Thomas: rep('TD · R3') };

  test('Marie lit la carte d’Inès et pose Paul : « C’était Inès. », pas de point, rien n’est dit de Paul ; dans l’autre sens non plus', () => {
    const a = reveler([['Ines', ecrite(D)]], ['Paul'], reponses);
    assert.deepEqual(lire(a), [['Ines', 'Paul', 'faux']]);
    assert.deepEqual([a.cartes[0]?.juste, a.cartes[0]?.jumeau, a.points], [false, false, 0]);
    const b = reveler([['Paul', aucune(D)]], ['Ines'], reponses);
    assert.deepEqual(lire(b), [['Paul', 'Ines', 'faux']]);
    assert.equal(b.points, 0);
    // Sans la phrase d'Inès, Paul était son jumeau, et l'inverse (D-024) : c'est la marque qui change le verdict.
    const sans = { ...reponses, Ines: aucune(D) };
    assert.deepEqual(lire(reveler([['Ines', aucune(D)]], ['Paul'], sans)), [['Ines', 'Paul', 'jumeau']]);
    assert.deepEqual(lire(reveler([['Paul', aucune(D)]], ['Ines'], sans)), [['Paul', 'Ines', 'jumeau']]);
  });

  test('seul son auteur est juste sur sa carte, et il n’est juste sur aucune autre', () => {
    const carteInes = { auteur: 'Ines', reponse: ecrite(D) };
    const cartePaul = { auteur: 'Paul', reponse: aucune(D) };
    assert.equal(justeSurLaCarte(carteInes, 'Ines', ecrite(D)), true, 'Inès, sur sa carte');
    assert.equal(justeSurLaCarte(carteInes, 'Paul', aucune(D)), false, 'Paul, même position, sans phrase');
    assert.equal(justeSurLaCarte(carteInes, 'Hugo', ecrite(D)), false, 'Hugo, même position, une autre phrase');
    assert.equal(justeSurLaCarte(carteInes, 'Ines', undefined), false, 'Inès partie : sa réponse n’est plus là');
    assert.equal(justeSurLaCarte(cartePaul, 'Ines', ecrite(D)), false, 'Inès, sur la carte de Paul');
    assert.equal(justeSurLaCarte(cartePaul, 'Thomas', aucune(D)), true, 'un jumeau sans phrase reste juste (D-024)');
    assert.equal(justeSurLaCarte(cartePaul, 'Paul', aucune(D)), true);
    // Posée sur sa propre carte, Inès est « juste », jamais « jumeau ».
    assert.deepEqual(lire(reveler([['Ines', ecrite(D)]], ['Ines'], reponses)), [['Ines', 'Ines', 'juste']]);
  });

  test('deux phrases à la même position, même mot pour mot pareilles, ne sont jamais jumelles', () => {
    const deux = { ...reponses, Hugo: ecrite(D) };
    assert.equal(identiques(ecrite(D), ecrite(D)), false);
    assert.deepEqual(lire(reveler([['Ines', ecrite(D)]], ['Hugo'], deux)), [['Ines', 'Hugo', 'faux']]);
  });
});

describe('D-153 point 1 · Une carte à raison écrite n’est jamais échangée', () => {
  test('la scène Inès et Hugo : Hugo posé sur la phrase d’Inès, la révélation ne dit jamais « C’était Hugo. » sous sa phrase', () => {
    for (const hugo of [aucune(D), ecrite(D)]) {
      const reponses = { Ines: ecrite(D), Paul: rep('F · R1'), Hugo: hugo, Thomas: rep('TD · R3') };
      for (const poses of [['Hugo', 'Ines'], ['Hugo', null], ['Hugo', 'Paul'], [null, 'Ines'], ['Paul', 'Ines']] as const) {
        const m = reveler([['Ines', ecrite(D)], ['Hugo', hugo]], poses, reponses);
        assert.deepEqual(m.cartes.map((c) => [c.auteurServi, c.auteur]), [['Ines', 'Ines'], ['Hugo', 'Hugo']], `${JSON.stringify(hugo)} ${poses.join(',')}`);
        assert.ok(m.cartes.every((c) => !c.jumeau));
      }
      // L'échange tel que le serveur l'appelle (comptes de la semaine, Le Cercle, l'écran d'un proche).
      assert.deepEqual(
        redistribuer([{ auteur: 'Ines', reponse: ecrite(D), designe: 'Hugo' }, { auteur: 'Hugo', reponse: hugo, designe: 'Ines' }], FAMILLE),
        ['Ines', 'Hugo'],
      );
    }
    // Hugo posé sur la phrase d'Inès, Inès sur la carte de Hugo : zéro sur les deux.
    const m = reveler([['Ines', ecrite(D)], ['Hugo', aucune(D)]], ['Hugo', 'Ines'], { Ines: ecrite(D), Hugo: aucune(D), Paul: rep('F · R1'), Thomas: rep('TD · R3') });
    assert.deepEqual(lire(m), [['Ines', 'Hugo', 'faux'], ['Hugo', 'Ines', 'faux']]);
  });

  test('entre deux cartes « aucune », l’échange de R4 reste ce qu’il était (J3) ; une phrase servie avec elles n’y entre pas', () => {
    const reponses = { Ines: aucune(D), Paul: aucune(D), Hugo: ecrite(D), Thomas: rep('TD · R3') };
    const m = reveler([['Ines', aucune(D)], ['Paul', aucune(D)], ['Hugo', ecrite(D)]], ['Paul', 'Hugo', 'Ines'], reponses);
    // Paul est posé sur la carte d'Inès : il en devient l'auteur ; Inès prend la carte qui reste à leur groupe, celle
    // de Paul, où Marie a posé Hugo, qui n'en est pas. La carte de Hugo ne bouge pas.
    assert.deepEqual(m.cartes.map((c) => [c.auteurServi, c.auteur, c.verdict]), [
      ['Ines', 'Paul', 'juste'],
      ['Paul', 'Ines', 'faux'],
      ['Hugo', 'Hugo', 'faux'],
    ]);
  });
});

describe('Revue du lot 1, défaut 1 · La carte et la réponse de son auteur disent la même chose de la marque', () => {
  // Les deux viennent de deux lectures du serveur (lots 3 et 4). Si l'une porte la marque et l'autre non, le moteur
  // s'arrête, au lieu de juger, ou d'échanger, une carte à phrase comme une carte « aucune ».
  const autres = { Paul: aucune(D), Hugo: rep('F · R1'), Thomas: rep('TD · R3') };

  test('carte marquée, réponse de l’auteur sans marque, ou l’inverse : une erreur, quel que soit le visage posé', () => {
    for (const poses of [['Ines'], ['Paul'], [null]] as const) {
      assert.throws(() => reveler([['Ines', ecrite(D)]], poses, { ...autres, Ines: aucune(D) }), { name: 'ErreurRegles' });
      assert.throws(() => reveler([['Ines', aucune(D)]], poses, { ...autres, Ines: ecrite(D) }), { name: 'ErreurRegles' });
    }
  });

  test('les deux d’accord, ou l’auteur parti (sa réponse n’est plus là) : pas d’erreur', () => {
    assert.deepEqual(lire(reveler([['Ines', ecrite(D)]], ['Paul'], { ...autres, Ines: ecrite(D) })), [['Ines', 'Paul', 'faux']]);
    assert.deepEqual(lire(reveler([['Ines', aucune(D)]], ['Paul'], { ...autres, Ines: aucune(D) })), [['Ines', 'Paul', 'jumeau']]);
    assert.deepEqual(lire(reveler([['Ines', ecrite(D)]], ['Paul'], autres)), [['Ines', 'Paul', 'faux']]);
  });
});

describe('D-154 point 1 · Le cas injuste, accepté par Game design', () => {
  // Écrit en clair, parce qu'il est choisi en connaissance de cause (D-154 point 1 ; Game design, partie 1) :
  // - Inès répond « Défavorable » et écrit sa raison. Paul répond « Défavorable », sans raison : « aucune ».
  // - Avant que Marie ne devine, la phrase d'Inès est retirée après un signalement, ou Marie l'a masquée. Sur la carte à
  //   deviner, elle se lit alors « aucune des quatre raisons » (D-154 points 3 et 4) : la carte d'Inès et celle de Paul
  //   se lisent pareil, « Défavorable · aucune des quatre raisons ».
  // - Marie ne peut plus les distinguer. Si elle pose Paul sur la carte d'Inès, elle n'a pas le point. Si les deux cartes
  //   sont servies ensemble et qu'elle les intervertit, elle a zéro sur les deux, là où deux cartes « aucune » lui
  //   auraient donné deux points (R4).
  // - C'est accepté, parce que c'est rare (il faut un retrait ou un masque, et deux réponses à la même position), et
  //   parce que la règle inverse ferait dépendre un point de l'heure d'un signalement, ou d'un masque qu'on peut lever :
  //   des titres changeraient après coup. Le moteur n'a donc aucune entrée pour l'état de la phrase. Il reçoit la même
  //   réponse marquée, que la phrase soit lue, retirée ou masquée (lots 3 et 4 : le serveur lit la marque, jamais la
  //   phrase), et un verdict rendu à 18h ne bouge plus.
  const reponses = { Ines: ecrite(D), Paul: aucune(D), Hugo: rep('F · R1'), Thomas: rep('TD · R3') };

  test('la carte révélée garde la marque, et rien d’autre que la position et la raison « aucune »', () => {
    const m = reveler([['Ines', ecrite(D)], ['Paul', aucune(D)]], ['Paul', 'Ines'], reponses);
    assert.deepEqual(m.cartes.map((c) => [Object.keys(c.reponse).sort(), c.reponse.ecrite === true]), [
      [['ecrite', 'niveau', 'raison'], true],
      [['niveau', 'raison'], false],
    ]);
  });

  test('la carte d’Inès seule, Marie pose Paul : pas de point', () => {
    assert.deepEqual(lire(reveler([['Ines', ecrite(D)]], ['Paul'], reponses)), [['Ines', 'Paul', 'faux']]);
  });

  test('les deux cartes servies ensemble, Marie les intervertit : zéro sur les deux, deux points sans la phrase', () => {
    const avec = reveler([['Ines', ecrite(D)], ['Paul', aucune(D)]], ['Paul', 'Ines'], reponses);
    assert.deepEqual(lire(avec), [['Ines', 'Paul', 'faux'], ['Paul', 'Ines', 'faux']]);
    assert.equal(avec.points, 0);
    const sans = reveler([['Ines', aucune(D)], ['Paul', aucune(D)]], ['Paul', 'Ines'], { ...reponses, Ines: aucune(D) });
    assert.deepEqual(lire(sans), [['Paul', 'Paul', 'juste'], ['Ines', 'Ines', 'juste']]);
    assert.equal(sans.points, 2);
  });
});

describe('D-154 point 1 · La même définition au tirage, au hasard, aux titres et à « ses surprises »', () => {
  const X = texteAuHasard(alea(3), 'X', TOUTES);

  test('R4 : une phrase n’est jamais écartée, et prend la place d’une réponse identique ; elle est servie avec une « aucune » de même position, ou avec une autre phrase (200 tirages)', () => {
    // Quatre réponses à la même position : a et b « aucune », identiques ; c et d, deux phrases.
    const avec = new Map<IdMembre, ReponseDuJour>([['a', { reponse: aucune(D) }], ['b', { reponse: aucune(D) }], ['c', { reponse: ecrite(D) }], ['d', { reponse: ecrite(D) }]]);
    const sans = new Map([...avec].map(([m, x]) => [m, { reponse: sansMarque(x.reponse) }]));
    const r = alea(17);
    let remplacees = 0;
    for (let i = 0; i < 200; i++) {
      const graine = graineHex(r);
      const choix = (reponses: ReadonlyMap<IdMembre, ReponseDuJour>) =>
        choisirCartes({ texte: X, possibles: ['a', 'b', 'c', 'd'], reponses, curseursVus: new Map(), hasard: creerTirage(graine), cles: clesChoix('Famille', 'Marie', JOUR) });
      const d = choix(avec);
      // Jamais a et b ensemble : l'une des deux, et les deux phrases.
      assert.ok(['a,c,d', 'b,c,d'].includes([...d.places].sort().join(',')), d.places.join(','));
      assert.ok(d.remplacements.every((x) => (x.ecartee === 'a' || x.ecartee === 'b') && (x.remplacante === 'c' || x.remplacante === 'd')));
      remplacees += d.remplacements.length;
      // Sans les phrases, les quatre réponses sont identiques : R4 ne peut rien, trois cartes identiques sont servies. Le
      // classement, lui, ne change pas (R3).
      const s = choix(sans);
      assert.deepEqual([s.remplacements, s.places.length, s.classement], [[], 3, d.classement]);
    }
    assert.ok(remplacees > 50, `remplacements de R4 : ${remplacees}`);
  });

  test('R3 : le choix des cartes les plus inattendues ne lit pas la marque (2 000 tirages)', () => {
    const r = alea(23);
    let differentes = 0;
    for (let i = 0; i < 2_000; i++) {
      const graine = graineHex(r);
      const possibles = Array.from({ length: r.entier(1, 8) }, (_, k) => `m${k}`);
      const avec = new Map<IdMembre, ReponseDuJour>();
      for (const m of possibles) {
        const niveau = r.entier(1, 5) as Niveau;
        const raison: ChoixRaison = r.bool(0.5) ? 'aucune' : (r.entier(1, 4) as RangRaison);
        avec.set(m, { reponse: raison === 'aucune' && r.bool(0.5) ? ecrite(niveau) : { niveau, raison } });
      }
      const sans = new Map([...avec].map(([m, x]) => [m, { reponse: sansMarque(x.reponse) }]));
      const curseursVus = new Map<IdMembre, Curseur>(possibles.map((m) => [m, curseur({ W: F(r.entier(0, 20), 2), Swp: F(r.entier(0, 10), 2) })]));
      const choix = (reponses: ReadonlyMap<IdMembre, ReponseDuJour>) =>
        choisirCartes({ texte: X, possibles, reponses, curseursVus, hasard: creerTirage(graine), cles: clesChoix('Famille', 'Marie', JOUR) });
      const a = choix(avec);
      const b = choix(sans);
      assert.deepEqual([a.possibles, a.mediane, a.classement], [b.possibles, b.mediane, b.classement]);
      if (JSON.stringify(a.places) !== JSON.stringify(b.places)) differentes += 1;
    }
    // Seul R4 sépare les deux : la marque change parfois les places, jamais le classement.
    assert.ok(differentes > 20, `places changées par R4 : ${differentes}`);
  });

  test('R8 : un proche qui a écrit, dans deux de mes cercles, ne m’est servi qu’une fois, là où il l’aurait été sans phrase', () => {
    // Léa n'a pas répondu : sans Inès, « Amis » serait vide ; Inès y est servie, et pas dans « Famille ».
    const cercles: CercleDuJour[] = [
      { id: 'Famille', membres: ['Marie', 'Ines', 'Paul', 'Hugo'].map((id) => ({ id, jourArrivee: JOUR - 30 })), eveille: true },
      { id: 'Amis', membres: ['Lea', 'Marie', 'Ines'].map((id) => ({ id, jourArrivee: JOUR - 30 })), eveille: true },
    ];
    const servir = (ines: ReponseMoteur) => servirLaJournee({
      devineur: 'Marie',
      jour: JOUR,
      texte: X,
      cercles,
      reponses: new Map<IdMembre, ReponseDuJour>([['Ines', { reponse: ines }], ['Paul', { reponse: aucune(D) }], ['Hugo', { reponse: rep('F · R1') }], ['Marie', { reponse: rep('TD · R3') }]]),
      curseursVus: new Map(),
      hasard: creerTirage('fedcba9876543210'),
    });
    const ou = (m: MancheServie[]) => m.map((x) => [x.cercle, x.cartes.map((c) => c.auteur).sort(), x.visages]);
    const avec = servir(ecrite(D));
    assert.deepEqual(ou(avec), ou(servir(aucune(D))));
    assert.deepEqual(ou(avec), [['Famille', ['Hugo', 'Paul'], ['Paul', 'Hugo']], ['Amis', ['Ines'], ['Lea', 'Ines']]]);
  });

  test('règle 9 : une carte à raison écrite n’est jamais la carte « qui et pourquoi »', () => {
    const reponses = new Map<IdMembre, ReponseDuJour>([['a', { reponse: ecrite(D) }], ['b', { reponse: ecrite(4) }], ['c', { reponse: rep('F · R2') }]]);
    const r = alea(29);
    for (let i = 0; i < 200; i++) {
      const hasard = creerTirage(graineHex(r));
      const cles = { cachee: `cachee|${i}|`, ordre: `ordre|${i}|` };
      assert.ok(ordonnerCartes(['a', 'b'], reponses, hasard, cles).every((c) => !c.cachee), 'que des phrases : pas de carte « qui et pourquoi »');
      const trois = ordonnerCartes(['a', 'b', 'c'], reponses, hasard, cles);
      assert.deepEqual(trois.filter((c) => c.cachee).map((c) => c.auteur), ['c']);
      assert.equal(trois[2]?.auteur, 'c', 'en dernier');
    }
  });

  test('le hasard d’une manche (D-041) : sur une carte à raison écrite, seul son auteur compte', () => {
    const reponses = { Ines: ecrite(D), Paul: aucune(D), Thomas: aucune(D), Hugo: rep('F · R1') };
    const avec = reveler([['Ines', ecrite(D)], ['Paul', aucune(D)]], ['Ines', 'Thomas'], reponses);
    assert.deepEqual(avec.cartes.map((c) => c.h.toString()), ['1/4', '1/2']);
    assert.equal(avec.hasard.toString(), '3/4');
    assert.deepEqual(lire(avec), [['Ines', 'Ines', 'juste'], ['Paul', 'Thomas', 'jumeau']]);
    // Sans la phrase, Inès, Paul et Thomas ont la même réponse : 3/4 sur chaque carte.
    const sans = reveler([['Ines', aucune(D)], ['Paul', aucune(D)]], ['Ines', 'Thomas'], { ...reponses, Ines: aucune(D) });
    assert.deepEqual(sans.cartes.map((c) => c.h.toString()), ['3/4', '3/4']);
  });

  test('titres et « ses surprises » (règles 12 et 19) : poser Paul sur la phrase d’Inès est une erreur, et une surprise', () => {
    const reponses = { Ines: ecrite(D), Paul: aucune(D), Hugo: rep('F · R1'), Thomas: rep('TD · R3') };
    const avec = reveler([['Ines', ecrite(D)], ['Hugo', rep('F · R1')]], ['Paul', 'Hugo'], reponses);
    const c = comptesDeLaSemaine([avec], DIMANCHE, 'Famille');
    assert.deepEqual(c.parDevineur.get('Marie'), { joursAvecCartes: 1, justes: 1, erreurs: 1, passes: 0, raisonsTrouvees: 0 });
    assert.deepEqual(c.parAuteur.get('Ines'), { tentatives: 1, erreurs: 1 }, 'Le Mystère compte l’erreur sur Inès');
    assert.deepEqual(c.parTexte.get('X'), { attributions: 2, fausses: 1 }, 'la surprise de la semaine aussi');
    assert.deepEqual(sesSurprises([avec], 'Ines'), ['X']);
    // Sans la phrase, Paul était un jumeau : ni erreur, ni surprise (D-024).
    const sans = reveler([['Ines', aucune(D)], ['Hugo', rep('F · R1')]], ['Paul', 'Hugo'], { ...reponses, Ines: aucune(D) });
    assert.deepEqual(comptesDeLaSemaine([sans], DIMANCHE, 'Famille').parAuteur.get('Ines'), { tentatives: 1, erreurs: 0 });
    assert.deepEqual(sesSurprises([sans], 'Ines'), []);
  });
});

describe('Des semaines au hasard, avec des phrases (300 mondes)', () => {
  test('une carte à phrase n’est jamais échangée ; seul son auteur y est juste, jamais jumeau ; il n’est juste sur aucune autre ; son hasard ne compte que lui ; les cartes sans phrase, jugées sans le moteur', () => {
    const r = alea(31);
    const vus = { phrases: 0, posees: 0, autrePose: 0, avecAucuneMemePosition: 0, auteurAilleurs: 0, echanges: 0, jumeauxOuEchanges: 0 };
    for (let i = 0; i < 300; i++) {
      const graine = graineHex(r);
      const monde = mondeAuHasard(r, 0.5);
      jouerLaSemaine(r, monde, graine, () => {}, (etat, rev, reponses) => {
        rev.cartes.forEach((c, k) => {
          const visages = etat.visages;
          if (c.reponse.ecrite === true) {
            vus.phrases += 1;
            assert.equal(c.auteur, c.auteurServi, 'jamais échangée');
            assert.equal(c.jumeau, false);
            assert.equal(c.juste, c.designe === c.auteurServi);
            assert.equal(c.h.toString(), visages.length === 0 ? '0' : F(visages.includes(c.auteurServi) ? 1 : 0, visages.length).toString());
            if (c.designe !== null) vus.posees += 1;
            if (c.designe !== null && c.designe !== c.auteurServi) vus.autrePose += 1;
            if (rev.cartes.some((o, j) => j !== k && o.reponse.ecrite !== true && o.reponse.niveau === c.reponse.niveau && o.reponse.raison === 'aucune')) vus.avecAucuneMemePosition += 1;
          } else {
            // L'auteur compté d'une carte sans phrase a la même réponse qu'elle, sans phrase : l'échange reste entre
            // réponses identiques.
            assert.ok(identiques(reponses.get(c.auteur) as ReponseMoteur, c.reponse));
            if (c.auteur !== c.auteurServi) vus.echanges += 1;
            // Verdict et hasard, jugés sans le moteur : un visage est juste si sa réponse est sans marque, de même
            // position et de même raison (D-024 ; D-154 point 1).
            const memeReponse = (m: IdMembre): boolean => {
              const x = reponses.get(m);
              return x !== undefined && x.ecrite !== true && x.niveau === c.reponse.niveau && x.raison === c.reponse.raison;
            };
            assert.equal(c.juste, c.designe !== null && memeReponse(c.designe));
            assert.equal(c.h.toString(), visages.length === 0 ? '0' : F(visages.filter(memeReponse).length, visages.length).toString());
            if (c.juste && c.designe !== c.auteurServi) vus.jumeauxOuEchanges += 1;
          }
          // L'auteur d'une phrase, posé sur une autre carte : jamais juste.
          if (c.designe !== null && c.designe !== c.auteurServi && reponses.get(c.designe)?.ecrite === true) {
            vus.auteurAilleurs += 1;
            assert.equal(c.juste, false);
          }
        });
        assert.equal(rev.points, rev.cartes.filter((c) => c.juste).length);
        assert.equal(rev.cartes.length, etat.ouverte ? etat.cartes.length : 0, 'une manche jamais ouverte n’a pas de cartes (R10)');
      });
    }
    for (const [quoi, n] of Object.entries(vus)) assert.ok(n >= 100, `${quoi} : ${n}`);
  });
});

describe('Le portrait ne lit jamais la marque (plan de Back-end, partie 3)', () => {
  test('la phrase du jour d’une réponse avec phrase est celle de « aucune » ; son poids aussi (règles 17 et 18)', () => {
    const r = alea(37);
    for (let i = 0; i < 500; i++) {
      const t = texteAuHasard(r, `T${i}`, TOUTES);
      for (const niveau of [1, 2, 3, 4, 5] as Niveau[]) {
        assert.deepEqual(phraseDuJour(t, ecrite(niveau)), phraseDuJour(t, aucune(niveau)));
        assert.deepEqual(classer(t, ecrite(niveau)), classer(t, aucune(niveau)));
      }
    }
  });

  test('300 mondes : curseurs, vue du cercle, Le Pas de Côté, phrases du jour et du dimanche, barre, ordre de Moi, identiques avec et sans marques', () => {
    const r = alea(41);
    const vus = { marques: 0, nets: 0, pasDeCote: 0 };
    const lignes = (monde: Monde): string[] => {
      const l: string[] = [];
      lesPortraits(monde, (_f, x) => l.push(JSON.stringify(x)));
      return l;
    };
    for (let i = 0; i < 300; i++) {
      const monde = mondeAuHasard(r, 0.5);
      const sans: Monde = {
        ...monde,
        reponses: new Map([...monde.reponses].map(([j, m]) => [j, new Map([...m].map(([p, x]) => [p, { ...x, reponse: sansMarque(x.reponse) }]))])),
        passe: new Map([...monde.passe].map(([p, h]) => [p, h.map((x) => ({ ...x, reponse: sansMarque(x.reponse) }))])),
      };
      assert.deepEqual(lignes(monde), lignes(sans));
      for (const p of monde.personnes) {
        const h = historique(monde, p);
        vus.marques += h.filter((x) => x.reponse.ecrite === true).length;
        const l = lignes({ ...monde, personnes: [p] });
        vus.nets += (l[0]?.match(/"net":true/g) ?? []).length;
        vus.pasDeCote += (l[8]?.match(/\[true,/g) ?? []).length;
      }
    }
    assert.ok(vus.marques > 1_000 && vus.nets > 500 && vus.pasDeCote > 20, JSON.stringify(vus));
  });

  test('le type, tenu par tsc seulement : une marque ne va qu’avec la raison « aucune »', () => {
    // C'est `tsc -p tsconfig.json` qui le vérifie (la ligne fautive doit y être refusée). Sous `node --test`, ce test
    // passe quel que soit le type.
    // @ts-expect-error une réponse avec une raison écrite a toujours la raison « aucune »
    const fautive: ReponseMoteur = { niveau: 2, raison: 1, ecrite: true };
    assert.equal(fautive.ecrite, true);
  });
});
