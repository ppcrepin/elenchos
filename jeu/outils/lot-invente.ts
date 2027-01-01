// Un lot de textes entièrement inventé, qui passe les 32 contrôles (jeu/textes/FORMAT.md, partie 7 ; étape 2, travail
// 2-1). Il sert aux tests (tests/socle/textes*.test.ts) et au développement local : les agents qui construisent ne
// lisent jamais le vrai lot (plan-etape2.md, partie 3 ; D-070), et `exemple.json` n'a que deux textes, trop peu pour
// les contrôles du lot ou pour l'outil des joueurs inventés (trois textes d'entrée au moins).
//
// Tout est inventé : groupes, commissions, députés, scrutins (législature 99), adresses. Aucun texte ne décrit un vrai
// texte. La construction tient chaque équilibre par un cycle simple, pour qu'un test puisse ensuite casser exactement
// une règle :
// - les tensions tournent dans l'ordre de la règle 16, jamais deux fois de suite (C24) ; le sens alterne à chaque
//   retour d'une même tension (C23) ;
// - adopté et rejeté alternent (C20) ; le premier mot du titre tourne sur sept mots, nombre impair, pour que chaque mot
//   soit adopté et rejeté à parts égales (C21) ;
// - les quatre raisons d'un texte viennent de quatre groupes, et les huit groupes fournissent autant de raisons (C14,
//   C22) ; les sept commissions tournent (C25) ;
// - chaque vote précède le premier jour de 41 à 140 jours environ (C26, C27) : au moins 14 jours avant tout service
//   (C26, D-197 point 1), même pour l'entrée et la réserve, servies dès le premier jour ; et avant le jour de l'import
//   des tests, qui importent jusqu'à 31 jours avant le premier jour (C26, « vote après l'import ») ; tous de la
//   législature 99, inventée, qui suit la règle de l'Assemblée actuelle et ne part jamais en ligne (C31).
//
// En ligne de commande, pour le développement local :
//   node outils/lot-invente.ts /chemin/lot.json [--jours 63] [--premier-jour 2027-02-15]
// puis lancer le serveur local avec FICHIER_TEXTES=/chemin/lot.json et PREMIER_JOUR=… (src/serveur/textes.ts).
// Attention : le dernier vote tombe 41 jours avant le premier jour. Un premier jour à plus de 41 jours du jour de
// l'import (le 15 février 2027, par défaut, jusqu'au 5 janvier 2027 inclus) fait refuser le lot par le serveur local : des
// votes qui n'ont pas encore eu lieu (C26, « vote après l'import »). Donner alors un `--premier-jour` plus proche.
// Les dates restent celles-là : les tests en dépendent.

import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import type { CodeTension, FichierTextes, RaisonDuTexte, TexteDuLot } from '../src/contrat.ts';
import { empreinteDuTexte } from '../src/serveur/controles-textes.ts';
import { ajouterJours } from '../src/serveur/horloge.ts';

export type OptionsLotInvente = {
  readonly jours?: number;
  readonly reserves?: number;
  /** Le premier jour du test : tous les votes le précèdent. */
  readonly premierJour?: string;
  readonly etat?: 'provisoire' | 'final';
  readonly nom?: string;
};

const TENSIONS_DANS_L_ORDRE: readonly CodeTension[] = ['S', 'EM', 'SR', 'P', 'T', 'SO', 'EP', 'L'];
const ARBRES = ['Aulnes', 'Bouleaux', 'Charmes', 'Frênes', 'Érables', 'Hêtres', 'Saules', 'Tilleuls'];
const DEPUTES = [
  ['Alice Exemple', true], ['Bruno Fictif', false], ['Chloé Inventée', true], ['Denis Exemple', false],
  ['Élise Exemple', true], ['François Fictif', false], ['Gaëlle Inventée', true], ['Lucas Exemple', false],
] as const;
const MOTS_DU_TITRE = ['Robots', 'Parkings', 'Jardins', 'Horloges', 'Ponts', 'Fontaines', 'Kiosques'];
const RAISONS = [
  'Les habitants y gagneraient du temps chaque matin.',
  'Le coût resterait faible pour les communes.',
  'Les rues deviendraient plus bruyantes le soir.',
  'Personne ne saurait qui entretiendrait ces installations.',
];

const deux = (n: number) => String(n).padStart(2, '0');
const groupe = (g: number) => `Groupe inventé des ${ARBRES[g % 8] as string}`;
const commission = (k: number) => `commission inventée numéro ${(k % 7) + 1}`;

/** Le lot inventé : 3 textes d'entrée, `jours` textes du jour (63 par défaut), `reserves` textes de réserve (3). */
export function lotInvente(o: OptionsLotInvente = {}): FichierTextes {
  const jours = o.jours ?? 63;
  const reserves = o.reserves ?? 3;
  const premierJour = o.premierJour ?? '2027-02-15';
  const total = 3 + jours + reserves;
  if (total > 99) throw new RangeError('99 textes au plus (« T01 » à « T99 »)');
  const textes: TexteDuLot[] = [];
  for (let j = 0; j < total; j++) {
    const role = j < 3 ? 'entree' : j < 3 + jours ? 'jour' : 'reserve';
    const k = role === 'entree' ? j : role === 'jour' ? j - 3 : j - 3 - jours; // l'index dans son rôle
    const tension = role === 'entree' ? (['S', 'EM', 'SR'] as const)[k] as CodeTension : TENSIONS_DANS_L_ORDRE[k % 8] as CodeTension;
    const sens = (role === 'entree' ? k % 2 : Math.floor(k / 8) % 2) as 0 | 1;
    const rejete = role === 'entree' ? k === 1 : k % 2 === 1;
    const titre = role === 'entree' ? `Bancs de l'essai numéro ${k + 1}`
      : role === 'jour' ? `${MOTS_DU_TITRE[k % 7] as string} de l'essai numéro ${k + 1}` : `Lampadaires de l'essai numéro ${k + 1}`;
    const vote = ajouterJours(premierJour, -(40 + total - j));
    const depot = ajouterJours(vote, -40);
    const com = commission(role === 'entree' ? k : k);
    const auteur: TexteDuLot['auteur'] = j % 3 === 0 ? { type: 'gouvernement', depot }
      : j % 3 === 1 ? { type: 'depute', nom: DEPUTES[j % 8]![0], feminin: DEPUTES[j % 8]![1], groupe: groupe(j), depot }
        : { type: 'commission', libelle: com, depot };
    const raison = (r: number): RaisonDuTexte => {
      const g = (4 * j + r) % 8;
      const [nom, feminin] = DEPUTES[g] as readonly [string, boolean];
      const cote = r < 2 ? 'pour' : 'contre';
      const pole: 0 | 1 | 'aucun' = r === 0 ? sens : r === 2 ? ((1 - sens) as 0 | 1) : 'aucun';
      return {
        id: `r${r + 1}` as RaisonDuTexte['id'], cote, pole, texte: RAISONS[r] as string,
        depute: { nom, feminin, groupe: groupe(g), elision: /^[AEIOUÉ]/.test(nom) ? "d'" : 'de' },
        source: {
          adresse: `https://www.assemblee-nationale.fr/dyn/99/comptes-rendus/seance-inventee-${j + 1}`, date: vote,
          extrait: `Mes chers collègues, ${(RAISONS[r] as string).toLowerCase()}`,
        },
      };
    };
    const sansEmpreinte = {
      id: `T${deux(j + 1)}`, role, rang: k + 1, titre,
      lignes: [`Une mesure inventée pour l'essai numéro ${j + 1}.`, 'Elle ne décrit aucun vrai texte.',
        'Ses effets seraient évalués au bout de trois ans.'] as const,
      tension, sens, commission: com, auteur,
      vote: { objet: 'texte', issue: rejete ? 'rejete' : 'adopte', etape: rejete ? 'aucune' : 'navette', date: vote, suite: null, rejetDeProcedure: false },
      scrutin: { legislature: 99, numero: 100 + j }, lienScrutin: `https://www.assemblee-nationale.fr/dyn/99/scrutins/${100 + j}`,
      raisons: [raison(0), raison(1), raison(2), raison(3)] as const, erratum: null,
    } as const satisfies Omit<TexteDuLot, 'empreinte'>;
    textes.push({ ...sansEmpreinte, empreinte: empreinteDuTexte(sansEmpreinte) });
  }
  return {
    format: 'elenchos-textes/1',
    lot: { nom: o.nom ?? 'invente', exemple: false, etat: o.etat ?? 'final', date: ajouterJours(premierJour, -5) },
    groupes: ARBRES.map((_a, g) => ({ libelle: groupe(g), chambre: 'assemblee' as const, legislature: 99, identifiant: `PO0000${deux(g + 1)}` })),
    commissions: Array.from({ length: 7 }, (_x, k) => ({ libelle: commission(k), identifiant: `PO0001${deux(k + 1)}` })),
    textes,
  };
}

/** Un lot de lancement tiré d'un lot complet (FORMAT.md, partie 2 ; D-075) : ses textes d'entrée, ses `jours` premiers
 *  textes du jour, et ses `reserves` premiers textes de réserve (aucun par défaut), chacun inchangé, empreinte comprise.
 *  Le lot complet en est donc l'allongement exact : mêmes textes aux mêmes rangs, d'autres à la suite (C30, C32). */
export function lotDeLancement(complet: FichierTextes, jours: number, o: { readonly reserves?: number; readonly lancement?: boolean } = {}): FichierTextes {
  const reserves = o.reserves ?? 0;
  const garder = (t: TexteDuLot) => t.role === 'entree' || (t.role === 'jour' && t.rang <= jours) || (t.role === 'reserve' && t.rang <= reserves);
  return {
    ...complet,
    lot: { ...complet.lot, ...(o.lancement === false ? {} : { lancement: true }) },
    textes: complet.textes.filter(garder),
  };
}

/** Recalcule l'empreinte d'un texte modifié par un test (FORMAT.md, partie 5). */
export function avecEmpreinte(t: Omit<TexteDuLot, 'empreinte'> & { empreinte?: string }): TexteDuLot {
  return { ...t, empreinte: empreinteDuTexte(t) } as TexteDuLot;
}

if (process.argv[1] !== undefined && fileURLToPath(import.meta.url) === process.argv[1]) {
  const args = process.argv.slice(2);
  const sortie = args.find((a) => !a.startsWith('--') && !/^\d/.test(a));
  const valeur = (nom: string) => { const i = args.indexOf(nom); return i >= 0 ? args[i + 1] : undefined; };
  if (!sortie) {
    process.stdout.write('Usage : node outils/lot-invente.ts /chemin/lot.json [--jours 63] [--premier-jour AAAA-MM-JJ]\n'
      + 'Le dernier vote tombe 41 jours avant le premier jour (15 février 2027 par défaut) : importé avant ce vote, le lot\n'
      + 'est refusé (C26, « vote après l’import »). Donner un premier jour à 41 jours au plus du jour de l’import.\n');
    process.exit(2);
  }
  const jours = valeur('--jours');
  const premierJour = valeur('--premier-jour');
  const lot = lotInvente({ ...(jours ? { jours: Number(jours) } : {}), ...(premierJour ? { premierJour } : {}) });
  writeFileSync(sortie, JSON.stringify(lot, null, 2) + '\n');
  const dernier = lot.textes.map((t) => t.vote.date).sort().at(-1) as string;
  process.stdout.write(`Lot inventé écrit : ${lot.textes.length} textes ; dernier vote le ${dernier} : importé ce jour-là ou avant, il est refusé (C26).\n`);
}
