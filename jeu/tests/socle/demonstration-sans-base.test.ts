// Les membres inventés du cercle de démonstration et leurs réponses (travail 2-10, Game design ;
// src/serveur/demonstration.ts), sans base :
// - quatre personnages aux prénoms sans marque de genre, aux ronds distincts, que la base accepte ;
// - sur chaque tension, deux penchent d'un côté et deux de l'autre ; chacun a quatre penchants de chaque côté ;
// - le tirage est fixe : la même graine et le même texte redonnent la même réponse ; deux cercles diffèrent ;
// - chaque réponse est jouable : une position de 1 à 5, une raison de son côté, ou « aucune » ;
// - les quatre façons de répondre se reconnaissent (Camille tranche, Sacha reste mesuré…) ;
// - les heures d'arrivée : avant l'ouverture… avant la fermeture du texte de la veille, dans l'ordre (arbitrage A).

import assert from 'node:assert/strict';
import { test } from 'node:test';
import { TENSIONS, type CodeTension } from '../../src/contrat.ts';
import { lotInvente } from '../../outils/lot-invente.ts';
import { pseudoComparaison } from '../../src/regles/cercle.ts';
import {
  arriveesDesInventes, DEMONSTRATION_POUR_UN_COMPTE, graineDuCercle, INVITANT_AVANT_LA_NAISSANCE, NOM_DU_CERCLE, PERSONNAGES,
  reponseInventee,
} from '../../src/serveur/demonstration.ts';
import { fermetureDuJour, instantParis, ouvertureDuJour } from '../../src/serveur/horloge.ts';
import { normaliserNom } from '../../src/serveur/routes/cercles.ts';
import { raisonsDansLOrdre, type TexteGarde } from '../../src/serveur/textes.ts';

const TEXTES: TexteGarde[] = lotInvente({ jours: 63, reserves: 0 }).textes.map((t) => ({
  ...t, ordreRaisons: ['r3', 'r1', 'r4', 'r2'], retireDesPortraitsLe: null, versions: [],
}) as unknown as TexteGarde);
const GRAINES = ['demonstration:11111111-2222-3333-4444-555555555555', 'demonstration:99999999-8888-7777-6666-555555555555'];

test('l’arbitrage B n’est pas actif', () => {
  assert.equal(DEMONSTRATION_POUR_UN_COMPTE, false);
});

test('quatre personnages : prénoms sans marque de genre, ronds distincts, acceptés par la base ; le cercle, un nom permis', () => {
  assert.deepEqual(PERSONNAGES.map((p) => p.pseudo), ['Camille', 'Sacha', 'Alex', 'Morgan']);
  assert.equal(new Set(PERSONNAGES.map((p) => pseudoComparaison(p.pseudo))).size, 4);
  assert.equal(new Set(PERSONNAGES.map((p) => p.rond.toLowerCase())).size, 4);
  for (const p of PERSONNAGES) {
    assert.ok([...p.pseudo].length <= 24 && !/[@/:<>]/.test(p.pseudo), p.pseudo);
    assert.match(p.rond, /^[A-Z][a-z]?$/);
    assert.equal(p.rond.charAt(0), p.pseudo.charAt(0));
  }
  assert.equal(normaliserNom(NOM_DU_CERCLE), NOM_DU_CERCLE);
  assert.deepEqual(INVITANT_AVANT_LA_NAISSANCE, { id: '00000000-0000-0000-0000-000000000000', pseudo: 'Camille', rond: 'C' });
});

test('les penchants : deux de chaque côté sur chaque tension ; quatre de chaque côté chez chacun ; quatre styles', () => {
  for (const t of Object.keys(TENSIONS) as CodeTension[]) {
    assert.equal(PERSONNAGES.filter((p) => p.penchants[t] === 1).length, 2, t);
  }
  for (const p of PERSONNAGES) {
    assert.deepEqual(Object.keys(p.penchants).sort(), Object.keys(TENSIONS).sort());
    assert.equal(Object.values(p.penchants).filter((x) => x === 1).length, 4, p.pseudo);
  }
  assert.deepEqual(PERSONNAGES.map((p) => p.style), ['tranche', 'mesure', 'nuance', 'variable']);
});

test('le tirage est fixe : la même graine redonne la même réponse ; deux cercles diffèrent ; chaque réponse est jouable', () => {
  let differences = 0;
  for (const t of TEXTES) {
    const ordre = raisonsDansLOrdre(t);
    for (const rang of [1, 2, 3, 4] as const) {
      const a = reponseInventee(GRAINES[0] as string, rang, t);
      assert.deepEqual(reponseInventee(GRAINES[0] as string, rang, t), a);
      const b = reponseInventee(GRAINES[1] as string, rang, t);
      if (a.position !== b.position || a.raison !== b.raison) differences += 1;
      for (const r of [a, b]) {
        assert.ok(Number.isInteger(r.position) && r.position >= 1 && r.position <= 5);
        assert.ok(Number.isInteger(r.raison) && r.raison >= 0 && r.raison <= 4);
        if (r.raison !== 0 && r.position !== 3) {
          // La raison choisie défend le côté de la position.
          assert.equal(ordre[r.raison - 1]?.cote, r.position > 3 ? 'pour' : 'contre', `${t.id}, ${rang}`);
        }
      }
    }
  }
  assert.ok(differences > TEXTES.length, `deux cercles ont des réponses différentes (${differences})`);
  assert.equal(graineDuCercle('abc'), 'demonstration:abc');
});

test('les quatre façons de répondre se reconnaissent, et chacun suit le plus souvent son penchant', () => {
  const parts = PERSONNAGES.map((p, i) => {
    const rs = GRAINES.flatMap((g) => TEXTES.map((t) => ({ t, r: reponseInventee(g, (i + 1) as 1 | 2 | 3 | 4, t) })));
    const n = rs.length;
    const versSonPenchant = rs.filter(({ t, r }) => r.position !== 3 && (r.position > 3) === (p.penchants[t.tension] === t.sens)).length;
    const contre = rs.filter(({ t, r }) => r.position !== 3 && (r.position > 3) !== (p.penchants[t.tension] === t.sens)).length;
    return {
      pseudo: p.pseudo,
      tres: rs.filter(({ r }) => r.position === 1 || r.position === 5).length / n,
      neutre: rs.filter(({ r }) => r.position === 3).length / n,
      aucune: rs.filter(({ r }) => r.raison === 0).length / n,
      versSonPenchant, contre,
    };
  });
  const [camille, sacha, alex, morgan] = parts as [typeof parts[0], typeof parts[0], typeof parts[0], typeof parts[0]];
  assert.ok(camille.tres > 0.55, `Camille tranche (${camille.tres})`);
  assert.ok(sacha.neutre > 0.4 && sacha.tres < 0.15, `Sacha reste mesuré (${sacha.neutre})`);
  assert.ok(alex.tres < 0.3 && alex.neutre < 0.25, `Alex nuance (${alex.tres}, ${alex.neutre})`);
  assert.ok(morgan.contre > alex.contre, 'Morgan va plus souvent contre son penchant qu’Alex');
  for (const x of parts) assert.ok(x.versSonPenchant > x.contre, `${x.pseudo} suit son penchant plus souvent qu’il ne va contre`);
  for (const x of [camille, sacha, alex]) assert.ok(x.versSonPenchant > x.contre * 3, `${x.pseudo} : un penchant qui se lit`);
  assert.ok(sacha.aucune > camille.aucune, 'Sacha prend plus souvent « aucune »');
});

test('les arrivées : à l’ouverture du texte de la veille, avant sa fermeture, avant maintenant, dans l’ordre (arbitrage A)', () => {
  for (const maintenant of [instantParis('2027-02-10', 11, 0), instantParis('2027-02-10', 17, 59), instantParis('2027-02-10', 18, 0),
    instantParis('2027-02-10', 23, 30), instantParis('2027-03-28', 9, 0), instantParis('2027-10-31', 12, 0)]) {
    const a = arriveesDesInventes(maintenant);
    const jour = maintenant.getTime() >= instantParis(maintenant.toISOString().slice(0, 10), 18, 0).getTime() ? 1 : 0;
    const jourDeJeu = new Date(maintenant.getTime() + jour * 86_400_000).toISOString().slice(0, 10);
    const veille = new Date(Date.parse(`${jourDeJeu}T12:00:00Z`) - 86_400_000).toISOString().slice(0, 10);
    for (let i = 0; i < 4; i++) {
      const t = (a[i] as Date).getTime();
      assert.ok(t > ouvertureDuJour(veille).getTime() && t < fermetureDuJour(veille).getTime(), `${maintenant.toISOString()} ${i}`);
      assert.ok(t < maintenant.getTime());
      if (i > 0) assert.ok(t > (a[i - 1] as Date).getTime());
    }
  }
});
