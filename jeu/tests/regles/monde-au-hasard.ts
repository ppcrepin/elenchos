// Un monde tiré au hasard, pour les tests de la raison écrite (raison-ecrite-invariance.test.ts, raison-ecrite.test.ts) :
// deux cercles, une semaine de textes et de réponses, chaque jour les manches de chacun, servies (règles 3, 8, 9 ; R3,
// R4, R8), jouées au hasard (règle 9, départs de la règle 4), révélées à 18h (règles 10 et 11), puis les titres du
// dimanche et « ses surprises » (règles 12 et 19), et le portrait de chacun (règles 14, 17 à 19). Tout est rejouable :
// le même nombre donne le même monde. Ce module n'utilise que ce que le moteur avait avant la raison écrite (commit
// 9d62615e), pour que les empreintes de raison-ecrite-invariance.test.ts se recalculent sur l'ancien moteur. Il n'y
// passe qu'à l'exécution (`node --test`) : sous l'ancien type, `tsc` refuserait `ecrite: true` (`reponseAuHasard`,
// `reponseAucune`), que les mondes sans marque ne créent jamais.

import { createHash, type Hash } from 'node:crypto';
import {
  appliquerDepart,
  appliquerGeste,
  barre,
  comptesDeLaSemaine,
  creerTirage,
  curseur,
  F,
  jourDeDate,
  nouvelleManche,
  ordreMoi,
  pasDeCote,
  phraseApresReponse,
  phraseDimanche,
  portrait,
  portraitVu,
  revelerManche,
  servirLaJournee,
  sesSurprises,
  titresDuDimanche,
  unCurseurNet,
  type CercleDuJour,
  type ChoixRaison,
  type CodeTension,
  type Curseur,
  type EtatManche,
  type Geste,
  type IdMembre,
  type Jour,
  type MancheRevelee,
  type MancheServie,
  type MembreCercle,
  type Niveau,
  type Pole,
  type PoleRaison,
  type RangRaison,
  type ReponseDatee,
  type ReponseDuJour,
  type ReponseMoteur,
  type Sommes,
  type TexteMoteur,
} from '../../src/regles/index.ts';
import { alea, graineHex } from './aides.ts';

export type Alea = ReturnType<typeof alea>;

export const DIMANCHE = jourDeDate('2026-10-25');
export const TOUTES: readonly CodeTension[] = ['S', 'EM', 'SR', 'P', 'T', 'SO', 'EP', 'L'];

export function texteAuHasard(r: Alea, id: string, tensions: readonly CodeTension[]): TexteMoteur {
  const raisons = ([1, 2, 3, 4] as RangRaison[]).map((rang) => ({
    rang,
    cote: r.bool() ? ('pour' as const) : ('contre' as const),
    pole: r.choix<PoleRaison>([0, 1, 'aucun']),
  }));
  return { id, tension: r.choix(tensions), sens: r.choix<Pole>([0, 1]), raisons };
}

/** Une réponse ; `peuVariee` en fait beaucoup d'identiques (R4, jumeaux, échanges). `marques` : la part des réponses
 *  « aucune » qui portent la marque « raison écrite ». À 0, le tirage ne consomme rien de plus. */
export function reponseAuHasard(r: Alea, peuVariee: boolean, marques: number): ReponseMoteur {
  const niveau = (peuVariee ? r.choix([2, 4]) : r.entier(1, 5)) as Niveau;
  const raison: ChoixRaison = peuVariee ? r.choix<ChoixRaison>(['aucune', 1]) : r.bool(0.25) ? 'aucune' : (r.entier(1, 4) as RangRaison);
  if (raison === 'aucune' && marques > 0 && r.bool(marques)) return { niveau, raison, ecrite: true };
  return { niveau, raison };
}

function sommesAuHasard(r: Alea): Sommes {
  const W = F(r.entier(0, 24), 2);
  return { W, Swp: W.fois(F(r.entier(0, 4), 4)) };
}

export type Monde = {
  readonly cercles: readonly CercleDuJour[];
  readonly personnes: readonly IdMembre[];
  /** Le texte de chaque jour de jeu, de DIMANCHE − 7 à DIMANCHE. */
  readonly textes: ReadonlyMap<Jour, TexteMoteur>;
  readonly reponses: ReadonlyMap<Jour, ReadonlyMap<IdMembre, ReponseDuJour>>;
  /** Le passé de chaque personne, pour le portrait : ses textes d'entrée, puis des réponses plus anciennes. */
  readonly passe: ReadonlyMap<IdMembre, readonly ReponseDatee[]>;
};

export type Manches = { readonly monde: Monde; readonly revelees: readonly MancheRevelee[] };

/** Les membres d'un cercle, tirés parmi les personnes, dans l'ordre d'arrivée ; un sur dix arrive en cours de semaine. */
function membresAuHasard(r: Alea, personnes: readonly IdMembre[], taille: number): MembreCercle[] {
  const libres = [...personnes];
  const pris: MembreCercle[] = [];
  for (let k = 0; k < taille; k++) {
    const id = libres.splice(r.entier(0, libres.length - 1), 1)[0] as IdMembre;
    pris.push({ id, jourArrivee: r.bool(0.1) ? DIMANCHE - r.entier(0, 6) : DIMANCHE - 40 });
  }
  return pris.sort((a, b) => a.jourArrivee - b.jourArrivee);
}

export function mondeAuHasard(r: Alea, marques: number): Monde {
  const n = r.entier(4, 9);
  const personnes = Array.from({ length: n }, (_, k) => `p${k}`);
  const cercles: CercleDuJour[] = [
    { id: 'A', membres: membresAuHasard(r, personnes, r.entier(3, Math.min(n, 7))), eveille: true },
    { id: 'B', membres: membresAuHasard(r, personnes, r.entier(3, Math.min(n, 5))), eveille: r.bool(0.85) },
  ];
  const tensions = r.bool(0.5) ? [r.choix(TOUTES), r.choix(TOUTES)] : TOUTES;
  const textes = new Map<Jour, TexteMoteur>();
  const reponses = new Map<Jour, Map<IdMembre, ReponseDuJour>>();
  for (let j = DIMANCHE - 7; j <= DIMANCHE; j++) {
    textes.set(j, texteAuHasard(r, `T${j - DIMANCHE + 7}`, tensions));
    const peuVariee = r.bool(0.5);
    const m = new Map<IdMembre, ReponseDuJour>();
    for (const p of personnes) {
      if (!r.bool(0.85)) continue;
      const reponse = reponseAuHasard(r, peuVariee, marques);
      m.set(p, r.bool(0.05) ? { reponse, tardive: true } : { reponse });
    }
    reponses.set(j, m);
  }
  const passe = new Map<IdMembre, ReponseDatee[]>();
  for (const p of personnes) passe.set(p, passeAuHasard(r, tensions, marques));
  return { cercles, personnes, textes, reponses, passe };
}

/** Le passé d'une personne : trois textes d'entrée, puis jusqu'à 40 réponses qui penchent presque toutes vers un même
 *  pôle de chaque tension (des curseurs nets, et des Pas de Côté possibles dans la semaine). */
function passeAuHasard(r: Alea, tensions: readonly CodeTension[], marques: number): ReponseDatee[] {
  const h: ReponseDatee[] = [1, 2, 3].map((k) => ({
    texte: texteAuHasard(r, `E${k}`, tensions),
    reponse: reponseAuHasard(r, false, marques),
    entree: true,
    jour: DIMANCHE - 60,
    instant: k * 1000,
  }));
  const pole = new Map<CodeTension, Pole>(TOUTES.map((t) => [t, r.choix<Pole>([0, 1])]));
  const n = r.entier(0, 40);
  for (let k = 0; k < n; k++) {
    const texte = texteAuHasard(r, `P${k}`, tensions);
    const pi = pole.get(texte.tension) as Pole;
    let reponse: ReponseMoteur;
    if (r.bool(0.85)) {
      const niveau = (texte.sens === pi ? r.choix([4, 5]) : r.choix([1, 2])) as Niveau;
      const pour = texte.raisons.filter((x) => x.pole === pi);
      reponse = pour.length > 0 && r.bool(0.7) ? { niveau, raison: r.choix(pour).rang } : reponseAucune(r, niveau, marques);
    } else {
      reponse = reponseAuHasard(r, false, marques);
    }
    h.push({ texte, reponse, entree: false, jour: DIMANCHE - 59 + k, instant: 5000 + k * 1000 });
  }
  return h;
}

function reponseAucune(r: Alea, niveau: Niveau, marques: number): ReponseMoteur {
  return marques > 0 && r.bool(marques) ? { niveau, raison: 'aucune', ecrite: true } : { niveau, raison: 'aucune' };
}

/** Une manche jouée au hasard : ouverte neuf fois sur dix ; chaque carte passée, laissée vide ou posée ; le « pourquoi »
 *  sept fois sur dix ; validée trois fois sur dix ; un départ avant 18h une fois sur douze. */
function jouerAuHasard(r: Alea, servie: MancheServie): { etat: EtatManche; partant: IdMembre | null } {
  let etat = nouvelleManche(servie);
  const geste = (g: Geste): void => {
    const x = appliquerGeste(etat, g);
    if ('refus' in x) throw new Error(`geste refusé : ${x.refus}`);
    etat = x.etat;
  };
  if (r.bool(0.9)) {
    geste({ type: 'ouvrir' });
    const libres = [...servie.visages];
    servie.cartes.forEach((c, i) => {
      const x = r();
      if (x < 0.12) geste({ type: 'passer', carte: i });
      else if (x < 0.22 || libres.length === 0) return;
      else {
        geste({ type: 'poser', carte: i, visage: libres.splice(r.entier(0, libres.length - 1), 1)[0] as IdMembre });
        if (c.cachee && r.bool(0.7)) geste({ type: 'pourquoi', carte: i, raison: r.entier(1, 4) as RangRaison });
      }
    });
    if (r.bool(0.3)) geste({ type: 'valider' });
  }
  let partant: IdMembre | null = null;
  if (servie.visages.length > 0 && r.bool(1 / 12)) {
    partant = r.choix(servie.visages);
    etat = appliquerDepart(etat, partant);
  }
  return { etat, partant };
}

/** Ce que voit un test à chaque révélation : la manche à 18h, ce que le moteur en a fait, les réponses du cercle. */
export type Voir = (etat: EtatManche, revelee: MancheRevelee, reponses: ReadonlyMap<IdMembre, ReponseMoteur>) => void;

/** La semaine du monde : chaque jour, chaque personne devine dans ses cercles (servirLaJournee, R3, R4, R8), joue,
 *  puis 18h révèle (règles 10 et 11). `noter` reçoit chaque résultat du moteur, dans l'ordre. */
export function jouerLaSemaine(r: Alea, monde: Monde, graine: string, noter: (famille: Famille, x: unknown) => void, voir?: Voir): Manches {
  const hasard = creerTirage(graine);
  const revelees: MancheRevelee[] = [];
  for (let d = DIMANCHE - 6; d <= DIMANCHE; d++) {
    const texte = monde.textes.get(d - 1) as TexteMoteur;
    const reponses = monde.reponses.get(d - 1) as ReadonlyMap<IdMembre, ReponseDuJour>;
    const curseursVus = new Map<IdMembre, Curseur>(monde.personnes.map((p) => [p, curseur(sommesAuHasard(r))]));
    for (const devineur of monde.personnes) {
      const servies = servirLaJournee({ devineur, jour: d, texte, cercles: monde.cercles, reponses, curseursVus, hasard });
      noter('cartes', servies);
      for (const servie of servies) {
        if (servie.statut !== 'cartes') continue;
        const { etat, partant } = jouerAuHasard(r, servie);
        const cercle = monde.cercles.find((c) => c.id === servie.cercle) as CercleDuJour;
        const actuels = cercle.membres.map((m) => m.id).filter((m) => m !== partant);
        const brutes = new Map<IdMembre, ReponseMoteur>();
        for (const m of actuels) {
          const x = reponses.get(m);
          if (x !== undefined) brutes.set(m, x.reponse);
        }
        const rev = revelerManche({ etat, jour: d, texte: texte.id, devineur, reponses: brutes, ordreArrivee: actuels });
        noter('revelation', rev);
        voir?.(etat, rev, brutes);
        revelees.push(rev);
      }
    }
  }
  return { monde, revelees };
}

/** Les titres du dimanche et « ses surprises », cercle par cercle (règles 12 et 19). */
export function lesTitres(m: Manches, graine: string, noter: (famille: Famille, x: unknown) => void): void {
  const hasard = creerTirage(graine);
  for (const c of m.monde.cercles) {
    const ici = m.revelees.filter((x) => x.cercle === c.id);
    const comptes = comptesDeLaSemaine(ici, DIMANCHE, c.id);
    noter('titres', comptes);
    noter('titres', titresDuDimanche({
      cercle: c.id,
      dimanche: DIMANCHE,
      eveilleDimanche: c.eveille,
      membres: c.membres,
      comptes,
      aRepondu: (p, j) => m.monde.reponses.get(j)?.has(p) === true,
      hasard,
    }));
    for (const g of c.membres) {
      for (const q of c.membres) if (q.id !== g.id) noter('titres', sesSurprises(ici.filter((x) => x.devineur === g.id), q.id));
    }
  }
}

/** Les réponses d'une personne, datées : son passé, puis ses réponses aux textes de la semaine. */
export function historique(monde: Monde, p: IdMembre): ReponseDatee[] {
  const h: ReponseDatee[] = [...(monde.passe.get(p) ?? [])];
  for (let j = DIMANCHE - 7; j <= DIMANCHE; j++) {
    const x = monde.reponses.get(j)?.get(p);
    if (x === undefined) continue;
    const base = { texte: monde.textes.get(j) as TexteMoteur, reponse: x.reponse, entree: false, jour: j, instant: 100_000 + (j - DIMANCHE + 7) * 1000 };
    h.push(x.tardive === true ? { ...base, tardive: true } : base);
  }
  return h;
}

/** Le portrait de chacun (règles 14, 17 à 19) : curseurs, vue du cercle chaque jour, Le Pas de Côté de chaque réponse,
 *  phrase du jour, phrase du dimanche, barre, ordre de Moi. */
export function lesPortraits(monde: Monde, noter: (famille: Famille, x: unknown) => void): void {
  for (const p of monde.personnes) {
    const h = historique(monde, p);
    const tout = portrait(h);
    noter('portrait', tout);
    for (let d = DIMANCHE - 6; d <= DIMANCHE; d++) noter('portrait', portraitVu(h, d));
    noter('portrait', h.map((x) => [x.entree ? false : pasDeCote(h, x), phraseApresReponse(x)]));
    noter('portrait', phraseDimanche({ portrait: tout, annonceesAuparavant: [], reponsesSemaine: h.filter((x) => !x.entree && x.jour > DIMANCHE - 7) }));
    noter('portrait', [barre(h.length), ordreMoi(tout), unCurseurNet(tout)]);
  }
}

export type Famille = 'cartes' | 'revelation' | 'titres' | 'portrait';

/** Une forme écrite de tout résultat du moteur : les fractions en « p/q » (leur `toJSON`), les tables en paires. */
const enTexte = (x: unknown): string => JSON.stringify(x, (_k, v: unknown) => (v instanceof Map ? [...v.entries()] : v instanceof Set ? [...v] : v));

/** Les empreintes (SHA-256) de tout ce que rend le moteur sur `n` mondes tirés de la graine `graine`. */
export function empreintes(n: number, graine: number, marques: number): { empreintes: Record<Famille, string>; vus: Record<string, number> } {
  const r = alea(graine);
  const h: Record<Famille, Hash> = { cartes: createHash('sha256'), revelation: createHash('sha256'), titres: createHash('sha256'), portrait: createHash('sha256') };
  const vus = { remplacements: 0, jumeaux: 0, echanges: 0, raisons: 0, devins: 0, mysteres: 0, surprises: 0, sesSurprises: 0, nets: 0, pasDeCote: 0 };
  const noter = (famille: Famille, x: unknown): void => {
    h[famille].update(enTexte(x));
    h[famille].update('\n');
  };
  for (let i = 0; i < n; i++) {
    const g = graineHex(r);
    const monde = mondeAuHasard(r, marques);
    const m = jouerLaSemaine(r, monde, g, (famille, x) => {
      noter(famille, x);
      if (famille === 'cartes') for (const s of x as { detail: { remplacements: unknown[] } | null }[]) vus.remplacements += s.detail?.remplacements.length ?? 0;
    });
    lesTitres(m, g, (famille, x) => {
      noter(famille, x);
      const t = x as { devin?: { titulaire: unknown }; mystere?: { titulaire: unknown }; surprise?: { texte: unknown } } | null;
      if (t?.devin?.titulaire) vus.devins += 1;
      if (t?.mystere?.titulaire) vus.mysteres += 1;
      if (t?.surprise?.texte) vus.surprises += 1;
      if (Array.isArray(x) && x.length > 0) vus.sesSurprises += 1;
    });
    lesPortraits(monde, noter);
    for (const x of m.revelees) {
      for (const c of x.cartes) {
        if (c.jumeau) vus.jumeaux += 1;
        if (c.auteur !== c.auteurServi) vus.echanges += 1;
        if (c.raisonTrouvee) vus.raisons += 1;
      }
    }
    for (const p of monde.personnes) {
      const hist = historique(monde, p);
      const tout = portrait(hist);
      vus.nets += TOUTES.filter((t) => tout[t].net).length;
      vus.pasDeCote += hist.filter((x) => !x.entree && pasDeCote(hist, x)).length;
    }
  }
  return {
    empreintes: { cartes: h.cartes.digest('hex'), revelation: h.revelation.digest('hex'), titres: h.titres.digest('hex'), portrait: h.portrait.digest('hex') },
    vus,
  };
}
