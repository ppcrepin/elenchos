// L'onglet Moi, réduit (23 décembre 2026 ; public/ecrans/moi.js ; rapports docs/etape-6/rapports/premier-jour-ux.md,
// partie 3, et premier-jour-direction-artistique.md, partie 2), dans Chromium, avec un répondeur à la place du serveur :
// - les deux variantes de la maquette, derrière la seule constante `VARIANTE_DE_MOI` : 'tous' (la valeur du code, les
//   huit curseurs servis, la phrase validée de 5.11) et 'touches' (essayée en remplaçant la constante dans le fichier
//   servi : les seuls curseurs touchés, la phrase courte, « Les prochains textes en ajouteront d'autres. ») ;
// - l'en-tête : « Moi », et « ⚙ Réglages » en clair à côté de la roue, sur la même ligne, aux deux tailles (demande de
//   Juridique) ; il mène aux Réglages, inchangés, et au retour Moi se relit ;
// - la barre sans aucun chiffre ; la barre pleine notée vue une fois ;
// - le repli : un serveur qui ne sert pas `GET /api/moi` (`introuvable`) laisse l'écran de l'étape 2, sans message ;
// - la barre des onglets toujours là, attente comprise.
// Chaque écran passe les vérifications communes ; rien ne part ailleurs que vers le serveur. Joueur et réponses inventés.

import assert from 'node:assert/strict';
import { after, describe, test } from 'node:test';
import type { Etat, Moi, Reglages } from '../../src/contrat.ts';
import {
  attendreEcran, attendreEcranCharge, enveloppe, erreur, fermerLesNavigateurs, ouvrirPage, verifierEcran,
  type Demande, type Taille, type Theme,
} from './harnais.ts';
import { MOI_DE_THOMAS, TOUCHES } from './moi-donnees.ts';

after(fermerLesNavigateurs);

const COMPTE = 'C'.repeat(43);
const ETAT: Etat = {
  session: 'compte', parcours: { etape: 'jeu' }, accordAJour: true, revelationAOuvrir: false, annonces: [], defi: null,
  voies: { apple: true, google: false, email: false }, message: { disponible: true },
};
const REGLAGES: Reglages = {
  pseudo: 'Thomas', voie: 'apple', cercles: [{ id: 'c-famille', nom: 'Famille' }], message: { actif: true }, mesures: { compter: true }, finDuTest: null,
};
type Options = { moi?: () => Moi | 'introuvable' | Promise<Moi | 'introuvable'>; reglages?: Partial<Reglages> };

function serveur(o: Options = {}) {
  const recus: { route: string; corps: unknown }[] = [];
  let reglages: Reglages = { ...REGLAGES, ...o.reglages };
  const repondre = async (d: Demande) => {
    recus.push({ route: d.route, corps: d.corps });
    switch (d.route) {
      case 'GET /api/etat': return enveloppe(ETAT);
      case 'GET /api/moi': {
        const m = await (o.moi ?? (() => MOI_DE_THOMAS))();
        return m === 'introuvable' ? erreur('introuvable', 404) : enveloppe({ ...m, pseudo: reglages.pseudo });
      }
      case 'GET /api/reglages': return enveloppe(reglages);
      case 'POST /api/reglages/pseudo': {
        reglages = { ...reglages, pseudo: (d.corps as { pseudo: string }).pseudo };
        return enveloppe({ pseudo: reglages.pseudo });
      }
      case 'POST /api/vu': return enveloppe({ note: true });
      default: return erreur('introuvable', 404);
    }
  };
  return { repondre, recus, combien: (route: string) => recus.filter((x) => x.route === route).length, corpsDe: (route: string) => recus.filter((x) => x.route === route).map((x) => x.corps) };
}

/** Attend qu'une condition du répondeur devienne vraie : la lecture de l'onglet part après son dessin (app.js,
 *  `choisirOnglet`). */
async function attendre(condition: () => boolean, quoi: string): Promise<void> {
  const fin = Date.now() + 5000;
  while (!condition()) {
    if (Date.now() > fin) assert.fail(`toujours pas : ${quoi}`);
    await new Promise((r) => setTimeout(r, 20));
  }
}

const m = (s: string) => s.toLowerCase().replace(/[\u00a0\u202f]/g, ' ').replace(/’/g, "'");
const texte = async (page: import('playwright-core').Page, ou = '#application') => m((await page.locator(ou).innerText()).replace(/\s+/g, ' '));
const contient = (tout: string, mots: string[]) => { for (const x of mots) assert.ok(tout.includes(m(x)), `« ${x} » dans « ${tout} »`); };

/** Ouvre l'application d'un compte, puis l'onglet Moi, chargé. */
async function versMoi(o: { taille?: Taille; theme?: Theme; srv: ReturnType<typeof serveur>; variante?: 'tous' | 'touches' }) {
  const p = await ouvrirPage({
    taille: o.taille, theme: o.theme, pont: { jeton: COMPTE, accord: 'granted' }, api: o.srv.repondre,
    ...(o.variante === 'touches' ? { remplacer: TOUCHES } : {}),
  });
  await attendreEcran(p.page, 'aujourdhui');
  await p.page.getByRole('button', { name: 'Moi', exact: true }).click();
  await attendreEcranCharge(p.page, 'moi');
  return p;
}

/** « ⚙ Réglages » : sur la ligne du titre, dans l'écran, le mot lisible en clair, 44 px au moins. */
async function enTete(page: import('playwright-core').Page): Promise<void> {
  const bouton = page.getByRole('button', { name: 'Réglages', exact: true });
  assert.equal(await bouton.count(), 1);
  assert.equal(m(await bouton.innerText()).replace(/\s+/g, ' ').trim(), '⚙ réglages');
  const b = await bouton.boundingBox();
  const h1 = await page.locator('section[data-ecran="moi"] h1').boundingBox();
  const largeur = page.viewportSize()?.width ?? 0;
  assert.ok(b && h1, 'le titre et le bouton se voient');
  assert.ok(b.x + b.width <= largeur - 15, `le bouton finit à ${b.x + b.width} px pour ${largeur}`);
  assert.ok(b.y < h1.y + h1.height && h1.y < b.y + b.height, 'sur la ligne du titre');
  assert.ok(b.x > h1.x + h1.width, 'à droite du titre');
}

describe('Moi, réduit : la variante « tous » (la valeur du code)', () => {
  for (const taille of ['iphone15', 'iphoneSE'] as Taille[]) {
    for (const theme of ['clair', 'sombre', 'soir'] as Theme[]) {
      test(`${taille}, ${theme}`, async () => {
        const srv = serveur();
        const p = await versMoi({ taille, theme, srv });
        try {
          assert.deepEqual(await verifierEcran(p.page), []);
          await enTete(p.page);
          contient(await texte(p.page), ['Moi', 'Réglages', 'Thomas', 'Ton portrait se dessine',
            'Chaque réponse le précise. Il faut environ trois mois pour les premiers curseurs nets.']);
          assert.equal(await p.page.locator('.portrait .slider').count(), 8, 'les huit curseurs servis');
          // Dans l'ordre servi : le premier est Sécurité ou Liberté.
          assert.equal(await p.page.locator('.portrait .slider').first().getAttribute('aria-label'), 'Sécurité ou Liberté');
          assert.ok(!/\d/.test(await texte(p.page, '.portrait')), 'aucun chiffre dans le portrait');
          assert.equal(await p.page.locator('.barre-portrait[role="img"]').count(), 1);
          // Ce que VoiceOver lit de la barre, pas encore pleine (premier-jour-ux-deux-mots.md, partie 1).
          assert.equal(await p.page.getByRole('img', { name: 'Ta barre se remplit avec tes réponses.' }).count(), 1);
          assert.equal(await p.page.getByText("Les prochains textes en ajouteront d'autres.").count(), 0);
          // La barre des onglets, sans bouton en bas.
          assert.equal(await p.page.locator('section[data-ecran="moi"] .tabbar').count(), 1);
          assert.equal(await p.page.locator('section[data-ecran="moi"] .bas').count(), 0);
          assert.deepEqual(p.refusees, []);
          assert.deepEqual(p.erreurs, []);
        } finally {
          await p.fermer();
        }
      });
    }
  }

  test('la part posée de la barre suit les crans : 4 sur 60', async () => {
    const p = await versMoi({ srv: serveur() });
    try {
      const mesure = await p.page.evaluate(`(() => {
        const barre = document.querySelector('.barre-portrait').getBoundingClientRect();
        const perle = document.querySelector('.barre-portrait .perle').getBoundingClientRect();
        const pose = document.querySelector('.barre-portrait .pose').getBoundingClientRect();
        return { largeur: barre.width, perle: perle.left + perle.width / 2 - barre.left, pose: pose.width };
      })()`) as { largeur: number; perle: number; pose: number };
      const attendu = 6 + (mesure.largeur - 12) * (4 / 60);
      assert.ok(Math.abs(mesure.perle - attendu) < 1, `perle à ${mesure.perle} px, attendue à ${attendu}`);
      assert.ok(Math.abs(mesure.pose - attendu) < 1, `part posée de ${mesure.pose} px`);
    } finally {
      await p.fermer();
    }
  });
});

describe('Moi, réduit : la variante « touches » (la constante remplacée)', () => {
  for (const taille of ['iphone15', 'iphoneSE'] as Taille[]) {
    test(`${taille} : les trois curseurs touchés, la phrase courte, « Les prochains textes en ajouteront d'autres. »`, async () => {
      const p = await versMoi({ taille, srv: serveur(), variante: 'touches' });
      try {
        assert.deepEqual(await verifierEcran(p.page), []);
        await enTete(p.page);
        const sliders = p.page.locator('.portrait .slider');
        assert.equal(await sliders.count(), 3);
        assert.deepEqual(await sliders.evaluateAll((l) => l.map((e) => e.getAttribute('aria-label'))),
          ['Sécurité ou Liberté', 'Égalité ou Mérite', 'Précaution ou Innovation'], 'les touchés, dans l’ordre servi');
        const tout = await texte(p.page);
        contient(tout, ['Ton portrait se dessine', 'Chaque réponse le précise.', "Les prochains textes en ajouteront d'autres."]);
        assert.ok(!tout.includes('trois mois'), 'la seconde phrase est partie');
        assert.deepEqual(p.erreurs, []);
      } finally {
        await p.fermer();
      }
    });
  }

  test('les huit tensions touchées : plus de « d’autres » à annoncer', async () => {
    const tous = { ...MOI_DE_THOMAS, curseurs: MOI_DE_THOMAS.curseurs.map((c) => ({ ...c, touche: true })) };
    const p = await versMoi({ srv: serveur({ moi: () => tous }), variante: 'touches' });
    try {
      assert.equal(await p.page.locator('.portrait .slider').count(), 8);
      assert.equal(await p.page.getByText("Les prochains textes en ajouteront d'autres.").count(), 0);
    } finally {
      await p.fermer();
    }
  });
});

describe('Moi, réduit : les gestes et les états', () => {
  test('« ⚙ Réglages » mène aux Réglages, inchangés ; au retour, Moi se relit (le pseudo changé)', async () => {
    const srv = serveur();
    const p = await versMoi({ srv });
    try {
      await p.page.getByRole('button', { name: 'Réglages', exact: true }).click();
      await attendreEcranCharge(p.page, 'reglages');
      assert.deepEqual(await verifierEcran(p.page), []);
      contient(await texte(p.page), ['← Moi', 'Pseudo', 'Thomas ›', 'Tout effacer']);
      await p.page.getByRole('button', { name: /^Pseudo/ }).click();
      await attendreEcran(p.page, 'reglages_pseudo');
      await p.page.getByLabel('Ton nouveau pseudo').fill('Tom');
      await p.page.getByRole('button', { name: 'Changer' }).click();
      await p.page.getByText('Tom ›').waitFor();
      const avant = srv.combien('GET /api/moi');
      await p.page.getByRole('button', { name: '← Moi' }).click();
      await p.page.locator('section[data-ecran="moi"] p.p', { hasText: /^Tom$/ }).waitFor();
      assert.equal(srv.combien('GET /api/moi'), avant + 1, 'relu une fois au retour');
      assert.deepEqual(p.erreurs, []);
    } finally {
      await p.fermer();
    }
  });

  test('le repli : un serveur qui ne sert pas `GET /api/moi` laisse l’écran de l’étape 2, sans message, avec ses onglets', async () => {
    const srv = serveur({ moi: () => 'introuvable' });
    const p = await versMoi({ srv });
    try {
      await p.page.waitForSelector('section[data-ecran="moi"] .listrow');
      assert.deepEqual(await verifierEcran(p.page), []);
      contient(await texte(p.page), ['Moi', 'Thomas', 'Réglages ›']);
      assert.equal(await p.page.locator('.portrait').count(), 0);
      assert.equal(await p.page.locator('.avis-ligne').first().innerText(), '', 'aucun message');
      assert.equal(await p.page.locator('section[data-ecran="moi"] .tabbar').count(), 1);
      // Il redemande à chaque ouverture : le serveur a pu être mis à jour.
      await p.page.getByRole('button', { name: 'Le Cercle', exact: true }).click();
      await p.page.getByRole('button', { name: 'Moi', exact: true }).click();
      await attendre(() => srv.combien('GET /api/moi') >= 2, 'une seconde demande de Moi');
      await attendreEcranCharge(p.page, 'moi');
      assert.equal(await p.page.locator('.portrait').count(), 0);
      assert.deepEqual(p.erreurs, []);
    } finally {
      await p.fermer();
    }
  });

  test('l’attente de `GET /api/moi` garde la barre des onglets', async () => {
    let lacher: () => void = () => {};
    const retenue = new Promise<void>((r) => { lacher = r; });
    const srv = serveur({ moi: async () => { await retenue; return MOI_DE_THOMAS; } });
    const p = await ouvrirPage({ pont: { jeton: COMPTE, accord: 'granted' }, api: srv.repondre });
    try {
      await attendreEcran(p.page, 'aujourdhui');
      await p.page.getByRole('button', { name: 'Moi', exact: true }).click();
      await p.page.waitForSelector('section[data-ecran="moi"] [aria-busy="true"]', { state: 'attached' });
      assert.equal(await p.page.locator('section[data-ecran="moi"] .tabbar').count(), 1, 'la barre, pendant l’attente');
      lacher();
      await attendreEcranCharge(p.page, 'moi');
      assert.equal(await p.page.locator('section[data-ecran="moi"] .tabbar').count(), 1);
      assert.equal(await p.page.locator('.portrait').count(), 1);
    } finally {
      lacher();
      await p.fermer();
    }
  });

  test('la barre pleine : montrée pleine, notée vue une fois', async () => {
    const pleine: Moi = { ...MOI_DE_THOMAS, barre: { crans: 60, total: 60 }, ligne: 'barre_pleine' };
    const srv = serveur({ moi: () => pleine });
    const p = await versMoi({ srv });
    try {
      contient(await texte(p.page), ['Ta barre est pleine. Ton portrait, lui, continue.']);
      // Pleine, VoiceOver lit l'autre phrase, sans chiffre (premier-jour-ux-deux-mots.md, partie 1).
      assert.equal(await p.page.getByRole('img', { name: 'Ta barre, remplie d’un bout à l’autre.' }).count(), 1);
      assert.equal(await p.page.getByRole('img', { name: 'Ta barre se remplit avec tes réponses.' }).count(), 0);
      await p.page.getByRole('button', { name: 'Le Cercle', exact: true }).click();
      await p.page.getByRole('button', { name: 'Moi', exact: true }).click();
      await attendre(() => srv.combien('GET /api/moi') >= 2, 'une seconde lecture de Moi');
      await attendreEcranCharge(p.page, 'moi');
      assert.deepEqual(srv.corpsDe('POST /api/vu'), [{ objet: 'barre_pleine', cercle: null }], 'une fois, pas à chaque ouverture');
    } finally {
      await p.fermer();
    }
  });
});
