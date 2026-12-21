// « Emporter mes données » ne sert plus d'oracle avant 18h (revue de code du 21 décembre 2026, B1 ; CONTRAT.md, 1.4 ;
// src/serveur/emporter.ts, `comptesReveles`). Preuve de la revue, gardée et inversée : Marie pose un visage, demande son
// fichier, regarde si un compte a bougé, retire le visage, recommence. Avant la correction, `points` montait d'un pour
// le bon visage et `erreurs_faites` pour le mauvais : elle retrouvait l'auteur de chaque carte à 10h. Ici, rien ne
// bouge, ni dans son fichier, ni dans celui des auteurs (tentatives et erreurs subies) ; et à 18h, les comptes révélés
// y entrent bien.

import assert from 'node:assert/strict';
import { after, before, describe, test } from 'node:test';
import { instantParis } from '../../src/serveur/horloge.ts';
import { decorFuites, NOMS, type DecorFuites, type Nom } from './aides-fuites.ts';

type Ligne = Record<string, number | string | null>;

describe('« Emporter mes données » avant 18h : aucun compte ne bouge avec une manche pas encore révélée', () => {
  let d: DecorFuites;
  before(async () => { d = await decorFuites('RV', '00000000-0000-4000-8000-00000000fa77'); });
  after(async () => { await d?.fin(); });

  const comptes = async (nom: Nom): Promise<Ligne[]> => {
    const r = await d.s.demande('GET', '/api/reglages/donnees', { jeton: d.jeton[nom] });
    assert.equal(r.statut, 200, r.texte);
    return JSON.parse(r.json.donnees.contenu).comptes_de_la_semaine as Ligne[];
  };
  const tous = async () => JSON.stringify(await Promise.all(NOMS.map(comptes)));

  test('mercredi 10h : poser chaque visage sur chaque carte ne change aucun compte, chez personne', async () => {
    const avantOuverture = await tous();
    const e = await d.ouvrirLaManche();
    assert.equal(e.cartes.length, 2);
    const reference = await tous();
    // Ouvrir sa manche est son propre geste ; il n'apparaît pas non plus avant 18h (les comptes s'arrêtent à la
    // dernière révélation).
    assert.equal(reference, avantOuverture);
    for (const k of e.cartes) {
      for (const nom of ['Paul', 'Hugo'] as const) {
        await d.post('Marie', '/api/deviner/poser', { carte: k.id, visage: d.membre[nom] });
        assert.equal(await tous(), reference, `visage de ${nom} posé : un compte a bougé`);
        await d.post('Marie', '/api/deviner/poser', { carte: k.id, visage: null });
      }
      await d.post('Marie', '/api/deviner/passer', { carte: k.id });
      assert.equal(await tous(), reference, 'carte passée : un compte a bougé');
    }
  });

  test('à 18h, ce qui est révélé entre dans les comptes ; la manche du jour suivant, non', async () => {
    // Marie pose les bons visages et valide (la vérité vient de l'administrateur : c'est le test, pas Marie).
    const e = await d.ouvrirLaManche();
    const verite = await d.verite(e.cartes.map((k) => k.id));
    for (const k of e.cartes) await d.post('Marie', '/api/deviner/poser', { carte: k.id, visage: d.membre[verite.get(k.id) as Nom] });
    await d.post('Marie', '/api/deviner/valider', { cercle: d.cercle });
    assert.equal((await comptes('Marie')).reduce((n, l) => n + Number(l.points), 0), 0, 'avant 18h : rien');

    d.s.horloge.regler(instantParis('2026-10-21', 19, 0));
    const semaineDe = (l: Ligne[]) => l.find((x) => x.semaine === '2026-10-25');
    const marie = semaineDe(await comptes('Marie'));
    assert.equal(marie?.points, 2, 'les deux bons visages, révélés à 18h');
    assert.equal(marie?.erreurs_faites, 0);
    for (const nom of ['Paul', 'Hugo'] as const) {
      const l = semaineDe(await comptes(nom));
      assert.equal(l?.tentatives_subies, 1, nom);
      assert.equal(l?.erreurs_subies, 0, nom);
    }

    // La manche du jeudi (texte T06), ouverte à 19h : de nouveau, rien ne bouge avant sa révélation.
    const reference = await tous();
    const e2 = await d.ouvrirLaManche();
    assert.equal(await tous(), reference);
    const deduit = new Map<string, Nom>();
    for (const k of e2.cartes) {
      for (const nom of ['Paul', 'Hugo'] as const) {
        await d.post('Marie', '/api/deviner/poser', { carte: k.id, visage: d.membre[nom] });
        const apres = await tous();
        await d.post('Marie', '/api/deviner/poser', { carte: k.id, visage: null });
        if (apres !== reference) deduit.set(k.id, nom);
      }
    }
    assert.equal(deduit.size, 0, `FUITE : ${[...deduit.values()].join(', ')} déduits avant la révélation`);
    assert.equal(semaineDe(await comptes('Marie'))?.points, 2, 'les points révélés restent');
  });
});
