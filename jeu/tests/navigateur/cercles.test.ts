// Les écrans des cercles, de l'invitation, de l'annonce et du miroir (travail 2-4 ; public/ecrans/cercles.js), dans
// Chromium, avec un répondeur à la place du serveur : Le Cercle de l'étape 2 (4.2, 1.15, 5.13) aux deux tailles et
// dans les trois palettes ; la feuille « Tes cercles » (5.6) ; nommer un cercle (5.1) puis Inviter (1.14), avec la
// feuille de partage ; l'annonce d'arrivée (1.10), puis le miroir jusqu'au bilan (1.11). Chaque écran passe les
// vérifications communes (rien ne déborde, le geste principal se voit, 44 px, un nom pour chaque bouton, aucun « % ») ;
// rien ne part ailleurs que vers le serveur ; les mots sont ceux de textes/.

import assert from 'node:assert/strict';
import { after, describe, test } from 'node:test';
import type { AnnonceArrivee, Cercle, EcranInviter, Etat, MesCercles, Miroir, MiroirRevele } from '../../src/contrat.ts';
import { attendreEcran, enveloppe, erreur, fermerLesNavigateurs, ouvrirPage, verifierEcran, type Demande, type Taille, type Theme } from './harnais.ts';
import { verifierLaFeuilleModale, verifierSansFeuille } from './arbre-ax.ts';

after(fermerLesNavigateurs);

const etat = (e: Partial<Etat>): Etat => ({
  session: 'compte', parcours: { etape: 'jeu' }, accordAJour: true, revelationAOuvrir: false, annonces: [], defi: null,
  voies: { apple: true, google: false, email: false }, message: { disponible: true }, ...e,
});
const FAMILLE = { id: 'c-famille', nom: 'Famille' };
const AMIS = { id: 'c-amis', nom: 'Amis' };
const v = (id: string, pseudo: string, rond: string) => ({ id, pseudo, rond });
const THOMAS = v('m-thomas', 'Thomas', 'T');
const MARIE = v('m-marie', 'Marie', 'M');
const HUGO = v('m-hugo', 'Hugo', 'H');

const cercleDe = (membres: Cercle['membres'], o: Partial<Cercle> = {}): Cercle => ({
  cercle: FAMILLE, membres, surpriseSemaine: null, barres: [], lance: membres.length >= 3, complet: false,
  bandeau: membres.length < 3 ? 'cercle_incomplet' : null, titresPasses: false, ...o,
});
const inviterDe = (o: Partial<EcranInviter> = {}): EcranInviter => ({
  cercle: FAMILLE, accord: { version: '1', phrase: 'Tu envoies tes 3\u00a0réponses à la personne que tu invites. Ce lien est pour elle seule.' },
  liensEnvoyes: 0, lance: false, complet: false, demonstration: false, ...o,
});

/** Un serveur joué par le test : ce qu'il répond à chaque route, et ce qu'il a reçu (route et corps). */
function serveur(o: {
  etat: Etat; cercles?: MesCercles; voir?: Record<string, Cercle>; inviter?: EcranInviter[]; miroirs?: Miroir[];
  reveles?: MiroirRevele[]; apresCreation?: Etat; apresVu?: Etat;
  /** Comme le serveur : les annonces vues d'un seul cercle, puis ce qui reste (l'état, et les miroirs à servir). */
  apresVuDuCercle?: Record<string, { etat: Etat; miroirs: Miroir[] }>;
}) {
  const recus: { route: string; corps: unknown }[] = [];
  let e = o.etat;
  let inviter = 0;
  let miroir = 0;
  let miroirs = o.miroirs;
  let revele = 0;
  const repondre = (d: Demande) => {
    recus.push({ route: d.route, corps: d.corps });
    const corps = (d.corps ?? {}) as Record<string, unknown>;
    switch (d.route) {
      case 'GET /api/etat': return enveloppe(e);
      case 'GET /api/cercles': return o.cercles ? enveloppe(o.cercles) : erreur('introuvable', 404);
      case 'POST /api/cercle/voir': {
        const c = o.voir?.[String(corps.cercle)];
        return c ? enveloppe(c) : erreur('introuvable', 404);
      }
      case 'POST /api/inviter/voir': {
        const i = o.inviter?.[Math.min(inviter, (o.inviter?.length ?? 1) - 1)];
        return i ? enveloppe(i) : erreur('introuvable', 404);
      }
      case 'POST /api/inviter': inviter += 1; return enveloppe({ lien: `http://localhost:8099/invitation#lien=${'L'.repeat(42)}${inviter}` });
      case 'POST /api/cercle':
        if (String(corps.nom).includes('@')) return erreur('nom_invalide', 422);
        if (o.apresCreation) e = o.apresCreation;
        return enveloppe({ cercle: { id: 'c-neuf', nom: String(corps.nom).trim() } });
      case 'GET /api/miroir': {
        const m = miroirs?.[miroir];
        return m ? enveloppe(m) : erreur('rien_a_deviner', 409);
      }
      case 'POST /api/miroir/parier': {
        const r = o.reveles?.[revele];
        if (!r) return erreur('etape_incorrecte', 409);
        revele += 1;
        miroir += 1;
        return enveloppe(r);
      }
      case 'POST /api/vu': {
        const apres = typeof corps.cercle === 'string' ? o.apresVuDuCercle?.[corps.cercle] : undefined;
        if (corps.objet === 'annonces' && apres) {
          e = apres.etat;
          miroirs = apres.miroirs;
          miroir = 0;
        } else if (corps.objet === 'annonces' && o.apresVu) e = o.apresVu;
        return enveloppe({ note: true });
      }
      case 'POST /api/geste': return enveloppe({ note: true });
      default: return erreur('introuvable', 404);
    }
  };
  return { repondre, recus, corpsDe: (route: string) => recus.filter((x) => x.route === route).map((x) => x.corps) };
}

const texte = async (page: import('playwright-core').Page) => (await page.locator('#application').innerText()).replace(/\s+/g, ' ');

/** Attend qu'une condition lue dans la page devienne vraie (la règle de chargement de la page interdit d'y évaluer un
 *  texte : on lit, on attend, on relit). */
/** La garde après une feuille qui monte du bas : 0,3 s pendant lesquelles l'écran ignore les touchers (app.js ;
 *  deux-touchers-choisir-ux.md). Un test qui touche juste après en attend la fin. */
const apresLaFeuille = (page: import('playwright-core').Page) => page.waitForTimeout(650);
async function attendre(condition: () => Promise<boolean>, delaiMs = 5000): Promise<void> {
  const fin = Date.now() + delaiMs;
  while (!(await condition())) {
    if (Date.now() > fin) throw new Error('condition jamais remplie');
    await new Promise((r) => setTimeout(r, 50));
  }
}

describe('Le Cercle à l’étape 2 (4.2, 1.15, 5.13)', () => {
  const lance = cercleDe([
    { visage: THOMAS, moi: true, distinctions: [] },
    { visage: MARIE, moi: false, distinctions: ['devin'] },
    { visage: HUGO, moi: false, distinctions: ['mystere', 'pas_de_cote'] },
  ], { bandeau: 'cercle_lance', surpriseSemaine: { id: 'T05', titre: 'Permis de conduire dès 17 ans' } });

  for (const taille of ['iphone15', 'iphoneSE'] as Taille[]) {
    for (const theme of ['clair', 'sombre', 'soir'] as Theme[]) {
      test(`le cercle lancé, ${taille}, ${theme} : visages, titres, surprise, le bandeau noté vu une fois`, async () => {
        const srv = serveur({ etat: etat({}), cercles: { cercles: [FAMILLE, AMIS], peutCreer: true }, voir: { [FAMILLE.id]: lance } });
        const o = await ouvrirPage({ taille, theme, pont: { jeton: 'j'.repeat(43) }, api: srv.repondre });
        try {
          await attendreEcran(o.page, 'aujourdhui');
          await o.page.getByRole('button', { name: 'Le Cercle' }).click();
          await o.page.waitForSelector('section[data-ecran="cercle"] .faces');
          assert.deepEqual(await verifierEcran(o.page), []);
          const tout = await texte(o.page);
          for (const mot of ['Famille', 'Vous êtes trois : le cercle est lancé.', 'Thomas', 'Marie', 'Le Devin', 'Hugo', 'Le Mystère',
            'Le Pas de Côté', 'Surprise de la semaine :', 'Permis de conduire dès 17 ans', '+ Inviter']) {
            assert.ok(tout.includes(mot), `${mot} dans « ${tout} »`);
          }
          // L'ordre d'arrivée, un titre par ligne (E10).
          assert.deepEqual(await o.page.locator('.faces .face .nom').allInnerTexts(), ['Thomas', 'Marie', 'Hugo']);
          assert.deepEqual(await o.page.locator('.faces .face').nth(2).locator('.cap').allInnerTexts(), ['Le Mystère', 'Le Pas de Côté']);
          assert.equal(await o.page.getByRole('button', { name: 'Inviter', exact: true }).isVisible(), true);
          assert.deepEqual(srv.corpsDe('POST /api/vu'), [{ objet: 'cercle_lance', cercle: FAMILLE.id }]);
          assert.deepEqual(srv.corpsDe('POST /api/geste'), [{ geste: 'cercle_pendant_deviner' }]);
          assert.deepEqual(o.refusees, []);
          assert.deepEqual(o.erreurs, []);
        } finally {
          await o.fermer();
        }
      });
    }
  }

  test('à deux membres (5.13) : le bandeau, une place libre, « Inviter » ; son propre visage ouvre Moi', async () => {
    const deux = cercleDe([{ visage: THOMAS, moi: true, distinctions: [] }, { visage: MARIE, moi: false, distinctions: [] }]);
    const srv = serveur({ etat: etat({}), cercles: { cercles: [FAMILLE], peutCreer: true }, voir: { [FAMILLE.id]: deux } });
    const o = await ouvrirPage({ taille: 'iphoneSE', pont: { jeton: 'j'.repeat(43) }, api: srv.repondre });
    try {
      await attendreEcran(o.page, 'aujourdhui');
      await o.page.getByRole('button', { name: 'Le Cercle' }).click();
      await o.page.waitForSelector('section[data-ecran="cercle"] .banner');
      assert.equal(await o.page.locator('.banner').innerText(), 'Il faut trois joueurs pour deviner.');
      assert.equal(await o.page.locator('.faces > .face').count(), 3, 'deux visages et une place libre');
      assert.deepEqual(await verifierEcran(o.page), []);
      assert.deepEqual(srv.corpsDe('POST /api/vu'), [], 'rien à noter vu');
      await o.page.getByRole('button', { name: 'Thomas' }).click();
      await attendreEcran(o.page, 'moi');
    } finally {
      await o.fermer();
    }
  });

  test('« Tes cercles » (5.6) : changer de cercle ; « + Créer un cercle » mène à 5.1, grisé à trois cercles', async () => {
    const amis = cercleDe([{ visage: v('m-lea', 'Léa', 'L'), moi: false, distinctions: [] }, { visage: v('m-moi', 'Thomas', 'T'), moi: true, distinctions: [] }],
      { cercle: AMIS });
    const srv = serveur({
      etat: etat({}), cercles: { cercles: [FAMILLE, AMIS], peutCreer: true },
      voir: { [FAMILLE.id]: cercleDe([{ visage: THOMAS, moi: true, distinctions: [] }]), [AMIS.id]: amis },
    });
    const o = await ouvrirPage({ pont: { jeton: 'j'.repeat(43) }, api: srv.repondre });
    try {
      await attendreEcran(o.page, 'aujourdhui');
      await o.page.getByRole('button', { name: 'Le Cercle' }).click();
      await o.page.waitForSelector('section[data-ecran="cercle"] .faces');
      await o.page.getByRole('button', { name: 'Famille' }).click();
      await o.page.waitForSelector('.feuille');
      assert.deepEqual(await verifierEcran(o.page), []);
      // Feuille ouverte : seuls la feuille et son voile se lisent, le reste de l'écran est inerte (revue de code du
      // quatrième tour du lot A, constat 3) ; partie, plus rien d'inerte.
      assert.deepEqual(await verifierLaFeuilleModale(o.page, { nom: 'Tes cercles', voile: 'Fermer' }), ['Fermer', 'Famille', 'Amis', '+ Créer un cercle']);
      assert.deepEqual(await o.page.locator('.feuille .opt').allInnerTexts(), ['Famille', 'Amis']);
      assert.equal(await o.page.locator('.feuille .opt[aria-pressed="true"]').innerText(), 'Famille');
      await o.page.locator('.feuille .opt', { hasText: 'Amis' }).click();
      await o.page.locator('.hd-titre', { hasText: 'Amis' }).waitFor();
      await verifierSansFeuille(o.page, 'Aujourd’hui');
      assert.deepEqual(srv.corpsDe('POST /api/cercle/voir').at(-1), { cercle: AMIS.id });
      await apresLaFeuille(o.page);
      await o.page.getByRole('button', { name: 'Amis' }).click();
      await o.page.getByRole('button', { name: '+ Créer un cercle' }).click();
      await attendreEcran(o.page, 'nommer_cercle');
      assert.equal(await o.page.locator('#application h1').innerText(), 'Nomme ton cercle');
      assert.deepEqual(await verifierEcran(o.page), []);
      await apresLaFeuille(o.page);
      await o.page.getByRole('button', { name: /Retour/ }).click();
      await attendreEcran(o.page, 'cercle');
    } finally {
      await o.fermer();
    }
    const plein = serveur({ etat: etat({}), cercles: { cercles: [FAMILLE, AMIS, { id: 'c3', nom: 'Club' }], peutCreer: false },
      voir: { [FAMILLE.id]: cercleDe([{ visage: THOMAS, moi: true, distinctions: [] }]) } });
    const o2 = await ouvrirPage({ pont: { jeton: 'j'.repeat(43) }, api: plein.repondre });
    try {
      await attendreEcran(o2.page, 'aujourdhui');
      await o2.page.getByRole('button', { name: 'Le Cercle' }).click();
      await o2.page.waitForSelector('section[data-ecran="cercle"] .faces');
      await o2.page.getByRole('button', { name: 'Famille' }).click();
      assert.equal(await o2.page.getByRole('button', { name: '+ Créer un cercle' }).getAttribute('aria-disabled'), 'true');
      assert.ok((await texte(o2.page)).includes('Trois cercles au plus.'));
    } finally {
      await o2.fermer();
    }
  });

  test('« + Créer un cercle », puis le champ du nom touché à 400 ms : il prend la main (la garde de 0,3 s couvre l’écran suivant)', async () => {
    // L'écran qui suit une feuille est gardé aussi, mais 0,3 s : un toucher voulu sur le champ vient après
    // (lotA-garde-arrivee-serveur-muet-ux.md, partie 1).
    const srv = serveur({
      etat: etat({}), cercles: { cercles: [FAMILLE], peutCreer: true },
      voir: { [FAMILLE.id]: cercleDe([{ visage: THOMAS, moi: true, distinctions: [] }]) },
    });
    const o = await ouvrirPage({ pont: { jeton: 'j'.repeat(43) }, api: srv.repondre });
    try {
      await attendreEcran(o.page, 'aujourdhui');
      await o.page.getByRole('button', { name: 'Le Cercle' }).click();
      await o.page.waitForSelector('section[data-ecran="cercle"] .faces');
      await o.page.getByRole('button', { name: 'Famille' }).click();
      await o.page.waitForSelector('.feuille');
      await o.page.waitForTimeout(100);
      const t0 = Date.now();
      await o.page.getByRole('button', { name: '+ Créer un cercle' }).click();
      await attendreEcran(o.page, 'nommer_cercle');
      const champ = o.page.locator('section.ecran input');
      assert.equal(await champ.count(), 1);
      // Le bouton qui a ouvert la feuille n'est plus là : la main va au titre, jamais sur la page.
      assert.equal(await o.page.evaluate(`document.activeElement?.tagName + ' ' + document.activeElement?.textContent`), 'H1 Nomme ton cercle');
      await o.page.waitForTimeout(Math.max(0, 400 - (Date.now() - t0)));
      await champ.click();
      assert.ok(Date.now() - t0 < 560, `le toucher est venu à ${Date.now() - t0} ms`);
      assert.equal(await o.page.evaluate('document.activeElement?.tagName'), 'INPUT', 'le champ a la main');
      await o.page.keyboard.type('Les Martin');
      assert.equal(await champ.inputValue(), 'Les Martin');
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });

  /** L'écran du cercle, vide le temps du chargement du cercle choisi : sans titre ni bouton hors des onglets. */
  const verifieAttente = async (page: import('playwright-core').Page) => assert.deepEqual(await page.evaluate(`(() => {
    const e = document.querySelector('section.ecran'); return { ecran: e.dataset.ecran, occupe: e.querySelector('[aria-busy="true"]') !== null,
      titre: e.querySelector('h1, h2') !== null, boutons: [...e.querySelectorAll('button')].filter((b) => b.closest('.tabbar') === null).length }; })()`),
    { ecran: 'cercle', occupe: true, titre: false, boutons: 0 });
  test('« Tes cercles », au clavier ou avec TalkBack : « Amis » choisi, la main revient au bouton du cercle, devenu « Amis ▾ »', async () => {
    // Le bouton change de nom avec le cercle : il se retrouve à sa marque, pas à son nom (revue de code du quatrième tour
    // du lot A, constat 2).
    const amis = cercleDe([{ visage: v('m-lea', 'Léa', 'L'), moi: false, distinctions: [] }, { visage: v('m-moi', 'Thomas', 'T'), moi: true, distinctions: [] }],
      { cercle: AMIS });
    let lacher = () => {};
    const suspens = new Promise<void>((r) => { lacher = r; });
    const srv = serveur({
      etat: etat({}), cercles: { cercles: [FAMILLE, AMIS], peutCreer: true },
      voir: { [FAMILLE.id]: cercleDe([{ visage: THOMAS, moi: true, distinctions: [] }]), [AMIS.id]: amis },
    });
    const o = await ouvrirPage({ pont: { jeton: 'j'.repeat(43) }, api: async (d) => {
      // Le cercle choisi se charge après la fermeture de la feuille : deux dessins, la feuille partie, puis « Amis ▾ ».
      if (d.route === 'POST /api/cercle/voir' && (d.corps as { cercle: string }).cercle === AMIS.id) await suspens;
      return srv.repondre(d);
    } });
    const actif = () => o.page.evaluate(`(() => { const a = document.activeElement;
      return a === null || a === document.body ? 'la page' : (a.closest('.hd-titre') !== null ? 'cercle:' : '') + a.textContent.trim(); })()`);
    try {
      await attendreEcran(o.page, 'aujourdhui');
      await o.page.getByRole('button', { name: 'Le Cercle' }).click();
      await o.page.waitForSelector('section[data-ecran="cercle"] .faces');
      await o.page.locator('.hd-titre button').focus();
      await o.page.keyboard.press('Enter');
      await o.page.waitForSelector('.feuille');
      await o.page.locator('.feuille .opt', { hasText: 'Amis' }).focus();
      await o.page.keyboard.press('Enter');
      await o.page.locator('.feuille').waitFor({ state: 'detached' });
      // La feuille partie, le cercle pas encore chargé : l'écran attend Amis, vide, sans montrer Famille (lot 7 écrans,
      // revue de la phase 6, remarque 12) ; son bouton n'y est pas, et la main ne va nulle part ailleurs, ni au titre ni
      // aux onglets. Avant l'intégration 3, elle était sur « Famille ▾ », l'écran de Famille gardé le temps du chargement.
      await verifieAttente(o.page);
      assert.equal(await actif(), 'la page');
      lacher();
      await o.page.locator('.hd-titre', { hasText: 'Amis' }).waitFor();
      assert.equal(await actif(), 'cercle:Amis ▾', 'la main suit le bouton, à sa marque');
      await apresLaFeuille(o.page);
      assert.equal(await actif(), 'cercle:Amis ▾');
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });

  // Revue de la seconde partie de l'intégration 3, constat 3 : le chargement du cercle choisi échoue. Le bouton attendu
  // ne viendra pas : la main va au titre de l'écran, celui qui dit la panne, et l'attente du bouton tombe. Le cercle
  // revenu par « Réessayer », touché avec VoiceOver (sans touche ni appui sur la page), la main ne passe pas par
  // « Amis ▾ ».
  test('« Tes cercles », au clavier : « Amis » choisi, son chargement échoue ; la main va au titre de la panne, et le bouton attendu ne la reprend pas ensuite', async () => {
    const amis = cercleDe([{ visage: v('m-lea', 'Léa', 'L'), moi: false, distinctions: [] }, { visage: v('m-moi', 'Thomas', 'T'), moi: true, distinctions: [] }],
      { cercle: AMIS });
    let lacher = () => {};
    const suspens = new Promise<void>((r) => { lacher = r; });
    let echecs = 0;
    const srv = serveur({
      etat: etat({}), cercles: { cercles: [FAMILLE, AMIS], peutCreer: true },
      voir: { [FAMILLE.id]: cercleDe([{ visage: THOMAS, moi: true, distinctions: [] }]), [AMIS.id]: amis },
    });
    const o = await ouvrirPage({ pont: { jeton: 'j'.repeat(43) }, api: async (d) => {
      // Le cercle choisi, la première fois : en route, puis sans réponse (le serveur muet).
      if (d.route === 'POST /api/cercle/voir' && (d.corps as { cercle: string }).cercle === AMIS.id && echecs === 0) {
        echecs += 1;
        await suspens;
        return null;
      }
      return srv.repondre(d);
    } });
    const actif = () => o.page.evaluate(`(() => { const a = document.activeElement;
      return a === null || a === document.body ? 'la page' : a.tagName + ' ' + a.textContent.trim(); })()`);
    try {
      await attendreEcran(o.page, 'aujourdhui');
      await o.page.getByRole('button', { name: 'Le Cercle' }).click();
      await o.page.waitForSelector('section[data-ecran="cercle"] .faces');
      await o.page.locator('.hd-titre button').focus();
      await o.page.keyboard.press('Enter');
      await o.page.waitForSelector('.feuille');
      await o.page.locator('.feuille .opt', { hasText: 'Amis' }).focus();
      await o.page.keyboard.press('Enter');
      await o.page.locator('.feuille').waitFor({ state: 'detached' });
      await verifieAttente(o.page);
      lacher();
      await o.page.locator('section[data-ecran="cercle"] h1', { hasText: 'Elenchos ne répond pas.' }).waitFor();
      await o.page.waitForTimeout(100);
      assert.equal(await actif(), 'H1 Elenchos ne répond pas. Réessaie dans un moment.', 'la main au titre de la panne');
      // « Réessayer » vient de paraître : la garde de 0,3 s passée (composants.js, `garde`).
      await apresLaFeuille(o.page);
      // VoiceOver passe à « Réessayer » et le touche deux fois : ni touche ni appui du doigt sur la page, seulement le
      // bouton qui prend la main, puis un clic. Dès lors, chaque élément qui prend la main est noté : VoiceOver lirait
      // chacun.
      await o.page.evaluate(`(() => { const b = [...document.querySelectorAll('section.ecran button')].find((x) => x.textContent.trim() === 'Réessayer');
        b.focus(); globalThis.__mains = []; document.addEventListener('focusin', (e) => {
        const a = e.target; globalThis.__mains.push(a.tagName + ' ' + a.textContent.trim()); }, true); b.click(); })()`);
      await o.page.locator('.hd-titre', { hasText: 'Amis' }).waitFor();
      await o.page.waitForTimeout(100);
      const mains = await o.page.evaluate('globalThis.__mains') as string[];
      assert.ok(!mains.some((x) => x.includes('Amis ▾') && x.startsWith('BUTTON')), `jamais sur le bouton attendu : ${JSON.stringify(mains)}`);
      assert.equal(echecs, 1);
      assert.deepEqual(o.erreurs, ['console (error) : Failed to load resource: net::ERR_CONNECTION_FAILED']);
    } finally {
      await o.fermer();
    }
  });

  test('le serveur ne sert pas encore Le Cercle : l’écran provisoire, sans erreur', async () => {
    const srv = serveur({ etat: etat({}) });
    const o = await ouvrirPage({ pont: { jeton: 'j'.repeat(43) }, api: srv.repondre });
    try {
      await attendreEcran(o.page, 'aujourdhui');
      await o.page.getByRole('button', { name: 'Le Cercle' }).click();
      await o.page.locator('section[data-ecran="cercle"] h1', { hasText: 'Bientôt ici' }).waitFor();
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });
});

describe('nommer un cercle (5.1), puis Inviter (1.14)', () => {
  test('5.1 : le bouton attend un nom ; un nom refusé le dit ; créé, Inviter s’ouvre, puis la feuille de partage', async () => {
    const srv = serveur({
      etat: etat({ parcours: { etape: 'nommer_cercle', premierCercle: true } }), apresCreation: etat({}),
      cercles: { cercles: [{ id: 'c-neuf', nom: 'Les Martin' }], peutCreer: true },
      inviter: [inviterDe({ cercle: { id: 'c-neuf', nom: 'Les Martin' } }), inviterDe({ cercle: { id: 'c-neuf', nom: 'Les Martin' }, liensEnvoyes: 1 })],
    });
    const o = await ouvrirPage({ taille: 'iphoneSE', pont: { jeton: 'j'.repeat(43) }, api: srv.repondre });
    try {
      await attendreEcran(o.page, 'nommer_cercle');
      assert.deepEqual(await verifierEcran(o.page), []);
      const creer = o.page.getByRole('button', { name: 'Créer le cercle' });
      assert.equal(await creer.getAttribute('aria-disabled'), 'true');
      await o.page.getByLabel('Nom du cercle').fill('a@b');
      assert.equal(await creer.getAttribute('aria-disabled'), 'false');
      await creer.click();
      await o.page.locator('.avis-ligne').filter({ hasText: /\S/ }).waitFor();
      assert.deepEqual(srv.corpsDe('POST /api/cercle'), [{ nom: 'a@b' }]);
      await o.page.getByLabel('Nom du cercle').fill('Les Martin');
      // La feuille de partage de l'iPhone (Web Share de WebKit) : notée, sans rien envoyer.
      await o.page.evaluate(`globalThis.__partages = [];
        Object.defineProperty(navigator, 'share', { configurable: true, value: async (d) => { globalThis.__partages.push(d); } });`);
      await creer.click();
      await attendreEcran(o.page, 'inviter');
      await o.page.waitForSelector('section[data-ecran="inviter"] b');
      assert.deepEqual(await verifierEcran(o.page), []);
      const tout = await texte(o.page);
      for (const mot of ['Invite un proche', 'Il faut être trois pour lancer le cercle.', 'Tu crois me connaître',
        'Tu envoies tes 3 réponses à la personne que tu invites. Ce lien est pour elle seule.', 'Chaque lien ne sert qu’une fois.',
        'Elenchos se joue sur iPhone ou iPad : invite des proches qui en ont un.']) {
        assert.ok(tout.replace(/[\u00a0\u202f]/g, ' ').includes(mot), `${mot} dans « ${tout} »`);
      }
      await o.page.getByRole('button', { name: 'Envoyer une invitation' }).click();
      await o.page.getByRole('button', { name: 'Envoyer une autre invitation' }).waitFor();
      assert.deepEqual(srv.corpsDe('POST /api/inviter'), [{ cercle: 'c-neuf', accordVersion: '1' }]);
      const partages = await o.page.evaluate('globalThis.__partages') as { text: string }[];
      assert.equal(partages.length, 1);
      assert.match(partages[0]?.text ?? '', /^Tu crois me connaître.*2\sminutes\.\shttp:\/\/localhost:8099\/invitation#lien=L+1$/);
      assert.ok((await texte(o.page)).includes('Liens envoyés'));
      assert.deepEqual(o.refusees, []);
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });

  test('un partage annulé garde le lien : le toucher suivant n’en crée pas un second ; « Retour » ramène d’où l’on vient', async () => {
    const srv = serveur({
      etat: etat({}), cercles: { cercles: [FAMILLE], peutCreer: true },
      voir: { [FAMILLE.id]: cercleDe([{ visage: THOMAS, moi: true, distinctions: [] }]) }, inviter: [inviterDe()],
    });
    const o = await ouvrirPage({ pont: { jeton: 'j'.repeat(43) }, api: srv.repondre });
    try {
      await attendreEcran(o.page, 'aujourdhui');
      await o.page.getByRole('button', { name: 'Le Cercle' }).click();
      await o.page.waitForSelector('section[data-ecran="cercle"] .faces');
      await o.page.evaluate(`globalThis.__partages = 0;
        Object.defineProperty(navigator, 'share', { configurable: true,
          value: async () => { globalThis.__partages += 1; throw new DOMException('annulé', 'AbortError'); } });`);
      await o.page.getByRole('button', { name: 'Inviter', exact: true }).click();
      await attendreEcran(o.page, 'inviter');
      await o.page.waitForSelector('section[data-ecran="inviter"] b');
      const envoyer = o.page.getByRole('button', { name: 'Envoyer une invitation' });
      await envoyer.click();
      await attendre(async () => (await o.page.evaluate('globalThis.__partages')) === 1);
      await o.page.locator('.btn1:not([aria-disabled="true"])').waitFor();
      await envoyer.click();
      await attendre(async () => (await o.page.evaluate('globalThis.__partages')) === 2);
      assert.equal(srv.corpsDe('POST /api/inviter').length, 1, 'un seul lien créé');
      await o.page.getByRole('button', { name: /Retour/ }).click();
      await attendreEcran(o.page, 'cercle');
    } finally {
      await o.fermer();
    }
  });
});

describe('l’annonce d’arrivée (1.10) et le miroir (1.11)', () => {
  const annonceMarie: AnnonceArrivee = {
    cercle: FAMILLE, visage: MARIE, texte: 'Marie a trouvé 2\u00a0de tes 3\u00a0réponses. À ton tour de deviner Marie.', aDeviner: true,
  };
  const textes = [{ id: 'T03', titre: 'Portable interdit au collège et au lycée' }, { id: 'T01', titre: 'Magasins ouverts le dimanche' },
    { id: 'T02', titre: 'Deux mois de congé pour les pères' }];
  const miroirs: Miroir[] = [
    ...textes.map((x, i): Miroir => ({ etat: 'texte', cercle: FAMILLE, invite: MARIE, rang: (i + 1) as 1 | 2 | 3, texte: x })),
    { etat: 'bilan', cercle: FAMILLE, autre: MARIE, forme: 'score', trouves: 2, surprises: 1 },
  ];
  const reveles: MiroirRevele[] = [
    { rang: 1, pari: { position: 2, verdict: 'juste' }, reponseInvite: { position: 1, raison: { rang: 2, texte: 'C’est aux familles de décider.' } } },
    { rang: 2, pari: { position: 4, verdict: 'faux' }, reponseInvite: { position: 3, raison: 'aucune' } },
    { rang: 3, pari: { position: 5, verdict: 'juste' }, reponseInvite: { position: 4, raison: { rang: 1, texte: 'Un argument.' } } },
  ];

  for (const taille of ['iphone15', 'iphoneSE'] as Taille[]) {
    test(`le miroir de bout en bout, ${taille} : trois paris, la réponse de Marie seulement, le bilan, puis Le Cercle`, async () => {
      const srv = serveur({
        etat: etat({ annonces: [annonceMarie] }), apresVu: etat({}), miroirs, reveles,
        cercles: { cercles: [FAMILLE], peutCreer: true }, voir: { [FAMILLE.id]: cercleDe([{ visage: THOMAS, moi: true, distinctions: [] }, { visage: MARIE, moi: false, distinctions: [] }]) },
      });
      const o = await ouvrirPage({ taille, pont: { jeton: 'j'.repeat(43) }, api: srv.repondre });
      try {
        await attendreEcran(o.page, 'miroir');
        assert.deepEqual(await verifierEcran(o.page), []);
        let tout = (await texte(o.page)).replace(/[\u00a0\u202f]/g, ' ');
        for (const mot of ['Marie a trouvé 2 de tes 3 réponses. À ton tour de deviner Marie.', 'Les réponses de Marie · Texte 1 sur 3',
          'Et Marie ? Sa réponse ?', 'Portable interdit au collège et au lycée']) assert.ok(tout.includes(mot), `${mot} dans « ${tout} »`);
        const voir = o.page.getByRole('button', { name: 'Voir sa réponse' });
        assert.equal(await voir.getAttribute('aria-disabled'), 'true', 'rien sans un pari');
        for (const [i, pari] of [[0, 'Défavorable'], [1, 'Favorable'], [2, 'Très favorable']] as const) {
          await o.page.getByRole('button', { name: pari, exact: true }).click();
          await o.page.getByRole('button', { name: 'Voir sa réponse' }).click();
          await attendreEcran(o.page, 'miroir_revele');
          assert.deepEqual(await verifierEcran(o.page), []);
          tout = (await texte(o.page)).replace(/[\u00a0\u202f]/g, ' ');
          if (i === 0) {
            for (const mot of ['Tu connais ton monde.', 'Ton pari : Défavorable.', 'Marie : Très défavorable', '« C’est aux familles de décider. »']) {
              assert.ok(tout.includes(mot), `${mot} dans « ${tout} »`);
            }
          }
          if (i === 1) assert.ok(tout.includes('Ça alors !') && tout.includes('aucune des quatre raisons'), tout);
          await o.page.getByRole('button', { name: i < 2 ? 'Texte suivant' : 'Continuer' }).click();
          await attendreEcran(o.page, i < 2 ? 'miroir' : 'miroir_bilan');
        }
        assert.deepEqual(srv.corpsDe('POST /api/miroir/parier'), [
          { cercle: FAMILLE.id, texte: 'T03', pari: 2 }, { cercle: FAMILLE.id, texte: 'T01', pari: 4 }, { cercle: FAMILLE.id, texte: 'T02', pari: 5 },
        ]);
        assert.deepEqual(await verifierEcran(o.page), []);
        tout = (await texte(o.page)).replace(/[\u00a0\u202f]/g, ' ');
        assert.ok(tout.includes('2 sur 3') && tout.includes('Tu as trouvé 2 réponses de Marie sur 3.'), tout);
        await o.page.getByRole('button', { name: 'Retour au cercle' }).click();
        await attendreEcran(o.page, 'cercle');
        assert.deepEqual(srv.corpsDe('POST /api/vu'), [{ objet: 'annonces', cercle: FAMILLE.id }], 'les annonces du seul cercle du miroir');
        assert.equal(await o.page.locator('[aria-current="page"]').innerText(), 'Le Cercle');
        assert.deepEqual(o.refusees, []);
        assert.deepEqual(o.erreurs, []);
      } finally {
        await o.fermer();
      }
    });
  }

  // Deux miroirs à la fois (revue de code du lot 7, huitième tour, constat 1) : Thomas a créé « Famille » et « Amis » ;
  // Marie entre dans l'un, Hugo dans l'autre. Fini, le premier miroir ne note vues que les annonces de son cercle ;
  // l'écran se relit, et le second se montre, avec son annonce. Le serveur garde chacun ses 7 jours, cercle par cercle.
  const hugoAmis: AnnonceArrivee = { cercle: AMIS, visage: HUGO, texte: 'Hugo a trouvé 1\u00a0de tes 3\u00a0réponses. À ton tour de deviner Hugo.', aDeviner: true };
  const bilanFamille: Miroir = { etat: 'bilan', cercle: FAMILLE, autre: MARIE, forme: 'score', trouves: 2, surprises: 1 };
  test('deux miroirs : « Retour au cercle » note vues les annonces du seul cercle fini ; le second miroir se montre ensuite, avec son annonce', async () => {
    const srv = serveur({
      etat: etat({ annonces: [annonceMarie, hugoAmis] }), apresVu: etat({}), miroirs: [bilanFamille],
      apresVuDuCercle: { [FAMILLE.id]: { etat: etat({ annonces: [hugoAmis] }),
        miroirs: [{ etat: 'texte', cercle: AMIS, invite: HUGO, rang: 1, texte: { id: 'T01', titre: 'Magasins ouverts le dimanche' } }] } },
    });
    const o = await ouvrirPage({ pont: { jeton: 'j'.repeat(43) }, api: srv.repondre });
    try {
      await attendreEcran(o.page, 'miroir_bilan');
      await o.page.getByRole('button', { name: 'Retour au cercle' }).click();
      await attendreEcran(o.page, 'miroir');
      const tout = (await texte(o.page)).replace(/[\u00a0\u202f]/g, ' ');
      for (const mot of ['Hugo a trouvé 1 de tes 3 réponses. À ton tour de deviner Hugo.', 'Et Hugo ? Sa réponse ?', 'Magasins ouverts le dimanche']) {
        assert.ok(tout.includes(mot), `${mot} dans « ${tout} »`);
      }
      assert.deepEqual(await verifierEcran(o.page), []);
      assert.deepEqual(srv.corpsDe('POST /api/vu'), [{ objet: 'annonces', cercle: FAMILLE.id }]);
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });

  test('un miroir et une annonce sans miroir dans un autre cercle : après le miroir, l’annonce se montre, puis « Continuer » la note vue', async () => {
    const lea: AnnonceArrivee = { cercle: AMIS, visage: v('m-lea', 'Léa', 'L'), texte: 'Léa a trouvé 1\u00a0de tes 3\u00a0réponses.', aDeviner: false };
    const srv = serveur({
      etat: etat({ annonces: [annonceMarie, lea] }), apresVu: etat({}), miroirs: [bilanFamille],
      apresVuDuCercle: { [FAMILLE.id]: { etat: etat({ annonces: [lea] }), miroirs: [] } },
    });
    const o = await ouvrirPage({ pont: { jeton: 'j'.repeat(43) }, api: srv.repondre });
    try {
      await attendreEcran(o.page, 'miroir_bilan');
      await o.page.getByRole('button', { name: 'Retour au cercle' }).click();
      await attendreEcran(o.page, 'annonce');
      assert.equal((await o.page.locator('#application h1').innerText()).replace(/[\u00a0\u202f]/g, ' '), 'Léa a trouvé 1 de tes 3 réponses.');
      await o.page.getByRole('button', { name: 'Continuer' }).click();
      await attendreEcran(o.page, 'cercle');
      assert.deepEqual(srv.corpsDe('POST /api/vu'), [{ objet: 'annonces', cercle: FAMILLE.id }, { objet: 'annonces', cercle: null }]);
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });

  test('le bilan en surprises, à un sur trois (E10)', async () => {
    const srv = serveur({ etat: etat({ annonces: [annonceMarie] }), miroirs: [{ etat: 'bilan', cercle: FAMILLE, autre: MARIE, forme: 'surprises', trouves: 1, surprises: 2 }] });
    const o = await ouvrirPage({ pont: { jeton: 'j'.repeat(43) }, api: srv.repondre });
    try {
      await attendreEcran(o.page, 'miroir_bilan');
      assert.equal((await o.page.locator('#application h1').innerText()).replace(/[\u00a0\u202f]/g, ' '), 'Marie a réussi à te surprendre deux fois.');
      assert.deepEqual(await verifierEcran(o.page), []);
    } finally {
      await o.fermer();
    }
  });

  test('une annonce sans miroir (le troisième membre) : le texte, « Continuer », et l’annonce est notée vue', async () => {
    const hugo: AnnonceArrivee = { cercle: FAMILLE, visage: HUGO, texte: 'Hugo a trouvé 1\u00a0de tes 3\u00a0réponses.', aDeviner: false };
    const srv = serveur({ etat: etat({ annonces: [hugo] }), apresVu: etat({}) });
    const o = await ouvrirPage({ taille: 'iphoneSE', pont: { jeton: 'j'.repeat(43) }, api: srv.repondre });
    try {
      await attendreEcran(o.page, 'annonce');
      assert.equal((await o.page.locator('#application h1').innerText()).replace(/[\u00a0\u202f]/g, ' '), 'Hugo a trouvé 1 de tes 3 réponses.');
      assert.deepEqual(await verifierEcran(o.page), []);
      assert.ok(!o.demandes.includes('GET /api/miroir'), 'rien à deviner : le miroir n’est pas demandé');
      await o.page.getByRole('button', { name: 'Continuer' }).click();
      await attendreEcran(o.page, 'cercle');
      assert.deepEqual(srv.corpsDe('POST /api/vu'), [{ objet: 'annonces', cercle: null }]);
    } finally {
      await o.fermer();
    }
  });
});
