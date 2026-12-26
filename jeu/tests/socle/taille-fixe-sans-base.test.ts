// La taille fixe des réponses (DECISIONS-TECHNIQUES.md, 1.18 ; src/serveur/serveur.ts, `TAILLES_FIXES`), le calcul : pour
// chaque route de la liste, la réponse la plus grande que permettent les bornes du contrat, construite ici champ par
// champ, typée contre contrat.ts (un champ oublié ne passe pas `tsc`), puis mesurée en octets. Sa taille fixe doit la
// contenir : sinon, la réponse irait au multiple suivant, et la longueur redeviendrait lisible pour les réponses les plus
// longues. Le test avec base (taille-fixe.test.ts) prouve, lui, que la taille rendue ne bouge pas avec les réponses.
//
// Les bornes, et d'où elles viennent :
// - un signe vaut 4 octets au plus, une fois écrit en JSON : un pseudo (1 à 24 signes, config.ts, `pseudoAcceptable`)
//   et un nom de cercle (1 à 40, routes/cercles.ts, `normaliserNom`) excluent les caractères de contrôle, qu'on écrirait
//   en 6 octets (« \u0001 ») ; « " » et « \ » s'écrivent en 2. Les textes du lot n'ont ni caractère de contrôle ni
//   caractère invisible (controles-textes.ts, C5 et la liste des signes). On prend donc partout un signe de 4 octets,
//   « 𝔄 » (U+1D504), que ni le JSON ni `typographier` ne changent ;
// - les longueurs des textes, en signes (controles-textes.ts, C5) : titre 60, chaque ligne 90, raison 110, nom d'un
//   député 60, groupe 70, commission autrice 320. L'erratum n'a pas de borne dans les contrôles : on suppose 400 signes
//   (à ajouter en C5 ; DECISIONS-TECHNIQUES.md, 1.18) ;
// - le jeu (regles/constantes.ts) : 3 cercles, 10 membres par cercle, 3 cartes par manche ; 8 tensions ;
// - les identifiants : un UUID (36 signes) pour une carte, un membre, un cercle ; « T99 » pour un texte ;
// - les phrases du serveur : faites ici par les vraies fonctions (phrases.ts, regles/phrases.ts, regles/revelation.ts),
//   avec les mots des huit tensions et les textes les plus longs ; la phrase du dimanche, d'après ses trois gabarits
//   (regles/phrases.ts, `phraseDimanche`), recopiés ci-dessous ;
// - les nombres : chaque champ avec plus de chiffres qu'il n'en aura jamais (un point du jour en 2, de la semaine en 3).
// Les listes sans fin, les semaines de Mes titres et les surprises d'un proche, sont comptées pour quatre semaines et
// dix surprises : au-delà, la réponse va au multiple suivant, qui ne dit que la longueur de la liste.
//
// Les demandes (public/client.js, `TAILLES_DES_DEMANDES`) : le plus grand corps que le serveur accepte, d'après ses
// lectures (`lire`) : un texte « T » et 2 à 4 chiffres (`ID_TEXTE`) ; un cercle, une carte, un membre, 1 à 64 signes
// ASCII (`NUMERO`) ; le jeton d'un lien, 16 à 128 (`JETON_LIEN`, routes/entree.ts) ; une position, un rang, un pari, un
// chiffre ; « aucune » ou `null` partout où le contrat les permet.

import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import type {
  Aujourdhui, AvisCercle, BilanEntree, CarteADeviner, Cercle, CercleCourt, CurseurAffiche, CurseurDeMoi, Distinction, Entree,
  Etat, EtapeRevelation, Fiche, LienOuvert, Lignes, MesTitres, Miroir, MiroirRevele, Moi, Proche, RaisonAffichee, ReponseAffichee, ReponseFaite,
  Parcours, Reponse, Revelation, TitresPasses, RevelationEntree, Routes, TemperamentAffiche, TexteARepondre, TexteCourt, TexteNomme, Visage,
} from '../../src/contrat.ts';
import { REGLES } from '../../src/regles/constantes.ts';
import { phraseDuJour } from '../../src/regles/phrases.ts';
import { phraseDuMot } from '../../src/regles/revelation.ts';
import { motPole, ORDRE_TENSIONS, sansArticle } from '../../src/regles/tensions.ts';
import type { CodeTension, Niveau, RangRaison } from '../../src/regles/types.ts';
import type { Route } from '../../src/serveur/journal.ts';
import {
  dateCourte, deputeDeLaFiche, jourEnMots, proposePar, reveleLe, semaineDu, taRaison, typographier, voteAffiche, voteEtAuteursA,
} from '../../src/serveur/phrases.ts';
import { texteAnnonce } from '../../src/serveur/routes/cercles.ts';
import { ligneErratum } from '../../src/serveur/routes/revelation.ts';
import { bourrer, TAILLES_FIXES } from '../../src/serveur/serveur.ts';
import { interfaceJs } from '../interface/aides.ts';

const octets = (v: unknown): number => Buffer.byteLength(JSON.stringify(v), 'utf8');
const plusLongue = (xs: readonly string[]): string => xs.reduce((a, b) => (Buffer.byteLength(b) > Buffer.byteLength(a) ? b : a), '');
const fois = <T>(n: number, f: (i: number) => T): T[] => Array.from({ length: n }, (_, i) => f(i));

// --- Les briques ------------------------------------------------------------------------------------------------------

const SIGNE = '\u{1D504}';
const signes = (n: number): string => SIGNE.repeat(n);
const UUID = '00000000-0000-4000-8000-000000000000';
const CERCLES = REGLES.cerclesMax;
const MEMBRES = REGLES.membresMax;
const CARTES = 3; // règle 8 (regles/constantes.ts : « trois cartes au plus par cercle »)
const TENSIONS = ORDRE_TENSIONS.length;
const PSEUDO = signes(24);
const NOM_CERCLE = signes(40);
const TITRE = signes(60);
const LIGNES: Lignes = [signes(90), signes(90), signes(90)];
const RAISON = signes(110);
const DEPUTE = { nom: signes(60), feminin: true, groupe: signes(70) };
const COMMISSION = signes(320);
const ERRATUM = signes(400);

const visage: Visage = { id: UUID, pseudo: PSEUDO, rond: 'Xx' };
const cercleCourt: CercleCourt = { id: UUID, nom: NOM_CERCLE };
const raison = (rang: RangRaison): RaisonAffichee => ({ rang, texte: typographier(RAISON) });
const texteARepondre: TexteARepondre = { id: 'T99', titre: TITRE, lignes: LIGNES, raisons: ([1, 2, 3, 4] as const).map(raison) };
const texteCourt: TexteCourt = { id: 'T99', titre: TITRE, lignes: LIGNES };
const texteNomme: TexteNomme = { id: 'T99', titre: TITRE };
const curseur: CurseurAffiche = { tension: 'SR', net: false, centre: 1000, largeur: 1000 };
/** Toutes les distinctions à la fois : plus qu'un membre n'en aura jamais (Le Mesuré et Le Tranché s'excluent). */
const DISTINCTIONS: Distinction[] = ['devin', 'mystere', 'fidele', 'sans_faute', 'pas_de_cote', 'original', 'pont', 'mesure', 'tranche'];
const distinctions = (): Distinction[] => DISTINCTIONS.map(() => 'pas_de_cote');
/** L'Original et Le Pont de chaque cercle, Le Mesuré, Le Tranché : écrits chacun comme le plus long. */
const temperaments = (): TemperamentAffiche[] => fois(2 * CERCLES + 2, () => ({ temperament: 'original', cercle: NOM_CERCLE }));

/** Les jours civils d'une année non bissextile et d'une bissextile, pour les dates écrites les plus longues. */
const JOURS_CIVILS = fois(366 + 365, (i) => new Date(Date.UTC(2027, 0, 1 + i)).toISOString().slice(0, 10));

// --- Les phrases les plus longues ---------------------------------------------------------------------------------------

/** La phrase du jour : chaque tension, chaque sens, chaque position, chaque raison, et des raisons de chaque pôle. */
function phraseDuJourMax(): string {
  const phrases: string[] = [];
  const formes = new Set<string>();
  for (const tension of ORDRE_TENSIONS) {
    for (const sens of [0, 1] as const) {
      const texte = {
        id: 'T99', tension, sens,
        raisons: [{ rang: 1, cote: 'pour', pole: 0 }, { rang: 2, cote: 'pour', pole: 1 }, { rang: 3, cote: 'contre', pole: 'aucun' }, { rang: 4, cote: 'contre', pole: 0 }] as const,
      };
      for (const niveau of [1, 2, 3, 4, 5] as Niveau[]) {
        for (const choix of [1, 2, 3, 4, 'aucune'] as const) {
          const p = phraseDuJour(texte, { niveau, raison: choix });
          formes.add(p.classement.classe);
          phrases.push(typographier(p.phrase));
        }
      }
    }
  }
  assert.deepEqual([...formes].sort(), ['arbitrage', 'neutre', 'penchant', 'tiraille'], 'les quatre formes de la phrase du jour');
  return plusLongue(phrases);
}

/** La phrase du dimanche : ses trois gabarits (regles/phrases.ts, `phraseDimanche`), chaque tension, chaque pôle. */
function phraseDimancheMax(): string {
  const entre = (t: CodeTension) => `${sansArticle(motPole(t, 0))} et ${sansArticle(motPole(t, 1))}`;
  const phrases = ['Cette semaine, ton portrait est encore flou. Chaque réponse le précise.'];
  for (const t of ORDRE_TENSIONS) {
    for (const p of [0, 1] as const) {
      phrases.push(`Entre ${entre(t)}, tu choisis le plus souvent ${motPole(t, p)}.`);
      phrases.push(`Cette semaine, entre ${entre(t)}, tu as le plus souvent choisi ${motPole(t, p)}.`);
    }
    phrases.push(`Cette semaine, entre ${entre(t)}, tu as penché autant d'un côté que de l'autre.`);
  }
  return plusLongue(phrases.map(typographier));
}

/** Le vote (E4) : chaque objet, issue, étape, suite, et la date la plus longue. */
function voteMax() {
  const votes = [];
  for (const date of JOURS_CIVILS) {
    for (const objet of ['texte', 'article', 'amendement', 'motion', 'resolution'] as const) {
      for (const etape of ['navette', 'definitif', 'aucune'] as const) {
        for (const suite of [null, 'texte_tombe', 'texte_retire'] as const) {
          votes.push(voteAffiche({ objet, issue: 'rejete', etape, date, suite, rejetDeProcedure: false }));
        }
      }
    }
  }
  return votes.reduce((a, b) => (octets(b) > octets(a) ? b : a));
}

const PHRASE_DU_JOUR = phraseDuJourMax();
const PHRASE_DIMANCHE = phraseDimancheMax();
const VOTE = voteMax();
const AUTEUR_TEXTE = plusLongue([
  proposePar({ type: 'commission', libelle: COMMISSION, depot: '2026-01-01' }),
  proposePar({ type: 'depute', depot: '2026-01-01', ...DEPUTE }),
  proposePar({ type: 'senateur', depot: '2026-01-01', ...DEPUTE }),
]);
const TA_RAISON = plusLongue([
  taRaison({ id: 'r1', cote: 'pour', pole: 0, texte: RAISON, depute: { ...DEPUTE, elision: 'de' }, source: { adresse: '', date: '2026-01-01', extrait: '' } }) ?? '',
]);
const JOUR = plusLongue(JOURS_CIVILS.map(jourEnMots));
const QUAND_AVANT = plusLongue(JOURS_CIVILS.map(voteEtAuteursA));
const QUAND_APRES = plusLongue(JOURS_CIVILS.map(reveleLe));
const SEMAINE = plusLongue(JOURS_CIVILS.map(semaineDu));
const LIGNE_ERRATUM = plusLongue(JOURS_CIVILS.map((date) => ligneErratum({ date, sorte: 'revele', texte: ERRATUM }) ?? ''));
const LIGNE_AVIS = plusLongue(([1, 2, 3, 4, 5] as Niveau[]).flatMap((mot) => (['adopte', 'rejete'] as const).map((v) => typographier(phraseDuMot(mot, v).phrase))));

// --- Les réponses les plus longues, route par route ---------------------------------------------------------------------

const enveloppe = (donnees: unknown): Reponse<unknown> => ({
  ok: true, fabricationMinimale: 999_999_999,
  horloge: { instant: '2026-12-26T17:00:00.000Z', bascule: '2026-12-27T17:00:00.000Z', vitesse: 99_999 },
  donnees,
});

function aujourdhuiMax(): Aujourdhui {
  const carte: CarteADeviner = { id: UUID, position: 5, raison: raison(4), pose: UUID, pourquoi: 4, passee: false };
  const etapes: Aujourdhui['etape'][] = [
    {
      type: 'deviner', ouverte: true, cercle: cercleCourt, rang: CERCLES, total: CERCLES, texteHier: texteCourt,
      cartes: fois(CARTES, () => carte), proposes: fois(MEMBRES - 1, () => visage), raisonsHier: ([1, 2, 3, 4] as const).map(raison),
    },
    { type: 'repondre', rienADeviner: 'pour_l_instant_moins_de_trois', texte: texteARepondre },
    {
      type: 'en_attendant', phraseDuJour: PHRASE_DU_JOUR, compteARebours: 'nouveau_texte', ceSoir: 'cartes', moinsDeTrois: false,
      nombreDeCercles: CERCLES, dejaJoue: fois(CERCLES, () => ({ cercle: NOM_CERCLE, visages: fois(MEMBRES, () => visage) })),
    },
  ];
  const etape = etapes.reduce((a, b) => (octets(b) > octets(a) ? b : a));
  return {
    jour: JOUR,
    repere: { deviner: 'en_cours', repondre: 'en_cours', cercles: fois(CERCLES, () => ({ nom: NOM_CERCLE, etat: 'en_cours' })) },
    bandeau: 'cercle_incomplet', arrivee: { cercle: cercleCourt }, revoirRevelation: 'revoir', etape,
  };
}

function revelationMax(): Revelation {
  const etapes: EtapeRevelation[] = [];
  const avis: AvisCercle = { ligne: LIGNE_AVIS, comptes: [MEMBRES, MEMBRES, MEMBRES, MEMBRES, MEMBRES], milieu: [4, 5] };
  for (let k = 0; k < CERCLES; k++) {
    for (let i = 0; i < CARTES; i++) {
      etapes.push({
        id: `a-${UUID}-${CARTES}`, type: 'attribution', cercle: cercleCourt, rang: CARTES, total: CARTES,
        carte: { position: 5, raison: raison(4), pari: { visage, pourquoi: raison(4) }, auteur: visage, verdict: 'jumeau_et_raison', saRaison: raison(4) },
        points: { aujourdhui: 99, semaine: 999 },
      });
    }
  }
  etapes.push({ id: 'vote', type: 'vote', vote: VOTE, avis: fois(CERCLES, () => ({ cercle: cercleCourt, avis })) });
  etapes.push({ id: 'auteurs', type: 'auteurs', auteurTexte: AUTEUR_TEXTE, taRaison: TA_RAISON });
  for (let k = 0; k < CERCLES; k++) {
    for (const badge of ['sans_faute', 'pas_de_cote'] as const) {
      etapes.push({ id: `b-${UUID}-pas_de_cote`, type: 'badge', badge, cercle: cercleCourt, titulaires: fois(MEMBRES, () => visage) });
    }
    for (const titre of ['devin', 'mystere', 'fidele'] as const) {
      etapes.push({ id: `t-${UUID}-mystere`, type: 'titre', cercle: cercleCourt, titre, titulaires: fois(MEMBRES, () => visage) });
    }
    etapes.push({ id: `s-${UUID}`, type: 'surprise_semaine', cercle: cercleCourt, texte: texteNomme });
  }
  etapes.push({ id: 'phrase', type: 'phrase_semaine', phrase: PHRASE_DIMANCHE, curseur });
  return { texte: texteNomme, etapes, reprise: `b-${UUID}-pas_de_cote`, jour: '2026-12-26' };
}

function ficheMax(): Fiche {
  const avant: Fiche['revelation'] = { faite: false, quand: QUAND_AVANT };
  const apres: Fiche['revelation'] = {
    faite: true, quand: QUAND_APRES, vote: VOTE, auteurTexte: AUTEUR_TEXTE,
    raisons: fois(4, () => ({ texte: typographier(RAISON), depute: deputeDeLaFiche(DEPUTE) })),
    lienScrutin: 'https://www.assemblee-nationale.fr/dyn/99/scrutins/9999999999', erratum: LIGNE_ERRATUM,
  };
  return { id: 'T99', titre: TITRE, lignes: LIGNES, taReponse: { position: 5, raison: raison(4) }, revelation: octets(apres) > octets(avant) ? apres : avant };
}

function moiMax(): Moi {
  const c: CurseurDeMoi = { ...curseur, touche: false };
  return { pseudo: PSEUDO, curseurs: fois(TENSIONS, () => c), temperaments: temperaments(), barre: { crans: 999, total: 999 }, ligne: 'pas_encore_forme' };
}

export const SEMAINES_COMPTEES = 4;
export const SURPRISES_COMPTEES = 10;

function mesTitresMax(semaines: number): MesTitres {
  // Par semaine : les trois titres et les deux badges, dans chacun des trois cercles.
  const titres = fois(5 * CERCLES, () => ({ distinction: 'pas_de_cote' as const, cercle: NOM_CERCLE }));
  return { temperaments: temperaments(), semaines: fois(semaines, () => ({ semaine: SEMAINE, titres })) };
}

/** Les titres passés d'un cercle (5.5), semaine par semaine : chaque titre et badge, tous les membres titulaires, et
 *  des anciens membres. */
function titresDuCercleMax(semaines: number): TitresPasses {
  const lignes = fois(5, () => ({ distinction: 'pas_de_cote' as const, titulaires: fois(MEMBRES, () => visage), anciensMembres: 'plusieurs' as const }));
  return { cercle: cercleCourt, semaines: fois(semaines, () => ({ semaine: SEMAINE, lignes })) };
}

function procheMax(surprises: number): Proche {
  return {
    cercle: cercleCourt, visage, distinctions: distinctions(),
    curseurs: fois(TENSIONS, () => ({ toi: curseur, lui: curseur })),
    surprises: fois(surprises, () => ({ texte: texteNomme, reponse: { position: 5, raison: raison(4) }, tuPensais: visage })),
  };
}

function cercleMax(): Cercle {
  return {
    cercle: cercleCourt,
    membres: fois(MEMBRES, () => ({ visage, moi: false, distinctions: distinctions() })),
    surpriseSemaine: texteNomme,
    // Chaque membre est net ou flou sur une tension : dix nets, la plus longue des deux écritures.
    barres: fois(TENSIONS, () => ({ tension: 'SR', nets: fois(MEMBRES, () => ({ membre: UUID, centre: 1000 })), flous: [] })),
    lance: false, complet: false, bandeau: 'cercle_incomplet', titresPasses: false,
  };
}

// Le défi et le miroir (second tour) : un texte d'entrée et une réponse reprise ; la révélation immédiate d'un texte
// d'entrée ; le bilan, avec un curseur par tension (il n'en montre que trois, celles des textes d'entrée) ; le pari du
// miroir. Les autres formes de chaque type sont plus courtes (« expire », « finie », le bilan du créateur).
const reponseAffichee: ReponseAffichee = { position: 5, raison: raison(4) };

function lienMax(): LienOuvert {
  return { etat: 'ouvert', mode: 'createur', invitant: visage, dejaInscrit: false, premierTexte: texteARepondre, reprise: reponseAffichee };
}

function entreeMax(): Entree {
  return { etat: 'texte', mode: 'createur', invitant: visage, rang: 3, texte: texteARepondre, reprise: reponseAffichee };
}

function revelationEntreeMax(): RevelationEntree {
  return { rang: 3, pari: { position: 5, verdict: 'juste' }, reponseInvitant: reponseAffichee, vote: VOTE, auteurTexte: AUTEUR_TEXTE, taRaison: TA_RAISON };
}

function bilanEntreeMax(): BilanEntree {
  return {
    mode: 'invite', curseurs: fois(TENSIONS, () => curseur), barre: { crans: 999, total: 999 },
    autre: visage, forme: 'surprises', trouves: 3, surprises: 3,
  };
}

/** Le miroir : le texte à deviner, ou le bilan, la plus longue des deux formes. */
function miroirMax(): Miroir {
  const formes: Miroir[] = [
    { etat: 'texte', cercle: cercleCourt, invite: visage, rang: 3, texte: texteNomme },
    { etat: 'bilan', cercle: cercleCourt, autre: visage, forme: 'surprises', trouves: 3, surprises: 3 },
  ];
  return formes.reduce((a, b) => (Buffer.byteLength(JSON.stringify(b)) > Buffer.byteLength(JSON.stringify(a)) ? b : a));
}

function miroirReveleMax(): MiroirRevele {
  return { rang: 3, pari: { position: 5, verdict: 'juste' }, reponseInvite: reponseAffichee };
}

/** L'état : la plus longue étape du parcours, trois annonces d'arrivée (une par cercle : le deuxième membre seulement,
 *  routes/cercles.ts, `annonces`) avec la phrase la plus longue (`texteAnnonce`, chaque score), le défi d'un autre
 *  cercle, la clé de la porte web (65 octets en base64url), le dernier jour du test. Tous les champs, facultatifs
 *  compris (`Required`). */
function etatMax(): Required<Etat> {
  const parcours: Parcours[] = [
    { etape: 'dehors' }, { etape: 'entree', mode: 'createur', invitant: visage, faits: 2 }, { etape: 'entree_finie', mode: 'createur' },
    { etape: 'defi_arrete' }, { etape: 'nommer_cercle', premierCercle: false }, { etape: 'jeu' },
  ];
  const annonce = plusLongue([0, 1, 2, 3].flatMap((n) => [true, false].map((a) => texteAnnonce(PSEUDO, n, a))));
  return {
    session: 'provisoire', parcours: parcours.reduce((a, b) => (Buffer.byteLength(JSON.stringify(b)) > Buffer.byteLength(JSON.stringify(a)) ? b : a)),
    accordAJour: false, revelationAOuvrir: false,
    annonces: fois(CERCLES, () => ({ cercle: cercleCourt, visage, texte: annonce, aDeviner: false })),
    defi: { invitant: visage, faits: 3 }, voies: { apple: false, google: false, email: false },
    message: { disponible: false, cleWeb: 'x'.repeat(87) },
    finDuTest: plusLongue(JOURS_CIVILS.map((j) => typographier(`${jourEnMots(j)} ${dateCourte(j)}`))),
  };
}

const aujourdhui = aujourdhuiMax();
const reponseFaite: ReponseFaite = { aujourdhui, enRetard: { phraseDuJour: PHRASE_DU_JOUR } };

/** La réponse la plus grande de chaque route de la liste. */
export const PLUS_GRANDES: Readonly<Record<string, number>> = {
  'GET /api/etat': octets(enveloppe(etatMax())),
  'GET /api/aujourdhui': octets(enveloppe(aujourdhui)),
  'POST /api/repondre': octets(enveloppe(reponseFaite)),
  'POST /api/deviner/ouvrir': octets(enveloppe(aujourdhui)),
  'POST /api/deviner/poser': octets(enveloppe(aujourdhui)),
  'POST /api/deviner/pourquoi': octets(enveloppe(aujourdhui)),
  'POST /api/deviner/passer': octets(enveloppe(aujourdhui)),
  'POST /api/deviner/valider': octets(enveloppe(aujourdhui)),
  'GET /api/revelation': octets(enveloppe(revelationMax())),
  'POST /api/fiche': octets(enveloppe(ficheMax())),
  'GET /api/moi': octets(enveloppe(moiMax())),
  'POST /api/proche': octets(enveloppe(procheMax(SURPRISES_COMPTEES))),
  'POST /api/cercle/voir': octets(enveloppe(cercleMax())),
  'GET /api/moi/titres': octets(enveloppe(mesTitresMax(SEMAINES_COMPTEES))),
  'POST /api/cercle/titres': octets(enveloppe(titresDuCercleMax(SEMAINES_COMPTEES))),
  'POST /api/lien': octets(enveloppe(lienMax())),
  'GET /api/entree': octets(enveloppe(entreeMax())),
  'POST /api/entree/repondre': octets(enveloppe(revelationEntreeMax())),
  'GET /api/entree/bilan': octets(enveloppe(bilanEntreeMax())),
  'GET /api/miroir': octets(enveloppe(miroirMax())),
  'POST /api/miroir/parier': octets(enveloppe(miroirReveleMax())),
};

/** Les routes sans réponse la plus grande : leur taille n'est qu'un pas, et la réponse va au multiple qui la contient.
 *  Le fichier des données (`emporter.ts`) porte toutes les réponses du joueur, positions en toutes lettres, raisons
 *  entières : sans fin, et souvent plus long qu'un pas pour un ancien joueur. */
export const PAS_SEULS: Readonly<Record<string, number>> = { 'GET /api/reglages/donnees': 64 * 1024 };

describe('la taille fixe des réponses : le calcul', () => {
  test('la liste fermée : exactement ces vingt-deux routes', () => {
    assert.deepEqual(Object.keys(TAILLES_FIXES).sort(), [...Object.keys(PLUS_GRANDES), ...Object.keys(PAS_SEULS)].sort());
    for (const [route, pas] of Object.entries(PAS_SEULS)) assert.equal(TAILLES_FIXES[route as Route], pas, route);
  });

  test('chaque taille contient la réponse la plus grande de sa route, arrondie au Kio supérieur', () => {
    const releve: string[] = [];
    for (const [route, plusGrande] of Object.entries(PLUS_GRANDES)) {
      const taille = TAILLES_FIXES[route as Route] as number;
      releve.push(`${route} : ${plusGrande} octets au plus, taille ${taille}`);
      assert.ok(plusGrande <= taille, `${route} : la plus grande fait ${plusGrande} octets, la taille ${taille}`);
      assert.equal(taille, Math.ceil(plusGrande / 1024) * 1024, `${route} : ${plusGrande} octets, arrondis au Kio supérieur`);
    }
    // Le relevé, pour DECISIONS-TECHNIQUES.md (1.18) : `node --test tests/socle/taille-fixe-sans-base.test.ts`.
    if (process.env.RELEVE_DES_TAILLES === 'oui') console.log(releve.join('\n'));
  });

  test('le bourrage : des espaces jusqu’à la taille, ou jusqu’à son multiple suivant ; le JSON se relit tel quel', () => {
    const court = JSON.stringify({ ok: true, phrase: 'Aujourd’hui, tu as penché vers la sécurité.' });
    const b = bourrer(court, 1024);
    assert.equal(b.length, 1024);
    assert.deepEqual(JSON.parse(b.toString('utf8')), JSON.parse(court));
    assert.equal(b.toString('utf8').slice(Buffer.byteLength(court)).trim(), '');
    assert.equal(bourrer('x'.repeat(1024), 1024).length, 1024);
    assert.equal(bourrer('x'.repeat(1025), 1024).length, 2048);
    assert.equal(bourrer('', 1024).length, 1024);
  });

  test('les listes sans fin vont au multiple suivant : une semaine ou une surprise de plus ne change la taille qu’à un multiple', () => {
    const titres = TAILLES_FIXES['GET /api/moi/titres'] as number;
    const proche = TAILLES_FIXES['POST /api/proche'] as number;
    const duCercle = TAILLES_FIXES['POST /api/cercle/titres'] as number;
    assert.equal(bourrer(JSON.stringify(enveloppe(titresDuCercleMax(SEMAINES_COMPTEES))), duCercle).length, duCercle);
    assert.equal(bourrer(JSON.stringify(enveloppe(titresDuCercleMax(3 * SEMAINES_COMPTEES))), duCercle).length % duCercle, 0);
    assert.equal(bourrer(JSON.stringify(enveloppe(mesTitresMax(SEMAINES_COMPTEES))), titres).length, titres);
    assert.equal(bourrer(JSON.stringify(enveloppe(mesTitresMax(3 * SEMAINES_COMPTEES))), titres).length % titres, 0);
    assert.equal(bourrer(JSON.stringify(enveloppe(procheMax(SURPRISES_COMPTEES))), proche).length, proche);
    assert.equal(bourrer(JSON.stringify(enveloppe(procheMax(3 * SURPRISES_COMPTEES))), proche).length % proche, 0);
  });
});

// --- Les demandes ------------------------------------------------------------------------------------------------------

/** Ce que l'application envoie : public/client.js, tel que WebKit le lit. */
const client = await interfaceJs<{
  TAILLES_DES_DEMANDES: Readonly<Partial<Record<Route, number>>>;
  corpsDeLaDemande(route: Route, envoi: unknown): string;
}>('client.js');

const ID_LONG = 'x'.repeat(64); // `NUMERO`
const TEXTE_LONG = 'T9999'; // `ID_TEXTE`
const LIEN_LONG = 'x'.repeat(128); // `JETON_LIEN`
const POSITIONS = [1, 2, 3, 4, 5] as const;
const RANGS = [1, 2, 3, 4] as const;
const CHOIX = [...RANGS, 'aucune'] as const;
type Envoi<R extends Route & keyof Routes> = Routes[R]['envoi'];

/** Tous les corps qu'une route peut porter, aux bornes : chacune de ses réponses, raisons et paris. */
const DEMANDES: { [R in Route & keyof Routes]?: Envoi<R>[] } = {
  'POST /api/repondre': POSITIONS.flatMap((position) => CHOIX.map((raison) => ({ texte: TEXTE_LONG, position, raison }))),
  'POST /api/entree/repondre': [null, ...POSITIONS.flatMap((position) => CHOIX.map((raison) => ({ position, raison })))].flatMap((reponse) =>
    [null, ...POSITIONS].flatMap((pari) => [null, LIEN_LONG].map((jeton) => ({ texte: TEXTE_LONG, reponse, pari, jeton })))),
  'POST /api/miroir/parier': POSITIONS.map((pari) => ({ cercle: ID_LONG, texte: TEXTE_LONG, pari })),
  'POST /api/deviner/poser': [null, ID_LONG].map((visage) => ({ carte: ID_LONG, visage })),
  'POST /api/deviner/pourquoi': RANGS.map((raison) => ({ carte: ID_LONG, raison })),
};
const corpsNus = (route: Route) => (DEMANDES[route as keyof typeof DEMANDES] as unknown[]).map((e) => Buffer.byteLength(JSON.stringify(e)));

describe('la taille fixe des demandes : le calcul (public/client.js)', () => {
  test('la liste fermée : la réponse du jour, celle du défi, le pari du miroir, le visage posé, la raison devinée', () => {
    assert.deepEqual(Object.keys(client.TAILLES_DES_DEMANDES).sort(), Object.keys(DEMANDES).sort());
  });

  test('chaque taille contient le plus grand corps que le serveur accepte, arrondi au Kio supérieur', () => {
    for (const route of Object.keys(DEMANDES) as Route[]) {
      const plusGrand = Math.max(...corpsNus(route));
      const taille = client.TAILLES_DES_DEMANDES[route] as number;
      assert.ok(plusGrand <= taille, `${route} : ${plusGrand} octets au plus, taille ${taille}`);
      assert.equal(taille, Math.ceil(plusGrand / 1024) * 1024, `${route} : ${plusGrand} octets, arrondis au Kio supérieur`);
    }
  });

  test('deux demandes différentes ont la même taille ; le serveur relit chacune telle qu’envoyée', () => {
    for (const route of Object.keys(DEMANDES) as Route[]) {
      const taille = client.TAILLES_DES_DEMANDES[route] as number;
      for (const envoi of DEMANDES[route as keyof typeof DEMANDES] as unknown[]) {
        const corps = client.corpsDeLaDemande(route, envoi);
        assert.equal(Buffer.byteLength(corps), taille, `${route} : ${JSON.stringify(envoi)}`);
        assert.deepEqual(JSON.parse(corps), envoi, `${route} : le JSON se relit tel quel`);
      }
    }
    // Nus, ils auraient trahi le choix : « aucune » ou une raison, un pari ou pas, un visage posé ou retiré.
    for (const route of ['POST /api/repondre', 'POST /api/entree/repondre', 'POST /api/deviner/poser'] as Route[]) {
      assert.ok(new Set(corpsNus(route)).size >= 2, `${route} : sans taille fixe, la longueur change`);
    }
    // L'exemple de client.js.
    const a = client.corpsDeLaDemande('POST /api/repondre', { texte: 'T06', position: 3, raison: 'aucune' });
    const b = client.corpsDeLaDemande('POST /api/repondre', { texte: 'T06', position: 5, raison: 2 });
    assert.deepEqual([Buffer.byteLength(a), Buffer.byteLength(b)], [1024, 1024]);
  });

  test('hors de la liste, le corps reste nu ; au-delà de sa taille, il va au multiple suivant', () => {
    assert.equal(client.corpsDeLaDemande('POST /api/fiche', { texte: 'T06' }), '{"texte":"T06"}');
    assert.equal(client.corpsDeLaDemande('POST /api/deconnexion', null), '{}');
    assert.equal(Buffer.byteLength(client.corpsDeLaDemande('POST /api/repondre', { texte: '\u{1D504}'.repeat(300) })), 2048);
  });
});
