// Les écrans des Réglages (travail 2-9 ; public/ecrans/reglages.js), dans Chromium, avec un répondeur à la place du
// serveur :
// - l'onglet Moi de l'étape 2, puis 5.7, aux deux tailles et dans les trois palettes, en deux écrans (D-115, point 3) :
//   « Réglages » (la date d'arrêt en haut, le pseudo, « Connexion : Apple », « Me déconnecter », les cercles avec
//   « Changer · Créer · Quitter », le message de 18h, « Tes données › », « Signaler un problème », « Tout effacer »), puis
//   « Tes données » (« Qui, durée, droits », « Emporter mes données », « Compter mes gestes dans les totaux » et sa ligne,
//   la durée sans ouverture) ;
// - la rangée des cercles : ce qu'en lit VoiceOver ; « Créer » grisé à trois cercles ; « Changer » ouvre « Tes cercles »
//   (5.6) sur l'onglet Le Cercle ; « Créer » mène à 5.1, dont « ← Réglages » y ramène ;
// - le message de 18h : allumé seulement s'il part vraiment ; coupé, puis rallumé ; jamais demandé à iOS sans toucher ;
// - « Changer de pseudo » et ses refus ; le refus des mesures ; N6 avec ses blancs ; « Emporter mes données » par la
//   feuille de partage ; « Signaler un problème » (un e-mail au contact de N6, l'objet seul rempli) ; « Me déconnecter » ;
// - N14 : un compte Apple (la feuille d'Apple, confirmée ou fermée), un compte Google ; le jeton part du trousseau et de
//   la mémoire ; « Fermer » mène à N1 ;
// - l'écran d'arrêt « Elenchos s'arrête le … » : « Compris », et « Tout effacer dès maintenant ».
// Chaque écran passe les vérifications communes ; rien ne part ailleurs que vers le serveur.

import assert from 'node:assert/strict';
import { after, describe, test } from 'node:test';
import type { Cercle, Distinction, Etat, Reglages, ToutEfface } from '../../src/contrat.ts';
import { attendreEcran, attendreEcranCharge, enveloppe, erreur, fermerLesNavigateurs, ouvrirPage, verifierEcran, type Demande, type ReglagesPont, type Taille, type Theme } from './harnais.ts';

after(fermerLesNavigateurs);

const COMPTE = 'C'.repeat(43);
const REGLAGES: Reglages = {
  pseudo: 'Marie', voie: 'apple', cercles: [{ id: 'c-famille', nom: 'Famille' }, { id: 'c-amis', nom: 'Amis' }],
  message: { actif: true }, mesures: { compter: true }, finDuTest: '31\u00a0mars 2027',
};

type Options = { reglages?: Partial<Reglages>; finDuTest?: string | null; efface?: Partial<ToutEfface>; pseudo?: (p: string) => ReturnType<typeof enveloppe> | ReturnType<typeof erreur> };

/** Un cercle de trois, vu par Marie (`POST /api/cercle/voir`) ; `siennes` : ses distinctions dans ce cercle. */
export function cercleVu(id: string, nom: string, siennes: Distinction[] = []): Cercle {
  return {
    cercle: { id, nom }, surpriseSemaine: null, barres: [], lance: true, complet: true, bandeau: null, titresPasses: false,
    membres: [
      { visage: { id: `${id}-marie`, pseudo: 'Marie', rond: 'M' }, moi: true, distinctions: siennes },
      { visage: { id: `${id}-hugo`, pseudo: 'Hugo', rond: 'H' }, moi: false, distinctions: [] },
      { visage: { id: `${id}-paul`, pseudo: 'Paul', rond: 'P' }, moi: false, distinctions: [] },
    ],
  };
}

function serveur(o: Options = {}) {
  const recus: { route: string; corps: unknown; jeton: string | null }[] = [];
  let reglages: Reglages = { ...REGLAGES, ...o.reglages };
  let session: Etat['session'] = 'compte';
  let finDuTest = o.finDuTest ?? null;
  const etat = (): Etat => ({
    session, accordAJour: true, revelationAOuvrir: false, annonces: [], defi: null, voies: { apple: true, google: true, email: false },
    message: { disponible: true }, parcours: session === 'aucune' ? { etape: 'dehors' } : { etape: 'jeu' }, finDuTest,
  });
  const repondre = (d: Demande) => {
    recus.push({ route: d.route, corps: d.corps, jeton: d.jeton });
    if (d.route !== 'GET /api/etat' && d.route !== 'GET /api/droits' && session === 'aucune') return erreur('non_connecte', 401);
    switch (d.route) {
      case 'GET /api/etat': return enveloppe(etat());
      case 'GET /api/reglages': return enveloppe(reglages);
      case 'GET /api/cercles': return enveloppe({ cercles: reglages.cercles, peutCreer: reglages.cercles.length < 3 });
      case 'POST /api/cercle/voir': {
        const c = reglages.cercles.find((x) => x.id === (d.corps as { cercle: string }).cercle);
        return c === undefined ? erreur('introuvable', 404) : enveloppe(cercleVu(c.id, c.nom));
      }
      case 'POST /api/message': reglages = { ...reglages, message: { actif: (d.corps as { actif: boolean }).actif } }; return enveloppe(reglages.message);
      case 'POST /api/reglages/mesures': reglages = { ...reglages, mesures: { compter: (d.corps as { compter: boolean }).compter } }; return enveloppe(reglages.mesures);
      case 'POST /api/reglages/pseudo': {
        const p = (d.corps as { pseudo: string }).pseudo;
        const r = o.pseudo ? o.pseudo(p) : enveloppe({ pseudo: p });
        if (r.statut === 200) reglages = { ...reglages, pseudo: p };
        return r;
      }
      case 'GET /api/droits': return enveloppe({ responsable: 'Camille Exemple', prenom: 'Camille', contact: 'contact-k4@exemple.invalid' });
      case 'GET /api/reglages/donnees': return enveloppe({ nom: 'elenchos-mes-donnees-2026-12-16.json', contenu: '{\n  "format": "elenchos-mes-donnees/1"\n}' });
      case 'POST /api/tout-effacer': {
        session = 'aucune';
        return enveloppe({ efface: true, voie: reglages.voie, revoque: false, ...o.efface });
      }
      case 'POST /api/deconnexion': session = 'aucune'; return enveloppe({ deconnecte: true });
      case 'POST /api/vu': finDuTest = null; return enveloppe({ note: true });
      default: return erreur('introuvable', 404);
    }
  };
  return { repondre, recus, corpsDe: (route: string) => recus.filter((x) => x.route === route).map((x) => x.corps), routes: () => recus.map((x) => x.route) };
}

const m = (s: string) => s.toLowerCase().replace(/[\u00a0\u202f]/g, ' ');
const texte = async (page: import('playwright-core').Page) => m((await page.locator('#application').innerText()).replace(/\s+/g, ' '));
const contient = (tout: string, mots: string[]) => { for (const x of mots) assert.ok(tout.includes(m(x)), `« ${x} » dans « ${tout} »`); };

async function verifie(page: import('playwright-core').Page, ecran: string): Promise<void> {
  // L'écran chargé, pas son attente du serveur, qui porte le même nom (harnais.ts, `attendreEcranCharge`).
  await attendreEcranCharge(page, ecran);
  assert.deepEqual(await verifierEcran(page), [], ecran);
}

/** Ouvre l'application d'un compte dans un cercle, puis l'onglet Moi et les Réglages. */
async function versLesReglages(o: { taille?: Taille; theme?: Theme; pont?: ReglagesPont; srv: ReturnType<typeof serveur> }) {
  const p = await ouvrirPage({ taille: o.taille, theme: o.theme, pont: { jeton: COMPTE, accord: 'granted', ...o.pont }, api: o.srv.repondre });
  await attendreEcran(p.page, 'aujourdhui');
  await p.page.getByRole('button', { name: 'Moi' }).click();
  await attendreEcran(p.page, 'moi');
  await p.page.getByRole('button', { name: /^Réglages/ }).click();
  await attendreEcran(p.page, 'reglages');
  return p;
}

/** Des Réglages, la sous-page « Tes données ». */
async function versTesDonnees(o: Parameters<typeof versLesReglages>[0]) {
  const p = await versLesReglages(o);
  await p.page.getByRole('button', { name: /^Tes données/ }).click();
  await attendreEcran(p.page, 'tes_donnees');
  return p;
}

describe('l’onglet Moi de l’étape 2, puis les Réglages (5.7)', () => {
  for (const taille of ['iphone15', 'iphoneSE'] as Taille[]) {
    for (const theme of ['clair', 'sombre', 'soir'] as Theme[]) {
      test(`${taille}, ${theme}`, async () => {
        const srv = serveur();
        const p = await ouvrirPage({ taille, theme, pont: { jeton: COMPTE, accord: 'granted' }, api: srv.repondre });
        try {
          await attendreEcran(p.page, 'aujourdhui');
          await p.page.getByRole('button', { name: 'Moi' }).click();
          await verifie(p.page, 'moi');
          contient(await texte(p.page), ['Moi', 'Marie', 'Réglages']);
          await p.page.getByRole('button', { name: /^Réglages/ }).click();
          await verifie(p.page, 'reglages');
          const tout = await texte(p.page);
          contient(tout, ['← Moi', 'Réglages', 'Elenchos s’arrête le 31 mars 2027. Ensuite, tout est effacé.', 'Compte', 'Pseudo', 'Marie ›',
            'Connexion', 'Apple', 'Me déconnecter', 'Cercles', 'Famille · Amis', 'Changer · Créer · Quitter', 'Recevoir le message de 18h',
            'Tes données ›', 'Signaler un problème', 'Tout effacer']);
          // La date d'arrêt en haut, sous le titre (Juridique) ; « Tout effacer » en dernier.
          assert.ok(tout.indexOf(m('Elenchos s’arrête')) < tout.indexOf(m('Compte')), 'la date d’arrêt en haut de la page');
          // Les intitulés « Message de 18h » et « Aide » sont partis ; ceux qui restent, dans l'ordre.
          assert.deepEqual(await p.page.locator('section.ecran .label').allInnerTexts(), ['Compte', 'Cercles'].map((x) => x.toUpperCase()));
          assert.ok(!tout.includes(m('Aide')), 'sans l’intitulé « Aide »');
          for (const x of ['Qui, durée, droits', 'Emporter mes données', 'Compter mes gestes', 'pendant 12 mois']) assert.ok(!tout.includes(m(x)), `${x} : sur « Tes données »`);
          // Aucun mot de l'essai n'atteint un joueur de la version publique.
          assert.ok(!/\btest\b|testflight/.test(tout), `ni « test » ni « TestFlight » dans « ${tout} »`);
          // L'interrupteur du message : allumé, puisque iOS a donné son accord et que rien n'est coupé.
          assert.equal(await p.page.getByRole('switch', { name: 'Recevoir le message de 18h' }).getAttribute('aria-checked'), 'true');
          // La rangée des cercles : ce que lit VoiceOver ; les « · » ne sont pas lus.
          for (const nom of ['Changer de cercle', 'Créer un cercle', 'Quitter un cercle']) await p.page.getByRole('button', { name: nom, exact: true }).waitFor();
          assert.equal(await p.page.locator('.liens-cercles [aria-hidden="true"]').count(), 2);
          // « Tes données » : sa sous-page, retour « Réglages ».
          await p.page.getByRole('button', { name: /^Tes données/ }).click();
          await verifie(p.page, 'tes_donnees');
          const donnees = await texte(p.page);
          contient(donnees, ['← Réglages', 'Tes données', 'Qui, durée, droits ›', 'Emporter mes données ›', 'Compter mes gestes dans les totaux',
            'jamais sur ce qu’ils répondent', 'Si tu n’ouvres pas le jeu pendant 12 mois, ton compte est effacé.']);
          assert.equal(await p.page.locator('section.ecran h1').innerText(), 'Tes données');
          assert.equal(await p.page.getByRole('switch', { name: 'Compter mes gestes dans les totaux' }).getAttribute('aria-checked'), 'true');
          await p.page.getByRole('button', { name: '← Réglages' }).click();
          await attendreEcran(p.page, 'reglages');
          assert.deepEqual(p.refusees, []);
          assert.deepEqual(p.erreurs, []);
        } finally {
          await p.fermer();
        }
      });
    }
  }
});

describe('la rangée des cercles (mots-jeu-entier.md, partie 6.1)', () => {
  const TROIS = [{ id: 'c-famille', nom: 'Famille' }, { id: 'c-amis', nom: 'Amis' }, { id: 'c-club', nom: 'Club de lecture' }];

  test('à trois cercles, « Créer » est grisé, sans ligne ajoutée ; VoiceOver lit « Créer un cercle. Trois cercles au plus. »', async () => {
    const srv = serveur({ reglages: { cercles: TROIS } });
    const p = await versLesReglages({ srv });
    try {
      await p.page.waitForSelector('.liens-cercles [aria-disabled="true"]');
      const creer = p.page.getByRole('button', { name: 'Créer un cercle. Trois cercles au plus.', exact: true });
      assert.equal(await creer.getAttribute('aria-disabled'), 'true');
      assert.equal(await creer.innerText(), 'Créer');
      const tout = await texte(p.page);
      contient(tout, ['Famille · Amis · Club de lecture', 'Changer · Créer · Quitter']);
      assert.ok(!tout.includes(m('Trois cercles au plus')), 'aucune ligne visible sous la rangée');
      await creer.click({ force: true });
      await attendreEcran(p.page, 'reglages');
      assert.deepEqual(await verifierEcran(p.page), []);
      // Les deux autres liens restent touchables.
      assert.equal(await p.page.getByRole('button', { name: 'Quitter un cercle', exact: true }).getAttribute('aria-disabled'), null);
    } finally {
      await p.fermer();
    }
  });

  test('« Changer » ouvre « Tes cercles » (5.6) sur l’onglet Le Cercle ; le cercle choisi s’y montre', async () => {
    const srv = serveur();
    const p = await versLesReglages({ srv });
    try {
      await p.page.getByRole('button', { name: 'Changer de cercle', exact: true }).click();
      const feuille = p.page.getByRole('dialog', { name: 'Tes cercles' });
      await feuille.waitFor();
      await feuille.getByRole('button', { name: 'Amis' }).click();
      await p.page.waitForSelector('.feuille', { state: 'detached' });
      await attendreEcranCharge(p.page, 'cercle');
      assert.deepEqual(srv.corpsDe('POST /api/cercle/voir').at(-1), { cercle: 'c-amis' });
      // L'onglet Moi ramène aux Réglages, là où il était.
      await p.page.getByRole('button', { name: 'Moi' }).click();
      await attendreEcran(p.page, 'reglages');
    } finally {
      await p.fermer();
    }
  });

  test('« Créer » mène à 5.1 ; « ← Réglages » y ramène', async () => {
    const srv = serveur();
    const p = await versLesReglages({ srv });
    try {
      await p.page.getByRole('button', { name: 'Créer un cercle', exact: true }).click();
      await verifie(p.page, 'nommer_cercle');
      await p.page.getByRole('button', { name: '← Réglages' }).click();
      await attendreEcran(p.page, 'reglages');
      assert.deepEqual(srv.corpsDe('POST /api/cercle'), []);
    } finally {
      await p.fermer();
    }
  });
});

describe('les gestes des Réglages', () => {
  test('le message de 18h : coupé, puis rallumé, pour tous ses appareils ; iOS jamais sollicité sans un toucher', async () => {
    const srv = serveur();
    const p = await versLesReglages({ srv });
    try {
      const inter = p.page.getByRole('switch', { name: 'Recevoir le message de 18h' });
      await inter.click();
      await p.page.waitForSelector('[role="switch"][aria-checked="false"]');
      await inter.click();
      await p.page.waitForSelector('[role="switch"][aria-checked="true"]');
      assert.deepEqual(srv.corpsDe('POST /api/message'), [{ actif: false }, { actif: true }]);
      const appels = await p.page.evaluate('globalThis.__fauxPont.appels') as string[];
      assert.ok(!appels.includes('PushNotifications.requestPermissions'), 'l’accord était déjà donné');
    } finally {
      await p.fermer();
    }
  });

  test('le message de 18h sans l’accord d’iOS : éteint, et le toucher demande l’accord ; refusé par iOS, la phrase de N10', async () => {
    const srv = serveur();
    const p = await versLesReglages({ srv, pont: { accord: 'prompt', accordApresDemande: 'granted' } });
    try {
      const inter = p.page.getByRole('switch', { name: 'Recevoir le message de 18h' });
      assert.equal(await inter.getAttribute('aria-checked'), 'false', 'jamais coché d’office');
      await inter.click();
      await p.page.waitForSelector('[role="switch"][aria-checked="true"]');
      const appels = await p.page.evaluate('globalThis.__fauxPont.appels') as string[];
      assert.ok(appels.includes('PushNotifications.requestPermissions'));
      assert.deepEqual(srv.corpsDe('POST /api/message'), [], 'rien de coupé de notre côté : rien à rallumer');
    } finally {
      await p.fermer();
    }
    const refuse = await versLesReglages({ srv: serveur(), pont: { accord: 'denied' } });
    try {
      contient(await texte(refuse.page), ['Pas de message, c’est noté.', 'Réglages de l’iPhone › Notifications › Elenchos']);
      assert.equal(await refuse.page.getByRole('switch', { name: 'Recevoir le message de 18h' }).count(), 0);
    } finally {
      await refuse.fermer();
    }
  });

  test('« Changer de pseudo » : pris dans un de ses cercles, puis accepté ; « Compter mes gestes » éteint', async () => {
    const srv = serveur({ pseudo: (x) => (x === 'Paul' ? erreur('pseudo_pris', 422) : x.includes('@') ? erreur('pseudo_invalide', 422) : enveloppe({ pseudo: x })) });
    const p = await versLesReglages({ srv });
    try {
      await p.page.getByRole('button', { name: /^Pseudo/ }).click();
      await verifie(p.page, 'reglages_pseudo');
      contient(await texte(p.page), ['Changer de pseudo', 'Ton nouveau pseudo', 'Il vaut pour tous tes cercles']);
      await p.page.getByLabel('Ton nouveau pseudo').fill('Paul');
      await p.page.getByRole('button', { name: 'Changer' }).click();
      await p.page.getByText('Paul est déjà pris dans un de tes cercles.').waitFor();
      await p.page.getByLabel('Ton nouveau pseudo').fill('a@b');
      await p.page.getByRole('button', { name: 'Changer' }).click();
      await p.page.getByText('Ce pseudo ne convient pas').waitFor();
      await p.page.getByLabel('Ton nouveau pseudo').fill('  Zoé  ');
      await p.page.getByRole('button', { name: 'Changer' }).click();
      await attendreEcran(p.page, 'reglages');
      contient(await texte(p.page), ['Zoé ›']);
      assert.deepEqual(srv.corpsDe('POST /api/reglages/pseudo'), [{ pseudo: 'Paul' }, { pseudo: 'a@b' }, { pseudo: 'Zoé' }]);
      await p.page.getByRole('button', { name: /^Tes données/ }).click();
      await attendreEcran(p.page, 'tes_donnees');
      await p.page.getByRole('switch', { name: 'Compter mes gestes dans les totaux' }).click();
      await p.page.getByText('Tes gestes n’entrent plus dans aucun total.').waitFor();
      assert.deepEqual(srv.corpsDe('POST /api/reglages/mesures'), [{ compter: false }]);
      assert.deepEqual(await verifierEcran(p.page), []);
    } finally {
      await p.fermer();
    }
  });

  test('N6 « Qui, durée, droits » avec ses blancs ; « Emporter mes données » par la feuille de partage', async () => {
    const srv = serveur();
    const p = await versTesDonnees({ srv, pont: { partage: 'partage' } });
    try {
      await p.page.getByRole('button', { name: /^Qui, durée, droits/ }).click();
      await attendreEcran(p.page, 'droits');
      await p.page.getByText('Camille Exemple', { exact: false }).first().waitFor();
      const n6 = await texte(p.page);
      contient(n6, ['Tes réponses révèlent tes opinions politiques.', 'publié à titre personnel par Camille Exemple', 'contact-k4@exemple.invalid',
        'Camille a les clés du jeu', 'Tes droits', 'cherche « Se connecter avec Apple »', 'myaccount.google.com', 'cnil.fr',
        'Il faut avoir 15 ans ou plus pour jouer. Dès 15 ans', 'Si tu écris à contact-k4@exemple.invalid', 'Une capture de la révélation',
        'Signaler un problème']);
      // Les lignes que Juridique a confirmées ou écrites (sortie-juridique-confirmations.md, parties 1 à 3), en entier.
      contient(n6, [
        'Ensuite, sur tous les joueurs à la fois, combien ont une position nette sur au moins une des huit tensions du portrait, un tempérament ou un Pas de Côté, pour régler les seuils du jeu.',
        'Quand tu invites quelqu’un, tu lui envoies les tiennes : cette personne les devine, puis les découvre, avant même d’entrer dans le cercle.',
        'Une empreinte de l’identifiant que donne Apple ou Google, ou, quand le code par e-mail arrivera, de ton adresse e-mail.',
        'L’adresse e-mail elle-même ne sera jamais gardée.',
        'Après un effacement, les copies de secours de l’hébergeur disparaissent en quatre semaines environ. Si l’une d’elles sert après une panne, ton effacement est refait. Pour se protéger de qui envoie trop de demandes à la fois, le jeu peut garder en mémoire une empreinte de ton adresse internet, sans jamais l’écrire, ni dans la base ni ailleurs. Il l’oublie au plus tard un quart d’heure après le dernier échange entre ton iPhone et le jeu. L’hébergeur garde aussi, de son côté,']);
      assert.ok(!n6.includes('n’est jamais gardée'), 'le code par e-mail, absent de la 1.0, n’est pas au présent');
      assert.ok(!n6.includes('{'), 'chaque blanc est rempli');
      // Les lignes de l'essai (TestFlight, « Quitter ») ne sont pas dans la version publique.
      assert.ok(!/\btest\b|testflight|quitter/.test(n6), 'aucune ligne de l’essai dans N6');
      assert.deepEqual(await verifierEcran(p.page), []);
      await p.page.getByRole('button', { name: '← Retour' }).click();
      await attendreEcran(p.page, 'tes_donnees');
      // « Emporter mes données » : le fichier est demandé à l'ouverture de la feuille ; le toucher ouvre la feuille de
      // partage. Sans le partage de fichiers du web (Chromium), la feuille native prend le texte.
      await p.page.getByRole('button', { name: /^Emporter mes données/ }).click();
      await p.page.getByRole('dialog', { name: 'Emporter mes données' }).waitFor();
      contient(await texte(p.page), ['Un fichier lisible avec tout ce que le jeu garde de toi', 'Préparer le fichier']);
      await p.page.waitForSelector('.feuille [aria-busy="false"]');
      await p.page.getByRole('button', { name: 'Préparer le fichier' }).click();
      await p.page.waitForSelector('.feuille', { state: 'detached' });
      assert.deepEqual(await p.page.evaluate('globalThis.__fauxPont.partages()'), ['{\n  "format": "elenchos-mes-donnees/1"\n}']);
      assert.equal(srv.corpsDe('GET /api/reglages/donnees').length, 1);
    } finally {
      await p.fermer();
    }
  });

  test('« Emporter mes données » par le partage de fichiers du web, quand il existe', async () => {
    const srv = serveur();
    const p = await versTesDonnees({ srv });
    try {
      // Le partage de fichiers du web, posé dans la page (Chromium sans tête ne l'a pas).
      await p.page.evaluate(`
        globalThis.__fichiers = [];
        navigator.canShare = (d) => Array.isArray(d.files) && d.files.length === 1;
        navigator.share = async (d) => { globalThis.__fichiers.push(...d.files.map((f) => f.name + ' ' + f.type)); };
      `);
      await p.page.getByRole('button', { name: /^Emporter mes données/ }).click();
      await p.page.waitForSelector('.feuille [aria-busy="false"]');
      await p.page.getByRole('button', { name: 'Préparer le fichier' }).click();
      await p.page.waitForSelector('.feuille', { state: 'detached' });
      assert.deepEqual(await p.page.evaluate('globalThis.__fichiers'), ['elenchos-mes-donnees-2026-12-16.json application/json']);
      assert.deepEqual(await p.page.evaluate('globalThis.__fauxPont.partages()'), []);
    } finally {
      await p.fermer();
    }
  });

  test('« Signaler un problème » : le contact de N6, un e-mail à l’objet seul rempli, et « Copier l’adresse »', async () => {
    const srv = serveur();
    const p = await versLesReglages({ srv });
    try {
      // Le presse-papiers, posé dans la page (Chromium sans tête le refuse sans permission).
      await p.page.evaluate(`
        globalThis.__copie = [];
        Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: async (x) => { globalThis.__copie.push(x); } } });
      `);
      await p.page.getByRole('button', { name: /^Signaler un problème/ }).click();
      const feuille = p.page.getByRole('dialog', { name: 'Signaler un problème' });
      await feuille.waitFor();
      await feuille.getByText('contact-k4@exemple.invalid', { exact: false }).waitFor();
      contient(await texte(p.page), ['Un pseudo, un nom de cercle, une erreur dans un texte : écris-nous.', 'Notre adresse : contact-k4@exemple.invalid',
        'Écrire un e-mail', 'Copier l’adresse']);
      assert.deepEqual(await verifierEcran(p.page), []);
      // Le lien : le contact, et l'objet seul ; ni corps ni copie (iOS l'ouvre dans l'application d'e-mail).
      assert.equal(await feuille.getByRole('link', { name: 'Écrire un e-mail' }).getAttribute('href'),
        'mailto:contact-k4@exemple.invalid?subject=Elenchos%20%3A%20signalement');
      await feuille.getByRole('button', { name: 'Copier l’adresse' }).click();
      await feuille.getByText('L’adresse est copiée.').waitFor();
      assert.deepEqual(await p.page.evaluate('globalThis.__copie'), ['contact-k4@exemple.invalid']);
      // Le contact vient de GET /api/droits, une seule fois.
      assert.equal(srv.corpsDe('GET /api/droits').length, 1);
      await p.page.locator('.voile').click();
      await p.page.waitForSelector('.feuille', { state: 'detached' });
      await attendreEcran(p.page, 'reglages');
    } finally {
      await p.fermer();
    }
  });

  test('« Me déconnecter » : la confirmation, puis la session part, du serveur, du trousseau et de la mémoire', async () => {
    const srv = serveur();
    const p = await versLesReglages({ srv });
    try {
      await p.page.getByRole('button', { name: 'Me déconnecter' }).click();
      await verifie(p.page, 'reglages_deconnexion');
      contient(await texte(p.page), ['Te déconnecter ?', 'Rien n’est effacé.']);
      await p.page.getByRole('button', { name: 'Me déconnecter' }).click();
      await attendreEcran(p.page, 'accueil');
      assert.equal(await p.page.evaluate('globalThis.__fauxPont.trousseau()'), null);
      const apres = srv.recus.slice(srv.recus.findIndex((x) => x.route === 'POST /api/deconnexion') + 1);
      assert.ok(apres.length > 0 && apres.every((x) => x.jeton === null), 'plus aucun jeton envoyé');
    } finally {
      await p.fermer();
    }
  });
});

describe('N14 : « Tout effacer »', () => {
  for (const [nom, pont, efface, lignes, absentes] of [
    ['un compte Apple qui confirme dans la feuille d’Apple', { autorisation: { issue: 'code', codeAutorisation: 'code.apple.k4' } }, { revoque: true },
      ['Elenchos est aussi retiré de ton compte Apple.'], ['Elenchos reste dans les connexions']],
    ['un compte Apple qui ferme la feuille d’Apple', { autorisation: { issue: 'annule' } }, { revoque: false },
      ['Elenchos reste dans les connexions de ton compte Apple', 'cherche « Se connecter avec Apple »'], ['est aussi retiré']],
  ] as const) {
    test(nom, async () => {
      const srv = serveur({ efface });
      const p = await versLesReglages({ srv, pont: pont as ReglagesPont });
      try {
        await p.page.getByRole('button', { name: 'Tout effacer' }).click();
        await verifie(p.page, 'effacer');
        contient(await texte(p.page), ['Tout effacer ?', 'Ton compte, tes réponses et tes devinettes sont effacés du jeu, tout de suite.',
          'sous « un ancien membre »', 'quatre semaines environ', 'Apple va te demander de confirmer', 'Annuler']);
        assert.ok(!(await texte(p.page)).includes(m('Pas de Côté')), 'le badge attend l’étape 3');
        await p.page.getByRole('button', { name: 'Tout effacer' }).click();
        await verifie(p.page, 'efface');
        const apres = await texte(p.page);
        contient(apres, ['C’est effacé.', ...lignes, 'Tu peux aussi supprimer l’application de ton iPhone.']);
        for (const x of absentes) assert.ok(!apres.includes(m(x)), x);
        const code = pont.autorisation.issue === 'code' ? { codeAutorisation: pont.autorisation.codeAutorisation } : null;
        assert.deepEqual(srv.corpsDe('POST /api/tout-effacer'), [{ confirmation: 'tout-effacer', apple: code }]);
        const appels = await p.page.evaluate('globalThis.__fauxPont.appels') as string[];
        assert.ok(appels.includes('ElenchosNatif.autorisationApple'));
        assert.equal(await p.page.evaluate('globalThis.__fauxPont.trousseau()'), null, 'le jeton part du trousseau');
        await p.page.getByRole('button', { name: 'Fermer' }).click();
        await attendreEcran(p.page, 'accueil');
        const fin = srv.recus.at(-1);
        assert.deepEqual([fin?.route, fin?.jeton], ['GET /api/etat', null], 'et de la mémoire');
        assert.deepEqual(p.erreurs, []);
      } finally {
        await p.fermer();
      }
    });
  }

  test('un compte Google : ni feuille d’Apple, ni révocation ; le chemin pour retirer Elenchos de son compte Google', async () => {
    const srv = serveur({ reglages: { voie: 'google' } });
    const p = await versLesReglages({ srv });
    try {
      contient(await texte(p.page), ['Connexion', 'Google']);
      await p.page.getByRole('button', { name: 'Tout effacer' }).click();
      await attendreEcranCharge(p.page, 'effacer');
      assert.ok(!(await texte(p.page)).includes(m('Apple va te demander')));
      await p.page.getByRole('button', { name: 'Tout effacer' }).click();
      await verifie(p.page, 'efface');
      contient(await texte(p.page), ['Elenchos reste dans les connexions de ton compte Google', 'myaccount.google.com']);
      assert.deepEqual(srv.corpsDe('POST /api/tout-effacer'), [{ confirmation: 'tout-effacer', apple: null }]);
      const appels = await p.page.evaluate('globalThis.__fauxPont.appels') as string[];
      assert.ok(!appels.includes('ElenchosNatif.autorisationApple'));
    } finally {
      await p.fermer();
    }
  });

  test('« Annuler » ne touche à rien', async () => {
    const srv = serveur();
    const p = await versLesReglages({ srv });
    try {
      await p.page.getByRole('button', { name: 'Tout effacer' }).click();
      await attendreEcran(p.page, 'effacer');
      await p.page.getByRole('button', { name: 'Annuler' }).click();
      await attendreEcran(p.page, 'reglages');
      assert.deepEqual(srv.corpsDe('POST /api/tout-effacer'), []);
    } finally {
      await p.fermer();
    }
  });
});

describe('l’écran d’arrêt « Elenchos s’arrête le … »', () => {
  for (const taille of ['iphone15', 'iphoneSE'] as Taille[]) {
    test(`${taille} : plein écran, puis « Compris » le note vu, et l’écran où l’on allait`, async () => {
      const srv = serveur({ finDuTest: 'mercredi 31\u00a0mars' });
      const p = await ouvrirPage({ taille, pont: { jeton: COMPTE, accord: 'granted' }, api: srv.repondre });
      try {
        await verifie(p.page, 'fin_du_test');
        contient(await texte(p.page), ['Elenchos s’arrête le mercredi 31 mars', 'Tu peux jouer jusqu’à la fin de ce jour-là.',
          'Ensuite, tout est effacé : ton compte, tes réponses, tes cercles. Tu n’as rien à faire. Pour garder une copie de tes données, emporte-les avant : Moi › Réglages › Tes données › Emporter mes données.',
          'Tout effacer dès maintenant', 'Compris']);
        await p.page.getByRole('button', { name: 'Compris' }).click();
        await attendreEcran(p.page, 'aujourdhui');
        assert.deepEqual(srv.corpsDe('POST /api/vu'), [{ objet: 'fin_du_test', cercle: null }]);
      } finally {
        await p.fermer();
      }
    });
  }

  test('« Tout effacer dès maintenant » mène à N14 ; « Annuler » y ramène', async () => {
    const srv = serveur({ finDuTest: 'mercredi 31\u00a0mars' });
    const p = await ouvrirPage({ pont: { jeton: COMPTE, accord: 'granted' }, api: srv.repondre });
    try {
      await attendreEcran(p.page, 'fin_du_test');
      await p.page.getByRole('button', { name: 'Tout effacer dès maintenant' }).click();
      await verifie(p.page, 'effacer');
      await p.page.getByRole('button', { name: 'Annuler' }).click();
      await attendreEcran(p.page, 'fin_du_test');
      assert.deepEqual([srv.corpsDe('POST /api/tout-effacer'), srv.corpsDe('POST /api/vu')], [[], []]);
    } finally {
      await p.fermer();
    }
  });
});
