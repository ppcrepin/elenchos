// Le lien universel reçu d'iOS, dans Chromium (étape 2, travail 2-11 ; CONTRAT.md, 2.2 et partie 4) : le faux pont
// donne l'adresse comme le module officiel du cycle de vie (`App.appUrlOpen`, gardée jusqu'à la première écoute si le
// lien a lancé l'application) ; app.js n'en retient que le jeton (`jetonDuLien`) et montre l'écran « lien », que le
// travail 2-2 remplit. Toute autre adresse est ignorée. Exige Chromium ; jamais sauté.
// Si 2-2 donne à son écran un autre nom que « lien » (`data-ecran`), ce test suit.

import assert from 'node:assert/strict';
import { after, describe, test } from 'node:test';
import type { Etat } from '../../src/contrat.ts';
import { ADRESSE, attendreEcran, enveloppe, erreur, fermerLesNavigateurs, ouvrirPage, type Demande } from './harnais.ts';

const ETAT: Etat = {
  session: 'aucune', parcours: { etape: 'dehors' }, accordAJour: true, revelationAOuvrir: false, annonces: [], defi: null,
  voies: { apple: true, google: false, email: false }, message: { disponible: true },
};
const repondeur = (d: Demande) => (d.route === 'GET /api/etat' ? enveloppe(ETAT) : erreur('introuvable', 404));
const LIEN = `${ADRESSE}/invitation#lien=${'L'.repeat(43)}`;
const ecranAffiche = "document.querySelector('section.ecran')?.dataset.ecran ?? null";

after(fermerLesNavigateurs);

describe('le lien universel reçu d’iOS', () => {
  test('un lien qui lance l’application mène à l’écran du lien', async () => {
    const o = await ouvrirPage({ pont: { adresseAuLancement: LIEN }, api: repondeur });
    try {
      await attendreEcran(o.page, 'lien');
      assert.deepEqual(o.refusees, []);
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });

  test('un lien reçu plus tard, l’application ouverte, y mène aussi ; une autre adresse ne change rien', async () => {
    const o = await ouvrirPage({ api: repondeur });
    try {
      await attendreEcran(o.page, 'accueil');
      for (const url of [
        `${ADRESSE}/confidentialite`, `${ADRESSE}/invitation#lien=court`, `${ADRESSE}/invitation?lien=${'L'.repeat(43)}`,
        `elenchos://connexion#code=${'C'.repeat(43)}`, `https://autre.invalid/invitation#lien=${'L'.repeat(43)}&x`,
      ]) {
        await o.page.evaluate((u) => (globalThis as unknown as { __fauxPont: { emettre(m: string, e: string, d: unknown): void } })
          .__fauxPont.emettre('App', 'appUrlOpen', { url: u }), url);
        await o.page.waitForTimeout(50);
        assert.equal(await o.page.evaluate(ecranAffiche), 'accueil', url);
      }
      await o.page.evaluate((u) => (globalThis as unknown as { __fauxPont: { emettre(m: string, e: string, d: unknown): void } })
        .__fauxPont.emettre('App', 'appUrlOpen', { url: u }), LIEN);
      await attendreEcran(o.page, 'lien');
      assert.deepEqual(o.refusees, []);
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });
});
