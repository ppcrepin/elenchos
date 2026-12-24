// « Qui, durée, droits » en pages (D-115, point 2 ; mots-jeu-entier.md, partie 10.5 ; public/ecrans/droits-pages.js),
// dans Chromium, le réglage `QDD_EN_PAGES` allumé pour l'essai (Juridique a confirmé la forme dessinée ; il reste éteint
// jusqu'à l'intégration 3, avec le texte de la partie 10.1 du fichier des mots) :
// - l'ouverture, dans les Réglages : « ← Tes données », le titre, l'« En bref » avec ses blancs, puis les onze titres,
//   soulignés, lus comme une liste nommée « Sommaire », les « · » cachés de VoiceOver ; les onze s'ouvrent (la
//   condition de Juridique) ;
// - une partie : « ← Qui, durée, droits », son titre répété, « 1 sur 3 » s'il le faut ; ses lignes, toutes, dans
//   l'ordre, jamais coupées ; en bas « ← Retour » dès le deuxième écran et « Suivant › » sauf sur le dernier, cachés
//   sinon ; chaque écran tient avec la marge du garde-fou de D-112, à l'iPhone SE, barre d'état comprise ; la main sur
//   la première ligne après un tour ; la coupe refaite quand la fenêtre change de taille ; le texte agrandi : plus
//   d'écrans, une ligne au moins par écran ;
// - dans la feuille de la carte d'accord : les mêmes écrans, sans les onglets ; « Fermer » en haut à droite sur chaque
//   écran, à la même place, seul sur la rangée de l'ouverture ; il ramène à la carte et à ses deux boutons.

import assert from 'node:assert/strict';
import { after, describe, test } from 'node:test';
import type { Etat } from '../../src/contrat.ts';
// @ts-expect-error -- un module de l'interface, vérifié par tsconfig.interface.json, sans déclaration pour les tests.
import { TEXTES as TEXTES_PAGE } from '../../public/textes.js';
import { ADRESSE, attendreEcran, attendreEcranCharge, enveloppe, erreur, fermerLesNavigateurs, ouvrirPage, verifierEcran, type Demande, type PageOuverte, type Theme } from './harnais.ts';

after(fermerLesNavigateurs);

const COMPTE = 'C'.repeat(43);
const EN_PAGES = { fichier: 'ecrans/droits-pages.js', de: 'export const QDD_EN_PAGES = false;', par: 'export const QDD_EN_PAGES = true;' };
/** Un nom de 30 signes et une adresse de 40 et plus (mots-jeu-entier.md, 10.5, précisions de Juridique). */
const DROITS = { responsable: 'Camille-Alexandrine Exemple-Du', prenom: 'Camille-Alexandrine', contact: 'contact-elenchos-k4-longue@exemple.invalid' };
type Mots = { reglages: { n6: { titre: string; enBref: readonly string[]; sections: readonly { titre: string; lignes: readonly string[] }[] } }; entree: { carte: { accepter: string; refuser: string } } };
const TEXTES = TEXTES_PAGE as Mots;
const N = TEXTES.reglages.n6;
const TITRES = N.sections.map((s) => s.titre);
const POURQUOI = N.sections[1] ?? { titre: '', lignes: [] };
/** Les lignes d'une partie, blancs remplis, espaces comparés sans les insécables. */
const plat = (s: string) => s.replace(/[\u00a0\u202f]/g, ' ').replace(/\s+/g, ' ').trim();
const remplie = (s: string) => plat(s.replace('{responsable}', DROITS.responsable).replace('{prenom}', DROITS.prenom).replace('{contact}', DROITS.contact));

function serveur() {
  const etat = (session: Etat['session']): Etat => ({
    session, accordAJour: true, revelationAOuvrir: false, annonces: [], defi: null, voies: { apple: true, google: true, email: false },
    message: { disponible: true }, finDuTest: null, parcours: session === 'compte' ? { etape: 'jeu' } : { etape: 'dehors' },
  });
  return (d: Demande) => {
    switch (d.route) {
      case 'GET /api/etat': return enveloppe(etat(d.jeton === null ? 'aucune' : 'compte'));
      case 'GET /api/reglages': return enveloppe({ pseudo: 'Marie', voie: 'apple', cercles: [{ id: 'c1', nom: 'Famille' }], message: { actif: true }, mesures: { compter: true }, finDuTest: null });
      case 'GET /api/cercles': return enveloppe({ cercles: [{ id: 'c1', nom: 'Famille' }], peutCreer: true });
      case 'GET /api/droits': return enveloppe(DROITS);
      case 'POST /api/lien': return enveloppe({ etat: 'ouvert', mode: 'invite', invitant: { id: 'm', pseudo: 'Thomas', rond: 'T' }, dejaInscrit: false, reprise: null,
        premierTexte: { id: 'T01', titre: 'Bancs de l’essai', lignes: ['Une.', 'Deux.', 'Trois.'], raisons: [1, 2, 3, 4].map((rang) => ({ rang, texte: `Argument ${rang}.` })) } });
      case 'GET /api/accord': return enveloppe({ version: '1', empreinte: 'e'.repeat(64), titre: 'Avant ta première réponse', paragraphes: ['Tes réponses révèlent tes opinions politiques.', 'Seul ton cercle les voit.'] });
      default: return erreur('introuvable', 404);
    }
  };
}

/** Attendre qu'une expression, évaluée dans la page, soit vraie (la règle de la page refuse l'évaluation d'un texte que
 *  `waitForFunction` répète). */
async function attendre(p: PageOuverte, expression: string) {
  const fin = Date.now() + 5000;
  while (!(await p.page.evaluate(expression))) {
    if (Date.now() > fin) throw new Error(`attendu : ${expression}`);
    await p.page.waitForTimeout(25);
  }
}

/** L'iPhone SE de D-112, 375 × 667, barre d'état de 20 px (la taille `iphoneSE` du harnais est l'ancien, 320 × 568). */
async function ouvrirSE(o: { theme?: Theme; carte?: boolean; remplacer?: { fichier: string; de: string; par: string }[] } = {}): Promise<PageOuverte> {
  const p = await ouvrirPage({
    taille: 'iphoneSE', ecran: { width: 375, height: 667 }, theme: o.theme, api: serveur(), remplacer: o.remplacer ?? [EN_PAGES],
    pont: o.carte ? { jeton: null, adresseAuLancement: `${ADRESSE}/invitation#lien=${'L'.repeat(43)}` } : { jeton: COMPTE },
  });
  const cdp = await p.contexte.newCDPSession(p.page);
  await cdp.send('Emulation.setSafeAreaInsetsOverride' as never, { insets: { top: 20, bottom: 0 } } as never);
  return p;
}

async function versLOuverture(p: PageOuverte) {
  await attendreEcran(p.page, 'aujourdhui');
  await p.page.getByRole('button', { name: 'Moi', exact: true }).click();
  await attendreEcran(p.page, 'moi');
  await p.page.getByRole('button', { name: /^Réglages/ }).click();
  await attendreEcranCharge(p.page, 'reglages');
  await p.page.getByRole('button', { name: /^Tes données/ }).click();
  await p.page.getByRole('button', { name: /^Qui, durée, droits/ }).click();
  await p.page.locator('section.ecran[data-ecran="droits"] .sommaire-n6').waitFor();
}

async function versLaFeuille(p: PageOuverte) {
  await attendreEcran(p.page, 'entree_texte');
  await p.page.getByRole('button', { name: 'Favorable', exact: true }).click();
  await attendreEcran(p.page, 'entree_carte');
  await p.page.getByRole('button', { name: 'Qui, durée, droits' }).click();
  await p.page.locator('.feuille .sommaire-n6').waitFor();
}

/** La règle du garde-fou de D-112 : la zone (le corps, ou ce qui défile dans la feuille) tient avec 24 px de marge. */
async function tient(p: PageOuverte, zone: 'corps' | 'feuille') {
  const { contenu, visible } = await p.page.evaluate(`document.fonts.ready.then(() => {
    if (${JSON.stringify(zone)} === 'feuille') {
      const f = document.querySelector('.feuille-defile');
      const avant = f.style.height;
      f.style.height = '100000px';
      const visible = f.clientHeight;
      f.style.height = avant;
      return { contenu: f.scrollHeight, visible };
    }
    const c = document.querySelector('section.ecran > .corps');
    const visible = c.clientHeight;
    c.style.flex = 'none';
    const contenu = c.getBoundingClientRect().height;
    c.style.flex = '';
    return { contenu, visible };
  })`) as { contenu: number; visible: number };
  assert.ok(contenu <= visible - 24 + 1, `${Math.round(contenu)} px de contenu pour ${visible} px visibles`);
}

/** Les lignes de la partie sur l'écran, et ce qu'il porte : « n sur total », les gestes de page. */
async function lEcran(p: PageOuverte) {
  return p.page.evaluate(`(() => ({
    lignes: [...document.querySelectorAll('[data-ligne-n6]')].map((e) => e.textContent),
    page: document.querySelector('[data-ligne-n6]')?.previousElementSibling?.matches('.small')
      ? document.querySelector('[data-ligne-n6]').previousElementSibling.textContent : null,
    precedente: document.querySelectorAll('[data-page="precedente"]').length,
    suivante: document.querySelectorAll('[data-page="suivante"]').length,
    main: document.activeElement?.hasAttribute('data-ligne-n6') ? 'ligne' : document.activeElement?.tagName,
  }))()`) as Promise<{ lignes: string[]; page: string | null; precedente: number; suivante: number; main: string }>;
}

/** Où est la main (le focus, que suit VoiceOver) : le texte de l'élément, et s'il est un titre du sommaire. */
async function laMain(p: PageOuverte) {
  return p.page.evaluate(`(() => ({ texte: document.activeElement?.textContent ?? '', sommaire: document.activeElement?.closest('.sommaire-n6') !== null && document.activeElement?.tagName === 'BUTTON' }))()`) as Promise<{ texte: string; sommaire: boolean }>;
}

/** « ← Qui, durée, droits » depuis une partie : l'ouverture, la main sur le titre de la partie qu'on vient de lire
 *  (Juridique, qui-duree-droits-pages-juridique.md, 1.2, point 4). */
async function revenirAuSommaire(p: PageOuverte, lue: string) {
  await p.page.getByRole('button', { name: '← Qui, durée, droits' }).click();
  await p.page.locator('.sommaire-n6').waitFor();
  await attendre(p, `document.activeElement?.closest('.sommaire-n6') !== null`);
  assert.deepEqual(await laMain(p), { texte: lue, sommaire: true }, `la main sur « ${lue} », dans le sommaire`);
}

/** Le contraste de « n sur total » avec ce qui est derrière lui (WCAG 1.4.3, au moins 4,5 pour 1 ; Juridique,
 *  qui-duree-droits-pages-juridique.md, 1.2, point 5) : sa couleur calculée, et le premier fond opaque de ses parents. */
async function contrasteDeLaPage(p: PageOuverte): Promise<{ texte: string; fond: string; rapport: number }> {
  return p.page.evaluate(`(() => {
    const e = document.querySelector('[data-ligne-n6]').previousElementSibling;
    const rgb = (c) => c.match(/[\\d.]+/g).map(Number);
    let f = e;
    while (f && rgb(getComputedStyle(f).backgroundColor)[3] === 0) f = f.parentElement;
    const lum = (c) => { const [r, g, b] = rgb(c).slice(0, 3).map((x) => { const v = x / 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
    const texte = getComputedStyle(e).color;
    const fond = getComputedStyle(f ?? document.body).backgroundColor;
    const [a, b] = [lum(texte), lum(fond)].sort((x, y) => y - x);
    return { texte, fond, rapport: Math.round(((a + 0.05) / (b + 0.05)) * 100) / 100 };
  })()`) as Promise<{ texte: string; fond: string; rapport: number }>;
}

/** Toute une partie, écran par écran, par « Suivant › » : ce que porte chaque écran. */
async function lireLaPartie(p: PageOuverte, zone: 'corps' | 'feuille') {
  const ecrans: Awaited<ReturnType<typeof lEcran>>[] = [];
  for (;;) {
    await p.page.locator('[data-ligne-n6]').first().waitFor();
    await tient(p, zone);
    const e = await lEcran(p);
    ecrans.push(e);
    if (e.suivante === 0) break;
    await p.page.getByRole('button', { name: 'Suivant ›' }).click();
    await attendre(p, `document.activeElement?.hasAttribute('data-ligne-n6') && document.activeElement.textContent !== ${JSON.stringify(e.lignes[0])}`);
  }
  return ecrans;
}

/** Chaque ligne de « Pourquoi » une fois, dans l'ordre, entière ; « n sur total » ; les gestes de page à leur place. */
function verifierPourquoi(ecrans: Awaited<ReturnType<typeof lEcran>>[]) {
  assert.ok(ecrans.length >= 2, `« Pourquoi » ne tient pas sur un écran de l'iPhone SE : ${ecrans.length}`);
  assert.deepEqual(ecrans.flatMap((e) => e.lignes).map(plat), POURQUOI.lignes.map(remplie), 'toutes les lignes, dans l’ordre, entières');
  ecrans.forEach((e, k) => {
    assert.ok(e.lignes.length >= 1);
    assert.equal(plat(e.page ?? ''), `${k + 1} sur ${ecrans.length}`);
    assert.equal(e.precedente, k > 0 ? 1 : 0, `« ← Retour » à l'écran ${k + 1}`);
    assert.equal(e.suivante, k < ecrans.length - 1 ? 1 : 0, `« Suivant › » à l'écran ${k + 1}`);
    if (k > 0) assert.equal(e.main, 'ligne', 'la main sur la première ligne, après un tour');
  });
}

describe('« Qui, durée, droits » en pages, dans les Réglages', () => {
  for (const theme of ['clair', 'sombre'] as Theme[]) {
    test(`l'ouverture, « Qui », « Pourquoi », à l'iPhone SE, ${theme}`, async () => {
      const p = await ouvrirSE({ theme });
      try {
        await versLOuverture(p);
        const ouverture = await p.page.evaluate(`(() => {
          const s = document.querySelector('.sommaire-n6');
          return {
            retour: document.querySelector('section.ecran .back')?.textContent,
            enBref: [...document.querySelectorAll('.box p')].map((e) => e.textContent),
            role: s.getAttribute('role'), nom: s.getAttribute('aria-label'),
            titres: [...s.querySelectorAll('li')].map((li) => li.firstElementChild.textContent),
            boutons: [...s.querySelectorAll('li > button')].map((b) => b.textContent),
            points: [...s.querySelectorAll('.point')].map((x) => x.getAttribute('aria-hidden') + x.textContent),
            soulignes: [...s.querySelectorAll('li > :first-child')].every((e) => getComputedStyle(e).textDecorationLine === 'underline'),
            hauteurs: [...s.querySelectorAll('li > button')].map((b) => Math.round(b.getBoundingClientRect().height)),
            largeurs: [...s.querySelectorAll('li > button')].map((b) => Math.round(b.getBoundingClientRect().width)),
          };
        })()`) as { retour: string; enBref: string[]; role: string; nom: string; titres: string[]; boutons: string[]; points: string[]; soulignes: boolean; hauteurs: number[]; largeurs: number[] };
        assert.equal(plat(ouverture.retour), '← Tes données');
        assert.deepEqual(ouverture.enBref.map(plat), N.enBref.map(remplie));
        assert.equal(ouverture.role, 'list');
        assert.equal(ouverture.nom, 'Sommaire');
        assert.deepEqual(ouverture.titres.map(plat), TITRES.map(plat));
        assert.deepEqual(ouverture.boutons.map(plat), TITRES.map(plat), 'les onze parties s’ouvrent');
        assert.equal(await p.page.locator('.sommaire-n6 .a-construire').count(), 0, 'aucun titre qui ne mène nulle part');
        assert.deepEqual(ouverture.points, Array(10).fill('true·'), 'dix « · », cachés de VoiceOver');
        assert.ok(ouverture.soulignes, 'chaque titre souligné');
        assert.ok(ouverture.hauteurs.every((x) => x >= 44) && ouverture.largeurs.every((x) => x >= 44), `44 points : ${ouverture.hauteurs} / ${ouverture.largeurs}`);
        assert.deepEqual(await verifierEcran(p.page), []);
        await tient(p, 'corps');

        // « Qui » : un écran, ni « 1 sur 1 », ni gestes de page.
        await p.page.locator('.sommaire-n6').getByRole('button', { name: 'Qui', exact: true }).click();
        await attendreEcran(p.page, 'droits_partie');
        const qui = await lireLaPartie(p, 'corps');
        assert.equal(qui.length, 1);
        assert.deepEqual(qui[0]?.lignes.map(plat), N.sections[0]?.lignes.map(remplie));
        assert.equal(qui[0]?.page, null);
        assert.equal(await p.page.locator('section.ecran .bas').count(), 0, 'pas de rangée de gestes');
        assert.equal(plat(await p.page.locator('section.ecran h1').innerText()), 'Qui');
        assert.deepEqual(await verifierEcran(p.page), []);
        await revenirAuSommaire(p, 'Qui');
        await attendreEcran(p.page, 'droits');

        // « Pourquoi » : plusieurs écrans, puis « ← Retour » ramène à l'écran d'avant.
        await p.page.locator('.sommaire-n6').getByRole('button', { name: 'Pourquoi', exact: true }).click();
        await attendreEcran(p.page, 'droits_partie');
        const pourquoi = await lireLaPartie(p, 'corps');
        verifierPourquoi(pourquoi);
        assert.deepEqual(await verifierEcran(p.page), []);
        const c = await contrasteDeLaPage(p);
        assert.ok(c.rapport >= 4.5, `« n sur total », ${theme} : ${JSON.stringify(c)}`);
        await p.page.getByRole('button', { name: '← Retour' }).click();
        assert.deepEqual((await lEcran(p)).lignes, pourquoi[pourquoi.length - 2]?.lignes);
        assert.equal(plat(await p.page.locator('section.ecran h1').innerText()), 'Pourquoi', 'le titre répété');
        await revenirAuSommaire(p, 'Pourquoi');
        await attendreEcran(p.page, 'droits');
        await p.page.getByRole('button', { name: '← Tes données' }).click();
        await attendreEcran(p.page, 'tes_donnees');
      } finally {
        await p.fermer();
      }
    });
  }

  test('la coupe se refait quand la fenêtre change de taille', async () => {
    const p = await ouvrirSE();
    try {
      await p.page.setViewportSize({ width: 393, height: 852 });
      await versLOuverture(p);
      await p.page.locator('.sommaire-n6').getByRole('button', { name: 'Pourquoi', exact: true }).click();
      await p.page.locator('[data-ligne-n6]').first().waitFor();
      const grand = await lireLaPartie(p, 'corps');
      await p.page.setViewportSize({ width: 375, height: 667 });
      await attendre(p, `!document.querySelector('[data-ligne-n6]')?.previousElementSibling?.textContent?.endsWith(${JSON.stringify(` ${grand.length}`)})`);
      // Retour au premier écran, puis toute la partie, recoupée.
      while (await p.page.getByRole('button', { name: '← Retour' }).count() > 0) await p.page.getByRole('button', { name: '← Retour' }).click();
      const petit = await lireLaPartie(p, 'corps');
      assert.ok(petit.length > grand.length, `${grand.length} écrans à 393 × 852, ${petit.length} à 375 × 667`);
      verifierPourquoi(petit);
    } finally {
      await p.fermer();
    }
  });

  test('le texte agrandi : plus d’écrans, une ligne au moins par écran, aucune coupée', async () => {
    const p = await ouvrirSE();
    try {
      await versLOuverture(p);
      await p.page.locator('.sommaire-n6').getByRole('button', { name: 'Pourquoi', exact: true }).click();
      await p.page.locator('[data-ligne-n6]').first().waitFor();
      const normal = (await lireLaPartie(p, 'corps')).length;
      await p.page.getByRole('button', { name: '← Qui, durée, droits' }).click();
      // Le texte deux fois plus grand : les tailles du texte sont en rem (la règle de la page refuse le style écrit : une
      // feuille construite).
      await p.page.evaluate(`(() => { const s = new CSSStyleSheet(); s.replaceSync('html { font-size: 200% !important; }'); document.adoptedStyleSheets = [...document.adoptedStyleSheets, s]; })()`);
      await p.page.locator('.sommaire-n6').getByRole('button', { name: 'Pourquoi', exact: true }).click();
      await p.page.locator('[data-ligne-n6]').first().waitFor();
      const ecrans: string[][] = [];
      for (;;) {
        const e = await lEcran(p);
        ecrans.push(e.lignes);
        if (e.suivante === 0) break;
        await p.page.getByRole('button', { name: 'Suivant ›' }).click();
        await attendre(p, `document.activeElement?.hasAttribute('data-ligne-n6') && document.activeElement.textContent !== ${JSON.stringify(e.lignes[0])}`);
      }
      assert.ok(ecrans.length > normal, `${normal} écrans, ${ecrans.length} agrandi`);
      assert.ok(ecrans.every((x) => x.length >= 1));
      assert.deepEqual(ecrans.flat().map(plat), POURQUOI.lignes.map(remplie));
    } finally {
      await p.fermer();
    }
  });

  test('le réglage éteint : N6 d’un seul tenant, comme avant', async () => {
    const p = await ouvrirSE({ remplacer: [] });
    try {
      await attendreEcran(p.page, 'aujourdhui');
      await p.page.getByRole('button', { name: 'Moi', exact: true }).click();
      await p.page.getByRole('button', { name: /^Réglages/ }).click();
      await attendreEcranCharge(p.page, 'reglages');
      await p.page.getByRole('button', { name: /^Tes données/ }).click();
      await p.page.getByRole('button', { name: /^Qui, durée, droits/ }).click();
      await attendreEcran(p.page, 'droits');
      await p.page.locator('section.ecran h2', { hasText: 'Mentions légales' }).waitFor();
      assert.equal(await p.page.locator('.sommaire-n6').count(), 0);
      assert.equal(plat(await p.page.locator('section.ecran .back').innerText()), '← Retour');
    } finally {
      await p.fermer();
    }
  });
});

describe('« Qui, durée, droits » en pages, dans la feuille de la carte d’accord', () => {
  for (const theme of ['clair', 'sombre'] as Theme[]) {
    test(`« Fermer » en haut à droite sur chaque écran, à la même place ; il ramène à la carte, ${theme}`, async () => {
      const p = await ouvrirSE({ carte: true, theme });
      try {
        await versLaFeuille(p);
        /** Où est « Fermer », et ce que porte sa rangée. */
        const fermer = async () => p.page.evaluate(`(() => {
          const b = [...document.querySelectorAll('.feuille .hd-n6 button')];
          const f = b.find((x) => x.textContent === 'Fermer');
          const r = f.getBoundingClientRect();
          return { rangee: b.map((x) => x.textContent), x: Math.round(r.right), y: Math.round(r.top), h: Math.round(r.height), droite: Math.round(window.innerWidth - r.right) };
        })()`) as Promise<{ rangee: string[]; x: number; y: number; h: number; droite: number }>;
        const ouverture = await fermer();
        assert.deepEqual(ouverture.rangee, ['Fermer'], 'sur l’ouverture, la rangée ne porte que « Fermer »');
        assert.ok(ouverture.h >= 44 && ouverture.droite <= 24, `en haut à droite : ${JSON.stringify(ouverture)}`);
        assert.equal(await p.page.locator('.feuille .sommaire-n6').getAttribute('aria-label'), 'Sommaire');
        assert.equal(await p.page.locator('.feuille .btn2').count(), 0, 'plus de « Fermer » en bas');
        assert.deepEqual(await verifierEcran(p.page), []);
        await tient(p, 'feuille');

        await p.page.locator('.sommaire-n6').getByRole('button', { name: 'Pourquoi', exact: true }).click();
        await p.page.locator('[data-ligne-n6]').first().waitFor();
        const places: { y: number; x: number }[] = [ouverture];
        const ecrans: Awaited<ReturnType<typeof lEcran>>[] = [];
        for (;;) {
          await tient(p, 'feuille');
          const f = await fermer();
          assert.deepEqual(f.rangee.map(plat), ['← Qui, durée, droits', 'Fermer']);
          places.push(f);
          const e = await lEcran(p);
          ecrans.push(e);
          if (e.suivante === 0) break;
          await p.page.getByRole('button', { name: 'Suivant ›' }).click();
          await attendre(p, `document.activeElement?.hasAttribute('data-ligne-n6') && document.activeElement.textContent !== ${JSON.stringify(e.lignes[0])}`);
        }
        verifierPourquoi(ecrans);
        assert.deepEqual(new Set(places.map((x) => `${x.x},${x.y}`)).size, 1, `« Fermer » à la même place : ${JSON.stringify(places)}`);
        assert.deepEqual(await verifierEcran(p.page), []);
        const c = await contrasteDeLaPage(p);
        assert.ok(c.rapport >= 4.5, `« n sur total » dans la feuille, ${theme} : ${JSON.stringify(c)}`);

        // Revenu au sommaire depuis le dernier écran, la main sur « Pourquoi » ; puis « Tes droits », ouverte et quittée.
        await revenirAuSommaire(p, 'Pourquoi');
        await p.page.locator('.sommaire-n6').getByRole('button', { name: 'Tes droits', exact: true }).click();
        await p.page.locator('[data-ligne-n6]').first().waitFor();
        await revenirAuSommaire(p, 'Tes droits');
        await p.page.locator('.sommaire-n6').getByRole('button', { name: 'Pourquoi', exact: true }).click();
        await p.page.locator('[data-ligne-n6]').first().waitFor();
        while (await p.page.getByRole('button', { name: 'Suivant ›' }).count() > 0) await p.page.getByRole('button', { name: 'Suivant ›' }).click();

        // Depuis le dernier écran d'une partie, un seul geste ramène à la carte et à ses deux boutons.
        await p.page.locator('.feuille .hd-n6').getByRole('button', { name: 'Fermer', exact: true }).click();
        await p.page.locator('.feuille').waitFor({ state: 'detached' });
        await attendreEcran(p.page, 'entree_carte');
        for (const nom of [TEXTES.entree.carte.accepter, TEXTES.entree.carte.refuser]) assert.equal(await p.page.getByRole('button', { name: nom }).count(), 1, nom);
        // Rouverte, la feuille repart de l'ouverture.
        await p.page.getByRole('button', { name: 'Qui, durée, droits' }).click();
        await p.page.locator('.feuille .sommaire-n6').waitFor();
      } finally {
        await p.fermer();
      }
    });
  }
});
