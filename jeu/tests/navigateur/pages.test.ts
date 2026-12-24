// Le harnais ouvre la page embarquée dans Chromium (étape 2, travail 2-0) : aux deux tailles (iPhone 15, iPhone SE),
// en clair, en sombre et en palette du soir, avec un répondeur à la place du serveur. Il vérifie les écrans du socle
// (l'accueil, le Mac et l'iPad, la mise à jour, sans réponse) et le cadre du jeu (les trois onglets), avec les vérifications
// communes de chaque écran (verifierEcran), le relevé du réseau (rien ne part ailleurs) et les polices embarquées.
// Exige Chromium (PLAYWRIGHT_BROWSERS_PATH) ; ces tests ne sont jamais sautés.
// Un test ajouté ou retiré : mettre à jour `FICHIERS` dans `passe-webkit.ts`.

import assert from 'node:assert/strict';
import { after, describe, test } from 'node:test';
import type { Etat } from '../../src/contrat.ts';
import { attendreEcran, enveloppe, erreur, fermerLesNavigateurs, ouvrirPage, verifierEcran, type Demande, type Taille, type Theme } from './harnais.ts';

const etat = (e: Partial<Etat>): Etat => ({
  session: 'aucune', parcours: { etape: 'dehors' }, accordAJour: true, revelationAOuvrir: false, annonces: [], defi: null,
  voies: { apple: true, google: false, email: false }, message: { disponible: true }, ...e,
});
/** Un répondeur : l'état donné, et `introuvable` pour toute autre route, comme un serveur dont les travaux restent à faire. */
const repondeur = (e: Etat, o: { fabricationMinimale?: number } = {}) => (d: Demande) =>
  (d.route === 'GET /api/etat' ? enveloppe(e, o) : erreur('introuvable', 404));

after(fermerLesNavigateurs);

describe('le harnais ouvre la page aux deux tailles et dans les trois palettes', () => {
  for (const taille of ['iphone15', 'iphoneSE'] as Taille[]) {
    for (const theme of ['clair', 'sombre', 'soir'] as Theme[]) {
      test(`l’accueil (N1), ${taille}, ${theme}`, async () => {
        const o = await ouvrirPage({ taille, theme, api: repondeur(etat({})) });
        try {
          await attendreEcran(o.page, 'accueil');
          assert.deepEqual(await verifierEcran(o.page), []);
          assert.equal(await o.page.locator('#application h1').innerText(), 'Elenchos');
          // Version publique (D-075 ; revue de code A1) : « Créer mon cercle », puis « J'ai déjà un compte ».
          assert.equal(await o.page.getByRole('button', { name: 'Créer mon cercle' }).isVisible(), true);
          assert.equal(await o.page.getByRole('button', { name: 'J’ai déjà un compte' }).isVisible(), true);
          assert.deepEqual(o.demandes, ['GET /api/etat']);
          assert.deepEqual(o.refusees, []);
          assert.deepEqual(o.erreurs, []);
          // Les polices embarquées sont chargées, de la page elle-même.
          assert.equal(await o.page.evaluate(`document.fonts.check('700 16px "Alegreya"') && document.fonts.check('400 16px "Alegreya Sans"')`), true);
          const fond = await o.page.evaluate('getComputedStyle(document.body).backgroundColor');
          assert.equal(fond, theme === 'clair' ? 'rgb(242, 238, 232)' : 'rgb(28, 22, 18)');
        } finally {
          await o.fermer();
        }
      });
    }
  }
});

describe('les écrans du socle', () => {
  test('sur un Mac : N2, et le compteur ; rien d’autre n’est demandé', async () => {
    const o = await ouvrirPage({ pont: { appareil: 'mac' }, api: repondeur(etat({})) });
    try {
      await attendreEcran(o.page, 'appareil');
      assert.equal(await o.page.locator('#application h1').innerText(), 'Elenchos se joue sur iPhone');
      assert.deepEqual(await verifierEcran(o.page), []);
      await o.page.waitForTimeout(100);
      assert.deepEqual(o.demandes, ['POST /api/compteur']);
    } finally {
      await o.fermer();
    }
  });

  test('sur un iPad : le jeu s’ouvre comme sur l’iPhone (mode compatibilité, règle 2.4.1 d’Apple), sans compteur', async () => {
    const o = await ouvrirPage({ pont: { appareil: 'ipad' }, api: repondeur(etat({})) });
    try {
      await attendreEcran(o.page, 'accueil');
      assert.equal(await o.page.locator('#application h1').innerText(), 'Elenchos');
      assert.equal(await o.page.getByRole('button', { name: 'Créer mon cercle' }).isVisible(), true);
      assert.deepEqual(await verifierEcran(o.page), []);
      await o.page.waitForTimeout(100);
      assert.deepEqual(o.demandes, ['GET /api/etat']);
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });

  test('une fabrication trop ancienne : la mise à jour requise', async () => {
    const o = await ouvrirPage({ pont: { fabrication: 1 }, api: repondeur(etat({}), { fabricationMinimale: 9 }) });
    try {
      await attendreEcran(o.page, 'mise_a_jour');
      assert.equal(await o.page.locator('#application h1').innerText(), 'Une nouvelle version t’attend');
      assert.deepEqual(await verifierEcran(o.page), []);
    } finally {
      await o.fermer();
    }
  });

  test('le serveur ne répond pas : l’écran entier, et « Réessayer » relit l’état', async () => {
    let muet = true;
    const o = await ouvrirPage({ taille: 'iphoneSE', api: (d) => (muet ? null : repondeur(etat({}))(d)) });
    try {
      await attendreEcran(o.page, 'injoignable');
      // La même phrase que la ligne de l'en-tête : le titre de l'écran entier, puis « Réessayer ».
      assert.equal((await o.page.locator('#application h1').innerText()).replace(/\s+/g, ' '), 'Elenchos ne répond pas. Réessaie dans un moment.');
      assert.deepEqual(await verifierEcran(o.page), []);
      muet = false;
      await o.page.getByRole('button', { name: 'Réessayer' }).click();
      await attendreEcran(o.page, 'accueil');
    } finally {
      await o.fermer();
    }
  });
});

describe('le cadre du jeu : les trois onglets', () => {
  const compte = etat({ session: 'compte', parcours: { etape: 'jeu' } });

  for (const taille of ['iphone15', 'iphoneSE'] as Taille[]) {
    test(`un compte dans un cercle, ${taille} : les trois onglets, Aujourd’hui ouvert ; un toucher change d’onglet`, async () => {
      const o = await ouvrirPage({ taille, pont: { jeton: 'j'.repeat(43), accord: 'prompt' }, api: repondeur(compte) });
      try {
        await attendreEcran(o.page, 'aujourdhui');
        const onglets = o.page.getByRole('navigation').getByRole('button');
        assert.deepEqual(await onglets.allInnerTexts(), ['Aujourd’hui', 'Le Cercle', 'Moi']);
        assert.equal(await o.page.locator('[aria-current="page"]').innerText(), 'Aujourd’hui');
        // Le serveur ne sert pas encore Aujourd'hui (introuvable) : l'écran provisoire, sans le bloc du message, dont
        // l'exception (D-068) a pris fin avec le travail 2-9 : N10 ne vient qu'au compte à rebours (D-005, condition 1).
        assert.ok(o.demandes.includes('GET /api/aujourdhui'));
        assert.equal(await o.page.getByRole('button', { name: 'Recevoir le message de 18h' }).count(), 0);
        assert.deepEqual(await verifierEcran(o.page), []);
        await o.page.getByRole('button', { name: 'Le Cercle' }).click();
        await attendreEcran(o.page, 'cercle');
        assert.equal(await o.page.locator('[aria-current="page"]').innerText(), 'Le Cercle');
        assert.deepEqual(await verifierEcran(o.page), []);
        // L'accord d'iOS n'est demandé qu'après un toucher (CONTRAT.md, 2.13) : lu, jamais demandé.
        const appels = await o.page.evaluate('globalThis.__fauxPont.appels') as string[];
        assert.ok(appels.includes('PushNotifications.checkPermissions'));
        assert.ok(!appels.includes('PushNotifications.requestPermissions'));
        assert.deepEqual(o.refusees, []);
        assert.deepEqual(o.erreurs, []);
      } finally {
        await o.fermer();
      }
    });
  }

  test('le réseau se coupe pendant la partie : le bandeau, au-dessus, sans cacher le geste principal (N18)', async () => {
    let muet = false;
    const o = await ouvrirPage({ pont: { jeton: 'j'.repeat(43) }, api: (d) => (muet ? null : repondeur(compte)(d)) });
    try {
      await attendreEcran(o.page, 'aujourdhui');
      muet = true;
      await o.page.evaluate("window.dispatchEvent(new Event('online'))");
      await o.page.waitForSelector('.bandeau-reseau');
      assert.equal(await o.page.locator('.bandeau-reseau').innerText(), 'Elenchos ne répond pas. Réessaie dans un moment.');
      assert.deepEqual(await verifierEcran(o.page), []);
    } finally {
      await o.fermer();
    }
  });
});
