// « Ce lien ne marche plus » : le défi arrêté d'un invité sans compte (D-115, point 18 ; mots-jeu-entier.md, partie
// 17.2 ; public/ecrans/defi-arrete.js), dans Chromium, avec un répondeur qui suit le contrat du serveur du lot 7 : après
// le départ de l'invitant, l'état d'une session provisoire qui a des réponses d'entrée est `defi_arrete`, un geste du
// défi est refusé `etape_incorrecte`, et le lien touché de nouveau répond `inconnu`.
// - Le test que demande Juridique : un invité au milieu de son défi, son invitant qui quitte le cercle, puis l'écran qu'il
//   voit, avec « Effacer mes réponses » qui marche (`POST /api/tout-effacer`, sous sa session provisoire) ;
// - les deux autres chemins : l'état relu à l'ouverture, et le lien touché de nouveau ;
// - ce que l'écran ne dit jamais : la cause, le pseudo de l'invitant ; pas de « Continuer » ; la ligne de la reprise,
//   cachée tant que son réglage est éteint ;
// - la porte web ; chaque écran passe les vérifications communes, aux deux tailles du jeu et dans les deux palettes ;
// - « Effacer » quand la session est perdue : « Rien n'a été effacé. » et la phrase des 7 jours, ou, après un envoi
//   resté sans réponse, « C'est effacé, ou ça le sera. », comme les autres chemins de « Effacer mes réponses » ; gardé
//   au retour au premier plan, « Fermer » mène à l'accueil ; mesuré en 360 × 640 et en 320 × 568, avec sa contre-épreuve
//   (relevé de Front-end, annonce-integration3-frontend.md, partie 3).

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
  vote: { titre: 'Texte adopté.', ligne: 'Le 9\u00a0octobre 2026, à l’Assemblée nationale.' }, auteurTexte: 'Proposé par Alice Exemple, députée, Groupe inventé des Aulnes.',
  taRaison: 'Ta raison, «\u00a0Argument numéro 2\u00a0», était l’argument de Bruno Fictif.',
});

const TITRE = 'Ce lien ne marche plus';
// Ni « ce cercle », ni « défi » : les mots d'UX (reglages-qui-tiennent-ux.md, point 4), que Juridique confirme.
const TEXTE = 'Ton entrée s’arrête là. Avec un nouveau lien, tu pourras jouer.';
const EFFACEES = 'Tes réponses sont effacées au bout de 7 jours.';
const REPRISE = 'Si un proche t’envoie une nouvelle invitation avant, elles seront reprises.';
const REPRISE_ALLUMEE = { fichier: 'ecrans/defi-arrete.js', de: 'export const MONTRER_LA_REPRISE = false;', par: 'export const MONTRER_LA_REPRISE = true;' };

/** Le serveur d'un invité de Thomas, au milieu de son défi (un texte répondu). `arrete()` : Thomas quitte le cercle ; le
 *  lien part avec sa place, et le défi avec lui. `perdreLaSession()` : la session provisoire prend fin (ses 7 jours) ;
 *  comme le vrai serveur (routes/reglages.ts), `POST /api/tout-effacer` répond alors `non_connecte`, avant tout
 *  effacement. `perdreLaReponse` : le premier effacement se fait, la session part avec le joueur, mais sa réponse se perd
 *  (une réponse illisible, comme le réseau coupé au retour). */
function serveur(o: { arrete?: boolean; perdreLaReponse?: boolean } = {}) {
  const recus: { route: string; corps: unknown; jeton: string | null }[] = [];
  let session: Etat['session'] = 'provisoire';
  let arrete = o.arrete === true;
  let faits = 1;
  let effaces = 0;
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
      case 'POST /api/lien': return enveloppe(arrete || (d.corps as { jeton?: string } | null)?.jeton !== JETON ? { etat: 'inconnu' } : { etat: 'entree_en_cours' });
      case 'POST /api/tout-effacer':
        if (session === 'aucune') return erreur('non_connecte', 401);
        session = 'aucune';
        effaces += 1;
        // Une réponse illisible, que client.js traite comme rien de revenu (rien-efface.test.ts, `perdre`).
        if (o.perdreLaReponse && effaces === 1) return { statut: 502, corps: 'réponse perdue' };
        return enveloppe({ efface: true, voie: null, revoque: false });
      default: return erreur('introuvable', 404);
    }
  };
  return {
    repondre, recus, arreter: () => { arrete = true; }, corpsDe: (route: string) => recus.filter((x) => x.route === route),
    perdreLaSession: () => { session = 'aucune'; }, effaces: () => effaces,
  };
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

/** L'écran tel qu'il se montre : ce que le corps contient et ce qu'il montre, ce qui défile, et « Fermer ». */
async function mesurerLEcran(page: import('playwright-core').Page) {
  return page.evaluate(`document.fonts.ready.then(() => {
    const s = document.querySelector('section.ecran');
    const c = s.querySelector(':scope > .corps');
    const visible = c.clientHeight;
    c.style.flex = 'none';
    const contenu = c.getBoundingClientRect().height;
    c.style.flex = '';
    const defilent = [...document.querySelectorAll('section.ecran, section.ecran *')]
      .filter((e) => { const y = getComputedStyle(e).overflowY; return (y === 'auto' || y === 'scroll') && e.scrollHeight > e.clientHeight + 1; })
      .map((e) => e.className);
    const d = document.scrollingElement;
    const f = [...s.querySelectorAll('button')].find((x) => x.textContent === 'Fermer').getBoundingClientRect();
    return { contenu, visible, defilent, pageDefile: d.scrollHeight > d.clientHeight + 1, fermer: { haut: f.top, bas: f.bottom, hauteur: f.height }, fenetre: innerHeight };
  })`) as Promise<{ contenu: number; visible: number; defilent: string[]; pageDefile: boolean; fermer: { haut: number; bas: number; hauteur: number }; fenetre: number }>;
}

/** L'écran de fin : son titre, ses phrases, ses boutons, et si le titre a la main (VoiceOver le lit en premier). */
async function lireLaFin(page: import('playwright-core').Page) {
  const l = await page.evaluate(`(() => {
    const s = document.querySelector('section.ecran');
    const t = s.querySelector('h1');
    return { titre: t ? t.textContent : '', phrases: [...s.querySelectorAll('.corps p')].map((x) => x.textContent), boutons: [...s.querySelectorAll('button')].map((x) => x.textContent),
      main: t !== null && document.activeElement === t };
  })()`) as { titre: string; phrases: string[]; boutons: string[]; main: boolean };
  return { ...l, titre: m(l.titre), phrases: l.phrases.map(m), boutons: l.boutons.map(m) };
}

describe('« Effacer » quand la session est perdue : le même écran de fin que les autres chemins de « Effacer mes réponses »', () => {
  const RIEN = ['Rien n’a été effacé.', 'Tes réponses s’effacent quand même d’elles-mêmes au bout de 7 jours : tu n’as rien à faire.'];
  const INCERTAIN = ['C’est effacé, ou ça le sera.', 'Si ce n’est pas déjà fait, tes réponses s’effacent d’elles-mêmes au bout de 7 jours : tu n’as rien à faire.'];
  const TAILLES = [
    { nom: 'iPhone, 320 × 568', porte: 'iphone' as const },
    { nom: 'Chrome, 360 × 640', porte: 'web' as const },
  ];
  for (const taille of TAILLES) {
    for (const incertain of [false, true]) {
      test(`${taille.nom} : ${incertain ? 'après un envoi resté sans réponse, « C’est effacé, ou ça le sera. »' : '« Rien n’a été effacé. », puis la phrase des 7 jours'} ; gardé au retour au premier plan ; « Fermer » mène à l’accueil ; l’écran tient sans défiler`, async (t) => {
        const srv = serveur({ arrete: true, perdreLaReponse: incertain });
        const web = taille.porte === 'web';
        const o = web
          ? await ouvrirPage({ porte: 'web', taille: 'android360', api: srv.repondre, web: { jeton: PROVISOIRE } })
          : await ouvrirPage({ taille: 'iphoneSE', ecran: { width: 320, height: 568 }, pont: { jeton: PROVISOIRE, accord: 'granted' }, api: srv.repondre });
        try {
          const page = o.page;
          if (web) await page.setViewportSize({ width: 360, height: 640 });
          else {
            // L'iPhone SE de 2016 : la barre d'état de 20 points.
            const cdp = await o.contexte.newCDPSession(page);
            await cdp.send('Emulation.setSafeAreaInsetsOverride' as never, { insets: { top: 20, bottom: 0 } } as never);
          }
          await verifierLEcran(page);
          await page.getByRole('button', { name: 'Effacer mes réponses' }).click();
          await attendreEcranCharge(page, 'defi_arrete_effacer');
          if (incertain) {
            // Le premier envoi efface tout, mais sa réponse se perd : « Elenchos ne répond pas. », et le joueur réessaie.
            await page.getByRole('button', { name: 'Effacer', exact: true }).click();
            await page.locator('section.ecran', { hasText: 'Elenchos ne répond pas.' }).waitFor();
            assert.equal(srv.effaces(), 1);
          } else {
            // La session prend fin, la confirmation ouverte ; puis le toucher.
            srv.perdreLaSession();
          }
          await page.getByRole('button', { name: 'Effacer', exact: true }).click();
          const nom = incertain ? 'defi_arrete_efface_incertain' : 'defi_arrete_rien_efface';
          await attendreEcranCharge(page, nom);
          const fin = await lireLaFin(page);
          const [titre, phrase] = (incertain ? INCERTAIN : RIEN).map(m);
          assert.deepEqual([fin.titre, fin.phrases, fin.boutons], [titre, [phrase], ['fermer']], 'le titre, la phrase, « Fermer », rien d’autre');
          // Le titre reçoit la main, et VoiceOver le lit en premier.
          for (let i = 0; i < 40 && !(await lireLaFin(page)).main; i++) await page.waitForTimeout(50);
          assert.ok((await lireLaFin(page)).main, 'la main sur le titre');
          if (web) assert.ok(!(await texte(page)).includes('iphone'), 'aucun mot de l’iPhone');
          assert.deepEqual(await verifierEcran(page), [], nom);
          // D-112 : d'un bloc, sans défiler ; « Fermer » entier dans la fenêtre, 44 px au moins.
          const e = await mesurerLEcran(page);
          t.diagnostic(`${taille.nom}, ${nom} : ${Math.round(e.contenu)} px de contenu pour ${e.visible} px visibles, ${Math.round(e.visible - e.contenu)} px de marge ; « Fermer » de ${Math.round(e.fermer.haut)} à ${Math.round(e.fermer.bas)} px, fenêtre de ${e.fenetre} px`);
          assert.deepEqual([e.defilent, e.pageDefile], [[], false], 'rien ne défile');
          assert.ok(e.contenu <= e.visible - 24 + 1, `la marge de D-112 : ${Math.round(e.contenu)} px pour ${e.visible}`);
          assert.ok(e.fermer.hauteur >= 44 && e.fermer.bas <= e.fenetre, `« Fermer » : ${JSON.stringify(e.fermer)}`);
          // Un seul envoi refusé, sous la session provisoire ; le jeton part de l'appareil.
          assert.deepEqual(srv.corpsDe('POST /api/tout-effacer').map((x) => x.jeton), incertain ? [PROVISOIRE, PROVISOIRE] : [PROVISOIRE]);
          assert.equal(await page.evaluate(web ? "localStorage.getItem('elenchos.jeton')" : 'globalThis.__fauxPont.trousseau()'), null, 'le jeton part');
          // Le joueur quitte l'application, puis revient : l'état relu ne connaît plus de session, et l'écran reste.
          const lus = srv.corpsDe('GET /api/etat').length;
          await page.evaluate(web ? "document.dispatchEvent(new Event('visibilitychange'))" : "globalThis.__fauxPont.emettre('App', 'resume', {})");
          for (let i = 0; i < 100 && srv.corpsDe('GET /api/etat').length === lus; i++) await page.waitForTimeout(50);
          assert.ok(srv.corpsDe('GET /api/etat').length > lus, 'l’état relu');
          await page.waitForTimeout(400);
          assert.equal(await page.locator('section.ecran').getAttribute('data-ecran'), nom, 'gardé jusqu’à « Fermer »');
          // « Fermer » : l'accueil.
          await page.getByRole('button', { name: 'Fermer' }).click();
          await attendreEcran(page, 'accueil');
          assert.deepEqual(await verifierEcran(page), []);
          assert.deepEqual(o.erreurs, []);
        } finally {
          await o.fermer();
        }
      });
    }
  }
});

describe('« Effacer » quand la session est perdue, depuis le lien touché de nouveau', () => {
  test('le refus, gardé au retour au premier plan (l’état relu dit `dehors`, le lien est encore là) ; « Fermer » : l’accueil, et le lien ne repart pas', async () => {
    const srv = serveur({ arrete: true });
    const o = await ouvrirPage({
      taille: 'iphoneSE', ecran: { width: 375, height: 667 }, api: srv.repondre,
      pont: { jeton: PROVISOIRE, accord: 'granted', adresseAuLancement: `${ADRESSE}/invitation#lien=${JETON}` },
    });
    try {
      const page = o.page;
      await verifierLEcran(page);
      await page.getByRole('button', { name: 'Effacer mes réponses' }).click();
      await attendreEcranCharge(page, 'defi_arrete_effacer');
      srv.perdreLaSession();
      await page.getByRole('button', { name: 'Effacer', exact: true }).click();
      await attendreEcranCharge(page, 'defi_arrete_rien_efface');
      const lus = srv.corpsDe('GET /api/etat').length;
      await page.evaluate("globalThis.__fauxPont.emettre('App', 'resume', {})");
      for (let i = 0; i < 100 && srv.corpsDe('GET /api/etat').length === lus; i++) await page.waitForTimeout(50);
      await page.waitForTimeout(400);
      assert.equal(await page.locator('section.ecran').getAttribute('data-ecran'), 'defi_arrete_rien_efface', 'gardé jusqu’à « Fermer », pas « Ce lien ne marche pas »');
      assert.deepEqual(await verifierEcran(page), []);
      await page.getByRole('button', { name: 'Fermer' }).click();
      await attendreEcran(page, 'accueil');
      assert.equal(srv.corpsDe('POST /api/lien').length, 1, 'le lien ne repart pas');
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });
  // Revue des écrans de l'intégration 3, partie 4, remarque b : pendant qu'un refus attend son « Fermer », un autre lien
  // mort montrait ce refus, pas « Ce lien ne marche pas ». Avec l'état relu entre les deux (le retour au premier plan), et
  // sans (relecture des corrections, constat A : l'état d'avant le refus disait encore `defi_arrete`).
  for (const relu of [true, false]) test(`un autre lien mort, touché pendant que le refus attend son « Fermer », ${relu ? 'l’état relu entre les deux' : 'sans relecture de l’état'} : « Ce lien ne marche pas », pas le refus`, async () => {
    const srv = serveur({ arrete: true });
    const o = await ouvrirPage({
      taille: 'iphoneSE', ecran: { width: 375, height: 667 }, api: srv.repondre,
      pont: { jeton: PROVISOIRE, accord: 'granted', adresseAuLancement: `${ADRESSE}/invitation#lien=${JETON}` },
    });
    try {
      const page = o.page;
      await verifierLEcran(page);
      await page.getByRole('button', { name: 'Effacer mes réponses' }).click();
      await attendreEcranCharge(page, 'defi_arrete_effacer');
      srv.perdreLaSession();
      await page.getByRole('button', { name: 'Effacer', exact: true }).click();
      await attendreEcranCharge(page, 'defi_arrete_rien_efface');
      const lus = srv.corpsDe('GET /api/etat').length;
      if (relu) {
        // L'état relu (le retour au premier plan) ne connaît plus de session : le refus reste, sur son lien.
        await page.evaluate("globalThis.__fauxPont.emettre('App', 'resume', {})");
        for (let i = 0; i < 100 && srv.corpsDe('GET /api/etat').length === lus; i++) await page.waitForTimeout(50);
        await page.waitForTimeout(400);
        assert.equal(await page.locator('section.ecran').getAttribute('data-ecran'), 'defi_arrete_rien_efface', 'gardé sur son lien');
      }
      // Un autre lien, mort lui aussi.
      const AUTRE = 'M'.repeat(43);
      await page.evaluate(`globalThis.__fauxPont.emettre('App', 'appUrlOpen', { url: '${ADRESSE}/invitation#lien=${AUTRE}' })`);
      await attendreEcranCharge(page, 'lien_illisible');
      assert.deepEqual(srv.corpsDe('POST /api/lien').map((x) => x.corps), [{ jeton: JETON }, { jeton: AUTRE }]);
      // Sans relecture, l'état d'avant le refus n'a pas été relu avant le lien (le cas du constat A est bien celui-ci).
      if (!relu) assert.equal(srv.corpsDe('GET /api/etat').length, lus, 'l’état n’est pas relu');
      assert.deepEqual(await verifierEcran(page), []);
    } finally {
      await o.fermer();
    }
  });
  // Revue des dernières corrections de l'intégration 3, partie 4, remarque 2 : un refus né sur l'écran choisi par l'état,
  // sans lien, ne garde aucun lien. Le lien du défi arrêté, touché ensuite sans relecture, dit « Ce lien ne marche
  // pas » : sans session, rien ne le distingue plus d'un autre (le même comportement qu'avec la relecture).
  test('un refus né sans lien, puis le lien du défi touché, sans relecture de l’état : « Ce lien ne marche pas »', async () => {
    const srv = serveur({ arrete: true });
    const o = await ouvrirPage({ taille: 'iphoneSE', ecran: { width: 375, height: 667 }, pont: { jeton: PROVISOIRE, accord: 'granted' }, api: srv.repondre });
    try {
      const page = o.page;
      await verifierLEcran(page);
      await page.getByRole('button', { name: 'Effacer mes réponses' }).click();
      await attendreEcranCharge(page, 'defi_arrete_effacer');
      srv.perdreLaSession();
      await page.getByRole('button', { name: 'Effacer', exact: true }).click();
      await attendreEcranCharge(page, 'defi_arrete_rien_efface');
      assert.equal(srv.corpsDe('POST /api/lien').length, 0, 'aucun lien à l’écran du refus');
      const lus = srv.corpsDe('GET /api/etat').length;
      await page.evaluate(`globalThis.__fauxPont.emettre('App', 'appUrlOpen', { url: '${ADRESSE}/invitation#lien=${JETON}' })`);
      await attendreEcranCharge(page, 'lien_illisible');
      assert.deepEqual(srv.corpsDe('POST /api/lien').map((x) => x.corps), [{ jeton: JETON }]);
      assert.equal(srv.corpsDe('GET /api/etat').length, lus, 'l’état n’est pas relu');
      assert.deepEqual(await verifierEcran(page), []);
    } finally {
      await o.fermer();
    }
  });
});
