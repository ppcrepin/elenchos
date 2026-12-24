// Le texte prévu de « Qui, durée, droits », pas encore construit : il entre à l'intégration 3, avec `QDD_EN_PAGES`
// (lot 7, phase 3). Les lignes de la partie 10.1 du fichier des mots (docs/etape-6/mots-jeu-entier.md), mot pour mot,
// chacune à sa condition (partie 10.6) ; la ligne d'un cercle quitté de D-115, point 12 ; les deux lignes d'UX que
// Juridique confirme (rapports/mots-departs-carte-refusee-ux.md ; carte-refusee-compte-sans-accord-juridique.md). La
// ligne de « Quitter » est la réponse B, la plus longue des deux : le porteur n'a pas répondu (partie 6.2). Les lignes de
// l'e-mail (partie 10.2) n'y sont pas : la voie est éteinte.
//
// Chaque changement remplace une ligne de `REGLAGES.n6` par une ou plusieurs (une ligne ajoutée suit la ligne qu'elle
// répète). Les tests les posent par le harnais (`remplacementsPrevus`), sur public/textes/reglages.js, et calculent ce
// que l'écran doit montrer (`partiesPrevues`). Le jour où le texte est construit, les lignes d'origine n'existent plus :
// les remplacements échouent, et ce fichier s'en va avec eux.

import { readFileSync } from 'node:fs';
import { join } from 'node:path';

export type Changement = { readonly partie: string; readonly ligne: string; readonly par: readonly string[] };
export type Partie = { readonly titre: string; readonly lignes: readonly string[] };

export const CHANGEMENTS: readonly Changement[] = [
  // En bref, 1re ligne.
  { partie: 'En bref', ligne: 'Tes réponses révèlent tes opinions politiques. Seul ton cercle les voit, selon les règles du jeu. Personne ne les vend, et aucune IA ne les reçoit.',
    par: ['Tes réponses révèlent tes opinions politiques. Seul ton cercle les voit, ainsi que le portrait qu’elles dessinent, selon les règles du jeu. Personne ne les vend, et aucune IA ne les reçoit.'] },
  // Pourquoi, 5e ligne.
  { partie: 'Pourquoi', ligne: 'Ton portrait est calculé par le jeu à partir de tes réponses : dès ton entrée, puis à chaque nouvelle réponse. Pour l’instant, personne d’autre que toi ne le voit. Il ne sert qu’au jeu : aucune décision n’est prise à ton sujet à partir de lui.',
    par: ['Ton portrait est calculé par le jeu à partir de tes réponses : dès ton entrée, puis à chaque nouvelle réponse. Tes tempéraments et ton Pas de Côté, s’il y en a un, sont tirés eux aussi de tes réponses. Ton cercle voit ton portrait, tes tempéraments et ton Pas de Côté (voir « Qui voit quoi »). Ils ne servent qu’au jeu : aucune décision n’est prise à ton sujet à partir d’eux.'] },
  // La marque de la carte, après « Ton accord » (UX, mots-departs-carte-refusee-ux.md ; Juridique, carte-refusee-compte-sans-accord-juridique.md).
  { partie: 'Ce qui est gardé', ligne: 'Ton accord : sa date et la version de la carte.',
    par: ['Ton accord : sa date et la version de la carte.', 'Si le jeu te montre une nouvelle carte d’accord et que tu ne l’acceptes pas : une marque qui le dit. Tant qu’elle est là, tu ne reçois pas le message de 18h : il te ramènerait chaque soir devant la carte. Elle part dès que tu l’acceptes.'] },
  // La marque d’un cercle quitté (D-115, point 12), puis la note des départs (UX ; Juridique).
  { partie: 'Ce qui est gardé', ligne: 'Ce que tu as déjà vu, par exemple une révélation ou une annonce, pour ne pas te le montrer deux fois.',
    par: ['Ce que tu as déjà vu, par exemple une révélation ou une annonce, pour ne pas te le montrer deux fois.', 'Si tu as quitté un cercle : une marque qui le dit, sans dire lequel ni quand. Elle sert à te montrer les bons mots si tu n’es plus dans aucun cercle. Elle part dès que tu es de nouveau dans un cercle.', 'Quand tu quittes un cercle, le jeu note aussi, à part, lequel et quel jour. Il garde cette note 35 jours : si une copie de secours sert après une panne, ton départ est refait.'] },
  // Ce qui est gardé, 6e ligne, sans son début.
  { partie: 'Ce qui est gardé', ligne: 'Avec les mises à jour qui les apportent : Le Sans-Faute si tu l’obtiens, tes tempéraments, ton Pas de Côté s’il y en a un, et les tensions sur lesquelles tes réponses sont nettes (sans leur sens).',
    par: ['Le Sans-Faute si tu l’obtiens, tes tempéraments, ton Pas de Côté s’il y en a un, et les tensions sur lesquelles tes réponses sont nettes (sans leur sens).'] },
  // Ce qui est gardé, la ligne du joueur sans compte.
  { partie: 'Ce qui est gardé', ligne: 'Si tu t’arrêtes avant de créer ton compte, tes réponses sont effacées au bout de 7 jours, et tu peux les effacer toi-même avant.',
    par: ['Si ton entrée s’arrête avant que ton compte soit créé, tes réponses sont effacées au bout de 7 jours, et tu peux les effacer toi-même avant.'] },
  // Qui voit quoi, 4e ligne.
  { partie: 'Qui voit quoi', ligne: 'Ton cercle voit si tu as déjà joué dans la journée, et les titres du dimanche.',
    par: ['Ton cercle voit si tu as déjà joué dans la journée, les titres du dimanche et Le Sans-Faute.'] },
  // Qui voit quoi, 5e ligne au présent, puis le curseur d’un proche et « Ses surprises ».
  { partie: 'Qui voit quoi', ligne: 'Avec une prochaine mise à jour, ton cercle verra aussi ton portrait : où tu te situes sur huit grandes tensions, par exemple entre sécurité et liberté, d’après tes réponses déjà révélées. Il verra aussi tes tempéraments, par exemple « souvent neutre » ou « souvent à contre-courant du cercle ». Et si une de tes réponses va nettement contre ton penchant habituel, il verra l’annonce d’un « Pas de Côté » sur ce texte.',
    par: ['Ton cercle voit aussi ton portrait : où tu te situes sur huit grandes tensions, par exemple entre sécurité et liberté, d’après les réponses de ton entrée et celles déjà révélées. Il voit aussi tes tempéraments, par exemple « souvent neutre » ou « souvent à contre-courant du cercle ». Et si une de tes réponses va nettement contre ton penchant habituel, il voit l’annonce d’un « Pas de Côté » sur ce texte.', 'Ton portrait, tel que ton cercle le voit, bouge un peu après chaque révélation de 18h. En le comparant d’un soir à l’autre, un proche attentif peut deviner de quel côté penchait une de tes réponses, et si ta raison allait dans le même sens, même si cette réponse ne lui a jamais été montrée.', 'Dans Le Cercle, en touchant ton visage, un proche retrouve à tout moment celles de tes réponses déjà révélées qu’il avait attribuées à quelqu’un d’autre.'] },
  // Qui voit quoi, la ligne des plusieurs cercles, puis celle de « Quitter » (réponse B).
  { partie: 'Qui voit quoi', ligne: 'Si tu es dans plusieurs cercles (trois au plus), chacun voit la même chose de toi, séparément. Rien n’est jamais additionné ni partagé entre deux cercles.',
    par: ['Si tu es dans plusieurs cercles (trois au plus), chacun voit de toi ce que disent ces règles, séparément. Un cercle que tu rejoins voit aussi ce que tes réponses d’avant ton arrivée ont déjà dessiné. Rien n’est jamais additionné ni partagé entre deux cercles.', 'Si tu quittes un cercle (Moi › Réglages › Quitter), tes réponses n’y apparaissent plus. Tes titres du dimanche et Le Sans-Faute y restent, sous « un ancien membre ». Dans Moi, tu en gardes la trace, sans le nom du cercle : le titre et la semaine. Le Pas de Côté, lui, y est effacé. Si personne d’autre n’y était, le cercle est effacé, avec ses titres.'] },
  // Combien de temps, la ligne des tempéraments, après la 1re.
  { partie: 'Combien de temps', ligne: 'Tes données sont gardées tant que ton compte existe. « Tout effacer » les efface tout de suite.',
    par: ['Tes données sont gardées tant que ton compte existe. « Tout effacer » les efface tout de suite.', 'Quand tu quittes un cercle, les tempéraments calculés dans ce cercle sont effacés ; quand tu n’es plus dans aucun cercle, tous tes tempéraments le sont. Si tu entres de nouveau dans un cercle, ils peuvent revenir : le jeu les recalcule le dimanche, d’après tes réponses.'] },
  // Combien de temps, la ligne du joueur sans compte.
  { partie: 'Combien de temps', ligne: 'Si tu t’arrêtes avant de créer ton compte : 7 jours. Une invitation vaut 7 jours.',
    par: ['Si ton entrée s’arrête avant que ton compte soit créé : 7 jours. Une invitation vaut 7 jours.'] },
  // Combien de temps, la ligne des copies de secours, élargie.
  { partie: 'Combien de temps', ligne: 'Après un effacement, les copies de secours de l’hébergeur disparaissent en quatre semaines environ. Si l’une d’elles sert après une panne, ton effacement est refait.',
    par: ['Après un effacement, ou quand tu quittes un cercle, les copies de secours de l’hébergeur gardent l’état d’avant pendant quatre semaines environ. Si l’une d’elles sert après une panne, ton effacement ou ton départ est refait.'] },
];

const FICHIER = join(import.meta.dirname, '..', '..', 'public', 'textes', 'reglages.js');

/** Les remplacements du harnais : chaque ligne d'origine, une seule fois dans le fichier, sinon une erreur qui le dit. */
export function remplacementsPrevus(): { fichier: string; de: string; par: string }[] {
  const texte = readFileSync(FICHIER, 'utf8');
  return CHANGEMENTS.map((c) => {
    const de = `'${c.ligne}',`;
    if (texte.split(de).length !== 2) throw new Error(`texte prévu : la ligne d'origine n'est plus une seule fois dans reglages.js : ${c.ligne.slice(0, 60)}`);
    return { fichier: 'textes/reglages.js', de, par: c.par.map((x) => `'${x}',`).join('\n          ') };
  });
}

/** L'« En bref » et les parties prévues, à partir de celles d'aujourd'hui. */
export function partiesPrevues(enBref: readonly string[], sections: readonly Partie[]): { enBref: string[]; sections: Partie[] } {
  const changer = (partie: string, lignes: readonly string[]) => lignes.flatMap((l) => CHANGEMENTS.find((c) => c.partie === partie && c.ligne === l)?.par ?? [l]);
  return { enBref: changer('En bref', enBref), sections: sections.map((s) => ({ titre: s.titre, lignes: changer(s.titre, s.lignes) })) };
}
