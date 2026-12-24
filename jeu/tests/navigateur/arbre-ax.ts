// Ce que lit un lecteur d'écran sous une feuille ouverte, dans l'arbre d'accessibilité de Chromium (CDP,
// `Accessibility.getFullAXTree`), celui que suit TalkBack dans Chrome. Feuille ouverte, seuls la feuille et son voile
// (« Fermer » ou « Retour ») restent atteignables ; le reste de l'écran est inerte (composants.js, `feuille` et
// `isolerLaFeuille` ; revue de code du quatrième tour du lot A, constat 3).
//
// Limite : WebKit ne tourne pas ici, et l'arbre de Chromium n'est pas celui de VoiceOver. Sur iPhone, c'est `aria-modal`
// sur le fond qui doit garder VoiceOver dans la feuille : à essayer sur un vrai iPhone avant la sortie.

import assert from 'node:assert/strict';
import type { CDPSession, Page } from 'playwright-core';

type NoeudDom = { backendNodeId: number; nodeType: number; attributes?: string[]; children?: NoeudDom[]; contentDocument?: NoeudDom };
type NoeudAx = { ignored: boolean; role?: { value?: string }; name?: { value?: string }; backendDOMNodeId?: number };
type Place = 'dedans' | 'ancetre' | 'dehors';

const classes = (n: NoeudDom): string[] => {
  const a = n.attributes ?? [];
  const i = a.indexOf('class');
  return i >= 0 ? (a[i + 1] ?? '').split(/\s+/) : [];
};

type Lieu = { place: Place; fond: boolean; rang: number };

/** La place de chaque nœud du document (dans le fond de la feuille, un de ses ancêtres, ou ailleurs), s'il est le fond
 *  lui-même, et son rang dans l'ordre du document, celui de la lecture. */
function placer(racine: NoeudDom): Map<number, Lieu> {
  const places = new Map<number, Lieu>();
  let rang = 0;
  const parcourir = (n: NoeudDom, dedans: boolean): boolean => {
    const fond = !dedans && n.nodeType === 1 && classes(n).includes('feuille-fond');
    const ici = dedans || fond;
    const r = rang++;
    let contient = fond;
    for (const e of [...(n.children ?? []), ...(n.contentDocument ? [n.contentDocument] : [])]) contient = parcourir(e, ici) || contient;
    places.set(n.backendNodeId, { place: ici ? 'dedans' : contient ? 'ancetre' : 'dehors', fond, rang: r });
    return contient;
  };
  parcourir(racine, false);
  return places;
}

/** Les nœuds que lit un lecteur d'écran (non ignorés), avec leur place, dans l'ordre du document. */
export async function arbreAx(page: Page): Promise<{ place: Place; fond: boolean; role: string; nom: string }[]> {
  const cdp: CDPSession = await page.context().newCDPSession(page);
  try {
    await cdp.send('DOM.enable');
    await cdp.send('Accessibility.enable');
    const { root } = await cdp.send('DOM.getDocument', { depth: -1 }) as unknown as { root: NoeudDom };
    const places = placer(root);
    const { nodes } = await cdp.send('Accessibility.getFullAXTree') as unknown as { nodes: NoeudAx[] };
    return nodes.filter((n) => !n.ignored && n.backendDOMNodeId !== undefined)
      .map((n) => ({ ...(places.get(n.backendDOMNodeId!) ?? { place: 'dehors' as const, fond: false, rang: -1 }), role: n.role?.value ?? '', nom: (n.name?.value ?? '').replace(/\s+/g, ' ') }))
      .sort((a, b) => a.rang - b.rang)
      .map(({ place, fond, role, nom }) => ({ place, fond, role, nom }));
  } finally {
    await cdp.detach();
  }
}

/**
 * Une feuille ouverte : la zone modale est le fond lui-même, et porte le nom de la feuille ; le voile y est, sous son
 * nom ; rien hors du fond n'est lu, sauf les conteneurs qui le portent (le document, `main`, l'écran), sans nom. La main
 * est sur le titre de la feuille, qui porte ce nom, et non sur la page (revue de code du cinquième tour du lot A,
 * constat 1) ; elle y reste quand la feuille se redessine sans qu'on ait rien touché.
 * @returns les boutons lus dans la feuille, voile compris
 */
export async function verifierLaFeuilleModale(page: Page, o: { nom: string; voile: string }): Promise<string[]> {
  const main = await page.evaluate(`(() => { const a = document.activeElement;
    return a === null || a === document.body ? 'la page' : (a.matches('.feuille-fond .feuille h2') ? 'le titre de la feuille ' : a.tagName + ' ') + '« ' + a.textContent.replace(/\\s+/g, ' ').trim() + ' »'; })()`);
  assert.equal(main, `le titre de la feuille « ${o.nom} »`, `${o.nom} : la main`);
  const ax = await arbreAx(page);
  const dehors = ax.filter((n) => n.place === 'dehors').map((n) => `${n.role} « ${n.nom} »`);
  assert.deepEqual(dehors, [], `${o.nom} : rien hors de la feuille`);
  const ancetres = ax.filter((n) => n.place === 'ancetre' && n.nom !== '' && n.role !== 'RootWebArea');
  assert.deepEqual(ancetres, [], `${o.nom} : les conteneurs de la feuille ne disent rien`);
  const dedans = ax.filter((n) => n.place === 'dedans');
  assert.deepEqual(dedans.filter((n) => n.fond).map((n) => `${n.role} « ${n.nom} »`), [`dialog « ${o.nom} »`], `${o.nom} : le fond est la zone modale, à son nom`);
  assert.equal(dedans.filter((n) => n.role === 'dialog').length, 1, `${o.nom} : une seule zone modale`);
  const boutons = dedans.filter((n) => n.role === 'button').map((n) => n.nom);
  assert.equal(boutons[0], o.voile, `${o.nom} : le voile, premier bouton de la zone modale`);
  return boutons;
}

/** La feuille partie : plus rien d'inerte, et l'écran se lit de nouveau, sa barre d'onglets comprise s'il en a une. */
export async function verifierSansFeuille(page: Page, onglet?: string): Promise<void> {
  assert.equal(await page.locator('[inert]').count(), 0, 'plus rien d’inerte');
  const ax = await arbreAx(page);
  assert.equal(ax.filter((n) => n.place === 'dedans').length, 0);
  if (onglet !== undefined) assert.ok(ax.some((n) => n.role === 'tab' && n.nom === onglet) || ax.some((n) => n.role === 'button' && n.nom === onglet), `l’onglet « ${onglet} » se lit`);
}
