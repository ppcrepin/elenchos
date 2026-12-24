// L'onglet Moi, réduit (23 décembre 2026 ; public/ecrans/moi.js ; rapports docs/etape-6/rapports/premier-jour-ux.md,
// partie 3, et premier-jour-direction-artistique.md, partie 2), dans Chromium, avec un répondeur à la place du serveur :
// - les deux variantes de la maquette, derrière la seule constante `VARIANTE_DE_MOI` : 'touches' (la valeur du code
//   depuis le 24 décembre 2026, par délégation du porteur, D-102 : les seuls curseurs touchés, la phrase validée de
//   5.11, « Les prochains textes en ajouteront d'autres. » tant que Moi ne montre que les trois curseurs de l'entrée,
//   la règle de Game design du même jour) et 'tous' (essayée en remplaçant la constante dans le
//   fichier servi : les huit curseurs servis, la même phrase) ;
// - l'en-tête : « Moi », et « ⚙ Réglages » en clair à côté de la roue, sur la même ligne, aux deux tailles (demande de
//   Juridique) ; il mène aux Réglages, inchangés, et au retour Moi se relit ;
// - la barre sans aucun chiffre ; la barre pleine notée vue une fois ;
// - le repli : un serveur qui ne sert pas `GET /api/moi` (`introuvable`) laisse l'écran de l'étape 2, sans message ;
// - la barre des onglets toujours là, attente comprise ;
// - ajouts de la revue de code du 23 décembre 2026 (docs/etape-6/rapports/premier-jour-revue-moi.md) : ce que VoiceOver
//   lit des curseurs (mots d'UX, premier-jour-ux-voiceover-curseurs.md) ; l'erreur et le silence de `GET /api/moi`, avec
//   « ⚙ Réglages » ; rien de l'ancien compte après une session perdue hors des Réglages ; la barre pleine notée vue
//   seulement dessinée et seulement sur `note: true`, gardée à l'écran quand Moi se relit ; le pseudo relu même si une
//   lecture était en route ; la lecture de VoiceOver reprise sur le titre.
// Chaque écran passe les vérifications communes ; rien ne part ailleurs que vers le serveur. Joueur et réponses inventés.

import assert from 'node:assert/strict';
import { after, describe, test } from 'node:test';
import type { Etat, Moi, Reglages } from '../../src/contrat.ts';
import {
  attendreEcran, attendreEcranCharge, enveloppe, erreur, fermerLesNavigateurs, ouvrirPage, verifierEcran,
  type Demande, type ReglagesPont, type Taille, type Theme,
} from './harnais.ts';
import { MOI_DE_THOMAS, MOI_QUATRE_TOUCHES, TOUS } from './moi-donnees.ts';

after(fermerLesNavigateurs);

const COMPTE = 'C'.repeat(43);
const ETAT: Etat = {
  session: 'compte', parcours: { etape: 'jeu' }, accordAJour: true, revelationAOuvrir: false, annonces: [], defi: null,
  voies: { apple: true, google: false, email: false }, message: { disponible: true },
};
const REGLAGES: Reglages = {
  pseudo: 'Thomas', voie: 'apple', cercles: [{ id: 'c-famille', nom: 'Famille' }], message: { actif: true }, mesures: { compter: true }, finDuTest: null,
};
/** `moi` : la réponse de `GET /api/moi` ; 'erreur' : une erreur du serveur ; null : le réseau coupé. `vu` : la réponse
 *  de `POST /api/vu`. `etat` : l'état servi (il peut changer). */
type ReponseMoi = Moi | 'introuvable' | 'erreur' | null;
type Options = {
  moi?: () => ReponseMoi | Promise<ReponseMoi>; reglages?: Partial<Reglages>;
  vu?: () => { statut: number; corps: unknown }; etat?: () => Etat;
  /** `GET /api/reglages` répond après ce délai (ms) : un dessin de plus, après Moi arrivé. */
  delaiReglages?: number;
};

function serveur(o: Options = {}) {
  const recus: { route: string; corps: unknown }[] = [];
  let reglages: Reglages = { ...REGLAGES, ...o.reglages };
  const repondre = async (d: Demande) => {
    recus.push({ route: d.route, corps: d.corps });
    switch (d.route) {
      case 'GET /api/etat': return enveloppe(o.etat?.() ?? ETAT);
      case 'GET /api/moi': {
        // Le pseudo du moment de la demande : une réponse qui tarde porte celui d'avant.
        const pseudo = reglages.pseudo;
        const m = await (o.moi ?? (() => MOI_DE_THOMAS))();
        if (m === null) return null;
        return m === 'introuvable' ? erreur('introuvable', 404) : m === 'erreur' ? erreur('erreur_serveur', 500) : enveloppe({ ...m, pseudo });
      }
      case 'GET /api/reglages': {
        if (o.delaiReglages) await new Promise((r) => setTimeout(r, o.delaiReglages));
        return enveloppe(reglages);
      }
      case 'POST /api/reglages/pseudo': {
        reglages = { ...reglages, pseudo: (d.corps as { pseudo: string }).pseudo };
        return enveloppe({ pseudo: reglages.pseudo });
      }
      case 'POST /api/vu': return o.vu?.() ?? enveloppe({ note: true });
      case 'POST /api/deconnexion': return enveloppe({ deconnecte: true });
      case 'POST /api/tout-effacer': return enveloppe({ efface: true, voie: 'apple', revoque: false });
      default: return erreur('introuvable', 404);
    }
  };
  return { repondre, recus, poser: (r: Partial<Reglages>) => { reglages = { ...reglages, ...r }; }, combien: (route: string) => recus.filter((x) => x.route === route).length, corpsDe: (route: string) => recus.filter((x) => x.route === route).map((x) => x.corps) };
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

/** La ligne de 5.11, telle qu'elle s'écrit (l'apostrophe typographique) : `getByText` ne ramène pas l'apostrophe droite
 *  à celle-ci, et une recherche avec l'apostrophe droite ne trouverait jamais rien (corrigé le 24 décembre 2026 : les
 *  vérifications « la ligne n'y est pas » passaient sans rien vérifier). */
const D_AUTRES = 'Les prochains textes en ajouteront d’autres.';
const m = (s: string) => s.toLowerCase().replace(/[\u00a0\u202f]/g, ' ').replace(/’/g, "'");
const texte = async (page: import('playwright-core').Page, ou = '#application') => m((await page.locator(ou).innerText()).replace(/\s+/g, ' '));
const contient = (tout: string, mots: string[]) => { for (const x of mots) assert.ok(tout.includes(m(x)), `« ${x} » dans « ${tout} »`); };
/** Ce que VoiceOver lit des curseurs du portrait, dans l'ordre. */
const noms = async (page: import('playwright-core').Page) =>
  (await page.locator('.portrait .slider').evaluateAll((l) => l.map((e) => e.getAttribute('aria-label') ?? ''))).map(m);
/** Ce que VoiceOver lit de chaque curseur du portrait, page après page : sur un écran trop petit pour les huit, ils se
 *  répartissent sur plusieurs pages (D-112, point 2 ; « Moi en entier »). Chaque page passe les vérifications communes ;
 *  `images` dit les curseurs que l'arbre d'accessibilité expose comme une image nommée par leur libellé entier. On finit
 *  sur la dernière page. */
async function nomsDeToutesLesPages(page: import('playwright-core').Page): Promise<{ noms: string[]; images: string[] }> {
  const tous: string[] = [];
  const images: string[] = [];
  for (let i = 0; i < 8; i += 1) {
    assert.deepEqual(await verifierEcran(page), [], `page ${i + 1}`);
    tous.push(...await noms(page));
    for (const lu of await page.locator('.portrait .slider').evaluateAll((l) => l.map((e) => e.getAttribute('aria-label') ?? ''))) {
      if (await page.getByRole('img', { name: lu, exact: true }).count() === 1) images.push(m(lu));
    }
    const suivante = page.locator('section[data-ecran="moi"] [data-page="suivante"]');
    if (await suivante.count() === 0) break;
    await suivante.click();
  }
  return { noms: tous, images };
}
/** Une réponse retenue par le test. */
function retenue() {
  let lacher = () => {};
  const tenue = new Promise<void>((r) => { lacher = r; });
  return { attendre: () => tenue, lacher: () => lacher() };
}

/** Ouvre l'application d'un compte, puis l'onglet Moi, chargé. */
async function versMoi(o: { taille?: Taille; theme?: Theme; srv: ReturnType<typeof serveur>; variante?: 'tous' | 'touches'; pont?: ReglagesPont }) {
  const p = await ouvrirPage({
    taille: o.taille, theme: o.theme, pont: { jeton: COMPTE, accord: 'granted', ...o.pont }, api: o.srv.repondre,
    ...(o.variante === 'tous' ? { remplacer: TOUS } : {}),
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

describe('Moi, réduit : la variante « touches » (la valeur du code)', () => {
  for (const taille of ['iphone15', 'iphoneSE'] as Taille[]) {
    for (const theme of ['clair', 'sombre', 'soir'] as Theme[]) {
      test(`${taille}, ${theme} : les trois curseurs touchés, la phrase de 5.11, « Les prochains textes en ajouteront d'autres. »`, async () => {
        const srv = serveur();
        const p = await versMoi({ taille, theme, srv });
        try {
          assert.deepEqual(await verifierEcran(p.page), []);
          await enTete(p.page);
          assert.equal(await p.page.locator('.portrait .slider').count(), 3, 'les seuls curseurs touchés');
          // Dans l'ordre servi, chacun lu avec son état (mots d'UX).
          assert.deepEqual(await noms(p.page), [
            'Sécurité ou Liberté : encore flou, plutôt vers Liberté', 'Égalité ou Mérite : encore flou, plutôt vers Égalité',
            'Précaution ou Innovation : encore flou, entre les deux'].map(m), 'les touchés, dans l’ordre servi');
          // La même phrase que la variante « tous » (premier-jour-propositions.md, désaccord 5).
          contient(await texte(p.page), ['Moi', 'Réglages', 'Thomas', 'Ton portrait se dessine',
            'Chaque réponse le précise. Il faut environ trois mois pour les premiers curseurs nets.',
            "Les prochains textes en ajouteront d'autres."]);
          assert.ok(!/\d/.test(await texte(p.page, '.portrait')), 'aucun chiffre dans le portrait');
          assert.equal(await p.page.locator('.barre-portrait[role="img"]').count(), 1);
          // Ce que VoiceOver lit de la barre, pas encore pleine (premier-jour-ux-deux-mots.md, partie 1).
          assert.equal(await p.page.getByRole('img', { name: 'Ta barre se remplit avec tes réponses.' }).count(), 1);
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

  test('aucune tension touchée (un cas qui n’arrive pas) : les huit curseurs, plutôt qu’un portrait vide', async () => {
    const aucun = { ...MOI_DE_THOMAS, curseurs: MOI_DE_THOMAS.curseurs.map((c) => ({ ...c, touche: false })) };
    const p = await versMoi({ srv: serveur({ moi: () => aucun }) });
    try {
      assert.equal((await nomsDeToutesLesPages(p.page)).noms.length, 8);
      assert.equal(await p.page.getByText(D_AUTRES).count(), 0);
    } finally {
      await p.fermer();
    }
  });

  // La règle de Game design (curseurs-dessin-game-design.md, partie 3, 24 décembre 2026) : la ligne ne reste que tant
  // que Moi ne montre que les curseurs de l'entrée, ses trois tensions. Le premier texte du jour qui ouvre une
  // quatrième tension l'emporte, même s'il en reste quatre sans réponse.
  test('quatre tensions touchées (un texte du jour en a ouvert une) : la ligne est partie', async () => {
    const p = await versMoi({ srv: serveur({ moi: () => MOI_QUATRE_TOUCHES }) });
    try {
      assert.equal(await p.page.locator('.portrait .slider').count(), 4);
      assert.equal(await p.page.getByText(D_AUTRES).count(), 0);
      assert.deepEqual(await verifierEcran(p.page), []);
    } finally {
      await p.fermer();
    }
  });

  test('une seule tension touchée (un cas qui n’arrive pas : l’entrée en touche trois) : la ligne reste', async () => {
    const une = { ...MOI_DE_THOMAS, curseurs: MOI_DE_THOMAS.curseurs.map((c) => ({ ...c, touche: c.tension === 'S' })) };
    const p = await versMoi({ srv: serveur({ moi: () => une }) });
    try {
      assert.equal(await p.page.locator('.portrait .slider').count(), 1);
      assert.equal(await p.page.getByText(D_AUTRES).count(), 1);
    } finally {
      await p.fermer();
    }
  });

  test('les huit tensions touchées : plus de « d’autres » à annoncer', async () => {
    const tous = { ...MOI_DE_THOMAS, curseurs: MOI_DE_THOMAS.curseurs.map((c) => ({ ...c, touche: true })) };
    const p = await versMoi({ srv: serveur({ moi: () => tous }) });
    try {
      assert.equal((await nomsDeToutesLesPages(p.page)).noms.length, 8);
      assert.equal(await p.page.getByText(D_AUTRES).count(), 0);
    } finally {
      await p.fermer();
    }
  });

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

describe('Moi, réduit : la variante « tous » (la constante remplacée)', () => {
  for (const taille of ['iphone15', 'iphoneSE'] as Taille[]) {
    test(`${taille} : les huit curseurs servis, la même phrase, sans « d'autres »`, async () => {
      const p = await versMoi({ taille, srv: serveur(), variante: 'tous' });
      try {
        assert.deepEqual(await verifierEcran(p.page), []);
        await enTete(p.page);
        // Dans l'ordre servi : le premier est Sécurité ou Liberté, lu avec son état (mots d'UX).
        assert.equal(m((await p.page.locator('.portrait .slider').first().getAttribute('aria-label')) ?? ''),
          m('Sécurité ou Liberté : encore flou, plutôt vers Liberté'));
        contient(await texte(p.page), ['Ton portrait se dessine', 'Chaque réponse le précise. Il faut environ trois mois pour les premiers curseurs nets.']);
        assert.equal((await nomsDeToutesLesPages(p.page)).noms.length, 8, 'les huit curseurs servis, sur une page ou plus');
        assert.equal(await p.page.getByText(D_AUTRES).count(), 0);
        assert.deepEqual(p.erreurs, []);
      } finally {
        await p.fermer();
      }
    });
  }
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
      // Pleine, VoiceOver ne la lit pas : la ligne qui suit le dit (premier-jour-ux-voiceover-curseurs.md, partie 1).
      assert.equal(await p.page.locator('.barre-portrait').getAttribute('aria-hidden'), 'true');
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

describe('Moi, réduit : ce que dit la revue de code (23 décembre 2026)', () => {
  test('VoiceOver lit chaque curseur avec son état : sans réponse, flou entre les deux ou vers un pôle, net', async () => {
    const net: Moi = {
      ...MOI_DE_THOMAS, barre: null, ligne: 'se_precisent',
      curseurs: [
        { tension: 'SR', net: true, centre: 230, largeur: 120, touche: true }, { tension: 'P', net: true, centre: 500, largeur: 120, touche: true },
        ...MOI_DE_THOMAS.curseurs.filter((c) => c.tension !== 'SR' && c.tension !== 'P'),
      ],
    };
    for (const [moi, attendus] of [
      [MOI_DE_THOMAS, ['Sécurité ou Liberté : encore flou, plutôt vers Liberté', 'Égalité ou Mérite : encore flou, plutôt vers Égalité',
        'Solidarité collective ou Responsabilité individuelle : pas encore de réponse', 'Précaution ou Innovation : encore flou, entre les deux',
        'Tradition ou Changement : pas encore de réponse', 'Indépendance ou Ouverture : pas encore de réponse', 'État ou Privé : pas encore de réponse',
        'Décision locale ou Décision nationale : pas encore de réponse']],
      [net, ['Solidarité collective ou Responsabilité individuelle : net, vers Solidarité collective', 'Précaution ou Innovation : net, entre les deux',
        'Sécurité ou Liberté : encore flou, plutôt vers Liberté', 'Égalité ou Mérite : encore flou, plutôt vers Égalité',
        'Tradition ou Changement : pas encore de réponse', 'Indépendance ou Ouverture : pas encore de réponse', 'État ou Privé : pas encore de réponse',
        'Décision locale ou Décision nationale : pas encore de réponse']],
    ] as const) {
      // La variante « tous » : elle seule montre un curseur sans réponse (« pas encore de réponse »).
      const p = await versMoi({ srv: serveur({ moi: () => moi }), variante: 'tous' });
      try {
        // La barre lue sans chiffre quand elle est là (sur la première page).
        if (moi.barre !== null) assert.equal(await p.page.getByRole('img', { name: 'Ta barre se remplit avec tes réponses.' }).count(), 1);
        const { noms: lus, images } = await nomsDeToutesLesPages(p.page);
        assert.deepEqual(lus, attendus.map(m));
        assert.ok(!/\d/.test(lus.join(' ')), 'aucun chiffre');
        // Les mêmes noms, pour VoiceOver : chaque curseur, sur sa page, une image nommée par son libellé entier.
        assert.deepEqual(images, attendus.map(m));
      } finally {
        await p.fermer();
      }
    }
  });

  for (const [cas, reponse, avisAttendu] of [
    ['une erreur du serveur', 'erreur', 'Ça n’a pas marché'], ['le réseau coupé', null, ''],
  ] as const) {
    test(`\`GET /api/moi\`, ${cas} : l'en-tête et « ⚙ Réglages » restent, et les Réglages s'ouvrent`, async () => {
      const srv = serveur({ moi: () => reponse });
      const p = await versMoi({ srv });
      try {
        await enTete(p.page);
        assert.deepEqual(await verifierEcran(p.page), []);
        const avis = (await p.page.locator('section[data-ecran="moi"] .avis-ligne').first().innerText()).trim();
        assert.ok(avis.length > 0 && avis.includes(avisAttendu), `un avis : « ${avis} »`);
        await p.page.getByRole('button', { name: 'Réglages', exact: true }).click();
        await attendreEcranCharge(p.page, 'reglages');
        // « Qui, durée, droits » est sur la sous-page « Tes données » (D-115, point 3).
        contient(await texte(p.page), ['Me déconnecter', 'Tes données', 'Tout effacer']);
        assert.deepEqual(p.erreurs.filter((e) => !e.includes('net::ERR_CONNECTION_FAILED')), []);
      } finally {
        await p.fermer();
      }
    });
  }

  test('relu sans réseau, Moi garde le portrait et dit l’avis sous l’en-tête, au-dessus du portrait (iPhone SE)', async () => {
    let n = 0;
    const srv = serveur({ moi: () => (n++ === 0 ? MOI_DE_THOMAS : null) });
    const p = await versMoi({ taille: 'iphoneSE', srv });
    try {
      await p.page.evaluate(`window.dispatchEvent(new Event('online'))`);
      await attendre(() => srv.combien('GET /api/moi') >= 2, 'une relecture');
      await p.page.locator('section[data-ecran="moi"] .avis-ligne', { hasText: /\S/ }).first().waitFor();
      // Les deux mesurés d'un coup, dans la page : un dessin de plus (les Réglages lus d'avance) remplace l'écran.
      const auDessus = await p.page.evaluate(`(() => {
        const avis = [...document.querySelectorAll('section[data-ecran="moi"] .avis-ligne')].find((e) => e.textContent.trim() !== '');
        const portrait = document.querySelector('section[data-ecran="moi"] .portrait');
        return avis !== undefined && portrait !== null && avis.getBoundingClientRect().top < portrait.getBoundingClientRect().top;
      })()`);
      assert.equal(auDessus, true, 'l’avis au-dessus du portrait');
      assert.equal(await p.page.locator('.portrait .slider').count(), 3, 'le portrait gardé : les trois curseurs touchés');
    } finally {
      await p.fermer();
    }
  });

  test('une session perdue hors des Réglages : rien de l’ancien compte ne s’affiche au suivant', async () => {
    let etat: Etat = ETAT;
    const tard = retenue();
    let n = 0;
    const srv = serveur({ etat: () => etat, moi: async () => { if (n++ > 0) await tard.attendre(); return MOI_DE_THOMAS; } });
    const p = await versMoi({ srv });
    try {
      contient(await texte(p.page), ['Thomas']);
      // La session échue (ou effacée d'un autre appareil) : l'état relu n'est plus un compte.
      etat = { ...ETAT, session: 'aucune', parcours: { etape: 'dehors' } };
      await p.page.evaluate(`window.dispatchEvent(new Event('online'))`);
      await attendreEcran(p.page, 'accueil');
      // Une autre personne se connecte sur le même iPhone : son Moi tarde.
      srv.poser({ pseudo: 'Léa' });
      etat = ETAT;
      await p.page.evaluate(`window.dispatchEvent(new Event('online'))`);
      await attendreEcran(p.page, 'moi');
      const pendant = await texte(p.page);
      assert.ok(!pendant.includes('thomas'), `rien de Thomas : « ${pendant} »`);
      assert.equal(await p.page.locator('.portrait').count(), 0);
      await enTete(p.page);
      tard.lacher();
      await p.page.locator('section[data-ecran="moi"] p.p', { hasText: /^Léa$/ }).waitFor();
      assert.deepEqual(p.erreurs, []);
    } finally {
      tard.lacher();
      await p.fermer();
    }
  });

  for (const [geste, faire] of [
    ['« Me déconnecter »', async (page: import('playwright-core').Page) => {
      await page.getByRole('button', { name: 'Me déconnecter' }).click();
      await attendreEcranCharge(page, 'reglages_deconnexion');
      await page.getByRole('button', { name: 'Me déconnecter' }).click();
    }],
    ['« Tout effacer »', async (page: import('playwright-core').Page) => {
      await page.getByRole('button', { name: 'Tout effacer' }).click();
      await attendreEcranCharge(page, 'effacer');
      await page.getByRole('button', { name: 'Tout effacer' }).click();
      await attendreEcranCharge(page, 'efface');
      await page.getByRole('button', { name: 'Fermer' }).click();
    }],
  ] as const) {
    test(`après ${geste}, rien de l’ancien compte ne s’affiche au suivant`, async () => {
      let etat: Etat = ETAT;
      const tard = retenue();
      let retenir = false;
      const srv = serveur({ etat: () => etat, moi: async () => { if (retenir) await tard.attendre(); return MOI_DE_THOMAS; } });
      const p = await versMoi({ srv, pont: { autorisation: { issue: 'annule' } } });
      try {
        await p.page.getByRole('button', { name: 'Réglages', exact: true }).click();
        await attendreEcranCharge(p.page, 'reglages');
        etat = { ...ETAT, session: 'aucune', parcours: { etape: 'dehors' } };
        await faire(p.page);
        await attendreEcran(p.page, 'accueil');
        // Une autre personne se connecte sur le même iPhone : son Moi tarde.
        srv.poser({ pseudo: 'Léa' });
        retenir = true;
        etat = ETAT;
        await p.page.evaluate(`window.dispatchEvent(new Event('online'))`);
        await p.page.waitForSelector('section.ecran[data-ecran="aujourdhui"], section.ecran[data-ecran="moi"]');
        if (await p.page.locator('section.ecran[data-ecran="moi"]').count() === 0) {
          await p.page.getByRole('button', { name: 'Moi', exact: true }).click();
          await attendreEcran(p.page, 'moi');
        }
        const pendant = await texte(p.page);
        assert.ok(!pendant.includes('thomas'), `rien de Thomas : « ${pendant} »`);
        assert.equal(await p.page.locator('.portrait').count(), 0);
        tard.lacher();
        await p.page.locator('section[data-ecran="moi"] p.p', { hasText: /^Léa$/ }).waitFor();
        // Et les Réglages relus pour elle, pas ceux d'avant.
        await p.page.getByRole('button', { name: 'Réglages', exact: true }).click();
        await attendreEcranCharge(p.page, 'reglages');
        contient(await texte(p.page), ['Léa ›']);
        assert.deepEqual(p.erreurs, []);
      } finally {
        tard.lacher();
        await p.fermer();
      }
    });
  }

  test('la barre pleine lue pendant les Réglages n’est notée vue qu’une fois dessinée', async () => {
    const pleine: Moi = { ...MOI_DE_THOMAS, barre: { crans: 60, total: 60 }, ligne: 'barre_pleine' };
    let moi: Moi = MOI_DE_THOMAS;
    const srv = serveur({ moi: () => moi });
    const p = await versMoi({ srv });
    try {
      await p.page.getByRole('button', { name: 'Réglages', exact: true }).click();
      await attendreEcranCharge(p.page, 'reglages');
      moi = pleine;
      await p.page.evaluate(`window.dispatchEvent(new Event('online'))`);
      await attendre(() => srv.combien('GET /api/moi') >= 2, 'Moi relu pendant les Réglages');
      await new Promise((r) => setTimeout(r, 300));
      assert.equal(srv.combien('POST /api/vu'), 0, 'pas vue : les Réglages sont à l’écran');
      await p.page.getByRole('button', { name: '← Moi' }).click();
      await p.page.locator('.barre-portrait').waitFor();
      await attendre(() => srv.combien('POST /api/vu') === 1, 'notée vue, dessinée');
      assert.deepEqual(srv.corpsDe('POST /api/vu'), [{ objet: 'barre_pleine', cercle: null }]);
    } finally {
      await p.fermer();
    }
  });

  test('un échec de `POST /api/vu` laisse la barre à noter ; notée une seule fois après `note: true` ; gardée quand Moi se relit', async () => {
    const pleine: Moi = { ...MOI_DE_THOMAS, barre: { crans: 60, total: 60 }, ligne: 'barre_pleine' };
    let vus = 0;
    // Une fois notée, le serveur ne sert plus la barre (règle 18).
    const srv = serveur({
      moi: () => (vus >= 2 ? { ...MOI_DE_THOMAS, barre: null, ligne: 'se_precisent' } : pleine),
      vu: () => (++vus === 1 ? erreur('erreur_serveur', 500) : enveloppe({ note: true })),
    });
    const p = await versMoi({ srv });
    try {
      await attendre(() => srv.combien('POST /api/vu') >= 1, 'un premier envoi, refusé');
      // Un dessin de plus (l'état relu, ou tout autre) : l'envoi repart, cette fois noté.
      await p.page.evaluate(`window.dispatchEvent(new Event('online'))`);
      await attendre(() => srv.combien('POST /api/vu') >= 2 && srv.combien('GET /api/moi') >= 2, 'un second envoi, après l’échec');
      await new Promise((r) => setTimeout(r, 200));
      // Relu encore : le serveur ne sert plus la barre, l'écran ouvert la garde, et rien ne repart.
      await p.page.evaluate(`window.dispatchEvent(new Event('online'))`);
      await attendre(() => srv.combien('GET /api/moi') >= 3, 'une troisième lecture');
      await new Promise((r) => setTimeout(r, 300));
      assert.equal(await p.page.locator('.barre-portrait').count(), 1, 'la barre pleine reste à l’écran');
      contient(await texte(p.page), ['Ta barre est pleine. Ton portrait, lui, continue.']);
      assert.equal(srv.combien('POST /api/vu'), 2);
      // Hors de l'onglet, puis de retour : la barre est partie.
      await p.page.getByRole('button', { name: 'Le Cercle', exact: true }).click();
      await p.page.getByRole('button', { name: 'Moi', exact: true }).click();
      await attendre(() => srv.combien('GET /api/moi') >= 4, 'Moi rouvert');
      await attendreEcranCharge(p.page, 'moi');
      await p.page.locator('.barre-portrait').waitFor({ state: 'detached' });
      assert.equal(srv.combien('POST /api/vu'), 2);
    } finally {
      await p.fermer();
    }
  });

  test('le pseudo changé se lit au retour des Réglages, même si une lecture de Moi était en route', async () => {
    const tard = retenue();
    let retenir = false;
    const srv = serveur({ moi: async () => { if (retenir) await tard.attendre(); return MOI_DE_THOMAS; } });
    const p = await versMoi({ srv });
    try {
      await p.page.getByRole('button', { name: 'Réglages', exact: true }).click();
      await attendreEcranCharge(p.page, 'reglages');
      // Un état relu pendant les Réglages : Moi part se relire, et tarde (avec l'ancien pseudo).
      retenir = true;
      await p.page.evaluate(`window.dispatchEvent(new Event('online'))`);
      await attendre(() => srv.combien('GET /api/moi') >= 2, 'une lecture en route');
      retenir = false;
      await p.page.getByRole('button', { name: /^Pseudo/ }).click();
      await attendreEcran(p.page, 'reglages_pseudo');
      await p.page.getByLabel('Ton nouveau pseudo').fill('Tom');
      await p.page.getByRole('button', { name: 'Changer' }).click();
      await p.page.getByText('Tom ›').waitFor();
      await p.page.getByRole('button', { name: '← Moi' }).click();
      tard.lacher();
      await p.page.locator('section[data-ecran="moi"] p.p', { hasText: /^Tom$/ }).waitFor();
      assert.deepEqual(p.erreurs, []);
    } finally {
      tard.lacher();
      await p.fermer();
    }
  });

  test('à la première ouverture, la lecture de VoiceOver reprend sur le titre « Moi » une fois Moi arrivé, et le garde', async () => {
    const tard = retenue();
    // Les Réglages, lus d'avance après Moi, arrivent plus tard : un dessin de plus, qui ne doit pas ôter la main au titre
    // (revue de code du 23 décembre 2026, constat 2).
    const srv = serveur({ moi: async () => { await tard.attendre(); return MOI_DE_THOMAS; }, delaiReglages: 200 });
    const p = await ouvrirPage({ pont: { jeton: COMPTE, accord: 'granted' }, api: srv.repondre });
    try {
      await attendreEcran(p.page, 'aujourdhui');
      await p.page.getByRole('button', { name: 'Moi', exact: true }).click();
      await p.page.waitForSelector('section[data-ecran="moi"] [aria-busy="true"]', { state: 'attached' });
      // L'attente porte déjà le titre, et « ⚙ Réglages ».
      assert.equal(await p.page.locator('section[data-ecran="moi"] h1').innerText(), 'Moi');
      await enTete(p.page);
      tard.lacher();
      await attendreEcranCharge(p.page, 'moi');
      await p.page.locator('.portrait').waitFor();
      const surLeTitre = async () => (await p.page.evaluate(`document.activeElement?.closest('section[data-ecran="moi"]') !== null
        && document.activeElement?.tagName === 'H1'`)) as boolean;
      const fin = Date.now() + 3000;
      while (!(await surLeTitre())) {
        if (Date.now() > fin) assert.fail('le titre n’a pas la main');
        await new Promise((r) => setTimeout(r, 20));
      }
      // Les Réglages arrivés, l'écran redessiné : le titre l'a toujours.
      await attendre(() => srv.combien('GET /api/reglages') >= 1, 'les Réglages lus d’avance');
      await new Promise((r) => setTimeout(r, 400));
      assert.ok(await surLeTitre(), 'le titre garde la main après le dessin suivant');
    } finally {
      tard.lacher();
      await p.fermer();
    }
  });
});
