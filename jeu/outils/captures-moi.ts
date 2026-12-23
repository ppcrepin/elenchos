// Les captures de « Moi, réduit » pour le porteur (Front-end, 23 décembre 2026 ; rapports
// docs/etape-6/rapports/premier-jour-ux.md, partie 3, et premier-jour-direction-artistique.md, partie 2) : l'onglet Moi
// tel qu'il est aujourd'hui, puis les deux variantes de la maquette, pour qu'il voie l'écran avant de choisir.
// Elles sont prises dans Chromium, sur la page embarquée de l'application, avec le harnais des tests
// (tests/navigateur/harnais.ts) et un répondeur à la place du serveur : aucune base, aucun vrai texte, aucun vrai joueur
// (Thomas et ses réponses sont inventés : tests/navigateur/moi-donnees.ts).
// - moi-avant : l'écran d'aujourd'hui (le pseudo et « Réglages ») ; c'est aussi celui du repli, quand le serveur ne sert
//   pas `GET /api/moi` : le répondeur répond `introuvable` ;
// - moi-tous : la variante 'tous' (les huit curseurs, la phrase validée de 5.11), essayée en remplaçant la constante
//   dans le fichier servi, comme le test ;
// - moi-touches : la variante 'touches' (les seuls curseurs touchés), la valeur du code depuis le 24 décembre 2026
//   (D-102). Jusque-là, c'était l'inverse : les images ne changent pas, seule la façon de les obtenir.
// Chacune en iPhone 15 (393 × 852 points), avec la barre d'accueil et l'encoche simulées (zones sûres de 59 et 34 px,
// comme tests/navigateur/barre-onglets.test.ts) ; en iPhone SE (375 × 667, sans zone sûre : « -se ») ; et en iPhone 15
// sombre (« -sombre »). Écran 2× (786 × 1704 et 750 × 1334 pixels), PNG.
//
// Usage (machine de l'équipe : PLAYWRIGHT_BROWSERS_PATH=/opt/pw-browsers), lancé dans jeu/ :
//   node outils/captures-moi.ts [dossier de sortie]   (par défaut : docs/etape-6/captures/premier-jour/)

import { mkdirSync } from 'node:fs';
import { join, resolve } from 'node:path';
import type { Etat, Reglages } from '../src/contrat.ts';
import {
  attendreEcran, attendreEcranCharge, enveloppe, erreur, fermerLesNavigateurs, ouvrirPage, verifierEcran,
  type Demande, type OptionsPage, type Taille, type Theme,
} from '../tests/navigateur/harnais.ts';
import { MOI_DE_THOMAS, TOUS } from '../tests/navigateur/moi-donnees.ts';

const sortie = resolve(process.argv[2] ?? join(import.meta.dirname, '..', '..', 'docs', 'etape-6', 'captures', 'premier-jour'));
mkdirSync(sortie, { recursive: true });

const ETAT: Etat = {
  session: 'compte', parcours: { etape: 'jeu' }, accordAJour: true, revelationAOuvrir: false, annonces: [], defi: null,
  voies: { apple: true, google: false, email: false }, message: { disponible: true },
};
const REGLAGES: Reglages = {
  pseudo: 'Thomas', voie: 'apple', cercles: [{ id: 'c-famille', nom: 'Famille' }], message: { actif: true }, mesures: { compter: true }, finDuTest: null,
};

/** `avant` : le serveur d'aujourd'hui, qui ne sert pas `GET /api/moi`. */
function repondeur(avant: boolean) {
  return (d: Demande) => {
    switch (d.route) {
      case 'GET /api/etat': return enveloppe(ETAT);
      case 'GET /api/moi': return avant ? erreur('introuvable', 404) : enveloppe(MOI_DE_THOMAS);
      case 'GET /api/reglages': return enveloppe(REGLAGES);
      default: return erreur('introuvable', 404);
    }
  };
}

type Sorte = 'avant' | 'tous' | 'touches';

/** Les deux iPhone des captures, parmi les tailles du harnais (qui compte aussi, depuis la porte web, des téléphones
 *  Android et l'ordinateur). */
type TailleIphone = Extract<Taille, 'iphone15' | 'iphoneSE'>;

/** L'écran entier, en points : iPhone 15 et iPhone SE (2e et 3e générations). */
const ECRANS: Record<TailleIphone, { width: number; height: number }> = { iphone15: { width: 393, height: 852 }, iphoneSE: { width: 375, height: 667 } };

async function capture(sorte: Sorte, taille: TailleIphone, theme: Theme): Promise<void> {
  const nom = `moi-${sorte}${taille === 'iphoneSE' ? '-se' : ''}${theme === 'sombre' ? '-sombre' : ''}`;
  const options: OptionsPage = {
    taille, theme, echelle: 2, pont: { jeton: 'j'.repeat(43), accord: 'granted' }, api: repondeur(sorte === 'avant'),
    ...(sorte === 'tous' ? { remplacer: TOUS } : {}),
  };
  const o = await ouvrirPage(options);
  try {
    // L'écran entier de l'appareil : les appareils de Playwright retirent la place de la barre de Safari (iPhone 15 :
    // 393 × 659), et leur « iPhone SE » est celui de 2016 (320 × 568).
    await o.page.setViewportSize(ECRANS[taille]);
    if (taille === 'iphone15') {
      const cdp = await o.contexte.newCDPSession(o.page);
      await cdp.send('Emulation.setSafeAreaInsetsOverride' as never, { insets: { top: 59, bottom: 34 } } as never);
    }
    await attendreEcran(o.page, 'aujourdhui');
    await o.page.getByRole('button', { name: 'Moi', exact: true }).click();
    await attendreEcranCharge(o.page, 'moi');
    await o.page.waitForSelector(sorte === 'avant' ? 'section[data-ecran="moi"] .listrow' : 'section[data-ecran="moi"] .portrait');
    await o.page.evaluate('document.fonts.ready.then(() => undefined)');
    await o.page.waitForTimeout(300);
    const problemes = await verifierEcran(o.page);
    if (problemes.length > 0) throw new Error(`${nom} : ${problemes.join(' ; ')}`);
    if (o.erreurs.length > 0 || o.refusees.length > 0) throw new Error(`${nom} : ${[...o.erreurs, ...o.refusees].join(' ; ')}`);
    await o.page.screenshot({ path: join(sortie, `${nom}.png`), fullPage: false });
    process.stdout.write(`${nom}.png\n`);
  } finally {
    await o.fermer();
  }
}

try {
  for (const sorte of ['avant', 'tous', 'touches'] as Sorte[]) {
    await capture(sorte, 'iphone15', 'clair');
    await capture(sorte, 'iphoneSE', 'clair');
    await capture(sorte, 'iphone15', 'sombre');
  }
} finally {
  await fermerLesNavigateurs();
}
