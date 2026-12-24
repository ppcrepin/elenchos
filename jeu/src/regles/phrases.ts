// Les phrases du portrait (règle 18) : la phrase du jour, juste après chaque réponse du jour (jamais à l'entrée), et la
// phrase du dimanche, après les titres. Typographie simple ; `typographier` s'applique à l'affichage.

import { PORTRAIT, type ReglagesPortrait } from './constantes.ts';
import { Fraction } from './fraction.ts';
import { ajouter, classer, curseur, SOMMES_VIDES } from './portrait.ts';
import { aPole, motPole, ORDRE_TENSIONS, rangTension, sansArticle } from './tensions.ts';
import type { Classement, CodeTension, Curseur, Portrait, ReponseDatee, ReponseMoteur, Sommes, TexteMoteur } from './types.ts';

/** Règle 18 (R1) : la phrase du jour d'une réponse, selon sa classe (règle 17). */
export function phraseDuJour(texte: TexteMoteur, reponse: ReponseMoteur): { readonly classement: Classement; readonly phrase: string } {
  const cl = classer(texte, reponse);
  const t = texte.tension;
  const p0 = motPole(t, 0);
  const p1 = motPole(t, 1);
  let phrase: string;
  if (cl.classe === 'arbitrage' && cl.pole !== null) {
    phrase = `Aujourd'hui, tu as fait passer ${motPole(t, cl.pole)} avant ${motPole(t, cl.pole === 0 ? 1 : 0)}.`;
  } else if (cl.classe === 'penchant' && cl.pole !== null) {
    phrase = `Aujourd'hui, tu as penché vers ${motPole(t, cl.pole)}.`;
  } else if (cl.classe === 'tiraille') {
    phrase = `Aujourd'hui, tu as donné du poids ${aPole(p0)} comme ${aPole(p1)}.`;
  } else {
    phrase = `Aujourd'hui, tu n'as penché ni vers ${p0} ni vers ${p1}.`;
  }
  return { classement: cl, phrase };
}

/** Règle 18 et règle 15 : la phrase qui suit une réponse ; aucune à l'entrée (la révélation immédiate en tient lieu). */
export function phraseApresReponse(r: ReponseDatee): string | null {
  return r.entree ? null : phraseDuJour(r.texte, r.reponse).phrase;
}

/** « décision locale et décision nationale » : les deux valeurs sans article (regles.md, J9). */
export function entreDeux(t: CodeTension): string {
  return `${sansArticle(motPole(t, 0))} et ${sansArticle(motPole(t, 1))}`;
}

export type CasDimanche = 'nette' | 'difference' | 'egalite' | 'floue' | 'aucune';

export type PoidsSemaine = { readonly comptent: number; readonly pole0: Fraction; readonly pole1: Fraction };

export type PhraseDimanche = {
  readonly cas: CasDimanche;
  readonly tension: CodeTension | null;
  /** null : pas de phrase ce dimanche (forme 4). */
  readonly phrase: string | null;
  /** Les tensions en lice pour la forme 1 : nettes, pas encore annoncées, de centre différent de 1/2. À une relecture,
   *  la seule tension du jour, si la phrase la redit (point 1). */
  readonly enLice: readonly CodeTension[];
  readonly poids: Readonly<Record<CodeTension, PoidsSemaine>>;
  /** Les tensions nettes à cette lecture. */
  readonly nettes: readonly CodeTension[];
  /** Les tensions annoncées après cette lecture : celles d'avant qui sont encore nettes, et celle que la phrase annonce
   *  (forme 1) ; à une relecture, la tension du jour si elle est encore nette. La référence du dimanche suivant (D-122). */
  readonly annoncees: readonly CodeTension[];
};

/**
 * Règle 18 (R2, précisée par D-052, puis par D-122), la phrase du dimanche, sur le portrait à cet instant (réponse du
 * dimanche comprise). On prend la première forme qui s'applique :
 * 1. une tension nette pas encore annoncée (au premier dimanche, aucune ne l'est) ; s'il y en a plusieurs, la plus
 *    éloignée de 1/2, puis le plus grand W, puis l'ordre des tensions ; les autres attendent les dimanches suivants. Un
 *    curseur net de centre exactement 1/2 n'y entre pas. Une tension est annoncée dès que la première lecture du
 *    dimanche a montré sa phrase ; elle cesse de l'être si son curseur n'est plus net (un texte sorti des portraits,
 *    J10) : redevenue nette, elle est annoncée de nouveau. La relecture, mot pour mot (Game design, 24 décembre, la règle
 *    finale, retenue par délégation) : « Seule la première lecture du dimanche annonce une tension. Relue jusqu'au lundi
 *    18h, la phrase redit cette tension si elle est encore nette, si son centre n'est pas exactement 1/2, et si la
 *    réponse en retard du joueur, ce dimanche, ne l'a pas fait changer de côté. Sinon, ou si la première lecture n'en
 *    annonçait aucune, la phrase prend la forme 2, 3 ou 4, sans annoncer de tension. On ne regarde pas le côté si, sans
 *    cette réponse, la tension n'était pas nette ou avait son centre exactement à 1/2 : la première lecture comptait donc
 *    déjà la réponse. Une tension que la phrase ne redit plus, mais encore nette, reste annoncée. Une tension devenue
 *    nette après la première lecture attend le dimanche suivant. » ;
 * 2. sinon le choix le plus marqué de la semaine : parmi les tensions qui ont au moins 2 réponses de poids non nul sur
 *    les 7 textes de la semaine, le plus grand écart entre les poids des deux pôles, puis le plus fort poids total,
 *    puis l'ordre des tensions ;
 * 3. sinon, si aucun curseur n'est net : « Cette semaine, ton portrait est encore flou. Chaque réponse le précise. » ;
 * 4. sinon, pas de phrase.
 */
export function phraseDimanche(entree: {
  /** Le portrait complet du joueur à cet instant (Moi). */
  readonly portrait: Portrait;
  /** Les tensions déjà annoncées, d'après la dernière lecture gardée ; aucune au premier dimanche. Jamais recalculées
   *  (serveur/badges.ts). */
  readonly annonceesAuparavant: readonly CodeTension[];
  /** Ses réponses aux 7 textes de la semaine (jamais l'entrée). Un texte sorti des portraits n'y compte pas. */
  readonly reponsesSemaine: readonly ReponseDatee[];
  /** Une relecture du même dimanche, jusqu'au lundi 18h : la tension que la première lecture a annoncée, null si elle
   *  n'en annonçait aucune. `annonceesAuparavant` y garde les tensions annoncées avant ce dimanche. Absent : la première
   *  lecture du dimanche. `sansRetard` : le portrait de cette relecture sans la réponse en retard du joueur, ce dimanche
   *  (règle 6), s'il en a une ; absent, rien ne l'a fait changer de côté. */
  readonly relue?: { readonly tension: CodeTension | null; readonly sansRetard?: Portrait };
}): PhraseDimanche {
  const p = entree.portrait;
  const nettes = ORDRE_TENSIONS.filter((t) => p[t].net);
  const pasAuMilieu = (t: CodeTension) => !p[t].c.egal(Fraction.DEMI);
  const relue = entree.relue;
  // La garde du retard, à la relecture seulement. Sans la réponse en retard, la tension nette et hors du milieu : une
  // première lecture faite avant cette réponse a pu l'annoncer de ce côté-là ; on ne la redit que du même côté. Sinon
  // (pas nette, ou au milieu exact), aucune première lecture n'a pu l'annoncer sans la réponse : elle la comptait déjà,
  // et redire ne contredit rien. `p[t]`, ici, n'est jamais au milieu exact (`pasAuMilieu`, avant).
  const memeCote = (t: CodeTension) => {
    const s = relue?.sansRetard?.[t];
    if (s === undefined || !s.net || s.c.egal(Fraction.DEMI)) return true;
    return s.c.sup(Fraction.DEMI) === p[t].c.sup(Fraction.DEMI);
  };
  const enLice = relue === undefined
    ? nettes.filter((t) => !entree.annonceesAuparavant.includes(t) && pasAuMilieu(t))
    : relue.tension !== null && nettes.includes(relue.tension) && pasAuMilieu(relue.tension) && memeCote(relue.tension)
      ? [relue.tension] : [];
  // Une tension annoncée qui n'est plus nette n'est plus gardée (D-122 ; J10) : rien que des tensions nettes. À une
  // relecture, la tension du jour reste annoncée tant qu'elle est nette, redite ou non.
  const deja = relue === undefined || relue.tension === null ? entree.annonceesAuparavant : [...entree.annonceesAuparavant, relue.tension];
  const encore = nettes.filter((t) => deja.includes(t));

  const poids = Object.fromEntries(ORDRE_TENSIONS.map((t) => [t, { comptent: 0, pole0: Fraction.ZERO, pole1: Fraction.ZERO }])) as Record<
    CodeTension,
    { comptent: number; pole0: Fraction; pole1: Fraction }
  >;
  for (const r of entree.reponsesSemaine) {
    if (r.entree || r.texte.retireDesPortraits) continue;
    const cl = classer(r.texte, r.reponse);
    if (cl.w.estZero()) continue;
    const pt = poids[r.texte.tension];
    if (cl.pole === 0) pt.pole0 = pt.pole0.plus(cl.w);
    else pt.pole1 = pt.pole1.plus(cl.w);
    pt.comptent += 1;
  }

  const base = { enLice, poids, nettes, annoncees: encore };
  if (enLice.length > 0) {
    const t = [...enLice].sort((x, y) => departageNettes(p[x], p[y], x, y))[0] as CodeTension;
    const gagnant = p[t].c.sup(Fraction.DEMI) ? 1 : 0;
    return {
      ...base,
      annoncees: nettes.filter((x) => x === t || encore.includes(x)),
      cas: 'nette',
      tension: t,
      phrase: `Entre ${entreDeux(t)}, tu choisis le plus souvent ${motPole(t, gagnant)}.`,
    };
  }
  const retenues = ORDRE_TENSIONS.filter((t) => poids[t].comptent >= 2);
  if (retenues.length > 0) {
    let t = retenues[0] as CodeTension;
    for (const x of retenues.slice(1)) {
      const ex = poids[x].pole0.moins(poids[x].pole1).abs();
      const et = poids[t].pole0.moins(poids[t].pole1).abs();
      const c = ex.cmp(et);
      if (c > 0 || (c === 0 && poids[x].pole0.plus(poids[x].pole1).sup(poids[t].pole0.plus(poids[t].pole1)))) t = x;
    }
    const diff = poids[t].pole0.cmp(poids[t].pole1);
    if (diff === 0) {
      return { ...base, cas: 'egalite', tension: t, phrase: `Cette semaine, entre ${entreDeux(t)}, tu as penché autant d'un côté que de l'autre.` };
    }
    return {
      ...base,
      cas: 'difference',
      tension: t,
      phrase: `Cette semaine, entre ${entreDeux(t)}, tu as le plus souvent choisi ${motPole(t, diff > 0 ? 0 : 1)}.`,
    };
  }
  if (nettes.length === 0) {
    return { ...base, cas: 'floue', tension: null, phrase: 'Cette semaine, ton portrait est encore flou. Chaque réponse le précise.' };
  }
  return { ...base, cas: 'aucune', tension: null, phrase: null };
}

function departageNettes(a: Curseur, b: Curseur, ta: CodeTension, tb: CodeTension): number {
  const c = b.c.moins(Fraction.DEMI).abs().cmp(a.c.moins(Fraction.DEMI).abs());
  if (c !== 0) return c;
  const w = b.W.cmp(a.W);
  return w !== 0 ? w : rangTension(ta) - rangTension(tb);
}

/** Les sommes d'une tension sur une liste de réponses (outil des journées). */
export function sommesTension(reponses: readonly ReponseDatee[], t: CodeTension): Sommes {
  let s = SOMMES_VIDES;
  for (const r of reponses) if (r.texte.tension === t && !r.texte.retireDesPortraits) s = ajouter(s, classer(r.texte, r.reponse));
  return s;
}

export function curseurTension(reponses: readonly ReponseDatee[], t: CodeTension, reglages: ReglagesPortrait = PORTRAIT): Curseur {
  return curseur(sommesTension(reponses, t), reglages);
}
