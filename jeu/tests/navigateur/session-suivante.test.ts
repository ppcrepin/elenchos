// La personne suivante sur le même iPhone (seconde revue de code de « la ligne rouge », 23 décembre 2026 ;
// docs/etape-6/rapports/premier-jour-revue-ligne-rouge.md), dans Chromium, avec un répondeur à la place du serveur :
// - constat 1 : « C'est effacé. » laissé sans « Fermer » (Réglages, parcours de compte, défi) ne revient pas une fois
//   l'état relu sans session (sondes A et B de la revue) ;
// - constat 2 : un choix qui ne prend pas le focus (un toucher sur iPhone) ne ramène pas VoiceOver au titre ;
// - constat 3 : sans session, un lien touché de nouveau repart du texte, rien de choisi ;
// - constat 4 : un jeton rangé, l'abonnement de l'appareil repart (connexion par « Retrouver ton compte », ou par
//   « Me connecter » d'un lien qui ne marche plus) ;
// - constat 5 : une création de cercle, une invitation ou une durée de réponse revenue après le changement de session ne
//   range rien pour la suivante ;
// - constat 6 : un état lu sous l'ancien jeton, arrivé après le changement, n'est pas gardé.
// Les réponses que le test retient (`tenir`) partent quand il les lâche. Textes, cercles et proches inventés.

import assert from 'node:assert/strict';
import { after, describe, test } from 'node:test';
import type { Aujourdhui, EcranInviter, Etat, EtapeRepondre } from '../../src/contrat.ts';
import { ADRESSE, attendreEcran, attendreEcranCharge, enveloppe, erreur, fermerLesNavigateurs, ouvrirPage, type Demande } from './harnais.ts';

after(fermerLesNavigateurs);

type Page = import('playwright-core').Page;
type Reponse = { statut: number; corps: unknown };

const tout = async (page: Page) => (await page.locator('#application').innerText()).replace(/\s+/g, ' ');
/** L'état relu, par le retour au premier plan. */
const relire = (page: Page) => page.evaluate(`globalThis.__fauxPont.emettre('App', 'resume', {})`);
const ecranNom = (page: Page) => page.evaluate(`document.querySelector('section.ecran')?.dataset.ecran ?? null`) as Promise<string | null>;
const pause = (ms: number) => new Promise((r) => setTimeout(r, ms));

/** Attend qu'une condition devienne vraie (on lit, on attend, on relit). */
async function attendre(condition: () => boolean | Promise<boolean>, delaiMs = 5000): Promise<void> {
  const fin = Date.now() + delaiMs;
  while (!(await condition())) {
    if (Date.now() > fin) throw new Error('condition jamais remplie');
    await pause(50);
  }
}

/** Une réponse retenue : elle part au `lacher()`. */
function retenue() {
  let lacher = () => {};
  const tenue = new Promise<void>((r) => { lacher = r; });
  return { tenue, lacher: () => lacher() };
}

/** Ce que le test retient : la réponse est écrite à la demande (le serveur l'a traitée), ou au lâcher (`apres`). */
type Tenir = (d: Demande) => { tenue: Promise<void>; apres?: boolean } | null;

/** Le répondeur, avec ce que le test retient. */
function repondeur(calculer: (d: Demande) => Reponse, recus: Demande[], tenir?: Tenir) {
  return (d: Demande): Reponse | Promise<Reponse> => {
    recus.push(d);
    const t = tenir?.(d) ?? null;
    if (t === null) return calculer(d);
    if (t.apres === true) return t.tenue.then(() => calculer(d));
    const r = calculer(d);
    return t.tenue.then(() => r);
  };
}

// ---------------------------------------------------------------------------------------------------------------
// Des comptes, reconnus par leur jeton

const JETON_A = 'A'.repeat(43);
const JETON_B = 'B'.repeat(43);
const VOIES = { apple: true, google: false, email: false };
const PONT = { jeton: JETON_A, accord: 'granted' as const, connexion: { issue: 'jeton' as const, jetonIdentite: 'jeton.apple.test' } };

/** Marie a le jeton A ; Léa reçoit le jeton B à sa connexion. Sans jeton valable, aucune session. */
function serveurComptes(o: { tenir?: Tenir } = {}) {
  const valables = new Map<string, string>([[JETON_A, 'Marie']]);
  const recus: Demande[] = [];
  const qui = (d: Demande) => (d.jeton === null ? null : valables.get(d.jeton) ?? null);
  const etat = (d: Demande) => ({
    session: qui(d) === null ? 'aucune' : 'compte', accordAJour: true, revelationAOuvrir: false, annonces: [], defi: null, voies: VOIES,
    message: { disponible: true }, parcours: qui(d) === null ? { etape: 'dehors' } : { etape: 'jeu' }, finDuTest: null,
  });
  const LIBRES = ['GET /api/etat', 'GET /api/droits', 'POST /api/connexion/debut', 'POST /api/connexion/apple', 'GET /api/compte', 'POST /api/lien'];
  const calculer = (d: Demande): Reponse => {
    if (!LIBRES.includes(d.route) && qui(d) === null) return erreur('non_connecte', 401);
    switch (d.route) {
      case 'GET /api/etat': return enveloppe(etat(d));
      case 'GET /api/reglages': return enveloppe({ pseudo: qui(d), voie: 'apple', cercles: [], message: { actif: true }, mesures: { compter: true }, finDuTest: null });
      case 'GET /api/moi': return erreur('introuvable', 404);
      case 'POST /api/tout-effacer': case 'POST /api/deconnexion':
        if (d.jeton !== null) valables.delete(d.jeton);
        return d.route === 'POST /api/deconnexion' ? enveloppe({ deconnecte: true }) : enveloppe({ efface: true, voie: 'apple', revoque: false });
      case 'POST /api/abonnement': return enveloppe({ abonne: true });
      case 'GET /api/compte': return enveloppe({ but: 'connexion', pour: null, invitant: null, pseudo: null, voies: VOIES, cercleComplet: false });
      case 'POST /api/connexion/debut': return enveloppe({ voie: 'apple', nonce: 'n'.repeat(43) });
      case 'POST /api/connexion/apple': valables.set(JETON_B, 'Léa'); return enveloppe({ etat: 'connecte', jeton: JETON_B });
      // Un lien qui ne marche plus : « Me connecter », sans session (N13).
      case 'POST /api/lien': return enveloppe({ etat: 'expire', invitant: 'Thomas' });
      default: return erreur('introuvable', 404);
    }
  };
  return {
    repondre: repondeur(calculer, recus, o.tenir), recus,
    jetons: (route: string) => recus.filter((x) => x.route === route).map((x) => x.jeton),
  };
}

/** Réglages, depuis l'onglet Moi. */
async function versReglages(page: Page) {
  await page.getByRole('button', { name: 'Moi' }).click();
  await attendreEcran(page, 'moi');
  await page.getByRole('button', { name: /Réglages/ }).first().click();
  await attendreEcranCharge(page, 'reglages');
}

/** Moi › Réglages › Tout effacer, confirmé : « C'est effacé. ». */
async function toutEffacer(page: Page) {
  await versReglages(page);
  await page.getByRole('button', { name: 'Tout effacer' }).click();
  await attendreEcranCharge(page, 'effacer');
  await page.getByRole('button', { name: 'Tout effacer' }).click();
}

/** Une connexion terminée : un écran du jeu. */
const dansLeJeu = async (page: Page) => ['aujourdhui', 'moi', 'reglages'].includes((await ecranNom(page)) ?? '');

/** Depuis l'accueil : « J'ai déjà un compte », puis Apple (« Retrouver ton compte », ecrans/compte.js). */
async function retrouverTonCompte(page: Page) {
  await attendreEcran(page, 'accueil');
  await page.getByRole('button', { name: 'J’ai déjà un compte' }).click();
  await attendreEcran(page, 'connexion');
  await page.getByRole('button', { name: 'Se connecter avec Apple' }).click();
}

/** Un lien qui ne marche plus arrive ; « Me connecter » ouvre la feuille d'Apple (app.js, `connecter`). */
async function meConnecterParUnLienMort(page: Page) {
  await page.evaluate(`globalThis.__fauxPont.emettre('App', 'appUrlOpen', { url: '${ADRESSE}/invitation#lien=${'M'.repeat(43)}' })`);
  await attendreEcranCharge(page, 'lien_mort');
  await page.getByRole('button', { name: 'Me connecter' }).click();
}

// ---------------------------------------------------------------------------------------------------------------
// Le défi, sans compte

const JETON_LIEN = 'L'.repeat(43);
const THOMAS = { id: 'm-thomas', pseudo: 'Thomas', rond: 'T' };
const texteDe = (n: number) => ({
  id: `T0${n}`, titre: `Bancs de l’essai numéro ${n}`, lignes: ['Une.', 'Deux.', 'Trois.'],
  raisons: [1, 2, 3, 4].map((rang) => ({ rang, texte: `Argument numéro ${rang} du texte ${n}.` })),
});
const CARTE = { version: '1', empreinte: 'e'.repeat(64), titre: 'Avant ta première réponse', paragraphes: ['Un.', 'Deux.'] };
const CURSEURS = ['S', 'EM', 'SR'].map((tension) => ({ tension, net: false, centre: 500, largeur: 900 }));

/** Le défi (créateur ou invité), de la session provisoire au bilan ; `depart` : une session provisoire déjà là, dont la
 *  carte n'est plus à jour. */
function serveurDefi(mode: 'invite' | 'createur', depart: 'aucune' | 'provisoire_carte' = 'aucune') {
  let session: 'aucune' | 'provisoire' = depart === 'aucune' ? 'aucune' : 'provisoire';
  let accordAJour = depart === 'aucune';
  let faits = 0;
  const recus: Demande[] = [];
  const etat = () => ({
    session, accordAJour, revelationAOuvrir: false, annonces: [], defi: null, voies: VOIES, message: { disponible: true },
    parcours: session === 'aucune' ? { etape: 'dehors' } : faits < 3 ? { etape: 'entree', mode, invitant: mode === 'invite' ? THOMAS : null, faits } : { etape: 'entree_finie', mode },
  });
  const calculer = (d: Demande): Reponse => {
    switch (d.route) {
      case 'GET /api/etat': return enveloppe(etat());
      case 'POST /api/lien': return enveloppe({ etat: 'ouvert', mode, invitant: mode === 'invite' ? THOMAS : null, dejaInscrit: false, premierTexte: texteDe(1), reprise: null });
      case 'POST /api/creer': return enveloppe({ jeton: (recus.filter((x) => x.route === 'POST /api/creer').length > 1 ? 'M' : 'L').repeat(43) });
      case 'GET /api/accord': return enveloppe(CARTE);
      case 'POST /api/accord': session = 'provisoire'; accordAJour = true; return enveloppe({ jeton: 'P'.repeat(43) });
      case 'POST /api/tout-effacer': session = 'aucune'; faits = 0; accordAJour = true; return enveloppe({ efface: true, voie: null, revoque: false });
      case 'GET /api/entree': return enveloppe(faits < 3 ? { etat: 'texte', mode, invitant: mode === 'invite' ? THOMAS : null, rang: faits + 1, texte: texteDe(faits + 1), reprise: null } : { etat: 'finie' });
      case 'GET /api/entree/bilan': return enveloppe({ mode, curseurs: CURSEURS, barre: { crans: 3, total: 60 } });
      case 'GET /api/compte': return enveloppe({ but: session === 'aucune' ? 'connexion' : 'creation', pour: session === 'aucune' ? null : 'createur', invitant: null, pseudo: null, voies: VOIES, cercleComplet: false });
      default: return erreur('introuvable', 404);
    }
  };
  return {
    repondre: repondeur(calculer, recus), recus,
    finir: () => { faits = 3; },
    /** Une session provisoire dont la carte n'est plus à jour, comme si elle arrivait d'elle-même. */
    carteARevoir: () => { session = 'provisoire'; accordAJour = false; },
    combien: (route: string) => recus.filter((x) => x.route === route).length,
  };
}

/** « Créer mon cercle », une position, la carte acceptée, puis (le serveur ayant compté trois textes) le bilan et
 *  « Créer mon compte ». */
async function unDefiJusquAuCompte(page: Page, srv: ReturnType<typeof serveurDefi>) {
  await attendreEcran(page, 'accueil');
  await page.getByRole('button', { name: 'Créer mon cercle' }).click();
  await attendreEcran(page, 'entree_texte');
  await page.getByRole('button', { name: 'Donner mon avis' }).click();
  await attendreEcran(page, 'entree_avis');
  await page.getByRole('button', { name: 'Favorable', exact: true }).click();
  await attendreEcranCharge(page, 'entree_carte');
  await page.locator('section.ecran .btn1').click();
  await attendreEcran(page, 'entree_avis');
  srv.finir();
  await relire(page);
  await attendreEcranCharge(page, 'entree_bilan');
  await page.locator('section.ecran .btn1').click();
  await attendreEcranCharge(page, 'compte');
}

// ---------------------------------------------------------------------------------------------------------------
// Le jeu, Thomas puis Léa (la session change, comme dans ta-journee.test.ts)

const ETAT: Etat = {
  session: 'compte', parcours: { etape: 'jeu' }, accordAJour: true, revelationAOuvrir: false, annonces: [], defi: null,
  voies: VOIES, message: { disponible: true },
};
const DEHORS: Etat = { ...ETAT, session: 'aucune', parcours: { etape: 'dehors' } };
const MARTIN = { id: 'c-martin', nom: 'Les Martin' };
const TEXTE: EtapeRepondre['texte'] = {
  id: 'T09', titre: 'Des bancs dans chaque parc',
  lignes: ['Chaque parc public aurait au moins dix bancs.', 'Les communes les installeraient.', 'La règle vaudrait dès 2028.'],
  raisons: [1, 2, 3, 4].map((rang) => ({ rang: rang as 1 | 2 | 3 | 4, texte: `Une raison inventée, la numéro ${rang}.` })),
};
const REPONDRE: Aujourdhui = {
  jour: 'mercredi', repere: { deviner: 'rien', repondre: 'en_cours', cercles: [] }, bandeau: 'cercle_incomplet', arrivee: null,
  revoirRevelation: null, etape: { type: 'repondre', rienADeviner: 'pour_l_instant_moins_de_trois', texte: TEXTE },
};
const INVITER: EcranInviter = {
  cercle: MARTIN, accord: { version: '1', phrase: 'Tu envoies tes 3 réponses à la personne que tu invites. Ce lien est pour elle seule.' },
  liensEnvoyes: 0, lance: false, complet: false, demonstration: false,
};
const PHRASE_DE_THOMAS = 'Aujourd’hui, Thomas a fait passer le commun avant le choix de chacun.';

function serveurJeu(o: { etat: Etat; tenir?: Tenir }) {
  const recus: Demande[] = [];
  let etat = o.etat;
  const calculer = (d: Demande): Reponse => {
    switch (d.route) {
      case 'GET /api/etat': return enveloppe(etat);
      case 'GET /api/aujourdhui': return enveloppe(REPONDRE);
      case 'POST /api/cercle': etat = ETAT; return enveloppe({ cercle: MARTIN });
      case 'POST /api/inviter/voir': return enveloppe(INVITER);
      case 'POST /api/inviter': return enveloppe({ lien: `${ADRESSE}/invitation#lien=${JETON_LIEN}` });
      case 'POST /api/repondre': return enveloppe({ aujourdhui: REPONDRE, enRetard: { phraseDuJour: PHRASE_DE_THOMAS } });
      case 'POST /api/duree-raison': case 'POST /api/repondre/ouvrir': case 'POST /api/vu': case 'POST /api/geste': return enveloppe({ note: true });
      default: return erreur('introuvable', 404);
    }
  };
  return {
    repondre: repondeur(calculer, recus, o.tenir),
    combien: (route: string) => recus.filter((x) => x.route === route).length,
    /** Thomas sort (l'état relu ne connaît plus de session), puis Léa entre ; elle ouvre Aujourd'hui, son Répondre. */
    async changerDePersonne(page: Page) {
      etat = DEHORS;
      await relire(page);
      await attendreEcran(page, 'accueil');
      etat = ETAT;
      await relire(page);
      await page.waitForSelector('.tabbar [data-onglet="aujourdhui"]');
      await page.click('.tabbar [data-onglet="aujourdhui"]');
      await attendreEcran(page, 'repondre');
    },
  };
}

/** 5.1 du créateur : le nom, puis « Créer le cercle ». */
async function creerLeCercle(page: Page) {
  await attendreEcran(page, 'nommer_cercle');
  await page.getByLabel('Nom du cercle').fill('Les Martin');
  await page.getByRole('button', { name: 'Créer le cercle' }).click();
}

// ---------------------------------------------------------------------------------------------------------------

describe('« C’est effacé. » laissé sans « Fermer » (constat 1)', () => {
  test('Réglages : Marie efface tout et quitte ; Léa, qui se connecte ensuite, trouve son Moi, pas l’effacement de Marie (sonde A)', async () => {
    const srv = serveurComptes();
    const o = await ouvrirPage({ pont: PONT, api: srv.repondre });
    try {
      await attendreEcran(o.page, 'aujourdhui');
      await toutEffacer(o.page);
      await attendreEcran(o.page, 'efface');
      assert.ok((await tout(o.page)).includes('C’est effacé.'));
      // Marie quitte l'application sans toucher « Fermer » ; elle revient au premier plan.
      await relire(o.page);
      await retrouverTonCompte(o.page);
      await attendre(() => dansLeJeu(o.page));
      await o.page.getByRole('button', { name: 'Moi' }).click();
      await attendreEcran(o.page, 'moi');
      await pause(300);
      const vu = await tout(o.page);
      assert.equal(await ecranNom(o.page), 'moi');
      assert.ok(vu.includes('Léa') && !vu.includes('C’est effacé'), vu);
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });

  test('parcours de compte : « Effacer mes réponses », puis un nouveau défi : « Créer mon compte » mène à la création, pas à l’effacement (sonde B)', async () => {
    const srv = serveurDefi('createur');
    const o = await ouvrirPage({ pont: {}, api: srv.repondre });
    try {
      await unDefiJusquAuCompte(o.page, srv);
      await o.page.getByRole('button', { name: 'Effacer mes réponses' }).click();
      await attendreEcran(o.page, 'compte_effacer');
      await o.page.locator('section.ecran .btn1').click();
      await attendreEcran(o.page, 'compte_efface');
      // On quitte sans « Fermer » ; retour au premier plan, puis un second défi.
      await relire(o.page);
      await unDefiJusquAuCompte(o.page, srv);
      assert.equal(await ecranNom(o.page), 'compte');
      const vu = await tout(o.page);
      assert.ok(vu.includes('Continuer avec Apple') && !vu.includes('C’est effacé'), vu);
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });

  test('défi : « C’est effacé. » d’une session provisoire ne revient pas si l’état suivant redemande la carte', async () => {
    // Aucun chemin d'aujourd'hui ne ramène la carte sans passer par un lien neuf ou une connexion, qui oublient déjà le
    // défi : le serveur joue ici une session provisoire revenue d'elle-même, pour que l'oubli se voie.
    const srv = serveurDefi('createur', 'provisoire_carte');
    const o = await ouvrirPage({ pont: { jeton: 'P'.repeat(43) }, api: srv.repondre });
    try {
      await attendreEcranCharge(o.page, 'entree_carte');
      await o.page.getByRole('button', { name: 'Non merci' }).click();
      await attendreEcran(o.page, 'entree_refus');
      await o.page.getByRole('button', { name: 'Effacer mes réponses' }).click();
      await o.page.getByRole('button', { name: 'Effacer', exact: true }).click();
      await attendreEcran(o.page, 'entree_efface');
      await relire(o.page);
      await attendreEcran(o.page, 'accueil');
      srv.carteARevoir();
      await relire(o.page);
      await attendreEcranCharge(o.page, 'entree_carte');
      assert.ok(!(await tout(o.page)).includes('C’est effacé'));
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });
});

describe('VoiceOver (constat 2)', () => {
  test('un choix qui ne prend pas le focus, comme un toucher sur iPhone, ne ramène pas la main au titre', async () => {
    const srv = serveurJeu({ etat: ETAT });
    const o = await ouvrirPage({ taille: 'iphoneSE', pont: { jeton: JETON_A }, api: srv.repondre });
    try {
      await attendreEcran(o.page, 'repondre');
      await pause(300);
      assert.equal(await o.page.evaluate('document.activeElement?.tagName ?? null'), 'H1', 'à l’arrivée, le titre a la main');
      // Les positions sont sur le deuxième écran (D-114, point 1) : « Donner mon avis » donne la main à « Ton avis ? ».
      await o.page.getByRole('button', { name: 'Donner mon avis' }).click();
      await attendreEcran(o.page, 'avis');
      await pause(300);
      assert.equal(await o.page.evaluate("document.activeElement?.textContent?.replace(/\\s+/g, ' ') ?? null"), 'Ton avis ?', 'sur l’avis, la question a la main');
      await o.page.evaluate(`(() => { globalThis.__titre = 0; document.addEventListener('focusin', (e) => { if (e.target.matches('h1, h2')) globalThis.__titre += 1; }); })()`);
      for (const nom of ['Favorable', 'Neutre', 'Défavorable']) {
        await o.page.evaluate(`[...document.querySelectorAll('section.ecran button')].find((b) => b.textContent.trim() === '${nom}').click()`);
        await pause(150);
      }
      assert.equal(await o.page.locator('[aria-pressed="true"]').innerText(), 'Défavorable');
      assert.equal(await o.page.evaluate('globalThis.__titre'), 0, 'le titre n’a jamais repris la main');
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });
});

describe('le même lien touché de nouveau, sans session (constat 3)', () => {
  test('la position choisie avant la carte ne reste pas : le défi repart du texte, rien de choisi', async () => {
    const srv = serveurDefi('invite');
    const o = await ouvrirPage({ pont: { adresseAuLancement: `${ADRESSE}/invitation#lien=${JETON_LIEN}` }, api: srv.repondre });
    try {
      await attendreEcran(o.page, 'entree_texte');
      await o.page.getByRole('button', { name: 'Donner mon avis' }).click();
      await attendreEcran(o.page, 'entree_avis');
      await o.page.getByRole('button', { name: 'Très défavorable' }).click();
      await attendreEcranCharge(o.page, 'entree_carte');
      // L'iPhone change de main : le même lien, touché de nouveau.
      await relire(o.page);
      await o.page.evaluate(`globalThis.__fauxPont.emettre('App', 'appUrlOpen', { url: '${ADRESSE}/invitation#lien=${JETON_LIEN}' })`);
      await attendre(() => srv.combien('POST /api/lien') === 2);
      await attendreEcranCharge(o.page, 'entree_texte');
      await pause(200);
      assert.equal(await ecranNom(o.page), 'entree_texte');
      await o.page.getByRole('button', { name: 'Donner mon avis' }).click();
      await attendreEcran(o.page, 'entree_avis');
      assert.equal(await o.page.locator('[aria-pressed="true"]').count(), 0, 'rien de choisi');
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });
});

describe('l’abonnement de 18h, un par session (constat 4)', () => {
  for (const [voie, connecter] of [
    ['« Retrouver ton compte » (le jeton rangé)', retrouverTonCompte],
    ['« Me connecter » d’un lien qui ne marche plus (le jeton changé)', meConnecterParUnLienMort],
  ] as const) {
    test(`la réponse à l’abonnement de Marie arrive après sa déconnexion ; Léa entre par ${voie} : son abonnement part`, async () => {
      const abonnementDeMarie = retenue();
      const srv = serveurComptes({ tenir: (d) => (d.route === 'POST /api/abonnement' && d.jeton === JETON_A ? abonnementDeMarie : null) });
      const o = await ouvrirPage({ pont: PONT, api: srv.repondre });
      try {
        await attendreEcran(o.page, 'aujourdhui');
        await attendre(() => srv.jetons('POST /api/abonnement').length === 1);
        await versReglages(o.page);
        await o.page.getByRole('button', { name: 'Me déconnecter' }).click();
        await attendreEcran(o.page, 'reglages_deconnexion');
        await o.page.locator('section.ecran .btn1').click();
        await attendreEcran(o.page, 'accueil');
        assert.deepEqual(srv.jetons('POST /api/deconnexion'), [JETON_A]);
        // Marie est déconnectée ; la réponse à son abonnement arrive maintenant.
        abonnementDeMarie.lacher();
        await pause(200);
        await connecter(o.page);
        await attendre(() => dansLeJeu(o.page));
        await attendre(() => srv.jetons('POST /api/abonnement').includes(JETON_B));
        assert.deepEqual(srv.jetons('POST /api/abonnement'), [JETON_A, JETON_B]);
        assert.deepEqual(o.erreurs, []);
      } finally {
        abonnementDeMarie.lacher();
        await o.fermer();
      }
    });
  }
});

describe('un état lu sous l’ancien jeton (constat 6)', () => {
  for (const [voie, connecter] of [
    ['« Retrouver ton compte » (le jeton rangé)', retrouverTonCompte],
    ['« Me connecter » d’un lien qui ne marche plus (le jeton changé)', meConnecterParUnLienMort],
  ] as const) {
    test(`Léa entre par ${voie} pendant qu’un état sans session tarde : il ne la renvoie pas à l’accueil`, async () => {
      const connexion = retenue();
      const ancien = retenue();
      let tenirLEtat = false;
      const srv = serveurComptes({
        tenir: (d) => {
          if (d.route === 'POST /api/connexion/apple') return connexion;
          if (d.route === 'GET /api/etat' && tenirLEtat) { tenirLEtat = false; return ancien; }
          return null;
        },
      });
      const o = await ouvrirPage({ pont: { ...PONT, jeton: null }, api: srv.repondre });
      try {
        await attendreEcran(o.page, 'accueil');
        await connecter(o.page);
        await attendre(() => srv.jetons('POST /api/connexion/apple').length === 1);
        // Pendant la connexion, l'état est relu sans jeton, et sa réponse tarde.
        tenirLEtat = true;
        await relire(o.page);
        await attendre(() => !tenirLEtat);
        connexion.lacher();
        await attendre(() => dansLeJeu(o.page));
        ancien.lacher();
        await pause(400);
        assert.ok(await dansLeJeu(o.page), `Léa reste dans le jeu : ${await ecranNom(o.page)}`);
        assert.deepEqual(o.erreurs, []);
      } finally {
        connexion.lacher();
        ancien.lacher();
        await o.fermer();
      }
    });
  }

  test('« Tout effacer » : un état lu juste avant, arrivé après, ne fait rien partir sans session', async () => {
    const effacement = retenue();
    const ancien = retenue();
    let tenirLEtat = false;
    const srv = serveurComptes({
      tenir: (d) => {
        // L'effacement est fait au lâcher ; l'état, lui, est lu sous le jeton de Marie, encore valable.
        if (d.route === 'POST /api/tout-effacer') return { tenue: effacement.tenue, apres: true };
        if (d.route === 'GET /api/etat' && tenirLEtat) { tenirLEtat = false; return ancien; }
        return null;
      },
    });
    const o = await ouvrirPage({ pont: PONT, api: srv.repondre });
    try {
      await attendreEcran(o.page, 'aujourdhui');
      await attendre(() => srv.jetons('POST /api/abonnement').length === 1);
      await toutEffacer(o.page);
      await attendre(() => srv.jetons('POST /api/tout-effacer').length === 1);
      tenirLEtat = true;
      await relire(o.page);
      await attendre(() => !tenirLEtat);
      effacement.lacher();
      await attendreEcran(o.page, 'efface');
      ancien.lacher();
      await pause(400);
      assert.deepEqual(srv.jetons('POST /api/abonnement'), [JETON_A], 'aucun abonnement après l’effacement');
      assert.equal(await ecranNom(o.page), 'efface');
      assert.deepEqual(o.erreurs, []);
    } finally {
      effacement.lacher();
      ancien.lacher();
      await o.fermer();
    }
  });
});

describe('ce qui revient après le changement de session ne range rien (constat 5)', () => {
  test('« Créer le cercle » de Thomas, revenu chez Léa : ni Inviter, ni « Ton cercle … est créé. »', async () => {
    const creation = retenue();
    const srv = serveurJeu({ etat: { ...ETAT, parcours: { etape: 'nommer_cercle', premierCercle: true } }, tenir: (d) => (d.route === 'POST /api/cercle' ? creation : null) });
    const o = await ouvrirPage({ pont: { jeton: JETON_A }, api: srv.repondre });
    try {
      await creerLeCercle(o.page);
      await attendre(() => srv.combien('POST /api/cercle') === 1);
      await srv.changerDePersonne(o.page);
      creation.lacher();
      await pause(500);
      assert.equal(await ecranNom(o.page), 'repondre');
      assert.equal(srv.combien('POST /api/inviter/voir'), 0);
      assert.ok(!(await tout(o.page)).includes('est créé'));
      assert.deepEqual(o.erreurs, []);
    } finally {
      creation.lacher();
      await o.fermer();
    }
  });

  test('le lien d’invitation de Thomas, revenu chez Léa : la feuille de partage ne s’ouvre pas', async () => {
    const lien = retenue();
    let tenirLeLien = false;
    const srv = serveurJeu({
      etat: { ...ETAT, parcours: { etape: 'nommer_cercle', premierCercle: true } },
      tenir: (d) => (d.route === 'POST /api/inviter' && tenirLeLien ? lien : null),
    });
    const o = await ouvrirPage({ pont: { jeton: JETON_A }, api: srv.repondre });
    try {
      await creerLeCercle(o.page);
      await o.page.waitForSelector('section[data-ecran="inviter"] b');
      await o.page.evaluate(`(() => {
        globalThis.__partages = [];
        Object.defineProperty(navigator, 'share', { configurable: true, value: (d) => { globalThis.__partages.push(d.text); return Promise.resolve(); } });
      })()`);
      tenirLeLien = true;
      await o.page.getByRole('button', { name: 'Envoyer une invitation' }).click();
      await attendre(() => srv.combien('POST /api/inviter') === 1);
      await srv.changerDePersonne(o.page);
      lien.lacher();
      await pause(500);
      assert.deepEqual(await o.page.evaluate('globalThis.__partages'), []);
      assert.deepEqual(o.erreurs, []);
    } finally {
      lien.lacher();
      await o.fermer();
    }
  });

  test('la feuille de partage de Thomas, refermée chez Léa : son écran Inviter n’est pas relu', async () => {
    const srv = serveurJeu({ etat: { ...ETAT, parcours: { etape: 'nommer_cercle', premierCercle: true } } });
    const o = await ouvrirPage({ pont: { jeton: JETON_A }, api: srv.repondre });
    try {
      await creerLeCercle(o.page);
      await o.page.waitForSelector('section[data-ecran="inviter"] b');
      await o.page.evaluate(`(() => {
        Object.defineProperty(navigator, 'share', { configurable: true, value: () => new Promise((r) => { globalThis.__refermer = r; }) });
      })()`);
      await o.page.getByRole('button', { name: 'Envoyer une invitation' }).click();
      await attendre(async () => (await o.page.evaluate('typeof globalThis.__refermer')) === 'function');
      await srv.changerDePersonne(o.page);
      await pause(200);
      const avant = srv.combien('POST /api/inviter/voir');
      await o.page.evaluate('globalThis.__refermer()');
      await pause(500);
      assert.equal(srv.combien('POST /api/inviter/voir'), avant);
      assert.equal(await ecranNom(o.page), 'repondre');
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });

  test('la réponse de Thomas, dont la durée revient chez Léa : sa phrase « en retard » ne s’affiche pas', async () => {
    const duree = retenue();
    const srv = serveurJeu({ etat: ETAT, tenir: (d) => (d.route === 'POST /api/duree-raison' ? duree : null) });
    const o = await ouvrirPage({ pont: { jeton: JETON_A }, api: srv.repondre });
    try {
      await attendreEcran(o.page, 'repondre');
      await o.page.getByRole('button', { name: 'Donner mon avis' }).click();
      await attendreEcran(o.page, 'avis');
      await o.page.getByRole('button', { name: 'Favorable', exact: true }).click();
      await o.page.getByRole('button', { name: 'Suivant' }).click();
      await attendreEcran(o.page, 'raison');
      await o.page.locator('section.ecran .opt').first().click();
      await o.page.getByRole('button', { name: 'Valider' }).click();
      await attendre(() => srv.combien('POST /api/duree-raison') === 1);
      await srv.changerDePersonne(o.page);
      duree.lacher();
      await pause(500);
      assert.equal(await ecranNom(o.page), 'repondre');
      assert.ok(!(await tout(o.page)).includes('Thomas a fait passer'), 'rien de la réponse de Thomas');
      assert.deepEqual(o.erreurs, []);
    } finally {
      duree.lacher();
      await o.fermer();
    }
  });
});
