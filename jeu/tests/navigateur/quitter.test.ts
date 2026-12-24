// « Quitter un cercle » (mots-jeu-entier.md, partie 6.2 ; D-115, point 16 ; public/ecrans/reglages.js), dans Chromium,
// avec un répondeur qui suit le contrat du serveur du lot 7 (`POST /api/cercle/quitter`, `{ quitte: true }` ; plus aucun
// cercle : `nommer_cercle`, `premierCercle` faux) :
// - un seul cercle : la confirmation tout de suite ; plusieurs : la feuille « Quel cercle quitter ? » d'abord ;
// - ce que dit la confirmation : les tempéraments du cercle, seulement s'il les tient (L'Original, Le Pont, au singulier
//   ou au pluriel) ; la ligne des invitations, toujours ; `garde` ou `gardeSeul` ; les variantes des points A et C de
//   D-115, allumées avec la mise en ligne de « Quitter » (D-121 points 2 et 3) : seule dans le cercle, `texteVide` et
//   `gardeVide` ou `gardeSeulVide` ; au départ du dernier cercle, une seule ligne des tempéraments, à la place de celle
//   du cercle ; et, leurs réglages éteints pour un essai, les lignes d'avant ;
// - « Quitter » n'est pas touchable avant que l'écran dise tout, ni si la lecture du cercle échoue ;
// - après le départ : les Réglages avec « Tu as quitté le cercle. », ou 5.1 avec la phrase d'après Quitter ; un refus
//   ramène aux Réglages, avec le message, et l'état relu ;
// - le pire cas (nom de 42 signes larges, dernier cercle, quatre tempéraments) tient sur l'iPhone SE, barre d'état
//   comprise, avec la marge du garde-fou de D-112 : tel qu'il part (points A et C allumés), seule ou non, et points A et
//   C éteints ; les autres mesures sont dans le rapport du lot.

import assert from 'node:assert/strict';
import { after, describe, test } from 'node:test';
import type { Cercle, CercleCourt, Distinction, Etat, Reglages } from '../../src/contrat.ts';
import { attendreEcran, attendreEcranCharge, enveloppe, erreur, fermerLesNavigateurs, ouvrirPage, verifierEcran, type Demande, type Taille, type Theme } from './harnais.ts';

after(fermerLesNavigateurs);

const COMPTE = 'C'.repeat(43);
const FAMILLE: CercleCourt = { id: 'c-famille', nom: 'Famille' };
const AMIS: CercleCourt = { id: 'c-amis', nom: 'Amis' };

/** Les deux réglages des points A et C (public/ecrans/reglages.js) : allumés depuis la mise en ligne de « Quitter »
 *  (D-121 points 2 et 3), éteints pour un essai, comme avant. */
const ETEINT_A = { fichier: 'ecrans/reglages.js', de: 'export const QUITTER_POINT_A = true;', par: 'export const QUITTER_POINT_A = false;' };
const ETEINT_C = { fichier: 'ecrans/reglages.js', de: 'export const QUITTER_POINT_C = true;', par: 'export const QUITTER_POINT_C = false;' };

function cercleVu(c: CercleCourt, siennes: readonly Distinction[], autres: readonly string[] = ['Hugo', 'Paul']): Cercle {
  return {
    cercle: c, surpriseSemaine: null, barres: [], lance: true, complet: true, bandeau: null, titresPasses: false,
    membres: [
      { visage: { id: `${c.id}-marie`, pseudo: 'Marie', rond: 'M' }, moi: true, distinctions: siennes },
      ...autres.map((nom) => ({ visage: { id: `${c.id}-${nom.toLowerCase()}`, pseudo: nom, rond: nom.charAt(0) }, moi: false, distinctions: [] as Distinction[] })),
    ],
  };
}

type Options = {
  cercles?: CercleCourt[];
  /** Les distinctions de Marie, par cercle. */
  siennes?: Record<string, readonly Distinction[]>;
  /** Un refus de `POST /api/cercle/quitter`, ou de `POST /api/cercle/voir`. */
  refusQuitter?: string;
  voirMuet?: boolean;
  /** Marie seule dans le cercle vu ; sinon les autres membres (Hugo et Paul, par défaut). */
  seule?: boolean;
  membres?: string[];
};

function serveur(o: Options = {}) {
  const recus: { route: string; corps: unknown }[] = [];
  let cercles = o.cercles ?? [FAMILLE, AMIS];
  const etat = (): Etat => ({
    session: 'compte', accordAJour: true, revelationAOuvrir: false, annonces: [], defi: null, voies: { apple: true, google: true, email: false },
    message: { disponible: true }, finDuTest: null,
    parcours: cercles.length === 0 ? { etape: 'nommer_cercle', premierCercle: false } : { etape: 'jeu' },
  });
  const reglages = (): Reglages => ({ pseudo: 'Marie', voie: 'apple', cercles, message: { actif: true }, mesures: { compter: true }, finDuTest: null });
  const repondre = (d: Demande) => {
    recus.push({ route: d.route, corps: d.corps });
    switch (d.route) {
      case 'GET /api/etat': return enveloppe(etat());
      case 'GET /api/reglages': return enveloppe(reglages());
      case 'GET /api/cercles': return enveloppe({ cercles, peutCreer: cercles.length < 3 });
      case 'POST /api/cercle/voir': {
        if (o.voirMuet) return erreur('indisponible', 503);
        const c = cercles.find((x) => x.id === (d.corps as { cercle: string }).cercle);
        return c === undefined ? erreur('introuvable', 404) : enveloppe(cercleVu(c, o.siennes?.[c.id] ?? [], o.seule ? [] : o.membres));
      }
      case 'POST /api/cercle/quitter': {
        const corps = d.corps as { cercle: string; confirmation: string };
        if (o.refusQuitter) return erreur(o.refusQuitter, o.refusQuitter === 'introuvable' ? 404 : 400);
        if (corps.confirmation !== 'quitter') return erreur('requete_invalide', 400);
        if (!cercles.some((x) => x.id === corps.cercle)) return erreur('introuvable', 404);
        cercles = cercles.filter((x) => x.id !== corps.cercle);
        return enveloppe({ quitte: true });
      }
      default: return erreur('introuvable', 404);
    }
  };
  return {
    repondre, recus, corpsDe: (route: string) => recus.filter((x) => x.route === route).map((x) => x.corps),
    /** Les cercles de Marie changent ailleurs (un autre appareil), les Réglages déjà chargés ici. */
    changer: (c: CercleCourt[]) => { cercles = c; },
  };
}

const m = (s: string) => s.toLowerCase().replace(/[\u00a0\u202f]/g, ' ').replace(/\s+/g, ' ');
const texte = async (page: import('playwright-core').Page) => m(await page.locator('#application').innerText());
const contient = (tout: string, mots: string[]) => { for (const x of mots) assert.ok(tout.includes(m(x)), `« ${x} » dans « ${tout} »`); };
const absent = (tout: string, mots: string[]) => { for (const x of mots) assert.ok(!tout.includes(m(x)), `« ${x} » absent de « ${tout} »`); };

const TEXTE = 'Tes réponses quittent ce cercle tout de suite. Ton visage en disparaît, sans message. Tes titres passés y restent, sous « un ancien membre », mais tu ne les verras plus dans Moi. Un Pas de Côté, lui, est effacé.';
const INVITATIONS = 'Tes invitations pour ce cercle ne marchent plus.';
const GARDE = 'Ton compte, ton portrait et tes autres cercles restent. Pour revenir, il faudra une nouvelle invitation.';
const GARDE_SEUL = 'Ton compte et ton portrait restent. Pour revenir, il faudra une nouvelle invitation.';
/** La ligne du point A d'avant, retirée (UX, reglages-qui-tiennent-ux.md, point 3) : elle ne s'affiche plus nulle part. */
const DERNIER = 'Si personne d’autre n’est dans ce cercle, il est effacé, avec ses titres.';
const TEXTE_VIDE = 'Personne d’autre n’est dans ce cercle : il est effacé, avec ses titres. Tes réponses restent dans ton compte.';
const GARDE_VIDE = 'Ton compte, ton portrait et tes autres cercles restent.';
const GARDE_SEUL_VIDE = 'Ton compte et ton portrait restent.';

async function versLesReglages(srv: ReturnType<typeof serveur>, o: { taille?: Taille; ecran?: { width: number; height: number }; theme?: Theme; remplacer?: typeof ETEINT_A[] } = {}) {
  const p = await ouvrirPage({ taille: o.taille, ecran: o.ecran, theme: o.theme, remplacer: o.remplacer, pont: { jeton: COMPTE, accord: 'granted' }, api: srv.repondre });
  await attendreEcran(p.page, 'aujourdhui');
  await p.page.getByRole('button', { name: 'Moi' }).click();
  await attendreEcran(p.page, 'moi');
  await p.page.getByRole('button', { name: /^Réglages/ }).click();
  await attendreEcranCharge(p.page, 'reglages');
  return p;
}

/** La garde après une feuille qui monte du bas : 0,3 s pendant lesquelles l'écran ignore les touchers, l'écran suivant
 *  compris (app.js, `GARDE_FEUILLE_MS` ; lot A). Un test qui touche juste après en attend la fin, comme ceux du lot A
 *  (650 ms ; intégration 3). */
const apresLaFeuille = (page: import('playwright-core').Page) => page.waitForTimeout(650);

/** « Quitter » de la rangée, puis, avec plusieurs cercles, le cercle choisi dans la feuille, et la fin de sa garde. */
async function versLaConfirmation(p: Awaited<ReturnType<typeof versLesReglages>>, nom?: string) {
  await p.page.getByRole('button', { name: 'Quitter un cercle' }).click();
  if (nom !== undefined) {
    const f = p.page.getByRole('dialog', { name: 'Quel cercle quitter ?' });
    await f.waitFor();
    await f.getByRole('button', { name: nom, exact: true }).click();
  }
  await attendreEcranCharge(p.page, 'quitter');
  if (nom !== undefined) await apresLaFeuille(p.page);
}

describe('« Quitter un cercle » : la confirmation', () => {
  test('plusieurs cercles : la feuille « Quel cercle quitter ? », puis la confirmation du cercle choisi', async () => {
    const srv = serveur({ siennes: { 'c-amis': ['devin', 'pont', 'mesure'] } });
    const p = await versLesReglages(srv);
    try {
      await p.page.getByRole('button', { name: 'Quitter un cercle' }).click();
      const f = p.page.getByRole('dialog', { name: 'Quel cercle quitter ?' });
      await f.waitFor();
      assert.deepEqual(await f.getByRole('button').allInnerTexts().then((x) => x.filter((y) => y !== '')), ['Famille', 'Amis']);
      assert.deepEqual(await verifierEcran(p.page), []);
      await f.getByRole('button', { name: 'Amis', exact: true }).click();
      await attendreEcranCharge(p.page, 'quitter');
      await apresLaFeuille(p.page);
      assert.deepEqual(srv.corpsDe('POST /api/cercle/voir').at(-1), { cercle: 'c-amis' });
      assert.equal(m(await p.page.locator('section.ecran h1').innerText()), m('Quitter Amis ?'));
      const tout = await texte(p.page);
      // Dans l'ordre : le texte, Le Pont, les invitations, `garde` ; Le Mesuré ne part pas (il reste un cercle), et le
      // titre de la semaine n'est pas un tempérament.
      const ordre = [TEXTE, 'Le Pont part avec ce cercle.', INVITATIONS, GARDE].map((x) => tout.indexOf(m(x)));
      assert.ok(ordre.every((x, i) => x >= 0 && (i === 0 || x > (ordre[i - 1] ?? 0))), `ordre ${ordre.join(', ')} dans « ${tout} »`);
      absent(tout, ['Le Mesuré', 'Le Devin', 'dernier cercle', DERNIER, GARDE_SEUL]);
      assert.deepEqual(await p.page.locator('section.ecran .bas button').allInnerTexts(), ['Quitter', 'Annuler']);
      assert.deepEqual(await verifierEcran(p.page), []);
      // « Annuler » ramène aux Réglages, sans rien quitter.
      await p.page.getByRole('button', { name: 'Annuler' }).click();
      await attendreEcranCharge(p.page, 'reglages');
      assert.equal(srv.corpsDe('POST /api/cercle/quitter').length, 0);
    } finally {
      await p.fermer();
    }
  });

  test('un seul cercle, les points A et C éteints : la confirmation tout de suite, `gardeSeul`, L’Original et Le Pont au pluriel', async () => {
    const srv = serveur({ cercles: [FAMILLE], siennes: { 'c-famille': ['original', 'pont', 'mesure', 'tranche'] } });
    const p = await versLesReglages(srv, { remplacer: [ETEINT_A, ETEINT_C] });
    try {
      await versLaConfirmation(p);
      const tout = await texte(p.page);
      contient(tout, ['Quitter Famille ?', TEXTE, 'L’Original et Le Pont partent avec ce cercle.', INVITATIONS, GARDE_SEUL]);
      // Les points A et C éteints, comme avant la mise en ligne de « Quitter » : leurs lignes ne sont pas là.
      absent(tout, ['Le Mesuré', 'Le Tranché', 'dernier cercle', DERNIER, GARDE, TEXTE_VIDE]);
    } finally {
      await p.fermer();
    }
  });

  test('sans tempérament : pas de ligne de tempérament ; la ligne des invitations reste', async () => {
    const srv = serveur({ siennes: { 'c-famille': ['fidele', 'sans_faute'] } });
    const p = await versLesReglages(srv);
    try {
      await versLaConfirmation(p, 'Famille');
      const tout = await texte(p.page);
      contient(tout, [TEXTE, INVITATIONS, GARDE]);
      absent(tout, ['part avec ce cercle', 'partent avec ce cercle']);
    } finally {
      await p.fermer();
    }
  });

  test('le point C, allumé : au départ du dernier cercle, s’il tient Le Mesuré ou Le Tranché, une seule ligne, à la place de celle du cercle', async () => {
    // Quatre tempéraments : la ligne d'UX, mot pour mot.
    const srv = serveur({ cercles: [FAMILLE], siennes: { 'c-famille': ['original', 'pont', 'mesure', 'tranche'] } });
    const p = await versLesReglages(srv);
    try {
      await versLaConfirmation(p);
      const tout = await texte(p.page);
      const ordre = [TEXTE, 'L’Original, Le Pont, Le Mesuré et Le Tranché partent avec ton dernier cercle.', INVITATIONS, GARDE_SEUL]
        .map((x) => tout.indexOf(m(x)));
      assert.ok(ordre.every((x, i) => x >= 0 && (i === 0 || x > (ordre[i - 1] ?? 0))), `ordre ${ordre.join(', ')} dans « ${tout} »`);
      absent(tout, ['part avec ce cercle', 'partent avec ce cercle', DERNIER]);
    } finally {
      await p.fermer();
    }
    // Un seul, au singulier ; Le Mesuré sans L'Original ni Le Pont.
    for (const [siennes, ligne] of [[['mesure'], 'Le Mesuré part avec ton dernier cercle.'], [['pont', 'tranche'], 'Le Pont et Le Tranché partent avec ton dernier cercle.']] as const) {
      const p2 = await versLesReglages(serveur({ cercles: [FAMILLE], siennes: { 'c-famille': siennes } }));
      try {
        await versLaConfirmation(p2);
        const tout = await texte(p2.page);
        contient(tout, [ligne]);
        absent(tout, ['avec ce cercle.']);
      } finally {
        await p2.fermer();
      }
    }
    // Ni Le Mesuré ni Le Tranché : la ligne du cercle, comme sans le point C.
    const p3 = await versLesReglages(serveur({ cercles: [FAMILLE], siennes: { 'c-famille': ['original', 'pont'] } }));
    try {
      await versLaConfirmation(p3);
      const tout = await texte(p3.page);
      contient(tout, ['L’Original et Le Pont partent avec ce cercle.']);
      absent(tout, ['dernier cercle']);
    } finally {
      await p3.fermer();
    }
    // Un autre cercle reste : jamais la ligne du dernier cercle.
    const p4 = await versLesReglages(serveur({ siennes: { 'c-famille': ['original', 'mesure', 'tranche'] } }));
    try {
      await versLaConfirmation(p4, 'Famille');
      const tout = await texte(p4.page);
      contient(tout, ['L’Original part avec ce cercle.', GARDE]);
      absent(tout, ['dernier cercle', 'Le Mesuré', 'Le Tranché']);
    } finally {
      await p4.fermer();
    }
  });

  test('le point A, allumé : seul dans le cercle, `texteVide`, puis `gardeSeulVide` ou `gardeVide` ; avec un autre membre, même en pause, les lignes de toujours', async () => {
    // Seul, dernier cercle.
    const p = await versLesReglages(serveur({ cercles: [FAMILLE], seule: true, siennes: { 'c-famille': ['original'] } }));
    try {
      await versLaConfirmation(p);
      const tout = await texte(p.page);
      const ordre = [TEXTE_VIDE, 'L’Original part avec ce cercle.', INVITATIONS, GARDE_SEUL_VIDE].map((x) => tout.indexOf(m(x)));
      assert.ok(ordre.every((x, i) => x >= 0 && (i === 0 || x > (ordre[i - 1] ?? 0))), `ordre ${ordre.join(', ')} dans « ${tout} »`);
      // « Avec tes réponses » serait faux : elles restent dans le compte (Juridique, bloquant).
      absent(tout, [TEXTE, 'Pour revenir', 'avec tes réponses', DERNIER]);
      assert.deepEqual(await verifierEcran(p.page), []);
    } finally {
      await p.fermer();
    }
    // Seul, un autre cercle reste.
    const p2 = await versLesReglages(serveur({ seule: true }));
    try {
      await versLaConfirmation(p2, 'Famille');
      const tout = await texte(p2.page);
      contient(tout, [TEXTE_VIDE, INVITATIONS, GARDE_VIDE]);
      absent(tout, [TEXTE, 'Pour revenir', GARDE_SEUL_VIDE]);
    } finally {
      await p2.fermer();
    }
    // Un autre membre dans la liste : pas seul. La liste de `POST /api/cercle/voir` ne dit jamais la pause ; un membre en
    // pause y est, comme les autres (le serveur, routes/cercles.ts, `membresDuCercle` ; tests/socle/pause.test.ts).
    const p3 = await versLesReglages(serveur({ cercles: [FAMILLE], membres: ['Hugo'] }));
    try {
      await versLaConfirmation(p3);
      const tout = await texte(p3.page);
      // `gardeSeul` entier, avec « Pour revenir… » (`gardeSeulVide` en est le début).
      contient(tout, [TEXTE, INVITATIONS, GARDE_SEUL]);
      absent(tout, [TEXTE_VIDE]);
    } finally {
      await p3.fermer();
    }
  });

  // Revue de la phase 5, remarque 13 : « dernier cercle » se dit des cercles relus avec la confirmation, pas des
  // Réglages chargés avant.
  test('un cercle créé ailleurs, les Réglages déjà chargés : plus le dernier ; un cercle quitté ailleurs : le dernier', async () => {
    const srv = serveur({ cercles: [FAMILLE] });
    const p = await versLesReglages(srv);
    try {
      srv.changer([FAMILLE, AMIS]);
      await versLaConfirmation(p);
      const tout = await texte(p.page);
      contient(tout, ['Quitter Famille ?', GARDE]);
      absent(tout, [GARDE_SEUL]);
      // Le départ : Amis reste, les Réglages, pas 5.1.
      await p.page.getByRole('button', { name: 'Quitter', exact: true }).click();
      await attendreEcranCharge(p.page, 'reglages');
      contient(await texte(p.page), ['Amis', 'Tu as quitté le cercle.']);
    } finally {
      await p.fermer();
    }
    const srv2 = serveur();
    const p2 = await versLesReglages(srv2);
    try {
      srv2.changer([FAMILLE]);
      await versLaConfirmation(p2, 'Famille');
      const tout = await texte(p2.page);
      contient(tout, [GARDE_SEUL]);
      absent(tout, [GARDE]);
      await p2.page.getByRole('button', { name: 'Quitter', exact: true }).click();
      await attendreEcranCharge(p2.page, 'nommer_cercle');
    } finally {
      await p2.fermer();
    }
  });

  test('la lecture des cercles échoue : le message, et « Quitter » reste inactif', async () => {
    const srv = serveur({ cercles: [FAMILLE] });
    const brut = srv.repondre;
    const p = await versLesReglages({ ...srv, repondre: (d: Demande) => d.route === 'GET /api/cercles' ? erreur('indisponible', 503) : brut(d) });
    try {
      await p.page.getByRole('button', { name: 'Quitter un cercle' }).click();
      await attendreEcran(p.page, 'quitter');
      await p.page.locator('section.ecran .avis-ligne:not(:empty)').waitFor();
      assert.equal(await p.page.getByRole('button', { name: 'Quitter', exact: true }).getAttribute('aria-disabled'), 'true');
      absent(await texte(p.page), [TEXTE]);
    } finally {
      await p.fermer();
    }
  });

  test('la lecture du cercle échoue : le message, et « Quitter » reste inactif', async () => {
    const srv = serveur({ cercles: [FAMILLE], voirMuet: true });
    const p = await versLesReglages(srv);
    try {
      await p.page.getByRole('button', { name: 'Quitter un cercle' }).click();
      await attendreEcran(p.page, 'quitter');
      await p.page.locator('section.ecran .avis-ligne:not(:empty)').waitFor();
      assert.equal(await p.page.getByRole('button', { name: 'Quitter', exact: true }).getAttribute('aria-disabled'), 'true');
      absent(await texte(p.page), [TEXTE]);
      await p.page.getByRole('button', { name: 'Quitter', exact: true }).click({ force: true });
      assert.equal(srv.corpsDe('POST /api/cercle/quitter').length, 0);
    } finally {
      await p.fermer();
    }
  });
});

describe('« Quitter un cercle » : après le geste', () => {
  test('il reste un cercle : les Réglages, « Tu as quitté le cercle. », la liste relue', async () => {
    const srv = serveur({ siennes: { 'c-famille': ['pont'] } });
    const p = await versLesReglages(srv);
    try {
      await versLaConfirmation(p, 'Famille');
      await p.page.getByRole('button', { name: 'Quitter', exact: true }).click();
      await attendreEcranCharge(p.page, 'reglages');
      assert.deepEqual(srv.corpsDe('POST /api/cercle/quitter'), [{ cercle: 'c-famille', confirmation: 'quitter' }]);
      await p.page.locator('section.ecran .avis-ligne', { hasText: 'Tu as quitté le cercle.' }).waitFor();
      const tout = await texte(p.page);
      assert.ok(!tout.includes(m('Famille ·')) && !tout.includes(m('· Famille')), `Famille n'est plus dans la rangée : « ${tout} »`);
      contient(tout, ['Amis']);
      assert.deepEqual(await verifierEcran(p.page), []);
    } finally {
      await p.fermer();
    }
  });

  test('le dernier cercle : 5.1, avec la phrase d’après Quitter', async () => {
    const srv = serveur({ cercles: [FAMILLE] });
    const p = await versLesReglages(srv);
    try {
      await versLaConfirmation(p);
      await p.page.getByRole('button', { name: 'Quitter', exact: true }).click();
      await attendreEcranCharge(p.page, 'nommer_cercle');
      contient(await texte(p.page), ['Nomme ton cercle', 'Tu n’es plus dans aucun cercle. Crée-en un pour rejouer, puis invite tes proches.']);
      assert.equal(await p.page.locator('nav.onglets, .onglets').count(), 0, 'sans onglets');
      assert.deepEqual(await verifierEcran(p.page), []);
    } finally {
      await p.fermer();
    }
  });

  test('un refus (le cercle est déjà parti) : les Réglages, le message, et l’état relu', async () => {
    const srv = serveur({ refusQuitter: 'introuvable' });
    const p = await versLesReglages(srv);
    try {
      await versLaConfirmation(p, 'Amis');
      const avant = srv.recus.filter((x) => x.route === 'GET /api/etat').length;
      await p.page.getByRole('button', { name: 'Quitter', exact: true }).click();
      await attendreEcranCharge(p.page, 'reglages');
      await p.page.locator('section.ecran .avis-ligne:not(:empty)').waitFor();
      assert.ok(srv.recus.filter((x) => x.route === 'GET /api/etat').length > avant, 'l’état est relu');
    } finally {
      await p.fermer();
    }
  });
});

describe('« Quitter un cercle » : le pire cas tient sur l’iPhone SE et à 360 × 640 (D-112), tel qu’il part (points A et C allumés) et points A et C éteints', () => {
  // Nom de 42 signes larges (titre sur quatre lignes), dernier cercle, les quatre tempéraments. La règle du garde-fou de
  // D-112 : le contenu tient dans la hauteur visible, moins 24 px de marge, à 1 px près ; la barre d'état de l'iPhone SE
  // compte (20 px en haut). Trois formes : telle qu'elle part, A et C allumés (D-121 points 2 et 3), d'autres membres
  // restent (le cas serré d'UX, reglages-qui-tiennent-ux.md, point 3) ; telle qu'elle part, Marie seule ; A et C éteints,
  // comme avant. Aussi à 360 × 640, le petit
  // Android, depuis que le haut des écrans seuls y est de 6 % (UX, reglages-derniers-pixels-ux.md, point 4 ; Direction
  // artistique, reglages-rangees-ecrans-seuls-da.md, question 2) : le dessin de l'application, sans zone sûre (la porte
  // web refuse les remplacements, ceux qui éteignent A et C compris ; « Quitter » n'y a pas de mots à lui). Mesuré : 2 px de reste,
  // A et C allumés, d'autres membres ; 26 avec le resserrement du lot A.
  const nom = 'MWMWMWMWMW MWMWMWMWMW MWMWMWMWMW MWMWMWMWM';
  const cas: { nom: string; remplacer: typeof ETEINT_A[]; seule: boolean; lignes: string[] }[] = [
    { nom: 'tel qu’il part (A et C allumés), d’autres membres restent', remplacer: [], seule: false,
      lignes: [TEXTE, 'L’Original, Le Pont, Le Mesuré et Le Tranché partent avec ton dernier cercle.', INVITATIONS, GARDE_SEUL] },
    { nom: 'tel qu’il part (A et C allumés), seule', remplacer: [], seule: true,
      lignes: [TEXTE_VIDE, 'L’Original, Le Pont, Le Mesuré et Le Tranché partent avec ton dernier cercle.', INVITATIONS, GARDE_SEUL_VIDE] },
    { nom: 'A et C éteints', remplacer: [ETEINT_A, ETEINT_C], seule: false, lignes: ['L’Original et Le Pont partent avec ce cercle.', INVITATIONS, GARDE_SEUL] },
  ];
  const tailles = [{ nom: 'iPhone SE', ecran: { width: 375, height: 667 }, zoneHaut: 20 }, { nom: '360 × 640', ecran: { width: 360, height: 640 }, zoneHaut: 0 }];
  for (const taille of tailles) for (const c of cas) for (const theme of ['clair', 'sombre'] as Theme[]) {
    test(`nom de 42 signes larges, dernier cercle, ${c.nom}, ${taille.nom}, ${theme}`, async () => {
      assert.equal([...nom].length, 42);
      const srv = serveur({ cercles: [{ id: 'c-long', nom }], siennes: { 'c-long': ['original', 'pont', 'mesure', 'tranche'] }, seule: c.seule });
      // L'iPhone SE de D-112 : 375 × 667 (la taille `iphoneSE` du harnais est l'ancien, 320 × 568).
      const p = await versLesReglages(srv, { taille: 'iphoneSE', ecran: taille.ecran, theme, remplacer: c.remplacer });
      try {
        if (taille.zoneHaut > 0) {
          const cdp = await p.contexte.newCDPSession(p.page);
          await cdp.send('Emulation.setSafeAreaInsetsOverride' as never, { insets: { top: taille.zoneHaut, bottom: 0 } } as never);
        }
        await versLaConfirmation(p);
        contient(await texte(p.page), c.lignes);
        assert.deepEqual(await verifierEcran(p.page), []);
        // Une expression écrite pour la page (les tests ne portent pas les types du navigateur).
        const { contenu, visible } = await p.page.evaluate(`(() => {
          const c = document.querySelector('section.ecran > .corps');
          const visible = c.clientHeight;
          c.style.flex = 'none';
          const contenu = c.getBoundingClientRect().height;
          c.style.flex = '';
          return { contenu, visible };
        })()`) as { contenu: number; visible: number };
        assert.ok(contenu <= visible - 24 + 1, `${Math.round(contenu)} px de contenu pour ${visible} px visibles`);
      } finally {
        await p.fermer();
      }
    });
  }
});
