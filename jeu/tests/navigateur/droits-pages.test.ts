// « Qui, durée, droits » en pages (D-115, point 2 ; mots-jeu-entier.md, partie 10.5 ; public/ecrans/droits-pages.js),
// dans Chromium, le réglage `QDD_EN_PAGES` allumé, tel qu'il part depuis l'intégration 3, avec le texte de la partie
// 10.1 du fichier des mots (Juridique a confirmé la forme dessinée) ; éteint par un remplacement, N6 d'un seul tenant :
// - l'ouverture, dans les Réglages : « ← Tes données », le titre, l'« En bref » avec ses blancs, puis les onze titres,
//   soulignés, lus comme une liste nommée « Sommaire », les « · » cachés de VoiceOver ; les onze s'ouvrent (la
//   condition de Juridique) ;
// - une partie : « ← Qui, durée, droits », son titre répété, « 1 sur 3 » s'il le faut ; ses lignes, toutes, dans
//   l'ordre, jamais coupées ; en bas « ← Retour » dès le deuxième écran et « Suivant › » sauf sur le dernier, cachés
//   sinon ; chaque écran tient avec la marge du garde-fou de D-112, à l'iPhone SE, barre d'état comprise ; la main sur
//   la première ligne après un tour ; la coupe refaite quand la fenêtre change de taille ; le texte agrandi : plus
//   d'écrans, une ligne au moins par écran ;
// - dans la feuille de la carte d'accord : les mêmes écrans, sans les onglets ; « Fermer » en haut à droite sur chaque
//   écran, à la même place, seul sur la rangée de l'ouverture ; il ramène à la carte et à ses deux boutons ; sur les
//   petits écrans, la feuille plus haute et son haut resserré (Direction artistique, voie A) : en 360 × 640, l'ouverture
//   tient avec la marge de D-112 ; en 375 × 667, rien ne change ; en 320 × 568, l'ouverture défile, et « Fermer » reste en
//   haut, entier et touchable, défilée jusqu'au bout, avec sa contre-épreuve ;
// - revenu au sommaire, la main sur le titre de la partie qu'on vient de lire ; « 1 sur 3 » à 4,5 pour 1 au moins ;
// - les onze parties, écran par écran, dans les Réglages et dans la feuille, avec le texte construit (partie 10.1 du
//   fichier des mots, posée à l'intégration 3 ; le module du texte prévu, n6-prevu.ts, s'en est allé avec elle), et avec
//   les lignes du navigateur : chaque ligne une fois, dans l'ordre, chaque écran dans la marge de D-112, le vérificateur
//   d'écran sur chacun ; la plus haute des pages, mesurée, et sa marge.

import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { after, describe, test } from 'node:test';
import type { Etat } from '../../src/contrat.ts';
// @ts-expect-error -- un module de l'interface, vérifié par tsconfig.interface.json, sans déclaration pour les tests.
import { TEXTES as TEXTES_PAGE } from '../../public/textes.js';
// @ts-expect-error -- les mots de la porte web, un module de l'interface, sans déclaration pour les tests.
import { WEB as WEB_PAGE } from '../../web/textes-web.js';
import { contraste, hex, lirePng, pixel } from './pixels.ts';
import { ADRESSE, attendreEcran, attendreEcranCharge, enveloppe, erreur, fermerLesNavigateurs, ouvrirPage, verifierEcran, type Demande, type PageOuverte, type Theme } from './harnais.ts';

after(fermerLesNavigateurs);

const COMPTE = 'C'.repeat(43);
/** Le réglage éteint : N6 d'un seul tenant (la forme d'avant l'intégration 3, gardée dans le code). */
const ETEINT = { fichier: 'ecrans/droits-pages.js', de: 'export const QDD_EN_PAGES = true;', par: 'export const QDD_EN_PAGES = false;' };
type Partie = { readonly titre: string; readonly lignes: readonly string[] };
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

/** L'iPhone SE de D-112, 375 × 667, barre d'état de 20 px (la taille `iphoneSE` du harnais est l'ancien, 320 × 568) ;
 *  `barre: 0` : Chrome à 375 × 667, sans barre d'état. */
async function ouvrirSE(o: { theme?: Theme; carte?: boolean; remplacer?: { fichier: string; de: string; par: string }[]; barre?: number; ecran?: { width: number; height: number } } = {}): Promise<PageOuverte> {
  const p = await ouvrirPage({
    taille: 'iphoneSE', ecran: o.ecran ?? { width: 375, height: 667 }, theme: o.theme, api: serveur(), remplacer: o.remplacer ?? [],
    pont: o.carte ? { jeton: null, adresseAuLancement: `${ADRESSE}/invitation#lien=${'L'.repeat(43)}` } : { jeton: COMPTE },
  });
  const cdp = await p.contexte.newCDPSession(p.page);
  await cdp.send('Emulation.setSafeAreaInsetsOverride' as never, { insets: { top: o.barre ?? 20, bottom: 0 } } as never);
  return p;
}

type MotsWeb = { n6: { retirer: readonly { partie: string; debut: string }[]; remplacer: { de: string; par: string }; ajouts: readonly { partie: string; apres: string; ligne: string }[] } };
const W6 = (WEB_PAGE as MotsWeb).n6;
/** Les lignes du navigateur dans la forme en pages, sans la porte web (qui refuse les remplacements du harnais) : les mots
 *  de web/textes-web.js à la place du module vide de l'application, et `partiesDeN6(true)`. */
const LIGNES_DU_NAVIGATEUR = [
  { fichier: 'textes/web.js', de: 'export const WEB = /** @type {MotsDuNavigateur} */ (/** @type {unknown} */ (Object.freeze({})));',
    par: readFileSync(join(import.meta.dirname, '..', '..', 'web', 'textes-web.js'), 'utf8').replace(/^\/\/ @ts-check/, '') },
  { fichier: 'ecrans/droits-pages.js', de: 'const sections = partiesDeN6(web);', par: 'const sections = partiesDeN6(true);' },
  { fichier: 'ecrans/droits-pages.js', de: 'const s = partiesDeN6(web)[i];', par: 'const s = partiesDeN6(true)[i];' },
];
/** Ce que le navigateur montre d'une partie (ecrans/reglages.js, `partiesDeN6`) : sans les trois lignes du Mac, de l'App
 *  Store et du relecteur d'Apple, « ton téléphone », et ses deux lignes. */
const versLeNavigateur = (sections: readonly Partie[]): Partie[] => sections.map((x) => ({
  titre: x.titre,
  lignes: x.lignes.flatMap((l) => {
    if (W6.retirer.some((r) => r.partie === x.titre && l.startsWith(r.debut))) return [];
    const ajout = W6.ajouts.find((a) => a.partie === x.titre && l.startsWith(a.apres));
    const ligne = l.split(W6.remplacer.de).join(W6.remplacer.par);
    return ajout ? [ligne, ajout.ligne] : [ligne];
  }),
}));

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
  // Le chemin du défi du lot A : « Donner mon avis », puis l'avis, puis la carte (intégration 3).
  await p.page.getByRole('button', { name: 'Donner mon avis' }).click();
  await attendreEcran(p.page, 'entree_avis');
  await p.page.getByRole('button', { name: 'Favorable', exact: true }).click();
  await attendreEcran(p.page, 'entree_carte');
  await p.page.getByRole('button', { name: 'Qui, durée, droits' }).click();
  await p.page.locator('.feuille .sommaire-n6').waitFor();
}

/** La feuille de la carte : la première fois, par le chemin du défi ; ensuite, de nouveau depuis la carte. */
async function versLaFeuilleOuRouvrir(p: PageOuverte, fois: number) {
  if (fois === 0) { await versLaFeuille(p); return; }
  await attendreEcran(p.page, 'entree_carte');
  await p.page.getByRole('button', { name: 'Qui, durée, droits' }).click();
  await p.page.locator('.feuille .sommaire-n6').waitFor();
}

/** Les hauteurs mesurées par `tient`, pendant la lecture des onze parties : le cas (`ici`), la partie (`partie`), puis
 *  chaque écran (`mesures`), pour dire la plus haute des pages et sa marge. */
const releve: { ici: string | null; partie: string | null; mesures: { ou: string; contenu: number; visible: number }[] } = { ici: null, partie: null, mesures: [] };

/** La règle du garde-fou de D-112 : la zone (le corps, ou ce qui défile dans la feuille) tient avec 24 px de marge.
 *  `exiger` faux : la mesure seule, relevée, sans la règle (l'ouverture en 360 × 640, plus bas). */
async function tient(p: PageOuverte, zone: 'corps' | 'feuille', exiger = true) {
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
  if (releve.ici !== null) {
    const ou = `${releve.ici}, ${releve.partie ?? 'l’ouverture'}`;
    releve.mesures.push({ ou: `${ou}, écran ${releve.mesures.filter((m) => m.ou.startsWith(`${ou}, écran `)).length + 1}`, contenu, visible });
  }
  if (exiger) assert.ok(contenu <= visible - 24 + 1, `${Math.round(contenu)} px de contenu pour ${visible} px visibles`);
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
    titre: (() => { let x = document.querySelector('[data-ligne-n6]'); while (x && !/^H[1-3]$/.test(x.tagName)) x = x.previousElementSibling; return x?.textContent ?? null; })(),
  }))()`) as Promise<{ lignes: string[]; page: string | null; precedente: number; suivante: number; main: string; titre: string | null }>;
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
async function lireLaPartie(p: PageOuverte, zone: 'corps' | 'feuille', verifier = false) {
  const ecrans: Awaited<ReturnType<typeof lEcran>>[] = [];
  for (;;) {
    await p.page.locator('[data-ligne-n6]').first().waitFor();
    await tient(p, zone);
    if (verifier) assert.deepEqual(await verifierEcran(p.page), [], `le vérificateur d'écran, écran ${ecrans.length + 1}`);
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
    const p = await ouvrirSE({ remplacer: [ETEINT] });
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
        // Rouverte, la feuille repart de l'ouverture (après la garde de la feuille partie, 0,3 s : app.js, lot A).
        await p.page.waitForTimeout(650);
        await p.page.getByRole('button', { name: 'Qui, durée, droits' }).click();
        await p.page.locator('.feuille .sommaire-n6').waitFor();
      } finally {
        await p.fermer();
      }
    });
  }
});

/** La règle qui garde la rangée de « Fermer » en haut de la feuille qui défile (public/style.css) : retirée pour la
 *  contre-épreuve. */
const SANS_RANGEE_COLLEE = {
  fichier: 'style.css',
  de: '[data-ecran="entree_carte"] .feuille-n6 .feuille-defile > .hd-n6 { position: sticky; top: 0; z-index: 1; background: var(--screen); }',
  par: '',
};
/** Le suivi des bords de la feuille (ecrans/droits-pages.js) : retiré pour la contre-épreuve. */
const SANS_SUIVI_DES_BORDS = { fichier: 'ecrans/droits-pages.js', de: '    suivreLesBords(cadre);\n', par: '' };
/** La marge du défilement sous la rangée collée (public/style.css) : retirée pour la contre-épreuve. */
const SANS_MARGE_DU_DEFILEMENT = { fichier: 'style.css', de: '[data-ecran="entree_carte"] .feuille-n6 .feuille-defile { scroll-padding-top: 44px; scroll-padding-bottom: 1.5rem; }', par: '' };
/** La marge du bas, au-dessus du fondu : retirée pour la contre-épreuve. */
const SANS_MARGE_DU_BAS = { fichier: 'style.css', de: ' scroll-padding-bottom: 1.5rem; }', par: ' }' };
/** Les bords sous la rangée collée (revue de code de la version iPhone, partie 1, constat 2) : peints, mais cachés. */
const BORDS_DESSOUS = { fichier: 'style.css', de: 'position: absolute; left: 0; right: 0; z-index: 2; pointer-events: none;', par: 'position: absolute; left: 0; right: 0; z-index: 0; pointer-events: none;' };
/** Sans aucun suivi des tailles, ni de la zone, ni de ce qu'elle contient (même revue, constat 3). */
const SANS_SUIVI_DES_TAILLES = { fichier: 'ecrans/droits-pages.js', de: '  bordsSuivis.observe(zone);\n  for (const x of zone.children) bordsSuivis.observe(x);\n', par: '' };
/** Sans l'arrêt de l'observateur, la zone partie (même revue, constat 6). */
const SANS_ARRET = { fichier: 'ecrans/droits-pages.js', de: '      if (suivi !== undefined) suivi.disconnect();\n', par: '' };
/** Le texte deux fois plus grand, par une feuille construite (la règle de la page refuse le style écrit). */
const TEXTE_DOUBLE = `(() => { const s = new CSSStyleSheet(); s.replaceSync('html { font-size: 200% !important; }'); document.adoptedStyleSheets = [...document.adoptedStyleSheets, s]; })()`;

/** La feuille de la carte, son ouverture et « Fermer » : leurs places, ce qui défile, et ce que le doigt touche au milieu
 *  de « Fermer ». */
async function laFeuille(p: PageOuverte) {
  return p.page.evaluate(`(() => {
    const fe = document.querySelector('.feuille').getBoundingClientRect();
    const z = document.querySelector('.feuille-defile');
    const zr = z.getBoundingClientRect();
    const b = [...document.querySelectorAll('.feuille .hd-n6 button')].find((x) => x.textContent === 'Fermer');
    const r = b.getBoundingClientRect();
    const dessus = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
    const titres = [...document.querySelectorAll('.sommaire-n6 li > button')].map((x) => x.getBoundingClientRect());
    const fond = (e) => getComputedStyle(e).backgroundColor;
    return {
      feuille: { haut: fe.top, hauteur: fe.height }, defile: z.scrollHeight - z.clientHeight, descendu: z.scrollTop,
      zone: { haut: zr.top, bas: zr.bottom }, fermer: { haut: r.top, bas: r.bottom, hauteur: r.height, x: r.left + r.width / 2, y: r.top + r.height / 2 },
      touche: dessus !== null && b.contains(dessus), dernierTitreBas: Math.max(...titres.map((x) => x.bottom)),
      fonds: [fond(document.querySelector('.feuille .hd-n6')), fond(document.querySelector('.feuille'))], fenetre: innerHeight,
    };
  })()`) as Promise<{
    feuille: { haut: number; hauteur: number }; defile: number; descendu: number; zone: { haut: number; bas: number };
    fermer: { haut: number; bas: number; hauteur: number; x: number; y: number }; touche: boolean; dernierTitreBas: number; fonds: string[]; fenetre: number;
  }>;
}

describe('« Qui, durée, droits » dans la feuille de la carte, sur les petits écrans (Direction artistique, qdd-360x640-resserrement-da.md, voie A ; intégration 3, partie 4)', () => {
  test('la hauteur de la feuille : la bande de voile de 48 px au-dessus d’elle, sous la barre d’état, en 360 × 640 et en 320 × 568 ; 85 % de l’écran en 375 × 667, comme avant', async (t) => {
    for (const c of [
      { ecran: { width: 360, height: 640 }, barre: 0, hauteur: 640 - 48 },
      { ecran: { width: 320, height: 568 }, barre: 20, hauteur: 568 - 48 - 20 },
      { ecran: { width: 375, height: 667 }, barre: 20, hauteur: 667 * 0.85 },
    ]) {
      const p = await ouvrirSE({ carte: true, ecran: c.ecran, barre: c.barre });
      try {
        await versLaFeuille(p);
        const f = await laFeuille(p);
        t.diagnostic(`${c.ecran.width} × ${c.ecran.height} : la feuille de ${f.feuille.hauteur} px, dès ${f.feuille.haut} px ; l’ouverture défile de ${f.descendu + f.defile} px`);
        assert.ok(Math.abs(f.feuille.hauteur - c.hauteur) <= 1, `${c.ecran.width} × ${c.ecran.height} : ${f.feuille.hauteur} px, ${c.hauteur} attendus`);
        assert.ok(Math.abs(f.feuille.haut + f.feuille.hauteur - f.fenetre) <= 1, 'posée sur le bas de l’écran');
        if (c.ecran.width !== 375) assert.ok(Math.abs(f.feuille.haut - c.barre - 48) <= 1, `la bande de voile : ${f.feuille.haut - c.barre} px`);
        // En 360 × 640 et en 375 × 667, l'ouverture ne défile pas.
        if (c.ecran.width !== 320) assert.equal(f.defile, 0, 'l’ouverture ne défile pas');
      } finally {
        await p.fermer();
      }
    }
  });

  test('320 × 568 : l’ouverture défile ; défilée jusqu’au bout, « Fermer » reste en haut, entier, à sa place, et le toucher le trouve ; il ramène à la carte ; contre-épreuve : sans la rangée collée, il sort de l’écran', async (t) => {
    for (const c of [{ theme: 'clair' as Theme, collee: true }, { theme: 'sombre' as Theme, collee: true }, { theme: 'clair' as Theme, collee: false }]) {
      const p = await ouvrirSE({ carte: true, theme: c.theme, ecran: { width: 320, height: 568 }, remplacer: c.collee ? [] : [SANS_RANGEE_COLLEE] });
      try {
        await versLaFeuille(p);
        const avant = await laFeuille(p);
        assert.ok(avant.defile > 0, `l’ouverture défile : ${avant.defile} px`);
        assert.ok(avant.touche && avant.fermer.hauteur >= 44, `« Fermer » avant de défiler : ${JSON.stringify(avant.fermer)}`);
        await p.page.evaluate(`(() => { const z = document.querySelector('.feuille-defile'); z.scrollTop = z.scrollHeight; })()`);
        await p.page.evaluate('new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)))');
        const bout = await laFeuille(p);
        assert.equal(bout.descendu, avant.defile, 'défilée jusqu’au bout');
        assert.ok(bout.dernierTitreBas <= bout.zone.bas + 1, 'le dernier titre, visible');
        if (!c.collee) {
          // Sans la règle : « Fermer » est parti avec ce qui défile, au-dessus de la feuille.
          t.diagnostic(`sans la rangée collée : « Fermer » de ${Math.round(bout.fermer.haut)} à ${Math.round(bout.fermer.bas)} px, la zone dès ${Math.round(bout.zone.haut)} px`);
          assert.ok(bout.fermer.bas <= bout.zone.haut + 1 && !bout.touche, 'la contre-épreuve : « Fermer » sort de l’écran');
          continue;
        }
        t.diagnostic(`${c.theme} : l’ouverture défile de ${bout.descendu} px ; « Fermer » de ${Math.round(bout.fermer.haut)} à ${Math.round(bout.fermer.bas)} px, à la même place qu’avant`);
        assert.deepEqual([bout.fermer.haut, bout.fermer.bas], [avant.fermer.haut, avant.fermer.bas], '« Fermer » à la même place');
        assert.ok(bout.fermer.haut >= bout.zone.haut - 1 && bout.fermer.bas <= bout.fenetre, 'entier, dans la feuille');
        assert.ok(bout.touche, 'le toucher trouve « Fermer », pas ce qui défile dessous');
        assert.equal(bout.fonds[0], bout.fonds[1], 'la rangée sur le fond de la feuille');
        assert.deepEqual(await verifierEcran(p.page), [], 'défilée');
        // Le doigt, à l'endroit où l'on voit « Fermer » (sans que le navigateur fasse défiler pour le trouver).
        await p.page.mouse.click(bout.fermer.x, bout.fermer.y);
        await p.page.locator('.feuille').waitFor({ state: 'detached' });
        await attendreEcran(p.page, 'entree_carte');
        for (const nom of [TEXTES.entree.carte.accepter, TEXTES.entree.carte.refuser]) assert.equal(await p.page.getByRole('button', { name: nom }).count(), 1, nom);
        assert.deepEqual(p.erreurs, []);
      } finally {
        await p.fermer();
      }
    }
  });
  // D-140 point 6 (UX, fermer-colle-ux.md, 1 et 3 a) : le filet sous la rangée collée, dès que du contenu est passé
  // dessous ; le fondu en bas, tant qu'il en reste à venir ; ni l'un ni l'autre au repos, ni là où rien ne défile.
  test('le filet sous « Fermer » dès le premier pixel défilé, le fondu en bas tant qu’il reste à lire ; rien au repos en 375 × 667 ; contre-épreuve : sans le suivi des bords, aucun', async (t) => {
    const lire = (p: PageOuverte) => p.page.evaluate(`(() => {
      const f = document.querySelector('.feuille.feuille-n6');
      const z = f.querySelector('.feuille-defile');
      const c = f.getBoundingClientRect();
      const r = f.querySelector('.hd-n6').getBoundingClientRect();
      const avant = getComputedStyle(f, '::before');
      const apres = getComputedStyle(f, '::after');
      const bas = z.getBoundingClientRect().bottom;
      // Le doigt passe à travers le fondu : ce qu'on touche 12 px au-dessus du bas de la zone est ce qui est dessous.
      const touche = document.elementFromPoint(c.left + 40, bas - 12);
      return { filet: avant.visibility === 'visible', fondu: apres.visibility === 'visible', descendu: z.scrollTop,
        filetHaut: c.top + parseFloat(avant.top), filetLarge: parseFloat(avant.width), filetCouleur: avant.backgroundColor,
        rangeeBas: r.bottom, largeur: c.width, fonduBas: c.bottom - parseFloat(apres.bottom), fonduHaut: parseFloat(apres.height), zoneBas: bas,
        sousLeFondu: touche === null ? null : touche.closest('.feuille-defile') !== null, depart: apres.backgroundImage, gauche: c.left };
    })()`) as Promise<{ filet: boolean; fondu: boolean; descendu: number; filetHaut: number; filetLarge: number; filetCouleur: string; rangeeBas: number; largeur: number;
      fonduBas: number; fonduHaut: number; zoneBas: number; sousLeFondu: boolean | null; depart: string; gauche: number }>;
    /** Ce qui est peint au bas de la rangée (la ligne du filet), et 4 px au-dessus (le fond de la rangée), au milieu de
     *  la feuille, sous la rangée, où rien d'autre n'est dessiné : lu sur la capture (constat 2). */
    const peint = async (p: PageOuverte, x: { filetHaut: number; gauche: number; largeur: number }) => {
      const im = lirePng(await p.page.screenshot());
      const k = im.largeur / (p.page.viewportSize()?.width ?? im.largeur);
      const lu = (y: number) => pixel(im, Math.round((x.gauche + x.largeur / 2) * k), Math.floor(y * k));
      return { filet: lu(x.filetHaut + 0.5), rangee: lu(x.filetHaut - 4) };
    };
    const defiler = async (p: PageOuverte, quoi: string) => {
      await p.page.evaluate(`(() => { const z = document.querySelector('.feuille-defile'); z.scrollTop = ${quoi}; })()`);
      await p.page.evaluate('new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)))');
    };
    for (const [suivi, theme] of [[true, 'clair'], [true, 'sombre'], [false, 'clair']] as const) {
      const p = await ouvrirSE({ carte: true, theme, ecran: { width: 320, height: 568 }, remplacer: suivi ? [] : [SANS_SUIVI_DES_BORDS] });
      const q = suivi ? await ouvrirSE({ carte: true, theme, ecran: { width: 320, height: 568 }, remplacer: [BORDS_DESSOUS] }) : null;
      try {
        await versLaFeuille(p);
        await p.page.evaluate('new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)))');
        const repos = await lire(p);
        await defiler(p, '1');
        const un = await lire(p);
        await defiler(p, 'z.scrollHeight');
        const bout = await lire(p);
        await defiler(p, '0');
        const retour = await lire(p);
        t.diagnostic(`${suivi ? theme : 'sans le suivi'} : au repos ${JSON.stringify([repos.filet, repos.fondu])}, à 1 px ${JSON.stringify([un.filet, un.fondu])}, au bout (${bout.descendu} px) ${JSON.stringify([bout.filet, bout.fondu])}, revenue ${JSON.stringify([retour.filet, retour.fondu])}`);
        if (!suivi) {
          assert.deepEqual([repos.fondu, un.filet, bout.filet], [false, false, false], 'la contre-épreuve : ni filet ni fondu');
          continue;
        }
        assert.deepEqual([repos.filet, repos.fondu], [false, true], 'au repos : pas de filet, le fondu (la suite est en bas)');
        assert.deepEqual([un.filet, un.fondu], [true, true], 'au premier pixel : le filet');
        assert.deepEqual([bout.filet, bout.fondu], [true, false], 'au bout : le filet, plus de fondu');
        assert.deepEqual([retour.filet, retour.fondu], [false, true], 'revenue en haut : plus de filet');
        assert.ok(Math.abs(un.filetHaut + 1 - un.rangeeBas) < 0.5, `le filet au bas de la rangée : ${JSON.stringify(un)}`);
        assert.ok(Math.abs(un.filetLarge - un.largeur) < 0.5, `le filet sur toute la largeur de la feuille : ${JSON.stringify(un)}`);
        assert.equal(un.filetCouleur, theme === 'clair' ? 'rgba(42, 33, 28, 0.18)' : 'rgba(242, 236, 227, 0.18)', 'le filet en --line');
        assert.ok(Math.abs(repos.fonduBas - repos.zoneBas) < 0.5 && repos.fonduHaut === 24, `le fondu, 24 px, au bas de la zone : ${JSON.stringify(repos)}`);
        assert.equal(repos.sousLeFondu, true, 'le doigt passe à travers le fondu');
        // Le fondu part de la couleur de la feuille à 0 %, pas de `transparent` (constat 5).
        assert.ok(repos.depart.includes(theme === 'clair' ? 'rgba(242, 238, 232, 0)' : 'rgba(28, 22, 18, 0)'), `le départ du fondu : ${repos.depart}`);
        // Le filet se voit : la ligne au bas de la rangée n'a pas la couleur de la rangée. Contre-épreuve : les bords sous la
        // rangée (z-index 0), la ligne a sa couleur (constat 2).
        await defiler(p, '1');
        const vu = await peint(p, un);
        assert.ok(contraste(vu.filet, vu.rangee) > 1.1, `le filet peint : ${hex(vu.filet)} sur ${hex(vu.rangee)}`);
        assert.deepEqual(await verifierEcran(p.page), []);
        if (q !== null) {
          await versLaFeuille(q);
          await defiler(q, '1');
          const cache = await peint(q, await lire(q));
          assert.deepEqual([...cache.filet], [...cache.rangee], `contre-épreuve : sous la rangée, le filet ne se voit pas (${hex(cache.filet)}, ${hex(cache.rangee)})`);
          t.diagnostic(`${theme} : le filet peint ${hex(vu.filet)} sur ${hex(vu.rangee)} ; sous la rangée, ${hex(cache.filet)}`);
        }
      } finally {
        await p.fermer();
        if (q !== null) await q.fermer();
      }
    }
    // En 375 × 667, l'ouverture tient : ni filet ni fondu, la feuille des maquettes.
    const p = await ouvrirSE({ carte: true });
    try {
      await versLaFeuille(p);
      await p.page.evaluate('new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)))');
      const x = await lire(p);
      assert.deepEqual([x.descendu, x.filet, x.fondu], [0, false, false], `375 × 667 : ${JSON.stringify(x)}`);
    } finally {
      await p.fermer();
    }
  });

  // Revue de code de la version iPhone, partie 1, constat 1 : la main amenée au clavier sur un titre du sommaire
  // s'arrêtait sous le fondu, le bas du lien au bas exact de la zone.
  test('320 × 568 : la main au clavier sur chaque titre du sommaire, jamais sous le fondu ni sous la rangée ; contre-épreuve : sans la marge du bas, sous le fondu', async (t) => {
    for (const marge of [true, false]) {
      const p = await ouvrirSE({ carte: true, ecran: { width: 320, height: 568 }, remplacer: marge ? [] : [SANS_MARGE_DU_BAS] });
      try {
        await versLaFeuille(p);
        await p.page.locator('.feuille .fermer-n6').focus();
        const vus: { nom: string; bas: number; limite: number; haut: number; rangee: number; fondu: boolean }[] = [];
        for (let i = 0; i < 20; i++) {
          await p.page.keyboard.press('Tab');
          await p.page.evaluate('new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)))');
          const x = await p.page.evaluate(`(() => {
            const a = document.activeElement;
            if (!a || !a.closest('.sommaire-n6')) return null;
            const f = document.querySelector('.feuille.feuille-n6');
            const r = a.getBoundingClientRect();
            const z = f.querySelector('.feuille-defile').getBoundingClientRect();
            const apres = getComputedStyle(f, '::after');
            return { nom: a.textContent, bas: r.bottom, haut: r.top, limite: z.bottom - parseFloat(apres.height), rangee: f.querySelector('.hd-n6').getBoundingClientRect().bottom,
              fondu: apres.visibility === 'visible' };
          })()`) as (typeof vus)[number] | null;
          if (x === null) break;
          vus.push(x);
        }
        const sous = vus.filter((x) => x.fondu && x.bas > x.limite + 0.5);
        t.diagnostic(`${marge ? 'avec' : 'sans'} la marge du bas : ${vus.length} titres, sous le fondu : ${sous.map((x) => plat(x.nom)).join(', ') || 'aucun'}`);
        assert.ok(vus.length >= 10, `les titres du sommaire, au clavier : ${vus.length}`);
        if (marge) {
          assert.deepEqual(sous, [], 'rien sous le fondu');
          for (const x of vus) assert.ok(x.haut >= x.rangee - 0.5, `${plat(x.nom)} sous la rangée : ${JSON.stringify(x)}`);
        } else {
          assert.ok(sous.length > 0, 'la contre-épreuve : sans la marge du bas, un titre s’arrête sous le fondu');
        }
      } finally {
        await p.fermer();
      }
    }
  });

  // Même revue, constat 3 : le fondu suit ce que contient la zone, sans nouveau dessin ; et la fenêtre qui change.
  test('375 × 667, la feuille ouverte, le texte agrandi : le fondu paraît sans nouveau dessin ; contre-épreuve : sans le suivi des tailles, non', async () => {
    for (const suivi of [true, false]) {
      const p = await ouvrirSE({ carte: true, remplacer: suivi ? [] : [SANS_SUIVI_DES_TAILLES] });
      try {
        await versLaFeuille(p);
        await p.page.evaluate('new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)))');
        await p.page.evaluate(`document.querySelector('.feuille-defile').sonde = true`);
        assert.equal(await p.page.evaluate(`getComputedStyle(document.querySelector('.feuille-n6'), '::after').visibility`), 'hidden', 'au texte par défaut, pas de fondu');
        await p.page.evaluate(TEXTE_DOUBLE);
        await p.page.evaluate('new Promise((r) => setTimeout(r, 300))');
        const x = await p.page.evaluate(`(() => { const z = document.querySelector('.feuille-defile'); const f = document.querySelector('.feuille-n6');
          return { meme: z.sonde === true, reste: z.scrollHeight - z.clientHeight, fondu: getComputedStyle(f, '::after').visibility, haut: getComputedStyle(f, '::after').height }; })()`) as
          { meme: boolean; reste: number; fondu: string; haut: string };
        assert.ok(x.meme, 'pas de nouveau dessin');
        assert.ok(x.reste > 48, `le texte agrandi déborde : ${JSON.stringify(x)}`);
        if (suivi) assert.deepEqual([x.fondu, x.haut], ['visible', '48px'], `le fondu paraît, 1,5 rem : ${JSON.stringify(x)}`);
        else assert.equal(x.fondu, 'hidden', `la contre-épreuve : le fondu ne paraît pas (${JSON.stringify(x)})`);
      } finally {
        await p.fermer();
      }
    }
  });

  test('la fenêtre qui change, la feuille défilée : redessinée en haut, puis défilée de nouveau, le filet au bas de la rangée et le fondu au bas de la zone, chacun là où il faut', async (t) => {
    const p = await ouvrirSE({ carte: true, ecran: { width: 320, height: 568 } });
    try {
      await versLaFeuille(p);
      await p.page.evaluate(`(() => { const z = document.querySelector('.feuille-defile'); z.scrollTop = 60; })()`);
      for (const [ecran, apres] of [{ width: 320, height: 480 }, { width: 568, height: 320 }, { width: 375, height: 667 }, { width: 320, height: 568 }]
        .flatMap((e) => [[e, 'changée'], [e, 'défilée de nouveau']] as const)) {
        if (apres === 'changée') await p.page.setViewportSize(ecran);
        // La fenêtre changée, la feuille est redessinée, en haut (droits-pages.js, `suivreLaFenetre`) : défilée de nouveau.
        else await p.page.evaluate(`(() => { const z = document.querySelector('.feuille-defile'); z.scrollTop = 60; })()`);
        await p.page.evaluate('new Promise((r) => setTimeout(r, 300))');
        const x = await p.page.evaluate(`(() => {
          const f = document.querySelector('.feuille.feuille-n6');
          const z = f.querySelector('.feuille-defile');
          const c = f.getBoundingClientRect();
          const avant = getComputedStyle(f, '::before');
          const apres = getComputedStyle(f, '::after');
          const reste = z.scrollHeight - z.clientHeight - z.scrollTop;
          return { descendu: z.scrollTop, reste, filet: avant.visibility === 'visible', fondu: apres.visibility === 'visible',
            filetHaut: c.top + parseFloat(avant.top), rangeeBas: f.querySelector('.hd-n6').getBoundingClientRect().bottom,
            fonduBas: c.bottom - parseFloat(apres.bottom), zoneBas: z.getBoundingClientRect().bottom, fonduHaut: parseFloat(apres.height) };
        })()`) as { descendu: number; reste: number; filet: boolean; fondu: boolean; filetHaut: number; rangeeBas: number; fonduBas: number; zoneBas: number; fonduHaut: number };
        t.diagnostic(`${ecran.width} × ${ecran.height}, ${apres} : descendue de ${x.descendu}, reste ${x.reste}, filet ${x.filet}, fondu ${x.fondu} (${x.fonduHaut} px)`);
        assert.equal(x.filet, x.descendu > 0, `${ecran.width} × ${ecran.height} : le filet ssi défilée`);
        assert.equal(x.fondu, x.reste > 1, `${ecran.width} × ${ecran.height} : le fondu ssi une suite`);
        assert.ok(Math.abs(x.filetHaut + 1 - x.rangeeBas) < 0.5, `${ecran.width} × ${ecran.height} : le filet au bas de la rangée : ${JSON.stringify(x)}`);
        assert.ok(Math.abs(x.fonduBas - x.zoneBas) < 0.5, `${ecran.width} × ${ecran.height} : le fondu au bas de la zone : ${JSON.stringify(x)}`);
        if (x.fondu) assert.ok(Math.abs(x.fonduHaut - Math.min(24, x.reste)) < 0.5, `${ecran.width} × ${ecran.height} : le fondu, pas plus haut que le reste : ${JSON.stringify(x)}`);
      }
    } finally {
      await p.fermer();
    }
  });

  // Même revue, constat 4 : quand il reste peu à défiler, le fondu n'est pas plus haut que ce reste.
  test('320 × 568, presque au bout : le fondu suit ce qui reste à défiler, min(1,5 rem, reste)', async () => {
    const p = await ouvrirSE({ carte: true, ecran: { width: 320, height: 568 } });
    try {
      await versLaFeuille(p);
      for (const avant of [100, 10, 4]) {
        await p.page.evaluate(`(() => { const z = document.querySelector('.feuille-defile'); z.scrollTop = z.scrollHeight - z.clientHeight - ${avant}; })()`);
        await p.page.evaluate('new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)))');
        const haut = await p.page.evaluate(`getComputedStyle(document.querySelector('.feuille-n6'), '::after').height`);
        assert.equal(haut, `${Math.min(24, avant)}px`, `à ${avant} px du bout`);
      }
    } finally {
      await p.fermer();
    }
  });

  // Même revue, constat 6 : la feuille fermée, son observateur s'arrête.
  test('la feuille fermée, l’observateur de ses bords s’arrête ; contre-épreuve : sans l’arrêt, il reste en vie', async () => {
    for (const arret of [true, false]) {
      const p = await ouvrirSE({ carte: true, ecran: { width: 320, height: 568 }, remplacer: arret ? [] : [SANS_ARRET] });
      try {
        // Les observateurs vivants, comptés : créés moins arrêtés.
        await p.page.evaluate(`(() => {
          const O = globalThis.ResizeObserver; globalThis.vivants = 0;
          globalThis.ResizeObserver = class extends O {
            constructor(f) { super(f); globalThis.vivants += 1; this.vivant = true; }
            disconnect() { if (this.vivant) { this.vivant = false; globalThis.vivants -= 1; } super.disconnect(); }
          };
        })()`);
        for (let i = 0; i < 3; i++) {
          await versLaFeuilleOuRouvrir(p, i);
          await p.page.locator('.feuille .fermer-n6').click();
          await p.page.waitForSelector('.feuille', { state: 'detached' });
          await p.page.evaluate('new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)))');
        }
        const vivants = await p.page.evaluate('globalThis.vivants') as number;
        if (arret) assert.equal(vivants, 0, 'la feuille fermée, plus aucun observateur');
        else assert.ok(vivants > 0, `la contre-épreuve : des observateurs restent en vie (${vivants})`);
      } finally {
        await p.fermer();
      }
    }
  });

  // Direction artistique, iphone1-trois-valeurs-da.md, 1 : le voile, du noir à 60 % en sombre et le soir ; le clair ne
  // change pas.
  test('le voile de la feuille : rgba(28, 22, 18, 0.45) en clair, du noir à 60 % en sombre et le soir', async () => {
    for (const [theme, attendu] of [['clair', 'rgba(28, 22, 18, 0.45)'], ['sombre', 'rgba(0, 0, 0, 0.6)'], ['soir', 'rgba(0, 0, 0, 0.6)']] as const) {
      const p = await ouvrirSE({ carte: true, theme });
      try {
        await versLaFeuille(p);
        assert.equal(await p.page.evaluate(`getComputedStyle(document.querySelector('.voile')).backgroundColor`), attendu, theme);
      } finally {
        await p.fermer();
      }
    }
  });

  // Revue des écrans de l'intégration 3, partie 4, remarque a : sans marge de défilement, rien ne garantit que ce que le
  // lecteur d'écran fait venir s'arrête sous la rangée collée. Au clavier, seuls « Fermer » et les titres du sommaire
  // prennent la main, et les titres, au bas de l'ouverture, n'y passent jamais. Une ligne de l'« En bref » amenée au plus
  // près (`scrollIntoView`, `nearest`), la feuille défilée au bout, le montre ; le titre de la feuille qui reprend la main
  // ne le montre pas : Chromium le centre, il ne passe pas dessous même sans la marge.
  test('320 × 568 : défilée au bout, une ligne de l’« En bref » qu’on fait venir s’arrête sous la rangée collée ; contre-épreuve : sans la marge du défilement, dessous', async (t) => {
    for (const marge of [true, false]) {
      const p = await ouvrirSE({ carte: true, ecran: { width: 320, height: 568 }, remplacer: marge ? [] : [SANS_MARGE_DU_DEFILEMENT] });
      try {
        await versLaFeuille(p);
        await p.page.evaluate(`(() => { const z = document.querySelector('.feuille-defile'); z.scrollTop = z.scrollHeight; })()`);
        await p.page.evaluate(`document.querySelector('.feuille .box p').scrollIntoView({ block: 'nearest' })`);
        await p.page.evaluate('new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)))');
        const x = await p.page.evaluate(`(() => {
          const z = document.querySelector('.feuille-defile');
          const rangee = document.querySelector('.feuille .hd-n6').getBoundingClientRect();
          return { haut: document.querySelector('.feuille .box p').getBoundingClientRect().top, rangee: rangee.bottom, hauteurRangee: rangee.height,
            marge: getComputedStyle(z).scrollPaddingTop, descendu: z.scrollTop };
        })()`) as { haut: number; rangee: number; hauteurRangee: number; marge: string; descendu: number };
        t.diagnostic(`${marge ? 'avec' : 'sans'} la marge (${x.marge}) : la première ligne dès ${Math.round(x.haut)} px, la rangée de ${x.hauteurRangee} px jusqu’à ${Math.round(x.rangee)} px`);
        if (marge) {
          assert.equal(x.marge, `${x.hauteurRangee}px`, 'la marge, à la hauteur de la rangée');
          assert.ok(x.haut >= x.rangee - 1, `la ligne sous la rangée, jamais dessous : ${JSON.stringify(x)}`);
        } else {
          assert.ok(x.haut < x.rangee - 1, `la contre-épreuve : la ligne dessous : ${JSON.stringify(x)}`);
        }
      } finally {
        await p.fermer();
      }
    }
  });
});

/** Les onze parties, une à une depuis le sommaire, écran par écran : l'« En bref » attendu ; chaque partie, toutes ses
 *  lignes une fois, dans l'ordre, entières, son titre sur chaque écran, « n sur total », les gestes de page, la marge de
 *  D-112 et le vérificateur d'écran sur chaque écran ; revenu au sommaire, la main sur la partie lue. */
async function lireLesOnze(p: PageOuverte, zone: 'corps' | 'feuille', attendu: { enBref: readonly string[]; sections: readonly Partie[] }, ouvertureTenue = true) {
  const enBref = await p.page.evaluate(`[...document.querySelectorAll('.box p')].map((e) => e.textContent)`) as string[];
  assert.deepEqual(enBref.map(plat), attendu.enBref.map(remplie), 'l’« En bref »');
  await tient(p, zone, ouvertureTenue);
  assert.deepEqual(await verifierEcran(p.page), [], 'l’ouverture');
  assert.equal(await p.page.locator('.sommaire-n6 li > button').count(), 11, 'onze titres qui s’ouvrent');
  const nombres: string[] = [];
  for (const s of attendu.sections) {
    await p.page.locator('.sommaire-n6').getByRole('button', { name: s.titre, exact: true }).click();
    releve.partie = s.titre;
    const ecrans = await lireLaPartie(p, zone, true);
    releve.partie = null;
    assert.deepEqual(ecrans.flatMap((e) => e.lignes).map(plat), s.lignes.map(remplie), `« ${s.titre} » : toutes ses lignes, dans l’ordre, entières`);
    ecrans.forEach((e, k) => {
      assert.ok(e.lignes.length >= 1, `« ${s.titre} », écran ${k + 1} : une ligne au moins`);
      assert.equal(plat(e.titre ?? ''), s.titre, `« ${s.titre} », écran ${k + 1} : le titre répété`);
      assert.equal(e.page === null ? null : plat(e.page), ecrans.length > 1 ? `${k + 1} sur ${ecrans.length}` : null, `« ${s.titre} », écran ${k + 1}`);
      assert.equal(e.precedente, k > 0 ? 1 : 0);
      assert.equal(e.suivante, k < ecrans.length - 1 ? 1 : 0);
    });
    nombres.push(`${s.titre} ${ecrans.length}`);
    await revenirAuSommaire(p, s.titre);
  }
  return nombres;
}

describe('« Qui, durée, droits » en pages : les onze parties, le texte construit, en 375 × 667 et 360 × 640', () => {
  const CONSTRUIT = { enBref: N.enBref, sections: N.sections };
  const cas: { nom: string; carte: boolean; theme: Theme; navigateur?: true; petit?: true; minuscule?: true }[] = [
    { nom: 'dans les Réglages, iPhone SE', carte: false, theme: 'clair' },
    { nom: 'dans les Réglages, iPhone SE', carte: false, theme: 'sombre' },
    { nom: 'dans la feuille de la carte, iPhone SE', carte: true, theme: 'sombre' },
    { nom: 'dans la feuille de la carte, iPhone SE', carte: true, theme: 'clair' },
    { nom: 'dans les Réglages, lignes du navigateur, Chrome 375 × 667', carte: false, theme: 'clair', navigateur: true },
    { nom: 'dans la feuille de la carte, lignes du navigateur, Chrome 375 × 667', carte: true, theme: 'clair', navigateur: true },
    { nom: 'dans les Réglages, 360 × 640', carte: false, theme: 'clair', petit: true },
    { nom: 'dans la feuille de la carte, 360 × 640', carte: true, theme: 'sombre', petit: true },
    { nom: 'dans les Réglages, lignes du navigateur, Chrome 360 × 640', carte: false, theme: 'clair', navigateur: true, petit: true },
    { nom: 'dans la feuille de la carte, lignes du navigateur, Chrome 360 × 640', carte: true, theme: 'clair', navigateur: true, petit: true },
    { nom: 'dans la feuille de la carte, iPhone SE de 2016, 320 × 568', carte: true, theme: 'clair', minuscule: true },
  ];
  test('le texte construit (partie 10.1, intégration 3) : chaque ligne une fois, la marque de la carte comprise ; les lignes de « Quitter » et du jeu entier sont là', () => {
    assert.equal(N.sections.length, 11);
    // Revue des phases 3 et 4, constat 5 : la marque de la carte refusée était là deux fois, sous deux formes.
    const toutes = [...N.enBref, ...N.sections.flatMap((x) => x.lignes)];
    assert.equal(new Set(toutes).size, toutes.length, 'aucune ligne deux fois');
    assert.equal(toutes.filter((x) => /nouvelle carte d’accord/.test(x)).length, 1, 'la marque de la carte, une fois');
    assert.equal(toutes.filter((x) => /une marque qui le dit/.test(x)).length, 2, 'la marque de la carte et celle d’un cercle quitté');
    // « Tant que quelqu’un y est encore » : la ligne de « Quitter » et celle de « Tout effacer » (D-121 point 2).
    assert.equal(toutes.filter((x) => x.includes('sous « un ancien membre », tant que quelqu’un y est encore')).length, 2);
    for (const debut of ['Si tu as quitté un cercle : une marque', 'Quand tu quittes un cercle, le jeu note aussi', 'Dans Moi, ton portrait bouge dès ta réponse du jour.',
      'Dans Le Cercle, en touchant ton visage', 'Si tu quittes un cercle (Moi › Réglages › Quitter)', 'Quand tu quittes un cercle, les tempéraments',
      'Si ton entrée s’arrête avant que ton compte soit créé, tes réponses', 'Si ton entrée s’arrête avant que ton compte soit créé : 7 jours.']) {
      assert.equal(toutes.filter((x) => x.startsWith(debut)).length, 1, debut);
    }
    // Les formes d'avant ne restent nulle part.
    for (const avant of ['Avec une prochaine mise à jour', 'Pour l’instant, personne d’autre que toi ne le voit', 'Si tu t’arrêtes avant de créer ton compte',
      'Avec les mises à jour qui les apportent', 'chacun voit la même chose de toi', 'disparaissent en quatre semaines environ']) {
      assert.equal(toutes.filter((x) => x.includes(avant)).length, 0, avant);
    }
  });
  for (const c of cas) {
    test(`${c.nom}, ${c.theme}`, async () => {
      const remplacer = c.navigateur ? LIGNES_DU_NAVIGATEUR : [];
      const p = await ouvrirSE({ carte: c.carte, theme: c.theme, remplacer, ...(c.navigateur || c.petit ? { barre: 0 } : {}), ...(c.petit ? { ecran: { width: 360, height: 640 } } : {}),
        ...(c.minuscule ? { ecran: { width: 320, height: 568 } } : {}) });
      try {
        if (c.carte) await versLaFeuille(p);
        else await versLOuverture(p);
        releve.ici = `${c.nom} (${c.theme})`;
        // L'ouverture tient la marge partout, sauf dans les Réglages en 360 × 640 et dans la feuille en 320 × 568 (plus bas).
        const ouvertureTenue = c.minuscule ? false : !c.petit || c.carte;
        await lireLesOnze(p, c.carte ? 'feuille' : 'corps', { enBref: CONSTRUIT.enBref, sections: c.navigateur ? versLeNavigateur(CONSTRUIT.sections) : CONSTRUIT.sections }, ouvertureTenue);
      } finally {
        releve.ici = null;
        await p.fermer();
      }
    });
  }
  // L'ouverture ne se coupe pas. Avec le nom de 30 signes et l'adresse de 42 de ces tests : dans la feuille, en 360 × 640,
  // elle tient la marge de D-112 depuis le resserrement de la Direction artistique (qdd-360x640-resserrement-da.md, voie
  // A ; intégration 3, partie 4 : 528 px de contenu pour 572, 44 px de marge ; elle défilait de 36 px) ; dans les
  // Réglages, en 360 × 640, elle ne la tient pas (15 px), hors de ce resserrement : mesurée et dite, pas exigée. En
  // 320 × 568, dans la feuille, elle défile (141 px) : « Fermer » reste en haut (plus bas). Chaque page des onze parties,
  // elle, tient la marge à chaque taille.
  test('la plus haute des pages, à chaque taille : sa marge sous le contenu, au moins celle du garde-fou de D-112 (24 px) ; l’ouverture des Réglages en 360 × 640 et de la feuille en 320 × 568, mesurées', (t) => {
    for (const taille of ['375 × 667', '360 × 640', '320 × 568']) {
      const ici = releve.mesures.filter((m) => taille === (m.ou.includes('360 × 640') ? '360 × 640' : m.ou.includes('320 × 568') ? '320 × 568' : '375 × 667'));
      const mesureeSeule = (m: { ou: string }) => m.ou.includes('l’ouverture') && (taille === '320 × 568' || (taille === '360 × 640' && m.ou.includes('dans les Réglages')));
      const pages = ici.filter((m) => !mesureeSeule(m));
      assert.ok(pages.length > 0, taille);
      const haute = pages.reduce((a, b) => (b.visible - b.contenu < a.visible - a.contenu ? b : a));
      t.diagnostic(`${taille} : la plus haute, ${haute.ou} : ${Math.round(haute.contenu)} px de contenu pour ${haute.visible} px visibles, ${Math.round(haute.visible - haute.contenu)} px de marge`);
      assert.ok(haute.visible - haute.contenu >= 24 - 1);
      // Le compte des écrans de chaque partie, cas par cas (mots-jeu-entier.md, 10.5, « Le compte des écrans »).
      for (const c of cas.filter((x) => taille === (x.petit ? '360 × 640' : x.minuscule ? '320 × 568' : '375 × 667'))) {
        const cle = `${c.nom} (${c.theme})`;
        t.diagnostic(`${cle} : ${TITRES.map((x) => `${x} ${ici.filter((m) => m.ou.startsWith(`${cle}, ${x}, écran `)).length}`).join(' · ')}`);
      }
      if (taille !== '375 × 667') {
        for (const m of ici.filter((x) => x.ou.includes('l’ouverture'))) t.diagnostic(`${taille}, ${m.ou} : ${Math.round(m.contenu)} px de contenu pour ${m.visible} px visibles, ${Math.round(m.visible - m.contenu)} px de marge`);
      }
    }
  });
});
