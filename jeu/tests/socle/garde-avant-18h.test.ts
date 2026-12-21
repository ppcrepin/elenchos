// Le test de garde de toute la classe des fuites « avant 18h » (revue de code du 21 décembre 2026, remarque de fond de
// B2 ; CONTRAT.md, 1.4 et 1.5). Tant que des comptes sont tenus au geste (`compte_semaine`, `compte_texte_cercle`),
// toute lecture qui en rendrait un avant la révélation referait la même fuite. Ce test ne vise donc pas une route :
// il les prend TOUTES dans le registre (tout `GET` et les lectures par `POST`, routes/index.ts), y compris celles qui
// ne sont pas encore construites, pour qu'une route ajoutée plus tard soit gardée d'office.
//
// La règle vérifiée : pour chaque carte de la manche ouverte de Marie, poser le visage de Paul ou celui de Hugo (l'un
// des deux est le bon) ne change, octet pour octet, aucune lecture d'aucun des trois joueurs, à part le visage posé
// lui-même dans l'écran Deviner de Marie. Et pour Paul et Hugo, que Marie ait posé un visage ou non ne change rien non
// plus. Deux moments : mercredi 10h (aucune révélation à l'écran) et mercredi 19h (la révélation de mercredi reste
// lisible pendant que la manche du jeudi est ouverte : le cas de B2).

import assert from 'node:assert/strict';
import { after, before, describe, test } from 'node:test';
import type { NomRoute } from '../../src/serveur/routeur.ts';
import { estUneLecture, ROUTES_PAR_MODULE } from '../../src/serveur/routes/index.ts';
import { instantParis } from '../../src/serveur/horloge.ts';
import { decorFuites, NOMS, type DecorFuites, type Nom } from './aides-fuites.ts';

describe('garde : aucune lecture ne bouge avec un geste pas encore révélé', () => {
  let d: DecorFuites;
  before(async () => { d = await decorFuites('GA', '00000000-0000-4000-8000-00000000fa79'); });
  after(async () => { await d?.fin(); });

  const LECTURES = (Object.keys(ROUTES_PAR_MODULE) as NomRoute[]).filter((r) => r.includes(' /api/') && estUneLecture(r));
  /** Le corps de chaque lecture par POST : le cercle du décor, un texte de chaque sorte, un jeton de lien inventé. */
  const corps = (route: NomRoute): unknown[] => {
    switch (route) {
      case 'POST /api/lien': return [{ jeton: 'A'.repeat(43) }];
      case 'POST /api/cercle/voir': case 'POST /api/cercle/titres': case 'POST /api/inviter/voir': return [{ cercle: d.cercle }];
      case 'POST /api/proche': return NOMS.map((n) => ({ cercle: d.cercle, membre: d.membre[n] }));
      case 'POST /api/fiche': return ['T04', 'T05', 'T06'].map((texte) => ({ texte }));
      default: return [undefined];
    }
  };

  /** Ce que chacun lit, route par route. Dans l'écran Deviner de Marie, le visage qu'elle a posé est son propre geste :
   *  il est effacé avant de comparer, et rien d'autre. */
  async function photographie(nom: Nom): Promise<Record<string, string>> {
    const sortie: Record<string, string> = {};
    for (const route of LECTURES) {
      const [methode, chemin] = route.split(' ') as ['GET' | 'POST', string];
      for (const [i, c] of corps(route).entries()) {
        const r = await d.s.demande(methode, chemin, { jeton: d.jeton[nom], ...(c === undefined ? {} : { corps: c }) });
        // Un refus du limiteur rendrait toutes les photographies égales, et le test vide : il ne doit jamais arriver.
        assert.notEqual(r.statut, 429, `${nom}, ${route} : le limiteur a refusé, la comparaison ne vaudrait rien`);
        let json = r.json;
        if (nom === 'Marie' && route === 'GET /api/aujourdhui' && json?.donnees?.etape?.cartes) {
          json = structuredClone(json);
          for (const k of json.donnees.etape.cartes) k.pose = null;
        }
        sortie[`${route} #${i}`] = `${r.statut} ${JSON.stringify(json)}`;
      }
    }
    return sortie;
  }
  const tous = async (): Promise<Record<Nom, Record<string, string>>> => {
    const sortie = {} as Record<Nom, Record<string, string>>;
    for (const n of NOMS) sortie[n] = await photographie(n);
    return sortie;
  };

  /** Pour chaque carte : sans visage, visage de Paul, visage de Hugo. */
  async function verifier(moment: string): Promise<void> {
    const e = await d.ouvrirLaManche();
    assert.ok(e.cartes.length >= 2, moment);
    for (const k of e.cartes) {
      await d.post('Marie', '/api/deviner/poser', { carte: k.id, visage: null });
      const vide = await tous();
      const vues: Record<string, Record<Nom, Record<string, string>>> = {};
      for (const nom of ['Paul', 'Hugo'] as const) {
        await d.post('Marie', '/api/deviner/poser', { carte: k.id, visage: d.membre[nom] });
        vues[nom] = await tous();
      }
      await d.post('Marie', '/api/deviner/poser', { carte: k.id, visage: null });
      for (const lecteur of NOMS) {
        for (const route of Object.keys(vide[lecteur] as Record<string, string>)) {
          assert.equal(vues.Paul?.[lecteur]?.[route], vues.Hugo?.[lecteur]?.[route],
            `${moment}, ${lecteur}, ${route} : la lecture diffère selon que le bon visage est posé ou non`);
          if (lecteur !== 'Marie') {
            assert.equal(vues.Paul?.[lecteur]?.[route], vide[lecteur]?.[route],
              `${moment}, ${lecteur}, ${route} : la lecture dit qu'un visage a été posé`);
          }
        }
      }
    }
  }

  test('le registre a bien ses lectures (une route oubliée ne serait pas gardée), et elles répondent', async () => {
    for (const r of ['GET /api/etat', 'GET /api/aujourdhui', 'GET /api/revelation', 'GET /api/reglages/donnees', 'POST /api/cercle/voir', 'POST /api/fiche'] as const) {
      assert.ok(LECTURES.includes(r), r);
    }
    const p = await photographie('Marie');
    for (const r of ['GET /api/etat #0', 'GET /api/aujourdhui #0', 'GET /api/reglages/donnees #0', 'POST /api/cercle/voir #0']) {
      assert.match(p[r] ?? '', /^200 /, r);
    }
  });

  test('mercredi 10h, avant toute révélation à l’écran', async () => {
    await verifier('mercredi 10h');
  });

  test('mercredi 19h, la révélation de mercredi à l’écran et la manche du jeudi ouverte', async () => {
    // Mercredi 10h : Marie pose un visage juste et valide, pour que la semaine ait un point à montrer.
    const e = await d.ouvrirLaManche();
    const v = await d.verite(e.cartes.map((k) => k.id));
    const k = e.cartes[0];
    assert.ok(k !== undefined);
    await d.post('Marie', '/api/deviner/poser', { carte: k.id, visage: d.membre[v.get(k.id) as Nom] });
    await d.post('Marie', '/api/deviner/valider', { cercle: d.cercle });
    d.s.horloge.regler(instantParis('2026-10-21', 19, 0));
    await verifier('mercredi 19h');
  });
});
