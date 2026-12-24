// « Ce lien ne marche plus » : le défi arrêté d'un invité sans compte (D-115, point 18 ; mots-jeu-entier.md, partie
// 17.2 ; public/ecrans/defi-arrete.js), dans Chromium, avec un répondeur qui suit le contrat du serveur du lot 7 : après
// le départ de l'invitant, l'état d'une session provisoire qui a des réponses d'entrée est `defi_arrete`, un geste du
// défi est refusé `etape_incorrecte`, et le lien touché de nouveau répond `inconnu`.
// - Le test que demande Juridique : un invité au milieu de son défi, son invitant qui quitte le cercle, puis l'écran qu'il
//   voit, avec « Effacer mes réponses » qui marche (`POST /api/tout-effacer`, sous sa session provisoire) ;
// - les deux autres chemins : l'état relu à l'ouverture, et le lien touché de nouveau ;
// - ce que l'écran ne dit jamais : la cause, le pseudo de l'invitant ; pas de « Continuer » ; la ligne de la reprise,
//   cachée tant que son réglage est éteint ;
// - la porte web ; chaque écran passe les vérifications communes, aux deux tailles du jeu et dans les deux palettes.

import assert from 'node:assert/strict';
import { after, describe, test } from 'node:test';
import type { Etat, RevelationEntree, TexteARepondre, Visage } from '../../src/contrat.ts';
import { ADRESSE, attendreEcran, attendreEcranCharge, enveloppe, erreur, fermerLesNavigateurs, ouvrirPage, verifierEcran, type Demande, type Theme } from './harnais.ts';

after(fermerLesNavigateurs);

const PROVISOIRE = 'P'.repeat(43);
const JETON = 'L'.repeat(43);
const THOMAS: Visage = { id: 'm-thomas', pseudo: 'Thomas', rond: 'T' };
const texteDe = (n: number): TexteARepondre => ({
  id: `T0${n}`, titre: `Bancs de l’essai numéro ${n}`,
  lignes: ['Une mesure inventée pour l’essai.', 'Elle ne décrit aucun vrai texte.', 'Ses effets seraient évalués au bout de trois ans.'],
  raisons: [1, 2, 3, 4].map((rang) => ({ rang: rang as 1, texte: `Argument numéro ${rang} du texte ${n}.` })),
});
const revelationDe = (rang: 1 | 2 | 3): RevelationEntree => ({
  rang, pari: { position: 2, verdict: 'juste' }, reponseInvitant: { position: 2, raison: { rang: 1, texte: `Argument numéro 1 du texte ${rang}.` } },
  vote: { titre: 'Texte adopté.', ligne: 'Le 9\u00a0octobre 2026.' }, auteurTexte: 'Proposé par Alice Exemple, députée, Groupe inventé des Aulnes.',
  taRaison: 'Ta raison, «\u00a0Argument numéro 2\u00a0», était l’argument de Bruno Fictif.',
});

const TITRE = 'Ce lien ne marche plus';
// Ni « ce cercle », ni « défi » : les mots d'UX (reglages-qui-tiennent-ux.md, point 4), que Juridique confirme.
const TEXTE = 'Ton entrée s’arrête là. Avec un nouveau lien, tu pourras jouer.';
const EFFACEES = 'Tes réponses sont effacées au bout de 7 jours.';
const REPRISE = 'Si un proche t’envoie une nouvelle invitation avant, elles seront reprises.';
const REPRISE_ALLUMEE = { fichier: 'ecrans/defi-arrete.js', de: 'export const MONTRER_LA_REPRISE = false;', par: 'export const MONTRER_LA_REPRISE = true;' };

/** Le serveur d'un invité de Thomas, au milieu de son défi (un texte répondu). `arrete()` : Thomas quitte le cercle ; le
 *  lien part avec sa place, et le défi avec lui. */
function serveur(o: { arrete?: boolean } = {}) {
  const recus: { route: string; corps: unknown; jeton: string | null }[] = [];
  let session: Etat['session'] = 'provisoire';
  let arrete = o.arrete === true;
  let faits = 1;
  const etat = (): Etat => ({
    session, accordAJour: true, revelationAOuvrir: false, annonces: [], defi: null, voies: { apple: true, google: true, email: false },
    message: { disponible: true }, finDuTest: null,
    parcours: session === 'aucune' ? { etape: 'dehors' } : arrete ? { etape: 'defi_arrete' } : { etape: 'entree', mode: 'invite', invitant: THOMAS, faits: faits as 1 },
  });
  const repondre = (d: Demande) => {
    recus.push({ route: d.route, corps: d.corps, jeton: d.jeton });
    switch (d.route) {
      case 'GET /api/etat': return enveloppe(etat());
      case 'GET /api/entree':
        if (arrete) return erreur('etape_incorrecte', 409);
        return enveloppe({ etat: 'texte', mode: 'invite', invitant: THOMAS, rang: faits + 1, texte: texteDe(faits + 1), reprise: null });
      case 'POST /api/entree/repondre':
        if (session === 'aucune') return erreur('non_connecte', 401);
        if (arrete) return erreur('etape_incorrecte', 409);
        faits += 1;
        return enveloppe(revelationDe(faits as 2));
      // Le lien touché de nouveau : sa ligne est partie avec la place de Thomas.
      case 'POST /api/lien': return enveloppe(arrete ? { etat: 'inconnu' } : { etat: 'entree_en_cours' });
      case 'POST /api/tout-effacer':
        if (session === 'aucune') return erreur('non_connecte', 401);
        session = 'aucune';
        return enveloppe({ efface: true, voie: null, revoque: false });
      default: return erreur('introuvable', 404);
    }
  };
  return { repondre, recus, arreter: () => { arrete = true; }, corpsDe: (route: string) => recus.filter((x) => x.route === route) };
}

const m = (s: string) => s.toLowerCase().replace(/[\u00a0\u202f]/g, ' ').replace(/\s+/g, ' ');
const texte = async (page: import('playwright-core').Page) => m(await page.locator('#application').innerText());
const contient = (tout: string, mots: string[]) => { for (const x of mots) assert.ok(tout.includes(m(x)), `« ${x} » dans « ${tout} »`); };

/** L'écran du défi arrêté, tel qu'il doit être : ses mots, rien de la cause, aucun bouton en bas, un seul lien. */
async function verifierLEcran(page: import('playwright-core').Page) {
  await attendreEcranCharge(page, 'defi_arrete');
  const tout = await texte(page);
  contient(tout, [TITRE, TEXTE, EFFACEES, 'Effacer mes réponses']);
  assert.ok(tout.indexOf(m(TEXTE)) < tout.indexOf(m(EFFACEES)) && tout.indexOf(m(EFFACEES)) < tout.indexOf(m('Effacer mes réponses')), 'dans l’ordre');
  for (const x of ['Thomas', 'quitt', 'Continuer', 'Demandes-en', 'Touche-le', REPRISE]) assert.ok(!tout.includes(m(x)), `« ${x} » absent de « ${tout} »`);
  assert.equal(await page.locator('section.ecran .bas button').count(), 0, 'pas de bouton en bas');
  assert.deepEqual(await page.locator('section.ecran button').allInnerTexts(), ['Effacer mes réponses']);
  assert.deepEqual(await verifierEcran(page), []);
}

/** « Effacer mes réponses », sa confirmation, puis « C'est effacé. » et « Fermer » : l'accueil, le trousseau vide. */
async function effacerEtFermer(o: Awaited<ReturnType<typeof ouvrirPage>>, srv: ReturnType<typeof serveur>, web = false) {
  const page = o.page;
  await page.getByRole('button', { name: 'Effacer mes réponses' }).click();
  await attendreEcranCharge(page, 'defi_arrete_effacer');
  contient(await texte(page), ['Effacer tes réponses ?', 'Tes réponses sont effacées tout de suite.']);
  assert.ok(!(await texte(page)).includes(m('Ce lien ne servira plus')), 'le lien est déjà parti');
  assert.deepEqual(await verifierEcran(page), []);
  // « Annuler » ramène à l'écran ; rien n'est parti.
  await page.getByRole('button', { name: 'Annuler' }).click();
  await attendreEcranCharge(page, 'defi_arrete');
  assert.equal(srv.corpsDe('POST /api/tout-effacer').length, 0);
  await page.getByRole('button', { name: 'Effacer mes réponses' }).click();
  await page.getByRole('button', { name: 'Effacer', exact: true }).click();
  await attendreEcranCharge(page, 'defi_arrete_efface');
  const envois = srv.corpsDe('POST /api/tout-effacer');
  assert.deepEqual(envois.map((x) => x.corps), [{ confirmation: 'tout-effacer', apple: null }]);
  assert.deepEqual(envois.map((x) => x.jeton), [PROVISOIRE], 'sous la session provisoire de l’invité');
  const fin = await texte(page);
  contient(fin, ['C’est effacé.']);
  if (web) assert.ok(!fin.includes(m('iPhone')), `pas de ligne de l'iPhone sur la porte web : « ${fin} »`);
  else contient(fin, ['Tu peux aussi supprimer l’application de ton iPhone.']);
  assert.deepEqual(await verifierEcran(page), []);
  if (!web) assert.equal(await page.evaluate('globalThis.__fauxPont.trousseau()'), null, 'le jeton est parti du trousseau');
  await page.getByRole('button', { name: 'Fermer' }).click();
  await attendreEcran(page, 'accueil');
}

describe('le défi arrêté : le test de Juridique', () => {
  for (const theme of ['clair', 'sombre'] as Theme[]) {
    for (const taille of ['iphoneSE', 'iphone15'] as const) {
      test(`un invité au milieu de son défi ; son invitant quitte le cercle ; ${taille}, ${theme}`, async () => {
        const srv = serveur();
        const ecran = taille === 'iphoneSE' ? { width: 375, height: 667 } : undefined;
        const o = await ouvrirPage({ taille, ecran, theme, pont: { jeton: PROVISOIRE, accord: 'granted' }, api: srv.repondre });
        try {
          const page = o.page;
          // Le texte 2 du défi de Thomas.
          await attendreEcranCharge(page, 'entree_texte');
          contient(await texte(page), ['Défi de Thomas · Texte 2 sur 3']);
          // Le chemin du défi du lot A : « Donner mon avis », puis l'avis (intégration 3).
          await page.getByRole('button', { name: 'Donner mon avis' }).click();
          await attendreEcranCharge(page, 'entree_avis');
          await page.getByRole('button', { name: 'Favorable', exact: true }).click();
          await page.getByRole('button', { name: 'Suivant' }).click();
          await attendreEcranCharge(page, 'entree_raison');
          await page.getByRole('button', { name: '« Argument numéro 2 du texte 2. »' }).click();
          await page.getByRole('button', { name: 'Valider' }).click();
          await attendreEcranCharge(page, 'entree_pari');
          await page.getByRole('button', { name: 'Défavorable', exact: true }).click();
          // Thomas quitte le cercle à ce moment-là : sa réponse et son pari sont refusés.
          srv.arreter();
          await page.getByRole('button', { name: 'Voir sa réponse' }).click();
          await verifierLEcran(page);
          assert.equal(srv.corpsDe('POST /api/entree/repondre').length, 1);
          await effacerEtFermer(o, srv);
          assert.deepEqual(o.erreurs, []);
        } finally {
          await o.fermer();
        }
      });
    }
  }
});

describe('le défi arrêté : les autres chemins', () => {
  test('l’état relu, à l’ouverture de l’application', async () => {
    const srv = serveur({ arrete: true });
    const o = await ouvrirPage({ taille: 'iphoneSE', ecran: { width: 375, height: 667 }, pont: { jeton: PROVISOIRE, accord: 'granted' }, api: srv.repondre });
    try {
      await verifierLEcran(o.page);
      assert.equal(srv.corpsDe('GET /api/entree').length, 0, 'aucun texte du défi n’est demandé');
    } finally {
      await o.fermer();
    }
  });

  test('le lien touché de nouveau (`inconnu`) : le même écran, et le lien est oublié après « Fermer »', async () => {
    const srv = serveur({ arrete: true });
    const o = await ouvrirPage({
      taille: 'iphoneSE', ecran: { width: 375, height: 667 }, api: srv.repondre,
      pont: { jeton: PROVISOIRE, accord: 'granted', adresseAuLancement: `${ADRESSE}/invitation#lien=${JETON}` },
    });
    try {
      await verifierLEcran(o.page);
      assert.deepEqual(srv.corpsDe('POST /api/lien').map((x) => x.corps), [{ jeton: JETON }]);
      assert.ok(!(await texte(o.page)).includes(m('Ce lien ne marche pas')), 'pas l’écran du lien illisible');
      await effacerEtFermer(o, srv);
      assert.equal(srv.corpsDe('POST /api/lien').length, 1, 'le lien ne repart pas');
    } finally {
      await o.fermer();
    }
  });

  test('la ligne de la reprise, son réglage allumé : après « au bout de 7 jours », avant le lien', async () => {
    const srv = serveur({ arrete: true });
    const o = await ouvrirPage({ taille: 'iphoneSE', ecran: { width: 375, height: 667 }, remplacer: [REPRISE_ALLUMEE], pont: { jeton: PROVISOIRE, accord: 'granted' }, api: srv.repondre });
    try {
      await attendreEcranCharge(o.page, 'defi_arrete');
      const tout = await texte(o.page);
      const ordre = [TEXTE, EFFACEES, REPRISE, 'Effacer mes réponses'].map((x) => tout.indexOf(m(x)));
      assert.ok(ordre.every((x, i) => x >= 0 && (i === 0 || x > (ordre[i - 1] ?? 0))), `ordre ${ordre.join(', ')} dans « ${tout} »`);
      assert.deepEqual(await verifierEcran(o.page), []);
    } finally {
      await o.fermer();
    }
  });

  test('la porte web : le même écran, et l’effacement', async () => {
    const srv = serveur({ arrete: true });
    const o = await ouvrirPage({ porte: 'web', taille: 'android360', api: srv.repondre, web: { jeton: PROVISOIRE } });
    try {
      await verifierLEcran(o.page);
      await effacerEtFermer(o, srv, true);
    } finally {
      await o.fermer();
    }
  });
});
