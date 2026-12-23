// Les captures du dessin des curseurs pour le porteur (Front-end, 24 décembre 2026) : l'option A de la Direction
// artistique, « La lampe qu'on baisse » (docs/etape-6/rapports/curseurs-dessin-direction-artistique.md, 1.1 A et 1.5),
// recommandée aussi par Game design (curseurs-dessin-game-design.md), prise par l'orchestrateur par délégation du
// porteur (D-102). Trois écrans, par paires avant et après :
// - bilan-neutre : le bilan d'entrée (1.7) de Marie, invitée, qui a répondu Neutre à l'un des trois textes ;
// - moi-premier-soir : Moi au premier soir, variante « touches » (les seuls curseurs touchés) ;
// - moi-huit-semaines : Moi simulé vers huit semaines, avec un curseur net, des curseurs à divers stades et un curseur
//   touché par des seuls Neutre.
// Chacun sur l'iPhone SE (375 × 667 points, « se ») et sur l'iPhone 15 (393 × 852, « 15 », barre d'accueil et île
// simulées), en clair et en sombre.
//
// Elles sont prises dans Chromium, sur la page embarquée de l'application, avec le harnais des tests
// (tests/navigateur/harnais.ts) et un répondeur à la place du serveur : aucune base, aucun vrai texte, aucun vrai joueur.
// Les données sont celles de tests/navigateur/moi-donnees.ts (Marie, Thomas, leurs réponses et leurs tensions sont
// inventés ; les curseurs sont calculés par le moteur) ; rien ne vient du lot du jeu, jamais lu.
//
// « Avant » et « après » ne diffèrent que par le code de l'interface (public/) : le même outil, lancé sur le code d'avant
// le dessin, puis sur celui d'après.
//
// Usage, dans jeu/ (PLAYWRIGHT_BROWSERS_PATH=/opt/pw-browsers sur la machine de l'équipe) :
//   node outils/captures-curseurs.ts <dossier> <avant|apres> [échelle]
// L'échelle vaut 2 par défaut (les captures du porteur) ; 1 pour les regarder soi-même. Chaque capture passe aussi les
// vérifications communes du harnais ; un défaut est écrit à l'écran, et l'outil finit en erreur.

import { mkdirSync } from 'node:fs';
import { join, resolve } from 'node:path';
import type { BilanEntree, EcranCompte, Etat, Moi, Reglages } from '../src/contrat.ts';
import {
  attendreEcran, enveloppe, erreur, fermerLesNavigateurs, ouvrirPage, verifierEcran, type Demande, type Theme,
} from '../tests/navigateur/harnais.ts';
import { BILAN_NEUTRE, MOI_DE_THOMAS, MOI_HUIT_SEMAINES } from '../tests/navigateur/moi-donnees.ts';

const dossier = resolve(process.argv[2] ?? 'captures');
const temps = process.argv[3] === 'avant' ? 'avant' : 'apres';
const echelle = Number(process.argv[4] ?? '2');
if (!(echelle === 1 || echelle === 2 || echelle === 3)) throw new Error('échelle : 1, 2 ou 3');
mkdirSync(dossier, { recursive: true });

type Appareil = 'iphone15' | 'iphoneSE';
const ECRANS: Record<Appareil, { nom: string; ecran: { width: number; height: number }; zones: { top: number; bottom: number } }> = {
  iphone15: { nom: '15', ecran: { width: 393, height: 852 }, zones: { top: 59, bottom: 34 } },
  iphoneSE: { nom: 'se', ecran: { width: 375, height: 667 }, zones: { top: 20, bottom: 0 } },
};

const COMPTE: Etat = {
  session: 'compte', parcours: { etape: 'jeu' }, accordAJour: true, revelationAOuvrir: false, annonces: [], defi: null,
  voies: { apple: true, google: false, email: false }, message: { disponible: true },
};
const PROVISOIRE: Etat = { ...COMPTE, session: 'provisoire', parcours: { etape: 'entree_finie', mode: 'invite' } };
const REGLAGES: Reglages = {
  pseudo: 'Thomas', voie: 'apple', cercles: [{ id: 'c-famille', nom: 'Famille' }], message: { actif: true }, mesures: { compter: true }, finDuTest: null,
};
const COMPTE_A_CREER: EcranCompte = {
  but: 'creation', pour: 'invite', invitant: BILAN_NEUTRE.mode === 'invite' ? BILAN_NEUTRE.autre : null, pseudo: null,
  voies: { apple: true, google: false, email: false }, cercleComplet: false,
};

type Scene = { nom: string; etat: Etat; bilan?: BilanEntree; moi?: Moi; ecran: 'entree_bilan' | 'moi' };
const SCENES: readonly Scene[] = [
  { nom: 'bilan-neutre', etat: PROVISOIRE, bilan: BILAN_NEUTRE, ecran: 'entree_bilan' },
  { nom: 'moi-premier-soir', etat: COMPTE, moi: MOI_DE_THOMAS, ecran: 'moi' },
  { nom: 'moi-huit-semaines', etat: COMPTE, moi: MOI_HUIT_SEMAINES, ecran: 'moi' },
];

function repondeur(s: Scene) {
  return (d: Demande) => {
    switch (d.route) {
      case 'GET /api/etat': return enveloppe(s.etat);
      case 'GET /api/entree': return enveloppe({ etat: 'finie' });
      case 'GET /api/entree/bilan': return s.bilan ? enveloppe(s.bilan) : erreur('etape_incorrecte', 409);
      case 'GET /api/compte': return enveloppe(COMPTE_A_CREER);
      case 'GET /api/moi': return s.moi ? enveloppe(s.moi) : erreur('etape_incorrecte', 409);
      case 'GET /api/reglages': return enveloppe(REGLAGES);
      default: return erreur('introuvable', 404);
    }
  };
}

const faites: string[] = [];
const defauts: string[] = [];

async function prendre(s: Scene, appareil: Appareil, theme: Theme): Promise<void> {
  const e = ECRANS[appareil];
  const nom = `${s.nom}-${e.nom}-${theme}-${temps}`;
  const o = await ouvrirPage({
    taille: appareil, theme, navigateur: 'chromium', ecran: e.ecran, echelle,
    pont: { jeton: 'j'.repeat(43), accord: 'granted' }, api: repondeur(s),
  });
  try {
    const cdp = await o.contexte.newCDPSession(o.page);
    await cdp.send('Emulation.setSafeAreaInsetsOverride' as never, { insets: e.zones } as never);
    if (s.ecran === 'moi') {
      await attendreEcran(o.page, 'aujourdhui');
      await o.page.getByRole('button', { name: 'Moi', exact: true }).click();
    }
    await o.page.waitForSelector(`section.ecran[data-ecran="${s.ecran}"]:not(:has([aria-busy="true"])) .slider`, { timeout: 10_000 });
    await o.page.evaluate('document.fonts.ready.then(() => undefined)');
    await o.page.waitForTimeout(300);
    for (const x of await verifierEcran(o.page)) defauts.push(`${nom} : ${x}`);
    for (const x of [...o.erreurs, ...o.refusees]) defauts.push(`${nom} : ${x}`);
    const chemin = join(dossier, `${nom}.png`);
    await o.page.screenshot({ path: chemin });
    faites.push(chemin);
  } finally {
    await o.fermer();
  }
}

try {
  for (const s of SCENES) {
    for (const appareil of ['iphoneSE', 'iphone15'] as Appareil[]) {
      for (const theme of ['clair', 'sombre'] as Theme[]) await prendre(s, appareil, theme);
    }
  }
} finally {
  await fermerLesNavigateurs();
}
for (const f of faites) process.stdout.write(`${f}\n`);
if (defauts.length > 0) {
  process.stdout.write(`DÉFAUTS :\n${defauts.join('\n')}\n`);
  process.exitCode = 1;
}
