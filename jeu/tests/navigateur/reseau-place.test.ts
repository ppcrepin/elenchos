// Le message du réseau à une place qui existe déjà (troisième tour du lot A ; docs/etape-6/rapports/
// derniers-defilements-ux.md, partie 3 ; composants.js, `placerLeReseau`), dans Chromium, avec un répondeur à la place
// du serveur :
// - sur les trois étapes d'Aujourd'hui (Deviner, le texte de Répondre, l'attente), « Pas de connexion. Elenchos réessaie
//   tout seul. » prend la ligne de l'en-tête, à sa hauteur, sur une ligne ; le titre reste dans la page pour
//   VoiceOver, caché à l'œil ; « Revoir la révélation › » s'en va ; tout revient avec le réseau ; rien ne défile de
//   plus qu'avec le réseau ;
// - sur les écrans de passage sans en-tête (la raison de Répondre et celle du défi, le pari, la révélation du défi, la
//   réponse reprise du défi), il s'écrit dans la ligne d'avis réservée ; un geste qui échoue y met « Pas encore
//   envoyé… » à sa place ;
// - ailleurs, le bandeau en haut, comme avant ; le serveur muet prend la même place que le hors-ligne.
// Le téléphone sans réseau : `navigator.onLine` à faux et l'événement `offline`, comme iOS et Android les donnent.

import assert from 'node:assert/strict';
import { after, describe, test } from 'node:test';
import type { Aujourdhui, EtapeDeviner, Etat, LienOuvert, ReponseAffichee, TexteARepondre, Visage } from '../../src/contrat.ts';
import { composerLaCarte } from '../../src/serveur/accord.ts';
import { voteAffiche } from '../../src/serveur/phrases.ts';
import { ADRESSE, attendreEcran, enveloppe, erreur, fermerLesNavigateurs, ouvrirPage, verifierEcran, type Demande, type PageOuverte, type Repondeur } from './harnais.ts';

after(fermerLesNavigateurs);

type Page = import('playwright-core').Page;
type Format = { nom: string; porte: 'app' | 'web'; ecran: { width: number; height: number }; zones: { top: number; bottom: number } | null };
const SE: Format = { nom: 'iPhone SE 375 × 667', porte: 'app', ecran: { width: 375, height: 667 }, zones: { top: 20, bottom: 0 } };
const A640: Format = { nom: 'Android 360 × 640', porte: 'web', ecran: { width: 360, height: 640 }, zones: null };
const A360: Format = { nom: 'Android 360 × 780', porte: 'web', ecran: { width: 360, height: 780 }, zones: null };

const HORS = 'Pas de connexion. Elenchos réessaie tout seul.';
const MUET = 'Elenchos ne répond pas. Réessaie dans un moment.';
const PAS_ENVOYE = 'Pas encore envoyé. Garde Elenchos ouvert : il réessaie.';

const v = (id: string, pseudo: string, rond: string): Visage => ({ id, pseudo, rond });
const THOMAS = v('m-thomas', 'Thomas', 'T');
const NEUF = [THOMAS, v('h', 'Hugo', 'H'), v('i', 'Inès', 'I'), v('p', 'Paul', 'P'), v('l', 'Léa', 'L'), v('m', 'Marc', 'M'), v('z', 'Zoé', 'Z'),
  v('jb', 'Jean-Baptiste', 'JB'), v('as', 'Anne-Sophie', 'AS')];
const R110 = (n: number) => `Raison numéro ${n} : une phrase longue qui remplit tout le format permis, cent dix signes au plus, pas un de plus.`.slice(0, 110);
const L90 = (n: number) => `Ligne ${n} du résumé, aussi longue que le format le permet : quatre-vingt-dix signes au plus.`.slice(0, 90);
const T60 = 'Un titre aussi long que le format le permet, soixante signes';
const PIRE: TexteARepondre = { id: 'T06', titre: T60, lignes: [L90(1), L90(2), L90(3)], raisons: [1, 2, 3, 4].map((r) => ({ rang: r as 1, texte: R110(r) })) };
const DEUX_CERCLES = [{ nom: 'Famille', etat: 'en_cours' as const }, { nom: 'Amis', etat: 'a_venir' as const }];

/** Les trois étapes, au plus chargé, avec « Revoir la révélation › » et le défi à finir. */
const DEVINER: Aujourdhui = {
  jour: 'jeudi', repere: { deviner: 'en_cours', repondre: 'a_venir', cercles: DEUX_CERCLES }, bandeau: null, arrivee: null, revoirRevelation: 'revoir',
  etape: {
    type: 'deviner', ouverte: true, cercle: { id: 'c-famille', nom: 'Famille' }, rang: 1, total: 2,
    texteHier: { id: 'T04', titre: T60, lignes: ['Une ligne.', 'Une autre.', 'Une dernière.'] }, proposes: NEUF,
    cartes: [
      { id: 'k1', position: 1, raison: { rang: 1, texte: R110(1) }, pose: null, pourquoi: null, passee: false },
      { id: 'k2', position: 5, raison: { rang: 2, texte: R110(2) }, pose: null, pourquoi: null, passee: false },
      { id: 'k3', position: 1, raison: 'cachee', pose: null, pourquoi: null, passee: false },
    ],
    raisonsHier: [1, 2, 3, 4].map((r) => ({ rang: r as 1, texte: R110(r) })),
  } satisfies EtapeDeviner,
};
const REPONDRE: Aujourdhui = {
  jour: 'jeudi', repere: { deviner: 'fait', repondre: 'en_cours', cercles: [] }, bandeau: null, arrivee: null, revoirRevelation: 'revoir',
  etape: { type: 'repondre', rienADeviner: null, texte: PIRE },
};
const SIX = [v('a', 'Hugo', 'H'), v('b', 'Inès', 'I'), v('c', 'Paul', 'P'), v('d', 'Léa', 'L'), v('e', 'Marc', 'M'), v('f', 'Zoé', 'Z')];
const ATTENTE: Aujourdhui = {
  jour: 'jeudi', repere: { deviner: 'fait', repondre: 'fait', cercles: [{ nom: 'Famille', etat: 'fait' }, { nom: 'Amis', etat: 'fait' }] }, bandeau: null, arrivee: null,
  revoirRevelation: 'revoir',
  etape: { type: 'en_attendant', phraseDuJour: 'Aujourd’hui, tu as fait passer la solidarité collective avant la responsabilité individuelle.',
    compteARebours: 'revelation', ceSoir: 'cartes', dejaJoue: [{ cercle: 'Famille', visages: SIX }, { cercle: 'Amis', visages: [v('g', 'Léa', 'L')] }] },
};

/** Le répondeur : l'état, Aujourd'hui ; `muet` : plus de réponse du tout. */
function repondeur(a: Aujourdhui, web: boolean) {
  const s = { muet: false };
  const ETAT: Etat = {
    session: 'compte', parcours: { etape: 'jeu' }, accordAJour: true, revelationAOuvrir: false, annonces: [], defi: { invitant: THOMAS, faits: 3 },
    voies: web ? { apple: false, google: true, email: false } : { apple: true, google: false, email: false },
    message: { disponible: true },
  };
  const api = (d: Demande) => {
    if (s.muet) return null;
    switch (d.route) {
      case 'GET /api/etat': return enveloppe(ETAT);
      case 'GET /api/aujourdhui': return enveloppe(a);
      default: return d.route.startsWith('POST') ? enveloppe({ note: true }) : erreur('introuvable', 404);
    }
  };
  return { s, api };
}
async function ouvrir(f: Format, api: Repondeur, web: { ouvrir?: string; jeton?: string } = { jeton: 'C'.repeat(43) },
  pont: { jeton?: string; adresseAuLancement?: string } = { jeton: 'j'.repeat(43) }): Promise<PageOuverte> {
  const o = f.porte === 'web'
    ? await ouvrirPage({ porte: 'web', taille: 'android360', theme: 'clair', api, web: { ...web, notifications: 'accordees' } })
    : await ouvrirPage({ taille: 'iphoneSE', theme: 'clair', ecran: f.ecran, api, pont: { ...pont, accord: 'granted' } });
  if (f.porte === 'web') await o.page.setViewportSize(f.ecran);
  if (f.zones) {
    const cdp = await o.contexte.newCDPSession(o.page);
    await cdp.send('Emulation.setSafeAreaInsetsOverride' as never, { insets: f.zones } as never);
  }
  return o;
}

const attendre = async (page: Page, js: string) => {
  for (let i = 0; i < 60; i += 1) { if (await page.evaluate(js)) return; await page.waitForTimeout(100); }
  assert.fail(`jamais : ${js}`);
};
/** Le téléphone perd le réseau, puis le retrouve. */
const sansReseau = (page: Page) => page.evaluate("Object.defineProperty(navigator, 'onLine', { configurable: true, get: () => false }); window.dispatchEvent(new Event('offline'))");
const avecReseau = (page: Page) => page.evaluate("Object.defineProperty(navigator, 'onLine', { configurable: true, get: () => true }); window.dispatchEvent(new Event('online'))");
const posee = async (page: Page) => { await page.evaluate('document.fonts.ready.then(() => undefined)'); await page.waitForTimeout(120); };

/** L'en-tête, ce qui dépasse, et l'espace libre sous le contenu, au-dessus de la marge intérieure du bas. */
const lire = (page: Page) => page.evaluate(`(() => {
  const c = document.querySelector('section.ecran > .corps'); const hd = c.querySelector(':scope > .hd');
  const auto = [...c.querySelectorAll('.texte-du-jour')]; auto.forEach((e) => { e.style.marginBlock = '0px'; });
  const fin = Math.min(innerHeight, c.getBoundingClientRect().top + c.clientHeight);
  const libre = Math.round(fin - parseFloat(getComputedStyle(c).paddingBottom) - Math.max(...[...c.children].map((e) => e.getBoundingClientRect().bottom)));
  const deborde = c.scrollHeight - c.clientHeight; auto.forEach((e) => { e.style.marginBlock = ''; });
  const m = hd && hd.querySelector(':scope > .reseau-entete'); const r = document.createRange(); if (m) r.selectNodeContents(m);
  const titre = hd && hd.querySelector(':scope > .hd-titre');
  return {
    hd: hd ? Math.round(hd.getBoundingClientRect().height) : null, libre: deborde > 0 ? -deborde : libre,
    message: m ? { texte: m.textContent, role: m.getAttribute('role'), live: m.getAttribute('aria-live'),
      lignes: new Set([...r.getClientRects()].filter((x) => x.width > 0).map((x) => Math.round(x.top))).size } : null,
    titreVu: titre ? titre.getBoundingClientRect().width > 2 : null, titre: titre ? titre.textContent : null,
    revoir: document.querySelectorAll('section.ecran .hd > .rouvrir').length, bandeau: document.querySelectorAll('.bandeau-reseau').length,
    defi: [...document.querySelectorAll('section.ecran button')].some((b) => b.textContent.startsWith('Défi de Thomas')),
  };
})()`) as Promise<{ hd: number | null; libre: number; message: { texte: string; role: string; live: string; lignes: number } | null; titreVu: boolean | null;
  titre: string | null; revoir: number; bandeau: number; defi: boolean }>;

/** Les états du système posés dans une ligne : le dessin du bandeau (lotA-captures-da.md, partie 2), fond de carte,
 *  2 px de fond et un filet fin au-dessus, un filet fin collé au-dessous, sans côtés (deux ombres décalées, aucun
 *  contour ; lotA-bande-details-da.md, partie 5), d'un bord de l'écran à l'autre ; jamais sur une ligne vide ni sur une
 *  phrase du jeu. */
const bandes = (page: Page) => page.evaluate(`(() => {
  const couleur = (v) => { const t = document.createElement('span'); t.style.color = 'var(' + v + ')'; document.body.append(t); const c = getComputedStyle(t).color; t.remove(); return c; };
  const fond = couleur('--fill'); const filet = couleur('--line');
  const ombres = fond + ' 0px -2px 0px 0px, ' + filet + ' 0px -3px 0px 0px, ' + filet + ' 0px 1px 0px 0px';
  return [...document.querySelectorAll('section.ecran .reseau-sur-place')].map((e) => { const s = getComputedStyle(e); const r = e.getBoundingClientRect();
    return { texte: e.textContent, dessin: s.backgroundColor === fond && s.outlineStyle === 'none' && s.boxShadow === ombres && Math.round(r.left) === 0 && Math.round(r.right) === innerWidth }; });
})()`) as Promise<{ texte: string; dessin: boolean }[]>;

/** L'air entre le filet du bas de la bande de l'en-tête (1 px collé à la ligne) et l'anneau du rond allumé de la frise
 *  (son ombre pleine, la première) : 2 px au moins (lotA-bande-details-da.md, partie 4). */
const airAuHalo = (page: Page) => page.evaluate(`(() => {
  const e = document.querySelector('.hd > .reseau-entete'); const bas = e.getBoundingClientRect().bottom + 1;
  const ronds = [...document.querySelectorAll('section.ecran .station .rond-etape')].filter((r) => getComputedStyle(r).boxShadow !== 'none');
  return ronds.map((r) => Math.round((r.getBoundingClientRect().top - parseFloat(getComputedStyle(r).boxShadow.split(' 0px 0px 0px ')[1] ?? '0') - bas) * 100) / 100);
})()`) as Promise<number[]>;

describe('sur les trois étapes d’Aujourd’hui, le message du réseau prend la ligne de l’en-tête', () => {
  const ETAPES: [string, Aujourdhui][] = [['deviner', DEVINER], ['repondre', REPONDRE], ['en_attendant', ATTENTE]];
  for (const f of [SE, A640, A360]) {
    test(`${f.nom} : une ligne, à la hauteur du titre ; le titre pour VoiceOver ; « Revoir » s’en va, puis tout revient ; rien ne défile de plus`, async () => {
      for (const [nom, a] of ETAPES) {
        const { api } = repondeur(a, f.porte === 'web');
        const o = await ouvrir(f, api);
        try {
          await attendreEcran(o.page, nom);
          await posee(o.page);
          const avant = await lire(o.page);
          assert.equal(avant.revoir, 1, nom);
          await sansReseau(o.page);
          await attendre(o.page, `document.querySelector('.hd > .reseau-entete') !== null`);
          await posee(o.page);
          const hors = await lire(o.page);
          assert.deepEqual(hors.message, { texte: HORS, role: 'status', live: 'polite', lignes: 1 }, nom);
          assert.deepEqual(await bandes(o.page), [{ texte: HORS, dessin: true }], `${nom} : le dessin du bandeau`);
          const air = await airAuHalo(o.page);
          assert.equal(air.length, 1, `${nom} : un rond allumé`);
          assert.ok((air[0] ?? 0) >= 2, `${nom} : ${air[0]} px entre le filet et l’anneau du rond allumé`);
          assert.equal(hors.hd, avant.hd, `${nom} : la ligne garde sa hauteur`);
          assert.equal(hors.libre, avant.libre, `${nom} : la place libre ne change pas`);
          assert.ok(hors.libre >= 0, `${nom} : ${hors.libre}`);
          assert.equal(hors.titreVu, false, nom);
          assert.equal(hors.titre, avant.titre, nom);
          assert.equal(await o.page.getByRole('heading', { name: /^Aujourd’hui\s·\sjeudi$/ }).count(), 1, `${nom} : VoiceOver lit le titre`);
          assert.equal(hors.revoir, 0, nom);
          assert.equal(hors.bandeau, 0, nom);
          assert.equal(hors.defi, avant.defi, `${nom} : la ligne du défi reste`);
          assert.deepEqual(await verifierEcran(o.page), [], nom);
          // Le réseau revient : le titre, « Revoir », plus de message.
          await avecReseau(o.page);
          await attendre(o.page, `document.querySelector('.hd > .reseau-entete') === null`);
          const apres = await lire(o.page);
          assert.equal(apres.titreVu, true, nom);
          assert.equal(apres.revoir, 1, nom);
          assert.equal(apres.libre, avant.libre, nom);
          assert.deepEqual(await bandes(o.page), [], nom);
          assert.deepEqual(o.erreurs, [], nom);
        } finally {
          await o.fermer();
        }
      }
    });
  }

  test('le serveur muet prend la même place, et sa phrase, sur une ligne aux deux largeurs ; les autres onglets gardent le bandeau en haut', async () => {
    // Sa phrase tient sur une ligne (lotA-trois-defilements-ux.md, cas 1) : la ligne de l'en-tête garde sa hauteur.
    for (const f of [A640, SE]) {
      const { s, api } = repondeur(DEVINER, f.porte === 'web');
      const o = await ouvrir(f, api);
      try {
        await attendreEcran(o.page, 'deviner');
        await posee(o.page);
        const avant = await lire(o.page);
        s.muet = true;
        await o.page.evaluate("window.dispatchEvent(new Event('online'))");
        await attendre(o.page, `document.querySelector('.hd > .reseau-entete') !== null`);
        await posee(o.page);
        const l = await lire(o.page);
        assert.equal(l.message?.texte, MUET, f.nom);
        assert.equal(l.message?.lignes, 1, f.nom);
        assert.equal(l.hd, avant.hd, `${f.nom} : la ligne garde sa hauteur`);
      } finally {
        await o.fermer();
      }
    }
    const { s, api } = repondeur(DEVINER, false);
    const o = await ouvrir(SE, api);
    try {
      await attendreEcran(o.page, 'deviner');
      s.muet = true;
      await o.page.evaluate("window.dispatchEvent(new Event('online'))");
      await attendre(o.page, `document.querySelector('.hd > .reseau-entete') !== null`);
      const l = await lire(o.page);
      assert.equal(l.message?.texte, MUET);
      assert.equal(l.titreVu, false);
      assert.equal(l.revoir, 0);
      assert.equal(l.bandeau, 0);
      // Le Cercle : pas une étape d'Aujourd'hui ; le bandeau, en haut, comme avant.
      await o.page.getByRole('button', { name: 'Le Cercle' }).click();
      await attendre(o.page, `document.querySelector('.bandeau-reseau') !== null`);
      assert.equal(await o.page.locator('.bandeau-reseau').innerText(), MUET);
      assert.equal(await o.page.locator('.reseau-entete').count(), 0);
    } finally {
      await o.fermer();
    }
  });
});

describe('l’ordre de la ligne de l’en-tête : le réseau ou le serveur muet, puis « Tu as rejoint {nom}. », puis le titre', () => {
  // Revue de Cohérence (lotA-coupes-retouches-coherence.md, partie 2) : une règle, un test par conflit. Le titre contre
  // la phrase d'arrivée : aujourdhui-attente.test.ts.
  const ARRIVEE: Aujourdhui = { ...ATTENTE, arrivee: { cercle: { id: 'c-amis', nom: 'Amis' } } };
  const PHRASE = 'Tu as rejoint Amis.';
  const VU = 'POST /api/vu {"objet":"arrivee","cercle":"c-amis"}';
  /** Le répondeur, avec un journal des « vu » ; `etatCoupe` : seul l'état ne répond plus (le serveur muet, Aujourd'hui
   *  relu quand même). */
  function journalise(a: Aujourdhui) {
    const s = { a, etatCoupe: false, vus: [] as string[] };
    const { api: base } = repondeur(a, false);
    const api = (d: Demande) => {
      if (d.route === 'POST /api/vu') s.vus.push(`${d.route} ${JSON.stringify(d.corps)}`);
      if (d.route === 'GET /api/etat' && s.etatCoupe) return null;
      if (d.route === 'GET /api/aujourdhui') return enveloppe(s.a);
      return base(d);
    };
    return { s, api };
  }
  const ligne = (page: Page) => page.evaluate(`(() => { const hd = document.querySelector('section.ecran .corps > .hd');
    return { reseau: hd.querySelector('.reseau-entete')?.textContent ?? null, arrivee: hd.querySelector('.entete-arrivee')?.textContent ?? null,
      titreVu: !hd.querySelector('h1').classList.contains('cache-a-l-oeil'), titreLu: hd.querySelector('h1').textContent.replace(/\\s+/g, ' ') }; })()`) as
    Promise<{ reseau: string | null; arrivee: string | null; titreVu: boolean; titreLu: string }>;

  test('sans réseau : le message tient la ligne, la phrase d’arrivée s’efface ; le réseau revenu, elle revient, notée vue une fois', async () => {
    const { s, api } = journalise(ARRIVEE);
    const o = await ouvrir(SE, api);
    try {
      await attendreEcran(o.page, 'en_attendant');
      await attendre(o.page, `document.querySelector('.hd > .entete-arrivee') !== null`);
      assert.deepEqual(await ligne(o.page), { reseau: null, arrivee: PHRASE, titreVu: false, titreLu: 'Aujourd’hui · jeudi' });
      await sansReseau(o.page);
      await attendre(o.page, `document.querySelector('.hd > .reseau-entete') !== null`);
      assert.deepEqual(await ligne(o.page), { reseau: HORS, arrivee: null, titreVu: false, titreLu: 'Aujourd’hui · jeudi' });
      await avecReseau(o.page);
      await attendre(o.page, `document.querySelector('.hd > .reseau-entete') === null`);
      assert.deepEqual(await ligne(o.page), { reseau: null, arrivee: PHRASE, titreVu: false, titreLu: 'Aujourd’hui · jeudi' });
      assert.deepEqual(s.vus, [VU]);
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });

  test('le serveur muet tient la ligne quand la phrase arrive : elle attend, sans être notée vue ; le serveur revenu, elle se montre', async () => {
    const { s, api } = journalise(ATTENTE);
    const o = await ouvrir(SE, api);
    try {
      await attendreEcran(o.page, 'en_attendant');
      await posee(o.page);
      assert.deepEqual(await ligne(o.page), { reseau: null, arrivee: null, titreVu: true, titreLu: 'Aujourd’hui · jeudi' });
      // Aujourd'hui relu apporte la phrase ; l'état ne répond pas : le serveur muet tient la ligne.
      s.a = ARRIVEE;
      s.etatCoupe = true;
      await o.page.evaluate("window.dispatchEvent(new Event('online'))");
      await attendre(o.page, `document.querySelector('.hd > .reseau-entete') !== null`);
      await posee(o.page);
      assert.deepEqual(await ligne(o.page), { reseau: MUET, arrivee: null, titreVu: false, titreLu: 'Aujourd’hui · jeudi' });
      assert.deepEqual(s.vus, [], 'pas montrée, pas notée vue');
      s.etatCoupe = false;
      await o.page.evaluate("window.dispatchEvent(new Event('online'))");
      await attendre(o.page, `document.querySelector('.hd > .entete-arrivee') !== null`);
      assert.deepEqual(await ligne(o.page), { reseau: null, arrivee: PHRASE, titreVu: false, titreLu: 'Aujourd’hui · jeudi' });
      assert.deepEqual(s.vus, [VU]);
      assert.deepEqual(o.erreurs.filter((e) => !e.includes('net::ERR')), []);
    } finally {
      await o.fermer();
    }
  });
});

describe('sur les écrans de passage, le message du réseau s’écrit dans la ligne d’avis', () => {
  test('la raison de Répondre : la phrase au-dessus de « Valider », rien ne défile de plus ; « Pas encore envoyé… » prend sa place ; la position garde le bandeau', async () => {
    const { s, api } = repondeur({ ...REPONDRE, revoirRevelation: null }, false);
    const o = await ouvrir(SE, api);
    try {
      await attendreEcran(o.page, 'repondre');
      await o.page.getByRole('button', { name: 'Donner mon avis' }).click();
      await attendreEcran(o.page, 'avis');
      // « Ton avis ? » n'est pas sur la liste : le bandeau en haut.
      await sansReseau(o.page);
      await attendre(o.page, `document.querySelector('.bandeau-reseau') !== null`);
      await avecReseau(o.page);
      await attendre(o.page, `document.querySelector('.bandeau-reseau') === null`);
      await o.page.getByRole('button', { name: 'Favorable', exact: true }).click();
      await o.page.getByRole('button', { name: 'Suivant' }).click();
      await attendreEcran(o.page, 'raison');
      await o.page.locator('section.ecran .opt').nth(1).click();
      await posee(o.page);
      const avant = await lire(o.page);
      await sansReseau(o.page);
      await attendre(o.page, `document.querySelector('section.ecran > .bas > .avis-ligne').textContent !== ''`);
      assert.equal(await o.page.locator('section.ecran > .bas > .avis-ligne').innerText(), HORS);
      assert.deepEqual(await bandes(o.page), [{ texte: HORS, dessin: true }]);
      assert.equal(await o.page.locator('.bandeau-reseau, .reseau-entete').count(), 0);
      assert.equal((await lire(o.page)).libre, avant.libre);
      assert.deepEqual(await verifierEcran(o.page), []);
      // « Valider » sans réseau : le geste ne part pas, sa phrase prend la ligne.
      s.muet = true;
      await o.page.getByRole('button', { name: 'Valider' }).click();
      await attendre(o.page, `document.querySelector('section.ecran > .bas > .avis-ligne').textContent === ${JSON.stringify(PAS_ENVOYE)}`);
      // « Pas encore envoyé… » garde le dessin : un état du réseau se voit toujours.
      assert.deepEqual(await bandes(o.page), [{ texte: PAS_ENVOYE, dessin: true }]);
      assert.equal(await o.page.locator('.bandeau-reseau, .reseau-entete').count(), 0);
      assert.equal((await lire(o.page)).libre, avant.libre);
    } finally {
      await o.fermer();
    }
  });

  // Le défi : la raison, le pari, la révélation ; et la réponse reprise d'un joueur déjà inscrit.
  const JB = v('m-jb', 'Jean-Baptiste', 'JB');
  const LIGNE_COURTE = 'Le 9\u00a0octobre 2026, à l’Assemblée nationale. Le Sénat devait encore voter.';
  const defi = (reprise: ReponseAffichee | null, ligne: string = LIGNE_COURTE) => {
    const lien: Extract<LienOuvert, { etat: 'ouvert' }> = { etat: 'ouvert', mode: 'invite', invitant: JB, dejaInscrit: reprise !== null, premierTexte: PIRE, reprise };
    let session: 'aucune' | 'provisoire' | 'compte' = reprise !== null ? 'compte' : 'aucune';
    return (d: Demande) => {
      switch (d.route) {
        case 'GET /api/etat': return enveloppe({ session, accordAJour: true, revelationAOuvrir: false, annonces: [], defi: null, voies: { apple: true, google: false, email: false },
          message: { disponible: true }, parcours: session === 'compte' ? { etape: 'jeu' } : session === 'aucune' ? { etape: 'dehors' } : { etape: 'entree', mode: 'invite', invitant: JB, faits: 0 } });
        case 'GET /api/entree': return enveloppe({ etat: 'texte', mode: 'invite', invitant: JB, rang: 1, texte: PIRE, reprise });
        case 'POST /api/lien': return enveloppe(lien);
        case 'GET /api/accord': return enveloppe({ version: '1', ...composerLaCarte('Prénom Nom') });
        case 'POST /api/accord': session = 'provisoire'; return enveloppe({ jeton: 'P'.repeat(43) });
        case 'POST /api/entree/repondre': return enveloppe({ rang: 1, pari: { position: 2, verdict: 'juste' },
          reponseInvitant: { position: 2, raison: { rang: 1, texte: R110(1) } }, vote: { titre: 'Texte adopté.', ligne },
          auteurTexte: 'Proposé par Marie-Charlotte Dupontel-Vandenberghe, députée, Groupe Gauche démocrate et républicaine.',
          taRaison: `Ta raison, «\u00a0${R110(2)}\u00a0», était l’argument de Jean-Baptiste Lefebvrier, député, Groupe Libertés, indépendants, outre-mer et territoires.` });
        default: return d.route.startsWith('POST') ? enveloppe({ note: true }) : erreur('introuvable', 404);
      }
    };
  };
  /** Sur l'écran posé : sans réseau, la phrase dans la ligne d'avis, ni bandeau ni place perdue ; puis le réseau revient. */
  const verifierLaLigne = async (page: Page, nom: string) => {
    await attendreEcran(page, nom);
    await page.waitForSelector(`section.ecran[data-ecran="${nom}"] :is(h1, h2)`);
    await posee(page);
    const avant = await lire(page);
    await sansReseau(page);
    await attendre(page, `[...document.querySelectorAll('section.ecran .avis-ligne')].some((l) => l.textContent === ${JSON.stringify(HORS)})`);
    await posee(page);
    assert.equal(await page.locator('.bandeau-reseau, .reseau-entete').count(), 0, nom);
    // Le dessin sur la seule phrase du réseau : ni sur une phrase du jeu (« Elle vaut aussi pour ce défi. »), ni ailleurs.
    assert.deepEqual(await bandes(page), [{ texte: HORS, dessin: true }], nom);
    const l = await lire(page);
    assert.equal(l.libre, avant.libre, nom);
    assert.ok(l.libre >= 0, `${nom} : ${l.libre}`);
    assert.deepEqual(await verifierEcran(page), [], nom);
    await avecReseau(page);
    await attendre(page, `![...document.querySelectorAll('section.ecran .avis-ligne')].some((l) => l.textContent === ${JSON.stringify(HORS)})`);
    // La ligne rendue vide ne garde pas le dessin.
    assert.deepEqual(await bandes(page), [], nom);
  };
  test('le pari du défi : « Voir sa réponse » qui ne part pas ; « Pas encore envoyé… » dans la ligne d’avis, avec la bande', async () => {
    // Une ligne du défi est une place dessinée par la Direction artistique : la bande y vaut (revue de code du quatrième
    // tour du lot A, constat 1).
    const lien = `#lien=${'L'.repeat(43)}`;
    const base = defi(null);
    const api = (d: Demande) => (d.route === 'POST /api/entree/repondre' ? null : base(d));
    const o = await ouvrir(SE, api, { ouvrir: `/jouer/${lien}` }, { adresseAuLancement: `${ADRESSE}/invitation${lien}` });
    try {
      await attendreEcran(o.page, 'entree_texte');
      await o.page.getByRole('button', { name: 'Donner mon avis' }).click();
      await attendreEcran(o.page, 'entree_avis');
      await o.page.getByRole('button', { name: 'Très favorable' }).click();
      await attendreEcran(o.page, 'entree_carte');
      await o.page.getByRole('button', { name: 'J’ai 15 ans ou plus, j’accepte' }).click();
      await attendreEcran(o.page, 'entree_avis');
      await o.page.getByRole('button', { name: 'Suivant' }).click();
      await attendreEcran(o.page, 'entree_raison');
      await o.page.locator('section.ecran .opt').nth(1).click();
      await o.page.getByRole('button', { name: 'Valider' }).click();
      await attendreEcran(o.page, 'entree_pari');
      await o.page.locator('section.ecran .opt').nth(1).click();
      await o.page.getByRole('button', { name: 'Voir sa réponse' }).click();
      await attendre(o.page, `[...document.querySelectorAll('section.ecran .avis-ligne')].some((l) => l.textContent === ${JSON.stringify(PAS_ENVOYE)})`);
      assert.deepEqual(await bandes(o.page), [{ texte: PAS_ENVOYE, dessin: true }]);
    } finally {
      await o.fermer();
    }
  });

  for (const f of [SE, A640]) {
    test(`${f.nom} : le défi, au pire ; la raison, le pari, la révélation, puis la réponse reprise`, async () => {
      const lien = `#lien=${'L'.repeat(43)}`;
      let o = await ouvrir(f, defi(null), { ouvrir: `/jouer/${lien}` }, { adresseAuLancement: `${ADRESSE}/invitation${lien}` });
      try {
        await attendreEcran(o.page, 'entree_texte');
        await o.page.getByRole('button', { name: 'Donner mon avis' }).click();
        await attendreEcran(o.page, 'entree_avis');
        await o.page.getByRole('button', { name: 'Très favorable' }).click();
        await attendreEcran(o.page, 'entree_carte');
        await o.page.getByRole('button', { name: 'J’ai 15 ans ou plus, j’accepte' }).click();
        await attendreEcran(o.page, 'entree_avis');
        await o.page.getByRole('button', { name: 'Suivant' }).click();
        await attendreEcran(o.page, 'entree_raison');
        await o.page.locator('section.ecran .opt').nth(1).click();
        await verifierLaLigne(o.page, 'entree_raison');
        await o.page.getByRole('button', { name: 'Valider' }).click();
        await attendreEcran(o.page, 'entree_pari');
        await o.page.locator('section.ecran .opt').nth(1).click();
        await verifierLaLigne(o.page, 'entree_pari');
        await o.page.getByRole('button', { name: 'Voir sa réponse' }).click();
        await verifierLaLigne(o.page, 'entree_revele');
        assert.deepEqual(o.erreurs, []);
      } finally {
        await o.fermer();
      }
      o = await ouvrir(f, defi({ position: 1, raison: { rang: 3, texte: R110(3) } }), { ouvrir: `/jouer/${lien}`, jeton: 'C'.repeat(43) },
        { adresseAuLancement: `${ADRESSE}/invitation${lien}`, jeton: 'C'.repeat(43) });
      try {
        await verifierLaLigne(o.page, 'entree_reprise');
      } finally {
        await o.fermer();
      }
    });
  }

  // 1.6 avec les plus longues lignes datées du lot servi (Contenu, 27 décembre 2026 : la plus longue fait 154 signes, un
  // amendement retiré le jour même ; puis les amendements adoptés, le Sénat encore à voter, de 146 à 150), par la vraie
  // fonction, à la date la plus longue (« 30 septembre 2025 » : 156 et 151 signes), les autres champs au pire cas.
  // Elles tiennent en 375 × 667 depuis que 1.6 prend les écarts des écrans du défi sous 700 px de haut (style.css ;
  // ligne-datee-18h-da.md). En 360 × 640 et en 320 × 568, elles débordent encore : chiffres dans le rapport du
  // constructeur (ligne-datee-18h, après revue), à trancher ; elles ne sont donc pas ici.
  test('iPhone SE 375 × 667 : l’entrée révélée, avec les plus longues lignes datées du lot, ne défile pas', async () => {
    const V = (etape: 'navette' | 'aucune', suite: 'texte_retire' | null) =>
      voteAffiche({ objet: 'amendement', issue: 'adopte', etape, date: '2025-09-30', suite, rejetDeProcedure: false }).ligne;
    for (const ligne of [V('aucune', 'texte_retire'), V('navette', null)]) {
      const lien = `#lien=${'L'.repeat(43)}`;
      const o = await ouvrir(SE, defi(null, ligne), { ouvrir: `/jouer/${lien}` }, { adresseAuLancement: `${ADRESSE}/invitation${lien}` });
      try {
        await attendreEcran(o.page, 'entree_texte');
        await o.page.getByRole('button', { name: 'Donner mon avis' }).click();
        await attendreEcran(o.page, 'entree_avis');
        await o.page.getByRole('button', { name: 'Très favorable' }).click();
        await attendreEcran(o.page, 'entree_carte');
        await o.page.getByRole('button', { name: 'J’ai 15 ans ou plus, j’accepte' }).click();
        await attendreEcran(o.page, 'entree_avis');
        await o.page.getByRole('button', { name: 'Suivant' }).click();
        await attendreEcran(o.page, 'entree_raison');
        await o.page.locator('section.ecran .opt').nth(1).click();
        await o.page.getByRole('button', { name: 'Valider' }).click();
        await attendreEcran(o.page, 'entree_pari');
        await o.page.locator('section.ecran .opt').nth(1).click();
        await o.page.getByRole('button', { name: 'Voir sa réponse' }).click();
        await attendreEcran(o.page, 'entree_revele');
        await o.page.waitForSelector('section.ecran[data-ecran="entree_revele"] :is(h1, h2)');
        await posee(o.page);
        const tout = (await o.page.locator('section.ecran').innerText()).replace(/\s+/g, ' ');
        assert.ok(tout.includes(ligne.replace(/\s+/g, ' ')), `la ligne datée à l’écran : « ${tout} »`);
        const l = await lire(o.page);
        assert.ok(l.libre >= 0, `${[...ligne].length} signes : ${l.libre} px`);
        assert.deepEqual(await verifierEcran(o.page), []);
        assert.deepEqual(o.erreurs, []);
      } finally {
        await o.fermer();
      }
    }
  });
});
