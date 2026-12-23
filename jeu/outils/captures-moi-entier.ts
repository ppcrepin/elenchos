// Les captures de « Moi en entier » (lot 6 du jeu entier, docs/etape-6/plan-jeu-entier-avant-sortie.md) : le portrait
// avec son tempérament, Mes titres et l'historique, page par page, pour vérifier à l'œil qu'aucune page ne défile
// (D-112). Elles sont prises dans Chromium, sur la page embarquée de l'application, avec le harnais des tests
// (tests/navigateur/harnais.ts) et un répondeur à la place du serveur : aucune base, aucun vrai texte, aucun vrai joueur
// (Thomas, Marie et leurs réponses sont inventés : tests/navigateur/moi-donnees.ts).
// - portrait-thomas : le premier soir, trois curseurs touchés ;
// - portrait, titres, historique : Marie, trois mois après son entrée, chaque page de chaque liste (« -p1 », « -p2 »…).
// Sur l'écran entier de trois téléphones, en points, avec leurs zones sûres (comme moi-entier.test.ts) : iPhone SE
// (375 × 667, « se »), iPhone 15 (393 × 852, « 15 »), un Android de 360 × 780 (« android »). Densité 1, PNG. Pour
// chaque capture, la ligne écrite dit la hauteur du contenu et celle du corps visible : le contenu ne doit jamais
// dépasser.
//
// Usage (machine de l'équipe : PLAYWRIGHT_BROWSERS_PATH=/opt/pw-browsers), lancé dans jeu/ :
//   node outils/captures-moi-entier.ts <dossier de sortie>

import { mkdirSync } from 'node:fs';
import { join, resolve } from 'node:path';
import type { Etat, Fiche, Moi, Reglages } from '../src/contrat.ts';
import {
  attendreEcran, attendreEcranCharge, enveloppe, erreur, fermerLesNavigateurs, ouvrirPage, verifierEcran, type Demande, type Taille,
} from '../tests/navigateur/harnais.ts';
import { HISTORIQUE_DE_MARIE, MOI_DE_MARIE, MOI_DE_THOMAS, TITRES_DE_MARIE } from '../tests/navigateur/moi-donnees.ts';

if (process.argv[2] === undefined) throw new Error('usage : node outils/captures-moi-entier.ts <dossier de sortie>');
const sortie = resolve(process.argv[2]);
mkdirSync(sortie, { recursive: true });

const ETAT: Etat = {
  session: 'compte', parcours: { etape: 'jeu' }, accordAJour: true, revelationAOuvrir: false, annonces: [], defi: null,
  voies: { apple: true, google: false, email: false }, message: { disponible: true },
};
const REGLAGES: Reglages = {
  pseudo: 'Marie', voie: 'apple', cercles: [{ id: 'c-famille', nom: 'Famille' }], message: { actif: true }, mesures: { compter: true }, finDuTest: null,
};
const FICHE: Fiche = { id: 'T38', titre: 'Cantine gratuite en primaire', lignes: ['Une ligne.', 'Une autre.', 'La dernière.'], taReponse: null, revelation: { faite: false, quand: '' } };

function repondeur(moi: Moi) {
  return (d: Demande) => {
    switch (d.route) {
      case 'GET /api/etat': return enveloppe(ETAT);
      case 'GET /api/moi': return enveloppe(moi);
      case 'GET /api/moi/titres': return enveloppe(TITRES_DE_MARIE);
      case 'GET /api/moi/historique': return enveloppe(HISTORIQUE_DE_MARIE);
      case 'GET /api/reglages': return enveloppe(REGLAGES);
      case 'POST /api/fiche': return enveloppe(FICHE);
      default: return erreur('introuvable', 404);
    }
  };
}

const ECRANS: readonly { nom: string; taille: Taille; ecran: { width: number; height: number }; zones: { top: number; bottom: number } }[] = [
  { nom: 'se', taille: 'iphoneSE', ecran: { width: 375, height: 667 }, zones: { top: 20, bottom: 0 } },
  { nom: '15', taille: 'iphone15', ecran: { width: 393, height: 852 }, zones: { top: 59, bottom: 34 } },
  { nom: 'android', taille: 'android360', ecran: { width: 360, height: 780 }, zones: { top: 24, bottom: 24 } },
];

let defauts = 0;

async function prendre(page: import('playwright-core').Page, nom: string): Promise<void> {
  await page.evaluate('document.fonts.ready.then(() => undefined)');
  await page.waitForTimeout(200);
  const h = await page.evaluate(`(() => { const c = document.querySelector('section[data-ecran="moi"] .corps');
    return { contenu: c.scrollHeight, visible: c.clientHeight, page: document.documentElement.scrollHeight, fenetre: window.innerHeight }; })()`) as
    { contenu: number; visible: number; page: number; fenetre: number };
  const problemes = await verifierEcran(page);
  const defile = h.contenu > h.visible + 1 || h.page > h.fenetre + 1;
  if (defile || problemes.length > 0) defauts += 1;
  await page.screenshot({ path: join(sortie, `lot6-${nom}.png`), fullPage: false });
  process.stdout.write(`lot6-${nom}.png  corps ${h.contenu}/${h.visible} px, page ${h.page}/${h.fenetre} px${defile ? '  DÉFILE' : ''}${problemes.length > 0 ? `  ${problemes.join(' ; ')}` : ''}\n`);
}

/** Chaque page de ce qui est ouvert, capturée ; on finit sur la dernière. */
async function chaquePage(page: import('playwright-core').Page, nom: string): Promise<void> {
  for (let n = 1; n <= 20; n += 1) {
    await prendre(page, `${nom}-p${n}`);
    const suivante = page.locator('section[data-ecran="moi"] [data-page="suivante"]:not([aria-disabled])');
    if (await suivante.count() === 0) return;
    await suivante.click();
  }
}

async function ouvrir(e: typeof ECRANS[number], moi: Moi) {
  const o = await ouvrirPage({ taille: e.taille, ecran: e.ecran, echelle: 1, pont: { jeton: 'j'.repeat(43), accord: 'granted' }, api: repondeur(moi) });
  const cdp = await o.contexte.newCDPSession(o.page);
  await cdp.send('Emulation.setSafeAreaInsetsOverride' as never, { insets: e.zones } as never);
  await attendreEcran(o.page, 'aujourdhui');
  await o.page.getByRole('button', { name: 'Moi', exact: true }).click();
  await attendreEcranCharge(o.page, 'moi');
  return o;
}

try {
  for (const e of ECRANS) {
    const thomas = await ouvrir(e, MOI_DE_THOMAS);
    try {
      await prendre(thomas.page, `${e.nom}-portrait-thomas`);
    } finally {
      await thomas.fermer();
    }
    const o = await ouvrir(e, MOI_DE_MARIE);
    try {
      await chaquePage(o.page, `${e.nom}-portrait`);
      for (const [quoi, nom] of [['Titres', 'titres'], ['Historique', 'historique']] as const) {
        await o.page.locator('section[data-ecran="moi"] .subtabs button', { hasText: quoi }).click();
        await o.page.locator('section[data-ecran="moi"] [data-ligne-de-page]').first().waitFor();
        await chaquePage(o.page, `${e.nom}-${nom}`);
      }
      if (o.erreurs.length > 0 || o.refusees.length > 0) throw new Error([...o.erreurs, ...o.refusees].join(' ; '));
    } finally {
      await o.fermer();
    }
  }
} finally {
  await fermerLesNavigateurs();
}
if (defauts > 0) throw new Error(`${defauts} capture(s) en défaut`);
