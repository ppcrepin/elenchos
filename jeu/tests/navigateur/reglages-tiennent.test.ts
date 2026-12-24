// Les Réglages qui tiennent (D-112 ; UX, docs/etape-6/rapports/reglages-qui-tiennent-ux.md ; Juridique,
// reglages-qui-tiennent-juridique.md), dans Chromium : chaque état du tableau d'UX, sur la page principale et sur « Tes
// données », passe le garde-fou de non-défilement de D-112 (le contenu tient dans la hauteur visible, moins 24 px de
// marge, à 1 px près) et le vérificateur d'écran :
// - dans l'application, à l'iPhone SE (375 × 667, barre d'état de 20 px) ;
// - par la porte web, dans Chrome à 375 × 667 et sur Android à 360 × 780.
// Les trois points serrés d'UX y sont : trois cercles de 40 signes ; la ligne d'accord, sur une ligne à l'iPhone SE, dans
// la rangée de l'interrupteur, qui ne grandit pas ; la trace « Jusqu’au … », sur une ligne. (« Quitter », le troisième,
// est dans quitter.test.ts.)
//
// Le resserrement général du lot A. UX a fait ses comptes avec lui (marges de 8 px en haut et en bas du corps, écart de
// 8 px entre les blocs ; sous 660 px de haut, 6 px), et il vaut pour tous les écrans ; il n'est pas encore dans cette
// branche (lot A, b7c29d4). Sans lui, la page principale dépasse de 11 à 15 px son budget sur l'iPhone SE (rapport de la
// phase 4 du lot 7). Ce test le pose donc, ses règles exactes, par une feuille construite (la règle de la page refuse
// le style écrit). À l'intégration, quand il est dans la feuille de style, `LOT_A` s'en va : le test vérifie alors la
// feuille elle-même.
// Android à 360 × 640 : seulement le contenu ordinaire (pseudo court, deux cercles courts), dans les trois états du
// message de 18h d'un navigateur (repos, refus, ligne des 5 secondes), qu'une mesure de l'intégration 1 a posés. Le
// reste y dépasse encore ; hors du garde-fou, dit dans le rapport, chiffres à l'appui.
// La ligne des 5 secondes (`WEB.message.rienAffiche`, app.js) : Chrome n'a rien montré ; elle s'ajoute sous la rangée de
// l'interrupteur, qui garde sa ligne d'accord. Le pire cas la porte à Android 360 × 780 ; à 375 × 667, il dépasse.

import assert from 'node:assert/strict';
import { after, describe, test } from 'node:test';
import type { Etat, Reglages } from '../../src/contrat.ts';
import { attendreEcran, attendreEcranCharge, enveloppe, erreur, fermerLesNavigateurs, ouvrirPage, repondreALAccord, verifierEcran, type Demande, type PageOuverte, type Theme } from './harnais.ts';

after(fermerLesNavigateurs);

const COMPTE = 'C'.repeat(43);
const CLE_WEB = 'B' + 'A'.repeat(86);
const LOT_A = '.corps { padding-top: 8px; padding-bottom: 8px; gap: 8px; } @media (max-height: 660px) { .corps { gap: 6px; } }';

/** Un nom de cercle de 40 signes, tel quel. */
const quarante = (x: string) => { const y = x.padEnd(40, '.').slice(0, 40); assert.equal([...y].length, 40); return y; };
const NOMS_40 = [quarante('La famille Dupont-Moreau, côté Bretagne'), quarante('Les cousins du dimanche midi, à Lyon-Est'), quarante('Club de lecture du jeudi soir, Bastille')];
/** Le pire cas d'UX : trois cercles de 40 signes, un pseudo de 24 signes larges, « Code par e-mail ». */
const CHARGE = { pseudo: 'MW'.repeat(12), voie: 'email' as const, cercles: NOMS_40.map((nom, i) => ({ id: `c${i}`, nom })) };
/** La date d'arrêt la plus large : « septembre », le mois le plus long (`Reglages.finDuTest`, écrite par le serveur). */
const DATE = '30\u00a0septembre 2027';

type Monde = Partial<Pick<Reglages, 'pseudo' | 'voie' | 'cercles' | 'finDuTest'>> & { compter?: boolean };
function serveur(m: Monde, web: boolean) {
  const cercles = m.cercles ?? [{ id: 'c1', nom: 'Famille' }, { id: 'c2', nom: 'Amis' }];
  return (d: Demande) => {
    switch (d.route) {
      case 'GET /api/etat': return enveloppe({
        session: 'compte', accordAJour: true, revelationAOuvrir: false, annonces: [], defi: null, voies: { apple: !web, google: true, email: m.voie === 'email' },
        message: web ? { disponible: true, cleWeb: CLE_WEB } : { disponible: true }, finDuTest: null, parcours: { etape: 'jeu' },
      } satisfies Etat);
      case 'GET /api/reglages': return enveloppe({
        pseudo: m.pseudo ?? 'Marie', voie: m.voie ?? (web ? 'google' : 'apple'), cercles, message: { actif: true },
        mesures: { compter: m.compter ?? true }, finDuTest: m.finDuTest ?? null,
      } satisfies Reglages);
      case 'GET /api/cercles': return enveloppe({ cercles, peutCreer: cercles.length < 3 });
      default: return erreur('introuvable', 404);
    }
  };
}

type Ou = { nom: string; web: boolean; ecran: { width: number; height: number } };
const IPHONE_SE: Ou = { nom: 'iPhone SE 375 × 667', web: false, ecran: { width: 375, height: 667 } };
const CHROME_375: Ou = { nom: 'Chrome 375 × 667', web: true, ecran: { width: 375, height: 667 } };
const ANDROID_360: Ou = { nom: 'Android 360 × 780', web: true, ecran: { width: 360, height: 780 } };
const ANDROID_640: Ou = { nom: 'Android 360 × 640', web: true, ecran: { width: 360, height: 640 } };
const PARTOUT = [IPHONE_SE, CHROME_375, ANDROID_360];

/** Un état du tableau d'UX : ce que dit le serveur ; le message de 18h (accordé, jamais demandé, refusé ; dans Chrome,
 *  le garde-fou) ; la page ; une phrase qui prouve l'état ; où l'essayer. */
type Cas = { nom: string; monde: Monde; message?: 'jamais' | 'refuse' | 'garde-fou' | 'rien_affiche'; avis?: string; page?: 'tes_donnees'; preuve?: string; ou: Ou[];
  /** Dans un navigateur, la fenêtre de l'icône (`depuisLIcone`), plutôt qu'un onglet. */
  icone?: boolean;
  /** Une porte web sans `depuisLIcone` dans ses gestes, comme le natif-web.js d'avant (harnais.ts, `sansDepuisLIcone`). */
  sansDepuisLIcone?: boolean };
const ONGLET = 'touche l’icône à gauche de l’adresse';
const ICONE = 'garde le doigt sur l’icône Elenchos';
const CAS: Cas[] = [
  { nom: 'au repos', monde: {}, preuve: 'Famille · Amis', ou: PARTOUT },
  { nom: 'trois cercles de 40 signes', monde: { cercles: CHARGE.cercles }, preuve: NOMS_40[2], ou: PARTOUT },
  { nom: 'le pire cas : trois cercles de 40, pseudo de 24 larges, « Code par e-mail »', monde: CHARGE, preuve: 'Connexion : Code par e-mail', ou: PARTOUT },
  { nom: '« Tu as quitté le cercle. », deux cercles de 40', monde: { ...CHARGE, cercles: CHARGE.cercles.slice(0, 2) }, avis: 'Tu as quitté le cercle.', ou: PARTOUT },
  { nom: 'l’iPhone a refusé le message', monde: CHARGE, message: 'refuse', preuve: 'Pas de message de 18h. Pour changer d’avis', ou: [IPHONE_SE] },
  { nom: 'Chrome a refusé le message, dans un onglet', monde: CHARGE, message: 'refuse', preuve: ONGLET, ou: [CHROME_375, ANDROID_360] },
  { nom: 'Chrome a refusé le message, dans la fenêtre de l’icône', monde: CHARGE, message: 'refuse', icone: true, preuve: ICONE, ou: [CHROME_375, ANDROID_360] },
  { nom: 'le garde-fou de Chrome', monde: CHARGE, message: 'garde-fou', preuve: 'ne peut pas arriver', ou: [CHROME_375, ANDROID_360] },
  { nom: 'la date d’arrêt', monde: { ...CHARGE, finDuTest: DATE }, preuve: 'Jusqu’au 30 septembre', ou: PARTOUT },
  { nom: 'la date d’arrêt et l’iPhone refusé (le pire cas d’UX)', monde: { ...CHARGE, finDuTest: DATE }, message: 'refuse', preuve: 'Jusqu’au 30 septembre', ou: [IPHONE_SE] },
  { nom: 'la date d’arrêt et Chrome refusé, dans un onglet', monde: { ...CHARGE, finDuTest: DATE }, message: 'refuse', preuve: ONGLET, ou: [CHROME_375, ANDROID_360] },
  { nom: 'la date d’arrêt et Chrome refusé, dans la fenêtre de l’icône', monde: { ...CHARGE, finDuTest: DATE }, message: 'refuse', icone: true, preuve: ICONE, ou: [CHROME_375, ANDROID_360] },
  { nom: 'la date d’arrêt et le garde-fou', monde: { ...CHARGE, finDuTest: DATE }, message: 'garde-fou', preuve: 'Jusqu’au 30 septembre', ou: [CHROME_375, ANDROID_360] },
  { nom: 'l’accord jamais demandé, sa ligne dans la rangée', monde: CHARGE, message: 'jamais', preuve: 'Pas de relance.', ou: PARTOUT },
  { nom: 'l’accord jamais demandé et la date d’arrêt', monde: { ...CHARGE, finDuTest: DATE }, message: 'jamais', preuve: 'Pas de relance.', ou: PARTOUT },
  { nom: 'au repos, dans le navigateur', monde: {}, preuve: 'Famille · Amis', ou: [ANDROID_640] },
  { nom: 'Chrome a refusé le message, dans un onglet, contenu ordinaire', monde: {}, message: 'refuse', preuve: ONGLET, ou: [ANDROID_640] },
  { nom: 'Chrome a refusé le message, dans la fenêtre de l’icône, contenu ordinaire', monde: {}, message: 'refuse', icone: true, preuve: ICONE, ou: [ANDROID_640] },
  { nom: 'la ligne des 5 secondes, contenu ordinaire', monde: {}, message: 'rien_affiche', preuve: 'Rien ne s’est affiché ?', ou: [CHROME_375, ANDROID_360, ANDROID_640] },
  { nom: 'la ligne des 5 secondes, le pire cas', monde: CHARGE, message: 'rien_affiche', preuve: 'Rien ne s’est affiché ?', ou: [CHROME_375, ANDROID_360] },
  { nom: '« Tes données »', monde: CHARGE, page: 'tes_donnees', ou: PARTOUT },
  { nom: '« Tes données », la date d’arrêt en première ligne, les gestes éteints', monde: { ...CHARGE, finDuTest: DATE, compter: false }, page: 'tes_donnees',
    preuve: 'Elenchos s’arrête le 30 septembre 2027. Ensuite, tout est effacé.', ou: PARTOUT },
];

const m = (s: string) => s.replace(/[\u00a0\u202f]/g, ' ').replace(/\s+/g, ' ');

async function ouvrir(c: Cas, ou: Ou, theme?: Theme): Promise<PageOuverte> {
  const api = serveur(c.monde, ou.web);
  if (!ou.web) {
    const p = await ouvrirPage({ taille: 'iphoneSE', ecran: ou.ecran, api, theme,
      pont: { jeton: COMPTE, accord: c.message === 'refuse' ? 'denied' : c.message === 'jamais' ? 'prompt' : 'granted' } });
    const cdp = await p.contexte.newCDPSession(p.page);
    await cdp.send('Emulation.setSafeAreaInsetsOverride' as never, { insets: { top: 20, bottom: 0 } } as never);
    return p;
  }
  const p = await ouvrirPage({ porte: 'web', taille: 'android360', api, theme,
    web: { jeton: COMPTE, depuisLIcone: c.icone === true, sansDepuisLIcone: c.sansDepuisLIcone === true, notifications: c.message === 'refuse' ? 'refusees' : c.message === 'rien_affiche' ? 'muettes'
      : c.message === 'jamais' || c.message === 'garde-fou' ? 'a_demander' : 'accordees' } });
  await p.page.setViewportSize(ou.ecran);
  if (c.message === 'refuse' || c.message === 'garde-fou') {
    // Le refus déjà donné à Chrome, ou la marque du garde-fou de cette version ; puis la page rechargée.
    if (c.message === 'refuse') await p.contexte.addInitScript({ content: "Object.defineProperty(Notification, 'permission', { configurable: true, get: () => 'denied' });" });
    else {
      await p.page.waitForSelector('meta[name="elenchos-version-web"]', { state: 'attached' });
      const v = await p.page.evaluate(`document.querySelector('meta[name="elenchos-version-web"]').content`) as string;
      await p.page.evaluate(`localStorage.setItem('elenchos.message-impossible', ${JSON.stringify(v)})`);
    }
    await p.page.reload();
    await p.page.setViewportSize(ou.ecran);
  }
  return p;
}

/** Le resserrement du lot A, par une feuille construite. Une expression écrite pour la page (les tests ne portent pas
 *  les types du navigateur). */
async function avecLeLotA(p: PageOuverte) {
  await p.page.evaluate(`(() => { const f = new CSSStyleSheet(); f.replaceSync(${JSON.stringify(LOT_A)}); document.adoptedStyleSheets = [...document.adoptedStyleSheets, f]; })()`);
}

/** Le garde-fou de D-112 sur le corps de l'écran. */
async function tient(p: PageOuverte) {
  const { contenu, visible } = await p.page.evaluate(`document.fonts.ready.then(() => {
    const c = document.querySelector('section.ecran > .corps');
    const visible = c.clientHeight;
    c.style.flex = 'none';
    const contenu = c.getBoundingClientRect().height;
    c.style.flex = '';
    return { contenu, visible };
  })`) as { contenu: number; visible: number };
  assert.ok(contenu <= visible - 24 + 1, `${Math.round(contenu)} px de contenu pour ${visible} px visibles (budget ${visible - 24})`);
}

/** Le nombre de lignes d'un texte, d'après ses boîtes. */
const LIGNES = `(e) => { const r = document.createRange(); r.selectNodeContents(e); return new Set([...r.getClientRects()].filter((x) => x.width > 0).map((x) => Math.round(x.top))).size; }`;

describe('les Réglages tiennent sans défiler, dans chaque état du tableau d’UX (D-112)', () => {
  for (const c of CAS) for (const ou of c.ou) {
    test(`${c.nom}, ${ou.nom}`, async () => {
      const p = await ouvrir(c, ou);
      try {
        await avecLeLotA(p);
        await attendreEcran(p.page, 'aujourdhui');
        await p.page.getByRole('button', { name: 'Moi', exact: true }).click();
        await attendreEcran(p.page, 'moi');
        await p.page.getByRole('button', { name: /^Réglages/ }).click();
        await attendreEcranCharge(p.page, 'reglages');
        if (c.page === 'tes_donnees') {
          await p.page.getByRole('button', { name: /^Tes données/ }).click();
          await attendreEcran(p.page, 'tes_donnees');
        }
        if (c.message === 'rien_affiche') {
          // Chrome ne montre rien (sa fenêtre réduite) : la ligne vient au bout de 5 secondes.
          await p.page.getByRole('switch', { name: 'Recevoir le message de 18h', exact: true }).click();
          await p.page.locator('[role="switch"]').getByText('Rien ne s’est affiché ?').waitFor({ timeout: 9000 });
        }
        if (c.avis) {
          // « Tu as quitté le cercle. », à sa place, la ligne d'avis du corps (le départ lui-même : quitter.test.ts).
          const pose = await p.page.evaluate(`(() => { const a = [...document.querySelectorAll('section.ecran .corps > .avis-ligne')].at(-1); if (!a) return false; a.textContent = ${JSON.stringify(c.avis)}; return true; })()`);
          assert.equal(pose, true, 'la ligne d’avis du corps');
        }
        const tout = m(await p.page.locator('section.ecran').innerText());
        if (c.preuve) assert.ok(tout.includes(m(c.preuve)), `« ${c.preuve} » dans « ${tout} »`);
        await tient(p);
        assert.deepEqual(await verifierEcran(p.page), []);
        // La ligne d'accord : dans la rangée de l'interrupteur ; sur une ligne à l'iPhone SE et à 375 de large ; dans un
        // navigateur à 360 de large, deux lignes ne gênent pas (UX, point 2). La rangée : ses deux lignes, 7 px en haut et
        // en bas et son filet, 56 px (Direction artistique, reglages-rangees-ecrans-seuls-da.md, question 1, point 3 ;
        // avant, sans marge, 44).
        if (c.message === 'jamais') {
          const r = await p.page.evaluate(`(() => { const t = document.querySelector('[role="switch"][aria-describedby]'); const l = document.getElementById(t.getAttribute('aria-describedby'));
            return { lignes: (${LIGNES})(l), hauteur: Math.round(t.getBoundingClientRect().height), texte: l.textContent }; })()`) as { lignes: number; hauteur: number; texte: string };
          assert.equal(m(r.texte), m(ou.web ? 'Pas de relance. Ton téléphone va te demander ton accord.' : 'Pas de relance. Ton iPhone va te demander ton accord.'));
          if (ou.ecran.width === 375) assert.deepEqual({ lignes: r.lignes, hauteur: r.hauteur }, { lignes: 1, hauteur: 56 });
        }
        // La trace de la date : sur une ligne, la rangée de 44 px ; sinon, elle n'aurait pas sa place (Juridique, 1).
        if (c.monde.finDuTest && c.page === undefined) {
          const r = await p.page.evaluate(`(() => { const j = document.querySelector('.jusqu-au'); return { lignes: (${LIGNES})(j), hauteur: Math.round(j.closest('button').getBoundingClientRect().height) }; })()`) as { lignes: number; hauteur: number };
          assert.deepEqual(r, { lignes: 1, hauteur: 44 });
        }
        assert.deepEqual(p.erreurs, []);
      } finally {
        await p.fermer();
      }
    });
  }
});

// La ligne des 5 secondes dans la rangée de l'interrupteur (UX, reglages-derniers-pixels-ux.md, point 3) : elle prend la
// place de la ligne d'accord, comme deuxième ligne, mot pour mot ; pas de ligne à part ; annoncée une fois (une ligne
// d'avis hors de la vue, au premier dessin), puis description de l'interrupteur ; la rangée de 75 px au plus, filet
// compris (60 px de texte : UX, defi-arrete-lien-rangee-ux.md, question 2), le pire cas à 375 × 667 et à 360 × 780,
// dans l'onglet et dans l'icône ; une réponse « à demander » de Chrome : elle part, la ligne d'accord revient. Les
// mots de l'icône (`rienAfficheIcone`) sont sur la branche de l'intégration 1 : ici, l'icône montre ceux de l'onglet,
// que app.js pose ; la mesure est à refaire après la fusion.
describe('la ligne des 5 secondes, dans la rangée de l’interrupteur des Réglages', () => {
  const RIEN = 'Rien ne s’est affiché ? Touche l’icône à gauche de l’adresse, puis Notifications.';
  const ACCORD = 'Pas de relance. Ton téléphone va te demander ton accord.';
  const RANGEE = `(() => { const t = document.querySelector('[role="switch"]'); const id = t.getAttribute('aria-describedby');
    const l = id === null ? null : document.getElementById(id);
    return { description: l === null ? null : l.textContent, dedans: l !== null && t.contains(l), hauteur: Math.round(t.getBoundingClientRect().height),
      annonces: [...document.querySelectorAll('[role="status"].lu-seul')].map((x) => x.textContent),
      avis: [...document.querySelectorAll('section.ecran .corps .avis-ligne')].map((x) => x.textContent).filter((x) => x !== '') }; })()`;
  type Rangee = { description: string | null; dedans: boolean; hauteur: number; annonces: string[]; avis: string[] };
  for (const ou of [CHROME_375, ANDROID_360]) for (const icone of [false, true]) {
    test(`le pire cas, ${ou.nom}, ${icone ? 'dans la fenêtre de l’icône' : 'dans un onglet'}`, async () => {
      const p = await ouvrirPage({ porte: 'web', taille: 'android360', api: serveur(CHARGE, true), web: { jeton: COMPTE, notifications: 'retenues', depuisLIcone: icone } });
      try {
        await p.page.setViewportSize(ou.ecran);
        await avecLeLotA(p);
        await attendreEcran(p.page, 'aujourdhui');
        await p.page.getByRole('button', { name: 'Moi', exact: true }).click();
        await attendreEcran(p.page, 'moi');
        await p.page.getByRole('button', { name: /^Réglages/ }).click();
        await attendreEcranCharge(p.page, 'reglages');
        const lire = async () => p.page.evaluate(RANGEE) as Promise<Rangee>;
        assert.equal(m((await lire()).description ?? ''), m(ACCORD));
        await p.page.getByRole('switch', { name: 'Recevoir le message de 18h', exact: true }).click();
        await p.page.locator('[role="switch"]').getByText('Rien ne s’est affiché ?').waitFor({ timeout: 9000 });
        const r = await lire();
        assert.equal(m(r.description ?? ''), m(RIEN), 'la deuxième ligne de la rangée');
        assert.equal(r.dedans, true);
        // La rangée entière, filet compris, 75 px au plus : 60 px de texte, plus l'espace de toute rangée du bloc, 7 px en
        // haut et en bas et le filet (UX, defi-arrete-lien-rangee-ux.md, question 2 ; D-118 6 d et 6 e). Rien n'est
        // retiré de la mesure.
        assert.ok(r.hauteur <= 75, `la rangée fait ${r.hauteur} px, filet compris : 75 au plus`);
        assert.deepEqual(r.annonces.map(m), [m(RIEN)], 'annoncée');
        assert.deepEqual(r.avis, [], 'pas de ligne à part');
        assert.ok(!m(await p.page.locator('section.ecran').innerText()).includes(m('Pas de relance')), 'plus de ligne d’accord');
        await tient(p);
        assert.deepEqual(await verifierEcran(p.page), []);
        // Un autre dessin (la feuille « Signaler un problème », ouverte puis fermée) : plus d'annonce, la ligne reste.
        await p.page.getByRole('button', { name: /^Signaler un problème/ }).click();
        await p.page.locator('.feuille').waitFor();
        await p.page.locator('.feuille-fond > .voile').click({ position: { x: 20, y: 20 } });
        await p.page.locator('.feuille').waitFor({ state: 'detached' });
        const apres = await lire();
        assert.deepEqual([m(apres.description ?? ''), apres.annonces], [m(RIEN), []], 'annoncée une fois');
        // Chrome répond « à demander » (son bandeau ignoré) : la ligne part, la ligne d'accord revient.
        await repondreALAccord(p.page, 'default');
        await p.page.locator('[role="switch"]').getByText('Pas de relance.').waitFor();
        const fin = await lire();
        assert.deepEqual([m(fin.description ?? ''), fin.annonces, fin.avis], [m(ACCORD), [], []]);
        assert.equal(await p.page.getByRole('switch', { name: 'Recevoir le message de 18h', exact: true }).getAttribute('aria-checked'), 'false');
        assert.deepEqual(p.erreurs, []);
      } finally {
        await p.fermer();
      }
    });
  }
});

// Le bloc des sept rangées (Direction artistique, reglages-rangees-ecrans-seuls-da.md, question 1) : sans écart, chacune
// commence où finit la précédente ; l'interrupteur, ou la phrase qui le remplace, une rangée : 7 px en haut et en bas,
// filet du bas, 44 px au moins, 44 px tout juste d'une ligne ; « Tout effacer » en dernier, sans filet ; rien d'autre
// dans le bloc.
describe('les sept rangées des Réglages, en un bloc sans écart', () => {
  const BLOC = `(() => {
    const b = document.querySelector('section.ecran .corps > .rangees');
    if (!b) return null;
    const enfants = [...b.children];
    const r = (e) => e.getBoundingClientRect();
    const sauts = enfants.slice(1).map((e, i) => Math.round((r(e).top - r(enfants[i]).bottom) * 10) / 10);
    const message = b.querySelector(':scope > .toggle, :scope > .rangee-phrase');
    const st = message ? getComputedStyle(message) : null;
    const dernier = enfants.at(-1);
    return { n: enfants.length, sauts, ecart: getComputedStyle(b).rowGap,
      message: st && { classe: message.classList.contains('toggle') ? 'toggle' : 'phrase', haut: st.paddingTop, bas: st.paddingBottom,
        filet: st.borderBottomWidth + ' ' + st.borderBottomStyle, hauteur: Math.round(r(message).height), deuxLignes: message.hasAttribute('aria-describedby') },
      dernier: { texte: dernier.textContent, filet: getComputedStyle(dernier).borderBottomWidth, hauteur: Math.round(r(dernier).height) },
      dehors: [...document.querySelectorAll('section.ecran .corps > *')].map((e) => e.className) };
  })()`;
  type Bloc = { n: number; sauts: number[]; ecart: string; message: null | { classe: string; haut: string; bas: string; filet: string; hauteur: number; deuxLignes: boolean };
    dernier: { texte: string; filet: string; hauteur: number }; dehors: string[] };
  const essais: [string, Cas, Ou, 'toggle' | 'phrase'][] = [
    ['au repos, l’interrupteur d’une ligne', { nom: '', monde: {}, ou: [] }, IPHONE_SE, 'toggle'],
    ['l’accord jamais demandé, l’interrupteur de deux lignes', { nom: '', monde: {}, message: 'jamais', ou: [] }, CHROME_375, 'toggle'],
    ['l’iPhone a refusé : la phrase, une rangée', { nom: '', monde: CHARGE, message: 'refuse', ou: [] }, IPHONE_SE, 'phrase'],
    ['Chrome a refusé : la phrase, une rangée', { nom: '', monde: CHARGE, message: 'refuse', ou: [] }, ANDROID_640, 'phrase'],
    ['le garde-fou de Chrome : la phrase, une rangée', { nom: '', monde: CHARGE, message: 'garde-fou', ou: [] }, CHROME_375, 'phrase'],
  ];
  for (const [nom, c, ou, classe] of essais) {
    test(nom, async () => {
      const p = await ouvrir(c, ou);
      try {
        await attendreEcran(p.page, 'aujourdhui');
        await p.page.getByRole('button', { name: 'Moi', exact: true }).click();
        await attendreEcran(p.page, 'moi');
        await p.page.getByRole('button', { name: /^Réglages/ }).click();
        await attendreEcranCharge(p.page, 'reglages');
        const b = await p.page.evaluate(BLOC) as Bloc | null;
        assert.ok(b !== null, 'le bloc des rangées');
        assert.equal(b.n, 7, 'sept rangées');
        assert.deepEqual([b.ecart, b.sauts], ['0px', [0, 0, 0, 0, 0, 0]], 'sans écart');
        assert.ok(b.message !== null);
        assert.deepEqual([b.message.classe, b.message.haut, b.message.bas, b.message.filet], [classe, '7px', '7px', '1px solid']);
        assert.ok(b.message.hauteur >= 44, `${b.message.hauteur} px`);
        if (classe === 'toggle' && !b.message.deuxLignes) assert.equal(b.message.hauteur, 44, 'd’une ligne, 44 px tout juste');
        assert.deepEqual([b.dernier.texte, b.dernier.filet, b.dernier.hauteur], ['Tout effacer', '0px', 44]);
        // Hors du bloc : « ← Moi », le titre, le bloc, la ligne d'avis.
        assert.deepEqual(b.dehors, ['plain back', 'ttl', 'rangees', 'avis-ligne']);
      } finally {
        await p.fermer();
      }
    });
  }
});

// Le refus court dans Chrome (UX, reglages-derniers-pixels-ux.md, point 1) : la phrase de l'onglet ou celle de l'icône,
// choisie par `depuisLIcone`, mot pour mot ; en petit, en gris, sans geste, à la place de l'interrupteur ; deux lignes au
// plus, à 360 et à 375 de large, en clair et en sombre ; ⓘ nommé « Infos sur l’appli » pour la lecture d'écran.
describe('le refus court dans Chrome, dans les Réglages', () => {
  const PHRASES = {
    onglet: 'Pas de message de 18h. Pour changer d’avis : dans Chrome, touche l’icône à gauche de l’adresse, puis Notifications.',
    icone: 'Pas de message de 18h. Pour changer d’avis : garde le doigt sur l’icône Elenchos, touche ⓘ, puis Notifications.',
  };
  // La garde `typeof` de `refusDuNavigateur` (revue de la phase 5, remarque 7) : une porte web dont les gestes n'ont pas
  // `depuisLIcone` (le natif-web.js d'avant) dit la phrase de l'onglet, même dans la fenêtre de l'icône, sans erreur.
  const cas = [
    ...([360, 375] as const).flatMap((largeur) => (['onglet', 'icone'] as const).flatMap((fenetre) => (['clair', 'sombre'] as const)
      .map((theme) => ({ largeur, fenetre, theme, sans: false, nom: `${fenetre === 'onglet' ? 'dans un onglet' : 'dans la fenêtre de l’icône'}, ${largeur} de large, ${theme}` })))),
    { largeur: 360 as const, fenetre: 'icone' as const, theme: 'clair' as const, sans: true,
      nom: 'une porte web sans `depuisLIcone`, dans la fenêtre de l’icône : la phrase de l’onglet, sans erreur' },
  ];
  for (const { largeur, fenetre, theme, sans, nom } of cas) {
    test(nom, async () => {
      const c: Cas = { nom: '', monde: CHARGE, message: 'refuse', icone: fenetre === 'icone', sansDepuisLIcone: sans, ou: [] };
      const p = await ouvrir(c, { nom: '', web: true, ecran: { width: largeur, height: 780 } }, theme);
      try {
        await attendreEcran(p.page, 'aujourdhui');
        await p.page.getByRole('button', { name: 'Moi', exact: true }).click();
        await attendreEcran(p.page, 'moi');
        await p.page.getByRole('button', { name: /^Réglages/ }).click();
        await attendreEcranCharge(p.page, 'reglages');
        const r = await p.page.evaluate(`(() => {
          const e = [...document.querySelectorAll('section.ecran .small')].find((x) => x.textContent.startsWith('Pas de message de 18h.'));
          if (!e) return null;
          const sonde = document.createElement('span'); sonde.style.color = 'var(--muted)'; document.body.append(sonde);
          const gris = getComputedStyle(sonde).color; sonde.remove();
          const infos = [...e.querySelectorAll('[role="img"]')].map((x) => ({ nom: x.getAttribute('aria-label'), texte: x.textContent }));
          return { texte: e.textContent, lignes: (${LIGNES})(e), gris: getComputedStyle(e).color === gris, taille: getComputedStyle(e).fontSize,
            geste: e.closest('button, a, [role="switch"]') !== null || e.querySelector('button, a') !== null, infos,
            interrupteurs: document.querySelectorAll('[role="switch"]').length };
        })()`) as null | { texte: string; lignes: number; gris: boolean; taille: string; geste: boolean; infos: { nom: string; texte: string }[]; interrupteurs: number };
        assert.ok(r !== null, 'la phrase du refus');
        // Les gestes que la page a reçus : sans `depuisLIcone`, ou avec.
        assert.equal(await p.page.evaluate("import('/jouer/natif-web.js').then((x) => x.appareil()).then((i) => 'depuisLIcone' in i.web)"), !sans);
        assert.equal(m(r.texte), m(PHRASES[sans ? 'onglet' : fenetre]));
        assert.ok(r.lignes <= 2, `${r.lignes} lignes`);
        assert.deepEqual([r.gris, r.taille, r.geste, r.interrupteurs], [true, '13.6px', false, 0]);
        assert.deepEqual(r.infos, fenetre === 'icone' && !sans ? [{ nom: 'Infos sur l’appli', texte: 'ⓘ' }] : []);
        assert.ok(!m(await p.page.locator('section.ecran').innerText()).includes('Ouvre Elenchos après 18h'), 'pas la phrase longue du bloc');
        assert.deepEqual(await verifierEcran(p.page), []);
        assert.deepEqual(p.erreurs, []);
      } finally {
        await p.fermer();
      }
    });
  }
});

// Le haut des écrans seuls (Direction artistique, reglages-rangees-ecrans-seuls-da.md, question 2) : 12 % de la hauteur
// au-dessus de 660 px ; dessous, 6 %, 12 px au moins ; la vue de secours de même, jamais sous la zone sûre. Comptés en
// `svh`, `vh` en repli (Front-end, svh-frontend.md) : dans Chromium, les deux valent la hauteur de la fenêtre, et les
// marges ne changent pas. Une déclaration qui porte `env()` ou `var()` n'est vérifiée qu'au calcul : avec `svh`, un
// navigateur qui ne le connaît pas la garderait, puis mettrait la marge à 0 ; elle n'est donc admise que sous
// `@supports (height: 1svh)`, la ligne `vh` dehors. Le texte de chaque règle est lu entier (`cssText`) : Chromium laisse
// vides les côtés d'un raccourci qui porte `env()` ; et la marge de `.corps.seul` doit porter `svh`, dans ses deux
// blocs, ce que la mesure ne voit pas (revue de la phase 6, constat 2).
describe('le haut des écrans seuls et de la vue de secours', () => {
  test('aucune déclaration qui porte `svh` avec `env(` ou `var(` hors d’un `@supports (height: 1svh)` ; `.corps.seul` en `svh`, au-dessus du seuil et dessous', async () => {
    const api = (d: Demande) => d.route === 'GET /api/etat' ? enveloppe({ session: 'aucune', accordAJour: true, revelationAOuvrir: false, annonces: [], defi: null,
      voies: { apple: true, google: false, email: false }, message: { disponible: false }, finDuTest: null, parcours: { etape: 'dehors' } }) : erreur('introuvable', 404);
    const p = await ouvrirPage({ taille: 'iphoneSE', ecran: { width: 375, height: 667 }, api });
    try {
      await attendreEcran(p.page, 'accueil');
      const r = await p.page.evaluate(`(() => {
        const hors = []; const seul = []; let vues = 0;
        const voir = (regles, sous, media) => { for (const x of regles) {
          if (x instanceof CSSSupportsRule) voir(x.cssRules, sous || x.conditionText.replace(/\\s+/g, ' ').trim() === '(height: 1svh)', media);
          else if (x instanceof CSSMediaRule) voir(x.cssRules, sous, true);
          else if (x instanceof CSSStyleRule) {
            for (const d of x.style.cssText.split(';').map((y) => y.trim()).filter((y) => y !== '')) {
              if (d.includes('svh') && (d.includes('env(') || d.includes('var('))) { vues += 1; if (!sous) hors.push(x.selectorText + ' { ' + d + ' }'); }
            }
            if (x.selectorText === '.corps.seul' && x.style.getPropertyValue('padding-top') !== '') seul.push({ media, haut: x.style.getPropertyValue('padding-top') });
          }
        } };
        for (const f of document.styleSheets) voir(f.cssRules, false, false);
        return { hors, vues, seul }; })()`) as { hors: string[]; vues: number; seul: { media: boolean; haut: string }[] };
      assert.deepEqual(r.hors, []);
      // Celles de la vue de secours, sous leur `@supports` : au-dessus du seuil et dessous.
      assert.equal(r.vues, 2);
      assert.deepEqual(r.seul.map((x) => x.media), [false, true], JSON.stringify(r.seul));
      for (const x of r.seul) assert.ok(x.haut.includes('svh'), `.corps.seul${x.media ? ', sous le seuil' : ''} : ${x.haut}`);
    } finally {
      await p.fermer();
    }
  });

  test('12 % à 375 × 667 et à 360 × 780 ; 6 % à 360 × 640 ; la vue de secours de même, et pas sous la zone sûre', async () => {
    const api = (d: Demande) => d.route === 'GET /api/etat' ? enveloppe({ session: 'aucune', accordAJour: true, revelationAOuvrir: false, annonces: [], defi: null,
      voies: { apple: true, google: false, email: false }, message: { disponible: false }, finDuTest: null, parcours: { etape: 'dehors' } }) : erreur('introuvable', 404);
    const p = await ouvrirPage({ taille: 'iphoneSE', ecran: { width: 375, height: 667 }, api });
    try {
      await attendreEcran(p.page, 'accueil');
      const lire = `(() => { const c = document.createElement('div'); c.className = 'corps seul'; const s = document.createElement('div'); s.id = 'secours-sonde';
        document.body.append(c); const vrai = document.getElementById('secours'); const x = vrai ?? s; if (!vrai) { x.id = 'secours'; document.body.append(x); }
        const r = { seul: parseFloat(getComputedStyle(c).paddingTop), secours: parseFloat(getComputedStyle(x).paddingTop) }; c.remove(); if (!vrai) x.remove(); return r; })()`;
      const proche = (a: number, b: number) => Math.abs(a - b) < 0.1;
      const a667 = await p.page.evaluate(lire) as { seul: number; secours: number };
      assert.ok(proche(a667.seul, 667 * 0.12) && proche(a667.secours, 667 * 0.12), JSON.stringify(a667));
      await p.page.setViewportSize({ width: 360, height: 780 });
      const a780 = await p.page.evaluate(lire) as { seul: number; secours: number };
      assert.ok(proche(a780.seul, 780 * 0.12) && proche(a780.secours, 780 * 0.12), JSON.stringify(a780));
      await p.page.setViewportSize({ width: 360, height: 640 });
      const a640 = await p.page.evaluate(lire) as { seul: number; secours: number };
      assert.ok(proche(a640.seul, 640 * 0.06) && proche(a640.secours, 640 * 0.06), JSON.stringify(a640));
      const cdp = await p.contexte.newCDPSession(p.page);
      await cdp.send('Emulation.setSafeAreaInsetsOverride' as never, { insets: { top: 50, bottom: 0 } } as never);
      const zone = await p.page.evaluate(lire) as { seul: number; secours: number };
      assert.ok(proche(zone.secours, 50), `la vue de secours sous la zone sûre : ${JSON.stringify(zone)}`);
    } finally {
      await p.fermer();
    }
  });
});

// Revue des phases 3 et 4, constat 3 : `LOT_A`, posé par-dessus la feuille, masque ce qu'elle dit de `.corps`. Le jour où
// la feuille resserre `.corps` (la fusion avec le lot A), ce test échoue : `LOT_A` doit partir, et les tests au-dessus
// vérifient alors la feuille elle-même. Il compare la feuille à ses valeurs d'avant le lot A (12 px en haut et en bas,
// 10 px d'écart, à toute hauteur), pas aux quatre valeurs de `LOT_A` : un resserrement à d'autres valeurs le fait
// échouer aussi (revue de la phase 5, remarque 6).
describe('`LOT_A` part à la fusion avec le lot A', () => {
  test('la feuille de style garde les marges et l’écart de `.corps` d’avant le lot A (12 px en haut et en bas, 10 px d’écart ; de même sous 660 px)', async () => {
    const api = (d: Demande) => d.route === 'GET /api/etat' ? enveloppe({ session: 'aucune', accordAJour: true, revelationAOuvrir: false, annonces: [], defi: null,
      voies: { apple: true, google: false, email: false }, message: { disponible: false }, finDuTest: null, parcours: { etape: 'dehors' } }) : erreur('introuvable', 404);
    const p = await ouvrirPage({ taille: 'iphoneSE', ecran: { width: 375, height: 667 }, api });
    try {
      await attendreEcran(p.page, 'accueil');
      // Un `.corps` sans autre classe : la règle de la feuille seule, à la hauteur de la fenêtre.
      const lire = `(() => { const d = document.createElement('div'); d.className = 'corps'; document.body.append(d);
        const s = getComputedStyle(d); const r = { haut: s.paddingTop, bas: s.paddingBottom, ecart: s.rowGap }; d.remove(); return r; })()`;
      const a667 = await p.page.evaluate(lire) as { haut: string; bas: string; ecart: string };
      await p.page.setViewportSize({ width: 360, height: 640 });
      const a640 = await p.page.evaluate(lire) as { haut: string; bas: string; ecart: string };
      const avant = { haut: '12px', bas: '12px', ecart: '10px' };
      assert.deepEqual({ a667, a640 }, { a667: avant, a640: avant },
        'la feuille resserre déjà `.corps` : si c’est le lot A, retire `LOT_A` de reglages-tiennent.test.ts (et ce test avec lui)');
    } finally {
      await p.fermer();
    }
  });
});
