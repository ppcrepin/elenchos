// La barre des onglets à la même hauteur sur les trois onglets (23 décembre 2026 ; rapport
// docs/etape-6/rapports/barre-onglets-frontend.md). Sur l'iPhone du porteur, elle était plus basse sur Aujourd'hui et
// Le Cercle que sur Moi : la règle `.bas + .tabbar` ramenait sa marge basse de la zone de la barre d'accueil à 8 px sur
// tout écran qui a un bouton en bas (« Donner mon avis », « Inviter un proche », « Inviter »).
//
// Chromium ne connaît pas de barre d'accueil : elle est simulée par le protocole de débogage (34 px en bas, comme un
// iPhone à Face ID), puis, sans simulation, la marge plancher de 8 px est vérifiée (un iPhone à bouton, Chrome sur
// Android). La simulation n'existe que dans Chromium : le test l'exige, même dans la passe WebKit. Textes, cercle et
// proches inventés. Revue : docs/etape-6/rapports/barre-onglets-revue.md.

import assert from 'node:assert/strict';
import { after, describe, test } from 'node:test';
import type { Aujourdhui, Cercle, Etat, Reglages } from '../../src/contrat.ts';
import { attendreEcran, enveloppe, erreur, fermerLesNavigateurs, ouvrirPage, type Demande } from './harnais.ts';

after(fermerLesNavigateurs);

const ETAT: Etat = {
  session: 'compte', parcours: { etape: 'jeu' }, accordAJour: true, revelationAOuvrir: false, annonces: [], defi: null,
  voies: { apple: true, google: false, email: false }, message: { disponible: true },
};
const FAMILLE = { id: 'c-famille', nom: 'Famille' };
const membre = (id: string, pseudo: string, moi: boolean) => ({ visage: { id, pseudo, rond: pseudo.slice(0, 1) }, moi, distinctions: [] });
/** À deux membres : « Inviter » en bas. */
const A_DEUX: Cercle = {
  cercle: FAMILLE, membres: [membre('m-thomas', 'Thomas', true), membre('m-marie', 'Marie', false)], surpriseSemaine: null, barres: [],
  lance: false, complet: false, bandeau: 'cercle_incomplet', titresPasses: false,
};
const REGLAGES: Reglages = {
  pseudo: 'Thomas', voie: 'apple', cercles: [FAMILLE], message: { actif: true }, mesures: { compter: true }, finDuTest: null,
};
const REPONDRE: Aujourdhui = {
  jour: 'mercredi', repere: { deviner: 'rien', repondre: 'en_cours', cercles: [] }, bandeau: null, arrivee: null, revoirRevelation: null,
  etape: {
    type: 'repondre', rienADeviner: null,
    texte: {
      id: 'T01', titre: 'Un texte inventé pour la barre',
      lignes: ['Une première ligne inventée, pour mesurer l’écran.', 'Une deuxième ligne.', 'Une troisième ligne.'],
      raisons: [1, 2, 3, 4].map((rang) => ({ rang: rang as 1 | 2 | 3 | 4, texte: `Une raison inventée, la numéro ${rang}.` })),
    },
  },
};

function repondeur(d: Demande) {
  switch (d.route) {
    case 'GET /api/etat': return enveloppe(ETAT);
    case 'GET /api/aujourdhui': return enveloppe(REPONDRE);
    case 'GET /api/cercles': return enveloppe({ cercles: [FAMILLE], peutCreer: true });
    case 'POST /api/cercle/voir': return enveloppe(A_DEUX);
    case 'GET /api/reglages': return enveloppe(REGLAGES);
    case 'POST /api/repondre/ouvrir': case 'POST /api/geste': case 'POST /api/duree-raison': return enveloppe({ note: true });
    default: return erreur('introuvable', 404);
  }
}

type Page = import('playwright-core').Page;

/** Le haut de la barre, et la marge sous l'onglet ouvert, en pixels. */
async function mesurer(page: Page): Promise<{ haut: number; marge: number }> {
  return await page.evaluate(`(() => {
    const barre = document.querySelector('.tabbar').getBoundingClientRect();
    const onglet = document.querySelector('.tab[aria-current="page"]').getBoundingClientRect();
    return { haut: Math.round(barre.top), marge: Math.round(innerHeight - onglet.bottom) };
  })()`) as { haut: number; marge: number };
}

/** Aujourd'hui (Répondre, avec « Donner mon avis » en bas), puis Le Cercle (à deux, avec « Inviter » en bas), puis Moi (le
 *  pseudo et « Réglages », sans bouton en bas). Chaque écran est attendu tel quel, et non un écran d'attente ou d'erreur. */
async function lesTroisOnglets(page: Page): Promise<{ haut: number; marge: number }[]> {
  await attendreEcran(page, 'repondre');
  await page.waitForSelector('section.ecran[data-ecran="repondre"] .bas + .tabbar');
  const mesures = [await mesurer(page)];
  await page.click('.tabbar [data-onglet="cercle"]');
  await attendreEcran(page, 'cercle');
  await page.waitForSelector('section.ecran[data-ecran="cercle"] .bas + .tabbar');
  mesures.push(await mesurer(page));
  await page.click('.tabbar [data-onglet="moi"]');
  await attendreEcran(page, 'moi');
  // Un sélecteur, pas `waitForFunction` sur une chaîne : la page interdit `eval` (`script-src 'self'`), que Playwright
  // demande à chaque essai d'une chaîne (intégration 1).
  await page.locator('section.ecran[data-ecran="moi"]:has(.tabbar):not(:has(.bas))', { hasText: /Thomas/ }).waitFor({ state: 'attached' });
  mesures.push(await mesurer(page));
  return mesures;
}

describe('La barre des onglets (23 décembre 2026)', () => {
  test('avec une barre d’accueil de 34 px : même hauteur sur les trois onglets, au-dessus de la barre d’accueil', async () => {
    const o = await ouvrirPage({ taille: 'iphone15', navigateur: 'chromium', pont: { jeton: 'j'.repeat(43), accord: 'granted' }, api: repondeur });
    try {
      const cdp = await o.contexte.newCDPSession(o.page);
      await cdp.send('Emulation.setSafeAreaInsetsOverride' as never, { insets: { top: 59, bottom: 34 } } as never);
      const [aujourdhui, cercle, moi] = await lesTroisOnglets(o.page);
      assert.deepEqual(aujourdhui, moi);
      assert.deepEqual(cercle, moi);
      assert.ok(moi!.marge >= 34, `l'onglet ouvert finit à ${moi!.marge} px du bas`);
    } finally {
      await o.fermer();
    }
  });

  test('sans barre d’accueil : même hauteur partout, et au moins 8 px sous les onglets', async () => {
    const o = await ouvrirPage({ taille: 'iphone15', navigateur: 'chromium', pont: { jeton: 'j'.repeat(43), accord: 'granted' }, api: repondeur });
    try {
      const [aujourdhui, cercle, moi] = await lesTroisOnglets(o.page);
      assert.deepEqual(aujourdhui, moi);
      assert.deepEqual(cercle, moi);
      assert.ok(moi!.marge >= 8, `l'onglet ouvert finit à ${moi!.marge} px du bas`);
    } finally {
      await o.fermer();
    }
  });
});

