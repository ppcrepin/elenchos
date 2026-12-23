// Les captures du « premier jour » pour le porteur (Front-end, 23 décembre 2026) : la frise du jour, les écrans
// d'Aujourd'hui, le créateur conduit vers Aujourd'hui, le point sur l'onglet, Moi ouvert par « Voir mon portrait › »
// (depuis la fusion avec « Moi, réduit »), la page d'invitation et la page publique sans l'application.
// Rapports qui fondent ce travail : docs/etape-6/rapports/premier-jour-ux.md (parties 1, 2 et 4),
// premier-jour-direction-artistique.md (partie 1), premier-jour-game-design.md (partie 1).
//
// Elles sont prises dans Chromium, sur la page embarquée de l'application, avec le harnais des tests
// (tests/navigateur/harnais.ts) et un répondeur à la place du serveur : aucune base, aucun vrai texte, aucun vrai joueur.
// Les textes, les raisons, le cercle et les proches sont inventés ici ; aucun ne vient du lot du jeu (jamais lu ici).
// La page d'invitation est servie par le vrai module des pages (src/serveur/pages.ts), sans base, sans le réglage
// LIEN_APP_STORE : c'est le cas d'aujourd'hui, l'application n'étant pas encore sur l'App Store.
//
// Tailles : l'écran entier de l'iPhone 15 (393 × 852 points) et de l'iPhone SE (375 × 667), à l'échelle 2. La barre
// d'accueil et l'île de l'iPhone 15 sont simulées (zones sûres de 59 px en haut, 34 px en bas, comme dans
// tests/navigateur/barre-onglets.test.ts) ; sur l'iPhone SE, la barre d'état (20 px en haut). La page web est prise
// dans la fenêtre de Safari sur l'iPhone 15 (393 × 659, celle de Playwright), puisque c'est là que le proche la lit.
//
// Usage, dans jeu/ (PLAYWRIGHT_BROWSERS_PATH=/opt/pw-browsers sur la machine de l'équipe) :
//   node outils/captures-premier-jour.ts <dossier> avant    le code tel qu'il était (les écrans qui existaient)
//   node outils/captures-premier-jour.ts <dossier> apres    le code de la maquette, et la variante avec les lignes d'objet
// Chaque capture passe aussi les vérifications communes du harnais (rien ne déborde, le geste principal se voit, 44 px) ;
// un défaut est écrit à l'écran, sans arrêter les autres captures.

import { generateKeyPairSync, randomBytes } from 'node:crypto';
import { mkdirSync, readFileSync } from 'node:fs';
import type { AddressInfo } from 'node:net';
import { join, resolve } from 'node:path';
import type pg from 'pg';
import { chromium, devices, type Page } from 'playwright-core';
import type { Aujourdhui, CarteADeviner, Cercle, EcranInviter, Etat, EtapeRepondre, Reglages, Visage } from '../src/contrat.ts';
import { lireConfig } from '../src/serveur/config.ts';
import { b64url } from '../src/serveur/crypto.ts';
import { horlogeReglable } from '../src/serveur/horloge.ts';
import { creerJournal } from '../src/serveur/journal.ts';
import { creerPages } from '../src/serveur/pages.ts';
import { creerServeur } from '../src/serveur/serveur.ts';
import { enveloppe, erreur, fermerLesNavigateurs, ouvrirPage, RACINE_PAGE, verifierEcran, type Demande, type PageOuverte, type Theme } from '../tests/navigateur/harnais.ts';
import { MOI_DE_THOMAS } from '../tests/navigateur/moi-donnees.ts';

const dossier = resolve(process.argv[2] ?? 'captures');
const temps = process.argv[3] === 'avant' ? 'avant' : 'apres';
mkdirSync(dossier, { recursive: true });

// ---------------------------------------------------------------------------------------------------------------
// Les données inventées

const v = (id: string, pseudo: string, rond: string): Visage => ({ id, pseudo, rond });
const LUCIE = v('m-lucie', 'Lucie', 'L');
const HUGO = v('m-hugo', 'Hugo', 'H');
const INES = v('m-ines', 'Inès', 'I');
const PAUL = v('m-paul', 'Paul', 'P');
const FAMILLE = { id: 'c-famille', nom: 'Famille' };

const ETAT: Etat = {
  session: 'compte', parcours: { etape: 'jeu' }, accordAJour: true, revelationAOuvrir: false, annonces: [], defi: null,
  voies: { apple: true, google: false, email: false }, message: { disponible: true },
};
/** Mercredi 23 décembre 2026, 13h48 à Paris ; 18h à 17:00 UTC. */
const HORLOGE = { instant: '2026-12-23T12:48:00.000Z', bascule: '2026-12-23T17:00:00.000Z' };

const TEXTE_DU_JOUR: EtapeRepondre['texte'] = {
  id: 'X21', titre: 'De l’eau potable gratuite dans les gares',
  lignes: [
    'Chaque gare de plus de mille voyageurs par jour aurait une fontaine d’eau potable.',
    'L’eau y serait gratuite.',
    'Les régions paieraient l’installation.',
  ],
  raisons: [
    { rang: 1, texte: 'Boire ne devrait jamais dépendre de son porte-monnaie.' },
    { rang: 2, texte: 'Les gares ont d’autres travaux plus urgents.' },
    { rang: 3, texte: 'Moins de bouteilles en plastique, c’est mieux pour tous.' },
    { rang: 4, texte: 'C’est aux régions de décider de leurs gares.' },
  ],
};
const TEXTE_HIER = { id: 'X20', titre: 'Des arbres dans les cours d’école', lignes: [
  'Chaque cour d’école primaire aurait au moins quatre arbres.', 'Les communes les planteraient d’ici 2030.', 'L’État paierait la moitié.',
] as const };
const PHRASE = 'Aujourd’hui, tu as fait passer la solidarité collective avant la responsabilité individuelle.';

const cartes: CarteADeviner[] = [
  { id: 'k1', position: 4, raison: { rang: 3, texte: 'L’ombre protège les enfants l’été.' }, pose: null, pourquoi: null, passee: false },
  { id: 'k2', position: 2, raison: 'aucune', pose: null, pourquoi: null, passee: false },
  { id: 'k3', position: 5, raison: 'cachee', pose: null, pourquoi: null, passee: false },
];

/** Le cas du porteur : un créateur seul dans son cercle, rien à deviner, Répondre en cours. */
const REPONDRE_SEUL: Aujourdhui = {
  jour: 'mercredi', repere: { deviner: 'rien', repondre: 'en_cours', cercles: [] }, bandeau: 'cercle_incomplet', arrivee: null,
  revoirRevelation: null, etape: { type: 'repondre', rienADeviner: 'pour_l_instant_moins_de_trois', texte: TEXTE_DU_JOUR },
};
const DEVINER: Aujourdhui = {
  jour: 'mercredi', repere: { deviner: 'en_cours', repondre: 'a_venir', cercles: [] }, bandeau: null, arrivee: null, revoirRevelation: null,
  etape: {
    type: 'deviner', ouverte: true, cercle: FAMILLE, rang: 1, total: 1, texteHier: TEXTE_HIER, cartes, proposes: [HUGO, INES, PAUL],
    raisonsHier: [
      { rang: 1, texte: 'Une cour sans ombre, c’est une cour brûlante.' }, { rang: 2, texte: 'Les communes ont d’autres priorités.' },
      { rang: 3, texte: 'L’ombre protège les enfants l’été.' }, { rang: 4, texte: 'Planter coûte peu, entretenir coûte cher.' },
    ],
  },
};
const ATTENTE_INCOMPLET: Aujourdhui = {
  jour: 'mercredi', repere: { deviner: 'rien', repondre: 'fait', cercles: [] }, bandeau: 'cercle_incomplet', arrivee: null, revoirRevelation: null,
  etape: { type: 'en_attendant', phraseDuJour: PHRASE, compteARebours: 'nouveau_texte', dejaJoue: [{ cercle: 'Famille', visages: [LUCIE] }] },
};
const ATTENTE_LANCE: Aujourdhui = {
  jour: 'mercredi', repere: { deviner: 'fait', repondre: 'fait', cercles: [] }, bandeau: null, arrivee: null, revoirRevelation: null,
  etape: { type: 'en_attendant', phraseDuJour: PHRASE, compteARebours: 'revelation', dejaJoue: [{ cercle: 'Famille', visages: [HUGO, INES, LUCIE] }] },
};
const CERCLE_SEUL: Cercle = {
  cercle: FAMILLE, membres: [{ visage: LUCIE, moi: true, distinctions: [] }], surpriseSemaine: null, barres: [], lance: false, complet: false,
  bandeau: 'cercle_incomplet', titresPasses: false,
};
const INVITER: EcranInviter = {
  cercle: FAMILLE, accord: { version: '1', phrase: 'Tu envoies tes 3 réponses à la personne que tu invites. Ce lien est pour elle seule.' },
  liensEnvoyes: 0, lance: false, complet: false, demonstration: false,
};
/** Moi : le portrait inventé du test de Moi (tests/navigateur/moi-donnees.ts), au pseudo de Lucie. */
const MOI_DE_LUCIE = { ...MOI_DE_THOMAS, pseudo: 'Lucie' };
const REGLAGES: Reglages = {
  pseudo: 'Lucie', voie: 'apple', cercles: [FAMILLE], message: { actif: true }, mesures: { compter: true }, finDuTest: null,
};

/** Un répondeur : Aujourd'hui tel que donné ; après « Créer le cercle », l'état passe au jeu. */
function repondeur(aujourdhui: Aujourdhui, debut: Etat = ETAT) {
  let etat = debut;
  return (d: Demande) => {
    switch (d.route) {
      case 'GET /api/etat': return enveloppe(etat, HORLOGE);
      case 'GET /api/aujourdhui': return enveloppe(aujourdhui, HORLOGE);
      case 'GET /api/cercles': return enveloppe({ cercles: [FAMILLE], peutCreer: true }, HORLOGE);
      case 'POST /api/cercle/voir': return enveloppe(CERCLE_SEUL, HORLOGE);
      case 'POST /api/inviter/voir': return enveloppe(INVITER, HORLOGE);
      case 'GET /api/moi': return enveloppe(MOI_DE_LUCIE, HORLOGE);
      case 'GET /api/reglages': return enveloppe(REGLAGES, HORLOGE);
      case 'POST /api/cercle': etat = ETAT; return enveloppe({ cercle: FAMILLE }, HORLOGE);
      case 'POST /api/repondre/ouvrir': case 'POST /api/vu': case 'POST /api/geste': return enveloppe({ note: true }, HORLOGE);
      default: return erreur('introuvable', 404);
    }
  };
}

// ---------------------------------------------------------------------------------------------------------------
// Les prises

type Appareil = 'iphone15' | 'iphoneSE';
const ECRANS: Record<Appareil, { ecran: { width: number; height: number }; zones: { top: number; bottom: number } }> = {
  iphone15: { ecran: { width: 393, height: 852 }, zones: { top: 59, bottom: 34 } },
  iphoneSE: { ecran: { width: 375, height: 667 }, zones: { top: 20, bottom: 0 } },
};
const faites: string[] = [];
const defauts: string[] = [];

/** La variante de la frise avec ses lignes d'objet : la constante du code, posée à `true` le temps d'une capture. */
async function avecLignesDObjet(o: PageOuverte): Promise<void> {
  const source = readFileSync(join(RACINE_PAGE, 'composants.js'), 'utf8');
  const vrai = source.replace('export const FRISE_LIGNE_OBJET = false;', 'export const FRISE_LIGNE_OBJET = true;');
  if (vrai === source) throw new Error('la constante FRISE_LIGNE_OBJET est introuvable dans composants.js');
  await o.contexte.route('**/composants.js', (r) => r.fulfill({ status: 200, headers: { 'content-type': 'text/javascript; charset=utf-8' }, body: vrai }));
  await o.page.reload({ waitUntil: 'load' });
}

async function attendreCharge(page: Page, nom: string): Promise<void> {
  await page.waitForSelector(`section.ecran[data-ecran="${nom}"]:not(:has([aria-busy="true"]))`, { timeout: 10_000 });
  await page.evaluate('document.fonts.ready.then(() => undefined)');
  await page.waitForTimeout(250);
}

async function prendre(nom: string, o: {
  appareil?: Appareil; theme?: Theme; api: (d: Demande) => { statut: number; corps: unknown } | null;
  debut?: Etat; objets?: boolean; avant?: (page: Page) => Promise<void>; ecranAttendu: string;
}): Promise<void> {
  const appareil = o.appareil ?? 'iphone15';
  const page = await ouvrirPage({
    taille: appareil, theme: o.theme ?? 'clair', navigateur: 'chromium', ecran: ECRANS[appareil].ecran, echelle: 2,
    pont: { jeton: 'j'.repeat(43), accord: 'prompt' }, api: o.api,
  });
  try {
    const cdp = await page.contexte.newCDPSession(page.page);
    await cdp.send('Emulation.setSafeAreaInsetsOverride' as never, { insets: ECRANS[appareil].zones } as never);
    if (o.objets) await avecLignesDObjet(page);
    await o.avant?.(page.page);
    await attendreCharge(page.page, o.ecranAttendu);
    for (const x of await verifierEcran(page.page)) defauts.push(`${nom} : ${x}`);
    for (const x of page.erreurs) defauts.push(`${nom} : ${x}`);
    const chemin = join(dossier, `${nom}.png`);
    await page.page.screenshot({ path: chemin });
    faites.push(chemin);
  } finally {
    await page.fermer();
  }
}

const suffixe = (nom: string) => `${nom}-${temps}`;

// Le cas du porteur : rien à deviner, Répondre en cours (iPhone 15 clair, iPhone SE clair, iPhone 15 sombre, SE sombre).
await prendre(suffixe('repondre-rien-a-deviner'), { api: repondeur(REPONDRE_SEUL), ecranAttendu: 'repondre' });
await prendre(suffixe('repondre-rien-a-deviner-se'), { appareil: 'iphoneSE', api: repondeur(REPONDRE_SEUL), ecranAttendu: 'repondre' });
await prendre(suffixe('repondre-rien-a-deviner-sombre'), { theme: 'sombre', api: repondeur(REPONDRE_SEUL), ecranAttendu: 'repondre' });
await prendre(suffixe('repondre-rien-a-deviner-se-sombre'), { appareil: 'iphoneSE', theme: 'sombre', api: repondeur(REPONDRE_SEUL), ecranAttendu: 'repondre' });
// Deviner (2.1), et sur iPhone SE : la première carte doit se voir sans défiler.
await prendre(suffixe('deviner'), { api: repondeur(DEVINER), ecranAttendu: 'deviner' });
await prendre(suffixe('deviner-se'), { appareil: 'iphoneSE', api: repondeur(DEVINER), ecranAttendu: 'deviner' });
// En attendant 18h, cercle de moins de trois membres (1.13).
await prendre(suffixe('attente-cercle-incomplet'), { api: repondeur(ATTENTE_INCOMPLET), ecranAttendu: 'en_attendant' });
await prendre(suffixe('attente-cercle-incomplet-se'), { appareil: 'iphoneSE', api: repondeur(ATTENTE_INCOMPLET), ecranAttendu: 'en_attendant' });
// Le créateur, après Inviter, touche « Plus tard » : Le Cercle (avant), Aujourd'hui (après).
await prendre(suffixe('creation-plus-tard'), {
  api: repondeur(REPONDRE_SEUL, { ...ETAT, parcours: { etape: 'nommer_cercle', premierCercle: true } }),
  ecranAttendu: temps === 'avant' ? 'cercle' : 'repondre',
  avant: async (page) => {
    await page.waitForSelector('section.ecran[data-ecran="nommer_cercle"]');
    await page.getByLabel('Nom du cercle').fill('Famille');
    await page.getByRole('button', { name: 'Créer le cercle' }).click();
    await page.waitForSelector('section.ecran[data-ecran="inviter"] b');
    await page.getByRole('button', { name: 'Plus tard' }).click();
  },
});

if (temps === 'apres') {
  // En attendant 18h, cercle lancé (2.5) ; Le Cercle avec le point sur Aujourd'hui ; la frise avec ses lignes d'objet.
  await prendre('attente-cercle-lance-apres', { api: repondeur(ATTENTE_LANCE), ecranAttendu: 'en_attendant' });
  await prendre('attente-cercle-lance-se-apres', { appareil: 'iphoneSE', api: repondeur(ATTENTE_LANCE), ecranAttendu: 'en_attendant' });
  await prendre('cercle-point-onglet-apres', {
    api: repondeur(REPONDRE_SEUL), ecranAttendu: 'cercle',
    avant: async (page) => {
      await page.waitForSelector('section.ecran[data-ecran="repondre"]');
      await page.click('.tabbar [data-onglet="cercle"]');
      await page.waitForSelector('section.ecran[data-ecran="cercle"] .faces');
    },
  });
  await prendre('repondre-variante-objets', { api: repondeur(REPONDRE_SEUL), objets: true, ecranAttendu: 'repondre' });
  await prendre('repondre-variante-objets-se', { appareil: 'iphoneSE', api: repondeur(REPONDRE_SEUL), objets: true, ecranAttendu: 'repondre' });
  await prendre('deviner-variante-objets', { api: repondeur(DEVINER), objets: true, ecranAttendu: 'deviner' });
  await prendre('attente-variante-objets', { api: repondeur(ATTENTE_LANCE), objets: true, ecranAttendu: 'en_attendant' });
  // Moi, ouvert par « Voir mon portrait › » d'En attendant (2.5) : le portrait, depuis la fusion avec « Moi, réduit ».
  await prendre('moi-portrait-depuis-lien', {
    api: repondeur(ATTENTE_LANCE), ecranAttendu: 'moi',
    avant: async (page) => {
      await page.waitForSelector('section.ecran[data-ecran="en_attendant"]');
      await page.locator('.box').getByRole('button', { name: 'Voir mon portrait ›' }).click();
      await page.waitForSelector('section.ecran[data-ecran="moi"] .portrait');
    },
  });
}
await fermerLesNavigateurs();

// ---------------------------------------------------------------------------------------------------------------
// La page d'invitation, sur un iPhone sans l'application, et la page publique, sans LIEN_APP_STORE (le cas d'aujourd'hui)

{
  const { privateKey } = generateKeyPairSync('ec', { namedCurve: 'prime256v1' });
  const config = lireConfig({
    ADRESSE_PUBLIQUE: 'http://127.0.0.1', DATABASE_URL: 'postgresql://inutile@127.0.0.1:1/inutile',
    SECRET_SESSION: b64url(randomBytes(32)), CLE_REPONSES: b64url(randomBytes(32)), CLE_IDENTITES: b64url(randomBytes(32)),
    APPLE_ID_EQUIPE: 'ABCDE12345', APPLE_ID_APPLICATION: 'io.github.exemple.elenchos', APPLE_ID_CLE_MESSAGES: 'KEY1234567',
    APPLE_CLE_MESSAGES: Buffer.from(privateKey.export({ type: 'pkcs8', format: 'pem' }).toString()).toString('base64'),
    FIN_DU_TEST: '2027-03-31', RESPONSABLE: 'Prénom Nom', RESPONSABLE_PRENOM: 'Prénom', RESPONSABLE_CONTACT: 'contact@exemple.invalid',
  });
  const pages = await creerPages({ config, lienAppStore: null });
  const s = creerServeur({
    config, pools: { comptes: null as unknown as pg.Pool }, horloge: horlogeReglable(new Date(HORLOGE.instant)),
    vitesse: 1, journal: creerJournal(() => {}), table: {}, recu: async () => {}, pages,
  });
  await new Promise<void>((r) => s.listen(0, '127.0.0.1', r));
  const adresse = `http://127.0.0.1:${(s.address() as AddressInfo).port}`;
  const navigateur = await chromium.launch({ args: ['--font-render-hinting=none'] });
  try {
    for (const theme of ['clair', 'sombre'] as const) {
      const d = { ...devices['iPhone 15'], deviceScaleFactor: 2 } as Record<string, unknown>;
      delete d.defaultBrowserType;
      const contexte = await navigateur.newContext({ ...d, locale: 'fr-FR', colorScheme: theme === 'sombre' ? 'dark' : 'light', serviceWorkers: 'block' });
      await contexte.route('**/*', (route) => {
        const u = new URL(route.request().url());
        if (u.origin !== adresse) return route.abort('blockedbyclient');
        if (u.pathname === '/api/compteur') return route.fulfill({ status: 200, headers: { 'content-type': 'application/json' }, body: '{"ok":true}' });
        return route.continue();
      });
      const page = await contexte.newPage();
      const chemins = [[`/invitation#lien=${'J'.repeat(43)}`, 'invitation'], ['/', 'publique']] as const;
      for (const [chemin, base] of theme === 'clair' ? chemins : chemins.slice(0, 1)) {
        await page.goto(`${adresse}${chemin}`, { waitUntil: 'load' });
        await page.evaluate('document.fonts.ready.then(() => undefined)');
        await page.waitForTimeout(250);
        const nom = theme === 'clair' ? suffixe(base) : suffixe(`${base}-sombre`);
        for (const x of await verifierEcran(page)) defauts.push(`${nom} : ${x}`);
        const fichier = join(dossier, `${nom}.png`);
        await page.screenshot({ path: fichier });
        faites.push(fichier);
      }
      await contexte.close();
    }
  } finally {
    await navigateur.close();
    await new Promise<void>((r) => { s.close(() => r()); s.closeAllConnections(); });
  }
}

process.stdout.write(`${faites.length} captures :\n${faites.map((x) => `- ${x}`).join('\n')}\n`);
process.stdout.write(defauts.length === 0 ? 'Vérifications communes : aucun défaut.\n' : `Défauts :\n${defauts.map((x) => `- ${x}`).join('\n')}\n`);
