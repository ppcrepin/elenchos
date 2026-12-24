// Les droits d'un compte sans cercle, et d'un compte qui refuse une nouvelle carte (droits-sans-cercle-ux.md ;
// droits-sans-cercle-juridique.md ; cinq-ecarts-construits-ux.md, point 4 ; public/ecrans/reglages.js, `ligneReglages`),
// dans Chromium, avec un répondeur qui suit le contrat du serveur du lot 7 (`POST /api/cercle/quitter` ; plus aucun
// cercle : `nommer_cercle`, `premierCercle` faux ; `GET /api/reglages` rend une liste de cercles vide ; le fichier de
// « Emporter » porte la marque `cercle_quitte`) :
// - après « Quitter » le dernier cercle, 5.1 porte « Réglages › » en bas du corps, visible dès l'arrivée ; de là, les
//   Réglages entiers, titrés « Réglages », sans onglets, « ← Retour » vers 5.1 (le nom tapé reste), sans la rangée
//   des cercles ; « Tout effacer » (la voie Apple, sa variante sans cercle ; « Annuler » ramène aux Réglages), « Emporter mes
//   données », « Me déconnecter », « Qui, durée, droits », « Signaler un problème » marchent ;
// - les trois cas (après « Quitter » ; un créateur arrêté avant de nommer son cercle ; un compte sans cercle retrouvé)
//   mènent au même écran ; le 5.1 ouvert par « Créer » n'a pas la ligne ;
// - le vérificateur d'écran et la marge du garde-fou de D-112 : 5.1 au repos et avec le refus du nom, les Réglages sans
//   cercle, à 375 × 667 (barre d'état de 20 px) et 360 × 780, clair et sombre ; le clavier, simulé par une fenêtre
//   moins haute : le champ et le bouton restent visibles ;
// - le refus d'une nouvelle carte : « Réglages › » sous « Tout effacer », qui reste un lien direct ; la rangée des
//   cercles avec « Quitter » seul ; les trois conditions d'UX, chacune avec sa contre-épreuve : aucun chemin ne mène au jeu ;
//   après « Quitter », ces Réglages, jamais 5.1 ni Le Cercle ; « ← Retour » ramène au refus.

import assert from 'node:assert/strict';
import { after, describe, test } from 'node:test';
import type { Cercle, CercleCourt, Etat, Reglages } from '../../src/contrat.ts';
import {
  attendreEcran, attendreEcranCharge, enveloppe, erreur, fermerLesNavigateurs, ouvrirPage, verifierEcran, type Demande, type PageOuverte,
  type ReglagesPont, type Theme,
} from './harnais.ts';

after(fermerLesNavigateurs);

const COMPTE = 'C'.repeat(43);
const CLE_WEB = 'B' + 'A'.repeat(86);
const FAMILLE: CercleCourt = { id: 'c-famille', nom: 'Famille' };
const AMIS: CercleCourt = { id: 'c-amis', nom: 'Amis' };
const SANS_CERCLE = 'Ton compte, tes réponses et tes devinettes sont effacés du jeu, tout de suite.';
const AVEC_CERCLE = 'Ton visage disparaît de tes cercles, sans message.';
const APRES_QUITTER = 'Tu n’es plus dans aucun cercle. Crée-en un pour rejouer, puis invite tes proches.';
const CODE = 'code.apple.k4';
/** `REGLAGES.messageCarte` (UX, reglages-carte-refusee-ux.md ; ses mots, reglages-aucun-message-ux.md) : l'accord n'est
 *  pas à jour, l'interrupteur allumé. */
const CARTE = 'Aucun message du jeu tant que tu n’as pas accepté la nouvelle carte d’accord.';
const ACCORD_IPHONE = 'Pas de relance. Ton iPhone va te demander ton accord.';

/** Un cercle de trois, vu par Marie (`POST /api/cercle/voir`), sans tempérament. */
function cercleVu(id: string, nom: string): Cercle {
  return {
    cercle: { id, nom }, surpriseSemaine: null, barres: [], lance: true, complet: true, bandeau: null, titresPasses: false,
    membres: [
      { visage: { id: `${id}-marie`, pseudo: 'Marie', rond: 'M' }, moi: true, distinctions: [] },
      { visage: { id: `${id}-hugo`, pseudo: 'Hugo', rond: 'H' }, moi: false, distinctions: [] },
      { visage: { id: `${id}-paul`, pseudo: 'Paul', rond: 'P' }, moi: false, distinctions: [] },
    ],
  };
}

type Options = {
  cercles?: CercleCourt[]; premierCercle?: boolean; accordAJour?: boolean; nomRefuse?: boolean;
  /** Le pseudo, et le message de 18h de notre côté (`Reglages.message.actif`) ; la porte web (la clé de Chrome). */
  pseudo?: string; actif?: boolean; web?: boolean;
  /** La marque de la carte refusée (CONTRAT.md 2.3 et 2.12, du lot 7 serveur) : `sansAccordAnterieur`, la route répond
   *  `introuvable` et ne marque rien ; `ancien`, un serveur plus ancien, sans `carteRefusee`. */
  marque?: 'sansAccordAnterieur' | 'ancien';
};

function serveur(o: Options = {}) {
  const recus: { route: string; corps: unknown; jeton: string | null }[] = [];
  let cercles = o.cercles ?? [FAMILLE];
  let session: Etat['session'] = 'compte';
  let accordAJour = o.accordAJour ?? true;
  let actif = o.actif ?? true;
  /** La marque du départ (`cercle_quitte`) : posée au départ du dernier cercle. */
  let quitte = o.premierCercle === false && cercles.length === 0;
  /** La marque de la carte refusée : posée par `POST /api/vu { objet: 'carte' }`, partie avec l'accord. */
  let carteVue = false;
  const etat = (): Etat => ({
    session, accordAJour, revelationAOuvrir: false, annonces: [], defi: null, voies: { apple: true, google: true, email: false },
    message: o.web ? { disponible: true, cleWeb: CLE_WEB } : { disponible: true }, finDuTest: null,
    parcours: session === 'aucune' ? { etape: 'dehors' } : cercles.length === 0 ? { etape: 'nommer_cercle', premierCercle: !quitte && o.premierCercle !== false } : { etape: 'jeu' },
  });
  // `carteRefusee` : la marque et l'accord pas à jour, à l'instant de la lecture ; absent d'un serveur plus ancien. Le
  // contrat de cette branche ne le porte pas encore (src/contrat.ts) : il s'ajoute au type ici.
  const reglages = (): Reglages & { carteRefusee?: boolean } => ({ pseudo: o.pseudo ?? 'Marie', voie: o.web ? 'google' : 'apple', cercles, message: { actif },
    mesures: { compter: true }, finDuTest: null, ...(o.marque === 'ancien' ? {} : { carteRefusee: carteVue && !accordAJour }) });
  const repondre = (d: Demande) => {
    recus.push({ route: d.route, corps: d.corps, jeton: d.jeton });
    if (d.route !== 'GET /api/etat' && d.route !== 'GET /api/droits' && session === 'aucune') return erreur('non_connecte', 401);
    switch (d.route) {
      case 'GET /api/etat': return enveloppe(etat());
      case 'GET /api/reglages': return enveloppe(reglages());
      case 'GET /api/cercles': return enveloppe({ cercles, peutCreer: cercles.length < 3 });
      case 'POST /api/cercle/voir': {
        const c = cercles.find((x) => x.id === (d.corps as { cercle: string }).cercle);
        return c === undefined ? erreur('introuvable', 404) : enveloppe(cercleVu(c.id, c.nom));
      }
      case 'POST /api/cercle/quitter': {
        const corps = d.corps as { cercle: string; confirmation: string };
        if (corps.confirmation !== 'quitter') return erreur('requete_invalide', 400);
        if (!cercles.some((x) => x.id === corps.cercle)) return erreur('introuvable', 404);
        cercles = cercles.filter((x) => x.id !== corps.cercle);
        if (cercles.length === 0) quitte = true;
        return enveloppe({ quitte: true });
      }
      case 'POST /api/cercle': return o.nomRefuse ? erreur('nom_invalide', 400) : erreur('introuvable', 404);
      case 'GET /api/droits': return enveloppe({ responsable: 'Camille Exemple', prenom: 'Camille', contact: 'contact-k4@exemple.invalid' });
      case 'GET /api/reglages/donnees': return enveloppe({ nom: 'elenchos-mes-donnees-2026-12-24.json',
        contenu: JSON.stringify({ format: 'elenchos-mes-donnees/1', ...(quitte ? { cercle_quitte: 'tu as quitté au moins un cercle (le jeu ne garde ni lequel ni quand)' } : {}) }, null, 2) });
      case 'GET /api/accord': return enveloppe({ version: '2', empreinte: 'f'.repeat(64), titre: 'Avant ta première réponse', paragraphes: ['Tes réponses révèlent tes opinions politiques.'] });
      case 'POST /api/accord': accordAJour = true; carteVue = false; return enveloppe({ jeton: null });
      case 'POST /api/vu': {
        // CONTRAT.md, 2.3 : la marque, pour un compte qui a déjà donné un accord et dont l'accord n'est plus à jour.
        const c = d.corps as { objet: string; cercle: string | null };
        if (c.objet !== 'carte' || c.cercle !== null || accordAJour || o.marque === 'sansAccordAnterieur') return erreur('introuvable', 404);
        carteVue = true;
        return enveloppe({ note: true });
      }
      case 'POST /api/message': actif = (d.corps as { actif: boolean }).actif; return enveloppe({ actif });
      case 'POST /api/tout-effacer': session = 'aucune'; carteVue = false; return enveloppe({ efface: true, voie: 'apple', revoque: (d.corps as { apple: unknown }).apple !== null });
      case 'POST /api/deconnexion': session = 'aucune'; return enveloppe({ deconnecte: true });
      default: return erreur('introuvable', 404);
    }
  };
  return { repondre, recus, corpsDe: (route: string) => recus.filter((x) => x.route === route).map((x) => x.corps), routes: () => recus.map((x) => x.route) };
}

/** Attendre qu'une condition sur le répondeur soit vraie (5 s au plus). */
async function jusqua(f: () => boolean) {
  const fin = Date.now() + 5000;
  while (!f()) {
    if (Date.now() > fin) throw new Error('jamais vrai');
    await new Promise((r) => setTimeout(r, 20));
  }
}

const m = (s: string) => s.toLowerCase().replace(/[\u00a0\u202f]/g, ' ').replace(/\s+/g, ' ');
/** La garde après une feuille qui monte du bas : 0,3 s pendant lesquelles l'écran ignore les touchers, l'écran suivant
 *  compris (app.js, `GARDE_FEUILLE_MS` ; lot A). Un test qui touche juste après en attend la fin, comme ceux du lot A
 *  (650 ms ; intégration 3). */
const apresLaFeuille = (p: PageOuverte) => p.page.waitForTimeout(650);
const texte = async (p: PageOuverte) => m(await p.page.locator('#application').innerText());
const contient = (tout: string, mots: string[]) => { for (const x of mots) assert.ok(tout.includes(m(x)), `« ${x} » dans « ${tout} »`); };

type Fenetre = { largeur: 375 | 360; hauteur: 667 | 780; zoneHaut: number };
const SE: Fenetre = { largeur: 375, hauteur: 667, zoneHaut: 20 };
const ANDROID: Fenetre = { largeur: 360, hauteur: 780, zoneHaut: 0 };

async function ouvrir(srv: ReturnType<typeof serveur>, o: { fenetre?: Fenetre; theme?: Theme; pont?: ReglagesPont } = {}) {
  const f = o.fenetre ?? SE;
  const p = await ouvrirPage({
    taille: f.largeur === 375 ? 'iphoneSE' : 'iphone15', ecran: { width: f.largeur, height: f.hauteur }, theme: o.theme, api: srv.repondre,
    pont: { jeton: COMPTE, accord: 'granted', autorisation: { issue: 'code', codeAutorisation: CODE }, partage: 'partage', ...o.pont },
  });
  if (f.zoneHaut > 0) {
    const cdp = await p.contexte.newCDPSession(p.page);
    await cdp.send('Emulation.setSafeAreaInsetsOverride' as never, { insets: { top: f.zoneHaut, bottom: 0 } } as never);
  }
  return p;
}

/** Le vérificateur d'écran, et la règle du garde-fou de D-112 : le corps tient avec 24 px de marge. */
async function verifie(p: PageOuverte, ecran: string) {
  await attendreEcranCharge(p.page, ecran);
  assert.deepEqual(await verifierEcran(p.page), [], ecran);
  const { contenu, visible } = await p.page.evaluate(`document.fonts.ready.then(() => {
    const c = document.querySelector('section.ecran > .corps');
    const visible = c.clientHeight;
    c.style.flex = 'none';
    const contenu = c.getBoundingClientRect().height;
    c.style.flex = '';
    return { contenu, visible };
  })`) as { contenu: number; visible: number };
  assert.ok(contenu <= visible - 24 + 1, `${ecran} : ${Math.round(contenu)} px de contenu pour ${visible} px visibles`);
}

/** La ligne « Réglages › » : sur l'écran, visible dès l'arrivée (dans la fenêtre, sans défiler), trouvée par son nom. */
async function ligneVisible(p: PageOuverte) {
  const l = p.page.getByRole('button', { name: /^Réglages\s*›$/ });
  assert.equal(await l.count(), 1, '« Réglages › »');
  const r = await l.boundingBox();
  const h = p.page.viewportSize()?.height ?? 0;
  assert.ok(r !== null && r.height >= 44 && r.y >= 0 && r.y + r.height <= h, `dans la fenêtre : ${JSON.stringify(r)}`);
  return l;
}

/** Ce que portent les Réglages : leurs gestes, dans l'ordre, et les intitulés. */
async function lesReglages(p: PageOuverte) {
  return p.page.evaluate(`(() => ({
    titre: document.querySelector('section.ecran h1')?.textContent,
    onglets: document.querySelectorAll('.tabbar').length,
    gestes: [...document.querySelectorAll('section.ecran .corps button')].map((b) => (b.getAttribute('aria-label') ?? b.innerText).replace(/\\s+/g, ' ').trim()),
    intitules: [...document.querySelectorAll('section.ecran .corps .label')].map((e) => e.textContent),
    lu: [...document.querySelectorAll('section.ecran .lu-seul')].map((e) => e.textContent),
  }))()`) as Promise<{ titre: string; onglets: number; gestes: string[]; intitules: string[]; lu: string[] }>;
}

/** Depuis Moi : Réglages, puis « Quitter » le seul cercle, jusqu'à 5.1. */
async function quitterLeDernier(p: PageOuverte) {
  await attendreEcran(p.page, 'aujourdhui');
  await p.page.getByRole('button', { name: 'Moi', exact: true }).click();
  await attendreEcran(p.page, 'moi');
  await p.page.getByRole('button', { name: /^Réglages/ }).click();
  await attendreEcranCharge(p.page, 'reglages');
  await p.page.getByRole('button', { name: 'Quitter un cercle' }).click();
  await attendreEcranCharge(p.page, 'quitter');
  await p.page.locator('section.ecran .bas button:not([aria-disabled="true"])', { hasText: 'Quitter' }).waitFor();
  await p.page.locator('section.ecran .bas').getByRole('button', { name: 'Quitter', exact: true }).click();
  await attendreEcranCharge(p.page, 'nommer_cercle');
}

const SANS_CERCLE_GESTES = ['← Retour', 'Pseudo Marie ›', 'Me déconnecter', 'Recevoir le message de 18h', 'Tes données ›', 'Signaler un problème ›', 'Tout effacer'];

describe('un compte sans cercle : « Réglages › » sur 5.1', () => {
  test('après « Quitter » le dernier cercle : les Réglages entiers depuis 5.1, et chaque droit y marche', async () => {
    const srv = serveur();
    const p = await ouvrir(srv);
    try {
      await quitterLeDernier(p);
      contient(await texte(p), ['Nomme ton cercle', APRES_QUITTER]);
      const l = await ligneVisible(p);
      // La dernière ligne du corps, au-dessus du bouton ; pas d'onglets.
      assert.equal(await p.page.locator('section.ecran .corps > :last-child.vers-reglages').count(), 1);
      assert.equal(await p.page.locator('.tabbar').count(), 0);
      await verifie(p, 'nommer_cercle');
      await p.page.getByRole('textbox', { name: 'Nom du cercle' }).fill('Les cousins');
      await l.click();
      await verifie(p, 'reglages');
      const r = await lesReglages(p);
      assert.deepEqual([r.titre, r.onglets], ['Réglages', 0]);
      assert.deepEqual(r.gestes, SANS_CERCLE_GESTES, 'les lignes dans leur ordre, sans la rangée des cercles');
      // Une seule forme, sans intitulé, avec ou sans cercle (UX, reglages-qui-tiennent-ux.md, point 1).
      assert.deepEqual(r.intitules, [], 'aucun intitulé');
      contient(await texte(p), ['Connexion : Apple']);

      // « Emporter mes données » : le fichier porte la marque du départ.
      await p.page.getByRole('button', { name: /^Tes données/ }).click();
      await verifie(p, 'tes_donnees');
      await p.page.getByRole('button', { name: /^Emporter mes données/ }).click();
      await p.page.waitForSelector('.feuille [aria-busy="false"]');
      await p.page.getByRole('button', { name: 'Préparer le fichier' }).click();
      await p.page.waitForSelector('.feuille', { state: 'detached' });
      await apresLaFeuille(p);
      const partages = await p.page.evaluate('globalThis.__fauxPont.partages()') as string[];
      assert.equal(partages.length, 1);
      assert.match(partages[0] ?? '', /"cercle_quitte": "tu as quitté au moins un cercle/);
      // « Qui, durée, droits ».
      await p.page.getByRole('button', { name: /^Qui, durée, droits/ }).click();
      await attendreEcran(p.page, 'droits');
      await p.page.getByText('Camille Exemple', { exact: false }).first().waitFor();
      contient(await texte(p), ['Tes réponses révèlent tes opinions politiques.', 'Tes droits']);
      assert.equal(await p.page.locator('.tabbar').count(), 0);
      // En pages depuis l'intégration 3 (`QDD_EN_PAGES`) : « Tes droits » s'ouvre depuis l'ouverture, puis le retour.
      await p.page.locator('.sommaire-n6').getByRole('button', { name: 'Tes droits', exact: true }).click();
      await p.page.getByText('Tout effacer, quand tu veux : Moi › Réglages › Tout effacer.', { exact: false }).first().waitFor();
      await p.page.getByRole('button', { name: '← Qui, durée, droits' }).click();
      await p.page.locator('.sommaire-n6').waitFor();
      await p.page.getByRole('button', { name: '← Tes données' }).click();
      await attendreEcran(p.page, 'tes_donnees');
      await p.page.getByRole('button', { name: '← Réglages' }).click();
      await attendreEcranCharge(p.page, 'reglages');
      // « Signaler un problème ».
      await p.page.getByRole('button', { name: /^Signaler un problème/ }).click();
      await p.page.getByRole('dialog', { name: 'Signaler un problème' }).waitFor();
      await p.page.getByText('contact-k4@exemple.invalid').first().waitFor();
      assert.equal(await p.page.getByRole('link', { name: 'Écrire un e-mail' }).count(), 1);
      await p.page.locator('.voile').click({ position: { x: 20, y: 20 } });
      await p.page.waitForSelector('.feuille', { state: 'detached' });
      await apresLaFeuille(p);
      // « Tout effacer ? », sans cercle : la variante ; « Annuler » ramène aux Réglages, « ← Retour » à 5.1, le nom gardé.
      await p.page.getByRole('button', { name: 'Tout effacer' }).click();
      await verifie(p, 'effacer');
      const n14 = await texte(p);
      contient(n14, ['Tout effacer ?', SANS_CERCLE, 'quatre semaines environ', 'Apple va te demander de confirmer']);
      assert.ok(!n14.includes(m(AVEC_CERCLE)) && !n14.includes(m('un ancien membre')) && !n14.includes(m('Pas de Côté')), n14);
      await p.page.getByRole('button', { name: 'Annuler' }).click();
      await attendreEcranCharge(p.page, 'reglages');
      await p.page.getByRole('button', { name: '← Retour' }).click();
      await attendreEcranCharge(p.page, 'nommer_cercle');
      assert.equal(await p.page.getByRole('textbox', { name: 'Nom du cercle' }).inputValue(), 'Les cousins');
      // « Tout effacer », la voie Apple : la feuille d'Apple, son code, « C'est effacé », puis l'accueil.
      await (await ligneVisible(p)).click();
      await attendreEcranCharge(p.page, 'reglages');
      await p.page.getByRole('button', { name: 'Tout effacer' }).click();
      await attendreEcranCharge(p.page, 'effacer');
      await p.page.locator('section.ecran .bas').getByRole('button', { name: 'Tout effacer' }).click();
      await verifie(p, 'efface');
      contient(await texte(p), ['C’est effacé.', 'Elenchos est aussi retiré de ton compte Apple.']);
      assert.deepEqual(srv.corpsDe('POST /api/tout-effacer'), [{ confirmation: 'tout-effacer', apple: { codeAutorisation: CODE } }]);
      assert.ok((await p.page.evaluate('globalThis.__fauxPont.appels') as string[]).includes('ElenchosNatif.autorisationApple'));
      assert.equal(await p.page.evaluate('globalThis.__fauxPont.trousseau()'), null);
      await p.page.getByRole('button', { name: 'Fermer' }).click();
      await attendreEcran(p.page, 'accueil');
      assert.deepEqual(p.erreurs, []);
    } finally {
      await p.fermer();
    }
  });

  test('« Me déconnecter » depuis les Réglages de 5.1 : l’accueil, le jeton parti', async () => {
    const srv = serveur({ cercles: [], premierCercle: false });
    const p = await ouvrir(srv);
    try {
      await attendreEcranCharge(p.page, 'nommer_cercle');
      await (await ligneVisible(p)).click();
      await attendreEcranCharge(p.page, 'reglages');
      await p.page.getByRole('button', { name: 'Me déconnecter' }).click();
      await attendreEcranCharge(p.page, 'reglages_deconnexion');
      await p.page.locator('section.ecran .bas').getByRole('button', { name: 'Me déconnecter' }).click();
      await attendreEcran(p.page, 'accueil');
      assert.equal(srv.corpsDe('POST /api/deconnexion').length, 1);
      assert.equal(await p.page.evaluate('globalThis.__fauxPont.trousseau()'), null);
    } finally {
      await p.fermer();
    }
  });

  test('les trois cas mènent au même écran ; le 5.1 ouvert par « Créer » n’a pas la ligne', async () => {
    /** Ce que montrent 5.1 et les Réglages qu'il ouvre. */
    const vu = async (p: PageOuverte) => {
      await attendreEcranCharge(p.page, 'nommer_cercle');
      await (await ligneVisible(p)).click();
      await attendreEcranCharge(p.page, 'reglages');
      return lesReglages(p);
    };
    const vus = [];
    // 1. Après « Quitter ».
    let p = await ouvrir(serveur());
    try { await quitterLeDernier(p); await (await ligneVisible(p)).click(); await attendreEcranCharge(p.page, 'reglages'); vus.push(await lesReglages(p)); } finally { await p.fermer(); }
    // 2. Un créateur arrêté avant de nommer son cercle (`premierCercle` vrai).
    p = await ouvrir(serveur({ cercles: [], premierCercle: true }));
    try {
      await attendreEcranCharge(p.page, 'nommer_cercle');
      assert.ok(!(await texte(p)).includes(m(APRES_QUITTER)));
      vus.push(await vu(p));
    } finally { await p.fermer(); }
    // 3. Un compte sans cercle, retrouvé.
    p = await ouvrir(serveur({ cercles: [], premierCercle: false }));
    try { vus.push(await vu(p)); } finally { await p.fermer(); }
    assert.equal(vus.length, 3);
    for (const v of vus) assert.deepEqual(v, vus[0]);
    assert.deepEqual(vus[0]?.gestes, SANS_CERCLE_GESTES);

    // Contre-épreuve : un joueur dans un cercle ouvre 5.1 par « Créer » des Réglages ; ses onglets, pas de ligne.
    p = await ouvrir(serveur({ cercles: [FAMILLE] }));
    try {
      await attendreEcran(p.page, 'aujourdhui');
      await p.page.getByRole('button', { name: 'Moi', exact: true }).click();
      await p.page.getByRole('button', { name: /^Réglages/ }).click();
      await attendreEcranCharge(p.page, 'reglages');
      await p.page.getByRole('button', { name: 'Créer un cercle' }).click();
      await attendreEcranCharge(p.page, 'nommer_cercle');
      assert.equal(await p.page.locator('.vers-reglages').count(), 0);
      assert.equal(await p.page.getByRole('button', { name: /^Réglages\s*›$/ }).count(), 0);
      assert.equal(await p.page.getByRole('button', { name: '← Réglages' }).count(), 1);
    } finally { await p.fermer(); }
  });

  for (const fenetre of [SE, ANDROID]) {
    for (const theme of ['clair', 'sombre'] as Theme[]) {
      test(`le vérificateur d’écran : 5.1 au repos, avec le refus du nom, les Réglages sans cercle, ${fenetre.largeur} × ${fenetre.hauteur}, ${theme}`, async () => {
        const srv = serveur({ cercles: [], premierCercle: false, nomRefuse: true });
        const p = await ouvrir(srv, { fenetre, theme });
        try {
          await attendreEcranCharge(p.page, 'nommer_cercle');
          await ligneVisible(p);
          await verifie(p, 'nommer_cercle');
          await p.page.getByRole('textbox', { name: 'Nom du cercle' }).fill('MWMWMWMWMWMWMWMWMWMWMWMWMWMWMWMWMWMWMWMWMWMW');
          await p.page.getByRole('button', { name: 'Créer le cercle' }).click();
          await p.page.locator('section.ecran .avis-ligne', { hasText: 'Ce nom ne convient pas' }).waitFor();
          await ligneVisible(p);
          await verifie(p, 'nommer_cercle');
          await p.page.getByRole('button', { name: /^Réglages\s*›$/ }).click();
          await verifie(p, 'reglages');
          await p.page.getByRole('button', { name: 'Tout effacer' }).click();
          await verifie(p, 'effacer');
        } finally {
          await p.fermer();
        }
      });
    }
  }

  test('le clavier, simulé par une fenêtre moins haute : le champ et le bouton restent visibles ; la ligne revient après', async () => {
    const srv = serveur({ cercles: [], premierCercle: false });
    const p = await ouvrir(srv);
    try {
      await attendreEcranCharge(p.page, 'nommer_cercle');
      await ligneVisible(p);
      const champ = p.page.getByRole('textbox', { name: 'Nom du cercle' });
      await champ.focus();
      // Le clavier de l'iPhone SE, barre de suggestions comprise : environ 260 points (droits-sans-cercle-ux.md, 1.4).
      await p.page.setViewportSize({ width: 375, height: 667 - 260 });
      await champ.scrollIntoViewIfNeeded();
      const haut = 667 - 260;
      for (const [nom, e] of [['le champ', champ], ['le bouton', p.page.getByRole('button', { name: 'Créer le cercle' })]] as const) {
        const r = await e.boundingBox();
        assert.ok(r !== null && r.y >= 0 && r.y + r.height <= haut, `${nom} : ${JSON.stringify(r)}`);
      }
      await p.page.setViewportSize({ width: 375, height: 667 });
      await champ.blur();
      await p.page.locator('section.ecran .corps').evaluate('(c) => { c.scrollTop = 0; }');
      await ligneVisible(p);
    } finally {
      await p.fermer();
    }
  });
});

describe('le refus d’une nouvelle carte : « Réglages › » sous « Tout effacer »', () => {
  /** Un compte dans deux cercles dont l'accord n'est plus à jour : la carte, « Non merci », le refus. */
  async function versLeRefus(srv: ReturnType<typeof serveur>) {
    const p = await ouvrir(srv);
    await attendreEcranCharge(p.page, 'entree_carte');
    await p.page.getByRole('button', { name: 'Non merci' }).click();
    await attendreEcranCharge(p.page, 'entree_refus');
    return p;
  }

  test('le refus : « Tout effacer », lien direct, puis « Réglages › » ; les Réglages, « Quitter » seul ; condition 3, « ← Retour »', async () => {
    const srv = serveur({ cercles: [FAMILLE, AMIS], accordAJour: false });
    const p = await versLeRefus(srv);
    try {
      const corps = await p.page.evaluate(`[...document.querySelectorAll('section.ecran .corps button')].map((b) => b.innerText.replace(/\\s+/g, ' ').trim())`) as string[];
      assert.deepEqual(corps, ['Tout effacer', 'Réglages ›']);
      await ligneVisible(p);
      await verifie(p, 'entree_refus');
      // « Tout effacer » reste direct : N14 tout de suite ; « Annuler » ramène au refus.
      await p.page.getByRole('button', { name: 'Tout effacer' }).click();
      await attendreEcranCharge(p.page, 'effacer');
      await p.page.getByRole('button', { name: 'Annuler' }).click();
      await attendreEcranCharge(p.page, 'entree_refus');

      await p.page.getByRole('button', { name: /^Réglages\s*›$/ }).click();
      await verifie(p, 'reglages');
      const r = await lesReglages(p);
      assert.deepEqual([r.titre, r.onglets], ['Réglages', 0]);
      assert.deepEqual(r.gestes, ['← Retour', 'Pseudo Marie ›', 'Me déconnecter', 'Quitter un cercle', `Recevoir le message de 18h ${CARTE}`, 'Tes données ›', 'Signaler un problème ›', 'Tout effacer']);
      assert.deepEqual(r.lu.map(m), [m('Tes cercles : Famille, Amis')], 'ce que VoiceOver lit de la rangée');
      contient(await texte(p), ['Famille · Amis']);
      for (const nom of ['Changer de cercle', 'Créer un cercle']) assert.equal(await p.page.getByRole('button', { name: nom }).count(), 0, `${nom} : caché, pas grisé`);

      // Condition 3 : « ← Retour » ramène au refus.
      await p.page.getByRole('button', { name: '← Retour' }).click();
      await attendreEcranCharge(p.page, 'entree_refus');
      contient(await texte(p), ['Tout effacer', 'Réglages']);
    } finally {
      await p.fermer();
    }
  });

  test('condition 1 : aucun chemin de ces Réglages ne mène au jeu', async () => {
    const srv = serveur({ cercles: [FAMILLE, AMIS], accordAJour: false });
    const p = await versLeRefus(srv);
    try {
      const avant = srv.routes().length;
      await p.page.getByRole('button', { name: /^Réglages\s*›$/ }).click();
      await attendreEcranCharge(p.page, 'reglages');
      // « Changer » (la feuille « Tes cercles », qui choisit où jouer) et « Créer » (5.1, puis l'invitation) mèneraient au
      // jeu : ils ne sont pas là.
      for (const nom of ['Changer de cercle', 'Créer un cercle']) assert.equal(await p.page.getByRole('button', { name: nom }).count(), 0, nom);
      // Chaque écran qui part de ces Réglages, et ses gestes : aucun onglet, aucune route du jeu.
      const sousEcrans: [RegExp, string, string][] = [[/^Pseudo/, 'reglages_pseudo', '← Retour'], [/^Tes données/, 'tes_donnees', '← Réglages'], [/^Me déconnecter$/, 'reglages_deconnexion', 'Annuler'],
        [/^Tout effacer$/, 'effacer', 'Annuler']];
      for (const [nom, ecran, retour] of sousEcrans) {
        await p.page.locator('section.ecran .corps').getByRole('button', { name: nom }).click();
        await attendreEcranCharge(p.page, ecran);
        assert.equal(await p.page.locator('.tabbar').count(), 0, ecran);
        await p.page.getByRole('button', { name: retour, exact: true }).first().click();
        await attendreEcranCharge(p.page, 'reglages');
      }
      await p.page.getByRole('button', { name: /^Tes données/ }).click();
      await p.page.getByRole('button', { name: /^Qui, durée, droits/ }).click();
      await attendreEcran(p.page, 'droits');
      assert.equal(await p.page.locator('.tabbar').count(), 0);
      const jeu = srv.routes().slice(avant).filter((x) => /aujourdhui|repondre|deviner|revelation|api\/moi|cercle\/voir|POST \/api\/cercle$|invitation/.test(x));
      assert.deepEqual(jeu, [], 'aucune route du jeu');
      assert.equal(srv.corpsDe('POST /api/accord').length, 0, 'rien n’est accepté');
    } finally {
      await p.fermer();
    }
    // Contre-épreuve : dans l'onglet Moi, « Changer » et « Créer » mènent au jeu, et y sont.
    const q = await ouvrir(serveur({ cercles: [FAMILLE, AMIS] }));
    try {
      await attendreEcran(q.page, 'aujourdhui');
      await q.page.getByRole('button', { name: 'Moi', exact: true }).click();
      await q.page.getByRole('button', { name: /^Réglages/ }).click();
      await attendreEcranCharge(q.page, 'reglages');
      for (const nom of ['Changer de cercle', 'Créer un cercle']) assert.equal(await q.page.getByRole('button', { name: nom }).count(), 1, nom);
      assert.equal(await q.page.locator('.tabbar').count(), 1);
      assert.equal(await q.page.getByRole('button', { name: '← Moi' }).count(), 1, 'contre-épreuve de la condition 3');
    } finally {
      await q.fermer();
    }
  });

  test('condition 2 : après « Quitter », ces Réglages avec « Tu as quitté le cercle. », jamais 5.1 ni Le Cercle', async () => {
    const srv = serveur({ cercles: [FAMILLE, AMIS], accordAJour: false });
    const p = await versLeRefus(srv);
    try {
      await p.page.getByRole('button', { name: /^Réglages\s*›$/ }).click();
      await attendreEcranCharge(p.page, 'reglages');
      for (const [nom, reste] of [['Famille', ['Amis']], ['Amis', []]] as const) {
        await p.page.getByRole('button', { name: 'Quitter un cercle' }).click();
        if (reste.length > 0) {
          await p.page.getByRole('dialog', { name: 'Quel cercle quitter ?' }).getByRole('button', { name: nom }).click();
        }
        await attendreEcranCharge(p.page, 'quitter');
        if (reste.length > 0) await apresLaFeuille(p);
        await p.page.locator('section.ecran .bas button:not([aria-disabled="true"])', { hasText: 'Quitter' }).waitFor();
        await p.page.locator('section.ecran .bas').getByRole('button', { name: 'Quitter', exact: true }).click();
        await p.page.locator('section.ecran[data-ecran="reglages"] .avis-ligne', { hasText: 'Tu as quitté le cercle.' }).waitFor();
        await verifie(p, 'reglages');
        const r = await lesReglages(p);
        assert.equal(r.onglets, 0);
        assert.deepEqual(r.lu.map(m), reste.length > 0 ? [m(`Tes cercles : ${reste.join(', ')}`)] : [], `${nom} quitté`);
        assert.equal(r.gestes.includes('Quitter un cercle'), reste.length > 0, 'sans cercle, la rangée des cercles disparaît');
        assert.deepEqual(r.intitules, [], 'aucun intitulé, avec ou sans cercle');
      }
      assert.equal(await p.page.locator('section.ecran[data-ecran="nommer_cercle"], section.ecran[data-ecran="cercle"]').count(), 0);
      // Sans cercle, « Tout effacer ? » prend la variante ; « ← Retour » ramène toujours au refus.
      await p.page.getByRole('button', { name: 'Tout effacer' }).click();
      await attendreEcranCharge(p.page, 'effacer');
      contient(await texte(p), [SANS_CERCLE]);
      assert.ok(!(await texte(p)).includes(m(AVEC_CERCLE)));
      await p.page.getByRole('button', { name: 'Annuler' }).click();
      await attendreEcranCharge(p.page, 'reglages');
      await p.page.getByRole('button', { name: '← Retour' }).click();
      await attendreEcranCharge(p.page, 'entree_refus');
      assert.deepEqual(srv.corpsDe('POST /api/cercle/quitter'), [{ cercle: FAMILLE.id, confirmation: 'quitter' }, { cercle: AMIS.id, confirmation: 'quitter' }]);
    } finally {
      await p.fermer();
    }
    // Contre-épreuve : dans l'onglet Moi, quitter le dernier cercle mène à 5.1.
    const q = await ouvrir(serveur({ cercles: [FAMILLE] }));
    try {
      await quitterLeDernier(q);
      contient(await texte(q), [APRES_QUITTER]);
    } finally {
      await q.fermer();
    }
  });

  test('l’effacement depuis ces Réglages : « C’est effacé », puis l’accueil, le jeton parti', async () => {
    const srv = serveur({ cercles: [FAMILLE], accordAJour: false });
    const p = await versLeRefus(srv);
    try {
      await p.page.getByRole('button', { name: /^Réglages\s*›$/ }).click();
      await attendreEcranCharge(p.page, 'reglages');
      await p.page.getByRole('button', { name: 'Tout effacer' }).click();
      await attendreEcranCharge(p.page, 'effacer');
      contient(await texte(p), [AVEC_CERCLE]);
      await p.page.locator('section.ecran .bas').getByRole('button', { name: 'Tout effacer' }).click();
      await verifie(p, 'efface');
      await p.page.getByRole('button', { name: 'Fermer' }).click();
      await attendreEcran(p.page, 'accueil');
      assert.equal(await p.page.evaluate('globalThis.__fauxPont.trousseau()'), null);
      assert.deepEqual(p.erreurs, []);
    } finally {
      await p.fermer();
    }
  });
});

describe('la ligne de la carte refusée, dans la rangée du message de 18h (reglages-carte-refusee-ux.md)', () => {
  async function versLesReglagesDuRefus(srv: ReturnType<typeof serveur>, o: Parameters<typeof ouvrir>[1] = {}) {
    const p = await ouvrir(srv, o);
    await attendreEcranCharge(p.page, 'entree_carte');
    await p.page.getByRole('button', { name: 'Non merci' }).click();
    await attendreEcranCharge(p.page, 'entree_refus');
    await p.page.getByRole('button', { name: /^Réglages\s*›$/ }).click();
    await attendreEcranCharge(p.page, 'reglages');
    return p;
  }
  const interrupteur = (p: PageOuverte) => p.page.getByRole('switch', { name: 'Recevoir le message de 18h', exact: true });
  /** La deuxième ligne de la rangée, telle que VoiceOver la lit (la description de l'interrupteur), et sa forme. */
  async function laLigne(p: PageOuverte) {
    return p.page.evaluate(`(() => {
      const t = document.querySelector('[role="switch"]');
      if (t === null) return null;
      const id = t.getAttribute('aria-describedby');
      const l = id === null ? null : document.getElementById(id);
      if (l === null) return { texte: null, petites: t.querySelectorAll('.small').length };
      const sonde = document.createElement('span'); sonde.style.color = 'var(--muted)'; document.body.append(sonde);
      const gris = getComputedStyle(sonde).color; sonde.remove();
      const st = getComputedStyle(l);
      const r = document.createRange(); r.selectNodeContents(l);
      return { texte: l.textContent, petites: t.querySelectorAll('.small').length, dedans: t.contains(l), petit: l.classList.contains('small'),
        gris: st.color === gris, souligne: st.textDecorationLine !== 'none', lien: l.closest('a, .link') !== null,
        lignes: new Set([...r.getClientRects()].filter((x) => x.width > 0).map((x) => Math.round(x.top))).size };
    })()`) as Promise<null | { texte: string | null; petites: number; dedans?: boolean; petit?: boolean; gris?: boolean; souligne?: boolean; lien?: boolean; lignes?: number }>;
  }

  test('la carte refusée, l’interrupteur allumé : la ligne, en petit, en gris, ni lien ni « › » ; touchée, l’interrupteur s’éteint et elle part ; rallumé, elle revient ; rien sur la carte', async () => {
    const srv = serveur({ cercles: [FAMILLE, AMIS], accordAJour: false });
    const p = await versLesReglagesDuRefus(srv);
    try {
      assert.deepEqual(srv.corpsDe('POST /api/vu'), [{ objet: 'carte', cercle: null }], 'la marque, la carte montrée');
      const avant = srv.routes().length;
      assert.equal(await interrupteur(p).getAttribute('aria-checked'), 'true', 'allumé, actif');
      assert.equal(await interrupteur(p).getAttribute('aria-disabled'), null);
      assert.deepEqual(await laLigne(p), { texte: CARTE, petites: 1, dedans: true, petit: true, gris: true, souligne: false, lien: false, lignes: 2 });
      assert.ok(!(await p.page.locator('#message-18h-ligne').innerText()).includes('›'));
      await verifie(p, 'reglages');
      // Un toucher sur la ligne actionne l'interrupteur : éteint, la ligne part.
      await p.page.locator('#message-18h-ligne').click();
      await p.page.waitForSelector('[role="switch"][aria-checked="false"]');
      assert.deepEqual(await laLigne(p), { texte: null, petites: 0 });
      assert.ok(!(await texte(p)).includes(m(CARTE)));
      // Rallumé : elle revient.
      await interrupteur(p).click();
      await p.page.waitForSelector('[role="switch"][aria-checked="true"]');
      assert.equal((await laLigne(p))?.texte, CARTE);
      assert.deepEqual(srv.corpsDe('POST /api/message'), [{ actif: false }, { actif: true }]);
      // Aucun appel sur la carte ; l'accord d'iOS était donné : pas de fenêtre.
      assert.deepEqual(srv.routes().slice(avant).filter((x) => /accord/.test(x)), []);
      const appels = await p.page.evaluate('globalThis.__fauxPont.appels') as string[];
      assert.ok(!appels.includes('PushNotifications.requestPermissions'));
      assert.deepEqual(p.erreurs, []);
    } finally {
      await p.fermer();
    }
  });

  test('l’accord à jour : pas de ligne, l’interrupteur allumé, aucune marque (contre-épreuve)', async () => {
    const srv = serveur({ cercles: [FAMILLE, AMIS] });
    const p = await ouvrir(srv);
    try {
      await attendreEcran(p.page, 'aujourdhui');
      await p.page.getByRole('button', { name: 'Moi', exact: true }).click();
      await p.page.getByRole('button', { name: /^Réglages/ }).click();
      await attendreEcranCharge(p.page, 'reglages');
      assert.equal(await interrupteur(p).getAttribute('aria-checked'), 'true');
      assert.deepEqual(await laLigne(p), { texte: null, petites: 0 });
      assert.ok(!(await texte(p)).includes(m('nouvelle carte')));
      assert.deepEqual(srv.corpsDe('POST /api/vu'), []);
    } finally {
      await p.fermer();
    }
  });

  test('la marque : envoyée quand la carte s’affiche, à chaque affichage (« Retour » depuis le refus, l’application relancée) ; jamais au refus', async () => {
    const srv = serveur({ cercles: [FAMILLE, AMIS], accordAJour: false });
    let p = await ouvrir(srv);
    try {
      await attendreEcranCharge(p.page, 'entree_carte');
      await jusqua(() => srv.corpsDe('POST /api/vu').length > 0);
      assert.deepEqual(srv.corpsDe('POST /api/vu'), [{ objet: 'carte', cercle: null }]);
      await p.page.getByRole('button', { name: 'Non merci' }).click();
      await attendreEcranCharge(p.page, 'entree_refus');
      assert.equal(srv.corpsDe('POST /api/vu').length, 1, 'le refus n’envoie rien');
      // « Retour » : la carte de nouveau, sans la recharger ; la marque repart.
      await p.page.locator('section.ecran .bas').getByRole('button', { name: 'Retour', exact: true }).click();
      await attendreEcranCharge(p.page, 'entree_carte');
      await jusqua(() => srv.corpsDe('POST /api/vu').length > 1);
      assert.equal(srv.routes().filter((x) => x === 'GET /api/accord').length, 1);
    } finally {
      await p.fermer();
    }
    p = await ouvrir(srv);
    try {
      await attendreEcranCharge(p.page, 'entree_carte');
      await jusqua(() => srv.corpsDe('POST /api/vu').length > 2);
      assert.deepEqual(srv.corpsDe('POST /api/vu'), Array(3).fill({ objet: 'carte', cercle: null }));
    } finally {
      await p.fermer();
    }
  });

  for (const [nom, marque] of [['la marque refusée par le serveur (un compte sans accord antérieur)', 'sansAccordAnterieur'],
    ['un serveur plus ancien, sans `carteRefusee`', 'ancien']] as const) {
    test(`${nom} : l’accord pas à jour, l’interrupteur allumé, mais pas de ligne`, async () => {
      const srv = serveur({ cercles: [FAMILLE, AMIS], accordAJour: false, marque });
      const p = await versLesReglagesDuRefus(srv);
      try {
        assert.equal(await interrupteur(p).getAttribute('aria-checked'), 'true');
        assert.deepEqual(await laLigne(p), { texte: null, petites: 0 });
        assert.ok(!(await texte(p)).includes(m(CARTE)));
      } finally {
        await p.fermer();
      }
    });
  }

  test('la carte acceptée : la marque part avec l’accord ; les Réglages, déjà lus avec la ligne, relus sans elle (CONTRAT.md, 2.12)', async () => {
    const srv = serveur({ cercles: [FAMILLE, AMIS], accordAJour: false });
    const p = await versLesReglagesDuRefus(srv);
    try {
      assert.equal((await laLigne(p))?.texte, CARTE, 'la ligne, avant l’accord');
      // « ← Retour » au refus, « Retour » à la carte, puis « J’accepte ». Les Réglages déjà lus portaient
      // `carteRefusee` : Moi les relit (`chargerMoi` ; vérifié : sans cette relecture, la ligne reste).
      await p.page.locator('section.ecran .corps').getByRole('button', { name: /Retour/ }).first().click();
      await attendreEcranCharge(p.page, 'entree_refus');
      await p.page.locator('section.ecran .bas').getByRole('button', { name: 'Retour', exact: true }).click();
      await attendreEcranCharge(p.page, 'entree_carte');
      await p.page.getByRole('button', { name: /accepte/ }).click();
      await attendreEcran(p.page, 'aujourdhui');
      await p.page.getByRole('button', { name: 'Moi', exact: true }).click();
      await p.page.getByRole('button', { name: /^Réglages/ }).click();
      await attendreEcranCharge(p.page, 'reglages');
      assert.equal(await interrupteur(p).getAttribute('aria-checked'), 'true');
      assert.deepEqual(await laLigne(p), { texte: null, petites: 0 });
    } finally {
      await p.fermer();
    }
  });

  test('jamais avec la ligne d’accord : l’iPhone n’a jamais demandé, interrupteur éteint, la ligne d’accord seule ; touché, iOS demande, il s’allume, la ligne de la carte la remplace', async () => {
    const srv = serveur({ cercles: [FAMILLE], accordAJour: false });
    const p = await versLesReglagesDuRefus(srv, { pont: { accord: 'prompt', accordApresDemande: 'granted' } });
    try {
      assert.equal(await interrupteur(p).getAttribute('aria-checked'), 'false');
      assert.deepEqual([(await laLigne(p))?.texte, (await laLigne(p))?.petites], [ACCORD_IPHONE, 1]);
      assert.ok(!(await texte(p)).includes(m(CARTE)));
      await interrupteur(p).click();
      await p.page.waitForSelector('[role="switch"][aria-checked="true"]');
      const appels = await p.page.evaluate('globalThis.__fauxPont.appels') as string[];
      assert.ok(appels.includes('PushNotifications.requestPermissions'), 'la fenêtre d’iOS, comme aujourd’hui');
      assert.deepEqual([(await laLigne(p))?.texte, (await laLigne(p))?.petites], [CARTE, 1]);
      assert.ok(!(await texte(p)).includes(m(ACCORD_IPHONE)));
      assert.deepEqual(srv.corpsDe('POST /api/message'), [], 'rien de coupé de notre côté');
    } finally {
      await p.fermer();
    }
  });

  test('le message coupé par le joueur avant le refus : interrupteur éteint, pas de ligne ; rallumé, la ligne', async () => {
    const srv = serveur({ cercles: [FAMILLE], accordAJour: false, actif: false });
    const p = await versLesReglagesDuRefus(srv);
    try {
      assert.equal(await interrupteur(p).getAttribute('aria-checked'), 'false');
      assert.deepEqual(await laLigne(p), { texte: null, petites: 0 });
      await interrupteur(p).click();
      await p.page.waitForSelector('[role="switch"][aria-checked="true"]');
      assert.equal((await laLigne(p))?.texte, CARTE);
      assert.deepEqual(srv.corpsDe('POST /api/message'), [{ actif: true }]);
    } finally {
      await p.fermer();
    }
  });

  // Le garde-fou de D-112, dans le pire cas d'UX : trois cercles de 40 signes, un pseudo de 24 signes larges, la ligne sur
  // deux lignes. Il tient avec la feuille de style de la branche (mesuré : 570 px pour 623 à l'iPhone SE, 53 de marge).
  const quarante = (x: string) => x.padEnd(40, '.').slice(0, 40);
  const PIRE = { cercles: ['La famille Dupont-Moreau, côté Bretagne', 'Les cousins du dimanche midi, à Lyon-Est', 'Club de lecture du jeudi soir, Bastille']
    .map((x, i) => ({ id: `c-${i}`, nom: quarante(x) })), pseudo: 'MW'.repeat(12), accordAJour: false };
  for (const [nom, web, ecran] of [['iPhone SE 375 × 667', false, { width: 375, height: 667 }], ['Chrome 375 × 667', true, { width: 375, height: 667 }],
    ['Android 360 × 780', true, { width: 360, height: 780 }]] as const) {
    test(`le pire cas tient sans défiler, la ligne sur deux lignes : ${nom}`, async () => {
      assert.ok(PIRE.cercles.every((c) => [...c.nom].length === 40));
      const srv = serveur({ ...PIRE, web });
      const p = web
        ? await ouvrirPage({ porte: 'web', taille: 'android360', api: srv.repondre, web: { jeton: COMPTE, notifications: 'accordees' } })
        : await ouvrir(srv);
      try {
        if (web) await p.page.setViewportSize(ecran);
        await attendreEcranCharge(p.page, 'entree_carte');
        await p.page.getByRole('button', { name: 'Non merci' }).click();
        await attendreEcranCharge(p.page, 'entree_refus');
        await p.page.getByRole('button', { name: /^Réglages\s*›$/ }).click();
        await verifie(p, 'reglages');
        const l = await laLigne(p);
        assert.deepEqual([l?.texte, l?.lignes], [CARTE, 2]);
      } finally {
        await p.fermer();
      }
    });
  }

  test('dans Chrome, la même ligne, mot pour mot', async () => {
    const srv = serveur({ cercles: [FAMILLE, AMIS], accordAJour: false, web: true });
    const p = await ouvrirPage({ porte: 'web', taille: 'android360', api: srv.repondre, web: { jeton: COMPTE, notifications: 'accordees' } });
    try {
      await attendreEcranCharge(p.page, 'entree_carte');
      await p.page.getByRole('button', { name: 'Non merci' }).click();
      await attendreEcranCharge(p.page, 'entree_refus');
      await p.page.getByRole('button', { name: /^Réglages\s*›$/ }).click();
      await attendreEcranCharge(p.page, 'reglages');
      assert.equal(await interrupteur(p).getAttribute('aria-checked'), 'true');
      const l = await laLigne(p);
      assert.deepEqual([l?.texte, l?.petites, l?.gris, l?.lien], [CARTE, 1, true, false]);
      assert.deepEqual(p.erreurs, []);
    } finally {
      await p.fermer();
    }
  });
});
