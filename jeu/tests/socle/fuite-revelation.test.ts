// Le total « cette semaine » de la révélation ne sert plus d'oracle (revue de code du 21 décembre 2026, B2 ; CONTRAT.md,
// 1.4 ; src/serveur/routes/revelation.ts, `pointsReveles`). Preuve de la revue, gardée et inversée : mercredi 19h, la
// révélation de la veille reste lisible pendant que la manche du jeudi est ouverte. Avant la correction, le total de la
// semaine y était lu en direct : « 0 point aujourd'hui · 1 cette semaine » après le bon visage, « · 0 » après le
// mauvais, et Marie retrouvait l'auteur de chaque carte. Ici, la révélation entière ne bouge pas d'un octet ; et le total
// compte bien ce qui est révélé.

import assert from 'node:assert/strict';
import { after, before, describe, test } from 'node:test';
import { instantParis } from '../../src/serveur/horloge.ts';
import { decorFuites, type DecorFuites, type Nom } from './aides-fuites.ts';

describe('la révélation après 18h : le total de la semaine ne bouge pas avec la manche en cours', () => {
  let d: DecorFuites;
  before(async () => { d = await decorFuites('RW', '00000000-0000-4000-8000-00000000fa78'); });
  after(async () => { await d?.fin(); });

  test('mercredi 19h : poser chaque visage sur chaque carte du jeudi ne change rien à la révélation de mercredi', async () => {
    // Mercredi 10h : Marie trouve un auteur sur deux et valide.
    const e = await d.ouvrirLaManche();
    const verite = await d.verite(e.cartes.map((k) => k.id));
    const [k1, k2] = e.cartes;
    assert.ok(k1 !== undefined && k2 !== undefined);
    await d.post('Marie', '/api/deviner/poser', { carte: k1.id, visage: d.membre[verite.get(k1.id) as Nom] });
    await d.post('Marie', '/api/deviner/passer', { carte: k2.id });
    await d.post('Marie', '/api/deviner/valider', { cercle: d.cercle });

    d.s.horloge.regler(instantParis('2026-10-21', 19, 0));
    const revelation = async () => {
      const r = await d.s.demande('GET', '/api/revelation', { jeton: d.jeton.Marie });
      assert.equal(r.statut, 200, r.texte);
      return JSON.stringify(r.json.donnees);
    };
    const reference = await revelation();
    assert.match(reference, /"points":\{"aujourdhui":1,"semaine":1\}/, 'le point révélé compte pour la semaine');

    const e2 = await d.ouvrirLaManche();
    assert.equal(await revelation(), reference, 'ouvrir la manche du jeudi');
    const deduit = new Map<string, Nom>();
    for (const k of e2.cartes) {
      for (const nom of ['Paul', 'Hugo'] as const) {
        await d.post('Marie', '/api/deviner/poser', { carte: k.id, visage: d.membre[nom] });
        if ((await revelation()) !== reference) deduit.set(k.id, nom);
        await d.post('Marie', '/api/deviner/poser', { carte: k.id, visage: null });
      }
    }
    assert.equal(deduit.size, 0, `FUITE : ${[...deduit.values()].join(', ')} déduits avant la révélation`);

    // Jeudi 19h : la manche du jeudi est révélée, et ses points entrent au total.
    const v = await d.verite(e2.cartes.map((k) => k.id));
    for (const k of e2.cartes) await d.post('Marie', '/api/deviner/poser', { carte: k.id, visage: d.membre[v.get(k.id) as Nom] });
    d.s.horloge.regler(instantParis('2026-10-22', 19, 0));
    assert.match(await revelation(), /"points":\{"aujourdhui":2,"semaine":3\}/);
  });
});
