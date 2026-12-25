// Le Pas de Côté et la phrase de la semaine, branchés sur la base (règles 14 et 18 ; CONTRAT.md, 2.9, étapes 4 et 6 ;
// R2, R11, R12 ; D-052 ; D-066, point 1). Lot 3 du jeu entier (docs/etape-6/plan-jeu-entier-avant-sortie.md, partie A).
// Le moteur des règles fait les calculs (`pasDeCote`, `phraseDimanche`, `portrait`, src/regles/portrait.ts et
// phrases.ts) ; ce module lit ce qu'il leur faut, dans la transaction que la route a ouverte au nom du joueur, et écrit
// ce qui se fige. Le Sans-Faute, lui, se calcule et se fige avec les titres du dimanche (routes/revelation.ts).
//
// Tout calcul daté (un jour de jeu passé : la phrase du dimanche, Le Pas de Côté d'une révélation, à sa première
// lecture comme au figeage et au rattrapage du planificateur) lit ses textes par `texteAu`, jamais par `texteMoteur`,
// qui rend la version d'aujourd'hui : un calcul daté qui lirait le texte d'aujourd'hui casserait « tel qu'il était »
// sans que rien ne le signale (Back-end, 24 décembre, second avis, piège 3).
//
// Lectures tranchées ici (proposées par le constructeur, à faire relire par Game design) :
// - LE MOMENT D'UNE RÉPONSE. La base ne garde aucune heure de réponse (rien qui forme un journal des habitudes,
//   D-066 point 4 et migration 0001). Une réponse se date donc par le jour de son texte (`calendrier.jour`). L'entrée
//   vient avant tout : on y répond avant d'entrer dans un cercle, donc avant tout texte du jour. « Juste avant » une
//   réponse (Le Pas de Côté, règle 14), c'est l'entrée et les textes des jours d'avant. Un seul écart possible : une
//   réponse en retard au texte de la veille (de 18h à 18h10, règle 6), donnée après une réponse au texte du jour
//   ouvert à 18h. Elle compte ici avant lui. Le cas tient en dix minutes, et ne peut que retirer un Pas de Côté.
// - « TEL QU'IL ÉTAIT », pour un texte corrigé (règle 20). Un calcul daté d'un jour de jeu J lit chaque texte tel qu'il
//   était ce jour-là, par `texteAu` : la version de J, celle qui a été remplacée le plus tôt après J (`texte_version`,
//   la migration des versions), sinon celle d'aujourd'hui ; sorti des portraits seulement si ce retrait date de J ou
//   d'avant (`texte.retire_des_portraits_le`). Une correction compte donc à partir du jour de jeu de son import, comme
//   un retrait (Back-end, 24 décembre, second avis, voie (c), retenue par délégation). Refait plus tard, un calcul rend
//   le même résultat malgré une correction : le Pas de Côté d'un soir, la phrase d'un dimanche relue jusqu'au lundi
//   18h, les tensions nettes du dimanche d'avant. C'est la lecture de J10 (regles.md) : « Les points de la manche sur
//   N, l'avis du cercle sur N et Le Fidèle de la semaine 13 ne changent pas. » Moi, « Emporter mes données », Deviner
//   et la phrase du jour lisent la version d'aujourd'hui (le tableau « Quels calculs lisent quelle étiquette » du même
//   avis). Moi prend donc une correction tout de suite, et la phrase relue garde la version du dimanche jusqu'au lundi
//   18h : elle ne se contredit jamais, mais peut différer quelques heures du point de Moi, comme après un retrait fait
//   le lundi matin.
//   La limite acceptée au second tour de revue (constat 7) est fermée, pour une correction d'étiquette comme pour une
//   correction de ce à quoi on a répondu (`repondu`) : faite un lundi à 10h, elle ne change plus la phrase du dimanche,
//   relue avant 18h ; et le rattrapage du planificateur (chaque jour, la dernière révélation et les trois d'avant), qui
//   recalcule Le Pas de Côté des cercles où rien n'est écrit, ne peut plus en écrire un que la révélation n'a jamais
//   annoncé. Une correction de jour de jeu D ou d'avant est faite avant 18h le jour D, donc avant toute lecture de la
//   révélation de D ; une correction faite plus tard compte à partir du jour de jeu suivant (piège 1). Restent hors du
//   jeu : un changement de code mis en ligne entre deux lectures, et une base changée à la main. Et un chemin pour la
//   version publique (Game design, 24 décembre, la règle finale, Limites) : un joueur qui rejoint un autre cercle répond
//   à de nouveaux textes d'entrée (règle 15), qui comptent dans un calcul refait après ; pendant l'essai, un seul trio
//   sert à tous (D-065 point 2).
// - LES JOURS DES BADGES RARES (Game design, 24 décembre, pas-de-cote-avant-mise-en-ligne-game-design.md ; D-140 point 4 ;
//   la migration des jours des badges). Le Pas de Côté d'un texte n'est calculé ni écrit que si la révélation de ce texte
//   a commencé à 18h sous une version qui le calcule ; Le Sans-Faute d'une semaine, que si la révélation de son dimanche
//   l'a fait. Sinon, rien, par aucun chemin : ni la lecture de la révélation, ni le planificateur et son rattrapage, ni
//   un recalcul des titres (`badgesDuJour`). Vrai avant la mise en ligne, après un retour arrière, et quand une
//   installation échoue après ses migrations : ces 18h-là, l'ancienne version les a servis. La preuve, pour le jour J :
//   ce serveur tourne depuis 17h45 au plus tard ce jour-là (`serveurDu18h`) ; ou un serveur de cette version l'a fait,
//   et l'a noté après 18h dans `jour_des_badges` (`creerNoteDuJourDesBadges`, appelée par le planificateur), puis a
//   redémarré. Seul compte le jour de l'annonce : la semaine du premier Sans-Faute compte en entier, cartes révélées par
//   l'ancienne version comprises. Ce qui est déjà écrit se relit tel quel : la garde ne retire rien, elle empêche
//   seulement d'écrire. Un redémarrage entre 17h45 et le premier passage du planificateur après 18h fait perdre les
//   badges du jour (accepté : un badge en moins vaut mieux qu'un badge muet). Un retour en arrière fait après 18h, lui,
//   laisse la ligne du jour : la nouvelle version, revenue, écrit les badges de ce jour, qu'un joueur qui a touché
//   « Finir » sous l'ancienne voit sans les avoir vus annoncés (une limite : DECISIONS-TECHNIQUES.md, partie 5).
// - LE PAS DE CÔTÉ D'UN CERCLE, à la révélation du texte X (le texte du jour d − 1, révélé à la fin du jour d). Il se
//   calcule pour les membres actuels du cercle qui l'étaient déjà à la fermeture de X et y ont répondu : « un texte se
//   répond, se devine et se révèle entre les mêmes personnes » (CONTRAT.md, partie 3), comme l'avis du cercle. Il
//   s'annonce dans chacun des cercles du titulaire (règle 14, « dans chacun de ses cercles »), endormis compris : la
//   règle ne fait pas d'exception, et la révélation du texte a lieu même dans un cercle endormi. Il s'écrit dans
//   `titre` (sorte `pas_de_cote`, jour d, le texte X) à la première lecture qui fige, puis se relit tel quel. Rien ne
//   s'écrit quand personne ne le décroche : le calcul, refait, rend le même vide (« tel qu'il était », plus haut).
// - LA PHRASE DU DIMANCHE D (règle 18). Le portrait « à cet instant (réponse du dimanche comprise) », c'est l'entrée et
//   les textes des jours jusqu'à D, à 18h10 au plus tard : une réponse au texte du lundi, ouvert à 18h, n'y entre pas,
//   pour que la révélation reste la même jusqu'au lundi 18h. La semaine : les textes des jours D − 6 à D, ceux du
//   Fidèle (regles.md, « La semaine »). Forme 1 (D-122, point 2) : une tension nette pas encore annoncée, une par
//   dimanche ; les autres attendent les dimanches suivants, avant le résumé « Cette semaine, … ». Seule la première
//   lecture du dimanche annonce une tension : dès qu'elle a montré sa phrase, la tension est annoncée. Elle cesse de
//   l'être dès qu'une lecture gardée la trouve non nette (un texte sorti des portraits, J10) ; redevenue nette, elle est
//   annoncée de nouveau (D-122, lecture retenue par délégation le 24 décembre). Un dimanche sans révélation ne garde rien
//   et ne fait rien avancer (D-122, point 1) : la route n'écrit la ligne que pour une révélation qui a une autre étape
//   (routes/revelation.ts).
//   La lecture gardée : la ligne de `portrait_dimanche`, une par joueur. `nettes` y porte les tensions annoncées, et
//   `nettes_avant` (la migration de la lecture d'avant) celles qui l'étaient déjà avant le dimanche de la ligne : la
//   référence de sa phrase. Rien que des tensions nettes à la lecture qui les écrit, sans leur sens. Les noms des
//   colonnes datent d'avant D-122 ; dans l'export (emporter.ts), `phrase_de_la_semaine` : `tensions_deja_annoncees` et
//   `tensions_annoncees_avant_ce_dimanche` (Juridique, 24 décembre). La première lecture qui montre la révélation de D,
//   dès 18h, même avant 18h11, phrase ou non, fait de la ligne celle du dimanche D : `nettes_avant`, les tensions
//   annoncées d'avant, encore nettes ; `nettes`, les mêmes et celle que la phrase annonce. La tension du jour se lit donc
//   dans la ligne, sans donnée de plus : celle de `nettes` qui n'est pas dans `nettes_avant` ; aucune si la première
//   phrase n'en annonçait pas. Relue jusqu'au lundi 18h, la phrase redit cette tension si elle est encore nette, si son
//   centre n'est pas exactement 1/2, et si la réponse en retard du joueur, ce dimanche, ne l'a pas fait changer de côté ;
//   sinon, ou si la première lecture n'en annonçait aucune, elle prend la forme 2, 3 ou 4, sans annoncer de tension
//   (Game design, 24 décembre, la règle finale, retenue par délégation ; mot pour mot dans phrases.ts, point 1).
//   La garde du retard. La base garde, pour chaque réponse, si elle a été donnée en retard (`reponse.en_retard`, sans
//   heure), mais pas l'heure de la première lecture : la relecture compare donc son portrait au même portrait sans la
//   réponse en retard de ce dimanche, calculé en mémoire ; si les deux centres sont de part et d'autre de 1/2, elle se
//   tait. On ne regarde pas le côté si, sans cette réponse, la tension n'était pas nette ou avait son centre exactement à
//   1/2 : aucune première lecture n'a pu l'annoncer sans elle, elle la comptait donc déjà (Back-end, 24 décembre). Prix
//   accepté : lue après sa réponse en retard, une tension qui aurait été nette sans elle, mais de l'autre côté, n'est pas
//   redite, sans nécessité ; jamais une phrase ne contredit la précédente. Une tension que la phrase ne redit plus, mais
//   encore nette, reste annoncée : le dimanche suivant ne la redit pas. Une tension devenue nette après la première
//   lecture (une réponse en retard du joueur, jusqu'à 18h10) attend le dimanche suivant ; le résumé de la semaine, lui,
//   peut changer (revue du lot 3, sixième tour, constat 2). Une relecture n'ajoute donc jamais de tension : elle retire
//   seulement des deux listes celles qui ne sont plus nettes. Au premier dimanche, aucune tension n'est annoncée :
//   l'entrée seule (trois réponses, W ≤ 3) ne rend aucun curseur net. Jamais un dimanche d'avant recalculé. La ligne est
//   mise à jour à chaque révélation du dimanche qu'il ouvre ; une tension qui n'est plus nette en sort à cette
//   réécriture. Sans nouvelle révélation ouverte, elle reste jusqu'à l'effacement du compte. Limite (Game design) : qui
//   referme la révélation avant la phrase et ne la rouvre pas a sa lecture gardée : sa tension est annoncée sans qu'il
//   ait lu la phrase.
// - LE CURSEUR DE LA PHRASE : celui du portrait du dimanche, sur la tension de la phrase. Le portrait encore flou
//   (règle 18, forme 3) ne parle d'aucune tension : pas de curseur (`curseur: null`, changement du contrat proposé).

import type pg from 'pg';
import type { CurseurAffiche } from '../contrat.ts';
import {
  ORDRE_TENSIONS, classer, pasDeCote, phraseDimanche, portrait, type CodeTension, type Niveau, type Portrait, type RangRaison,
  type ReponseDatee, type ReponseMoteur, type TexteMoteur,
} from '../regles/index.ts';
import { dechiffrerReponse } from './crypto.ts';
import { enTransaction } from '../base/connexion.ts';
import { ajouterJours, fermetureDuJour, instantParis, jourDeDateISO, jourDeJeu } from './horloge.ts';
import { curseurAffiche } from './routes/entree.ts';
import { lireTextes, texteMoteur, type TexteGarde } from './textes.ts';

// --- Les réponses datées -------------------------------------------------------------------------------------------

/** Une réponse lue : son texte, son jour (null pour l'entrée), la réponse déchiffrée. */
type ReponseLue = {
  readonly joueur: string;
  readonly texte: TexteGarde;
  /** Le jour du texte (« AAAA-MM-JJ ») ; null pour un texte d'entrée. */
  readonly jour: string | null;
  readonly reponse: ReponseMoteur;
  /** Donnée en retard (règle 6, `reponse.en_retard`). Lu pour les seules réponses du joueur, à la phrase du dimanche ;
   *  faux sinon. */
  readonly enRetard: boolean;
};

const reponseMoteur = (r: { position: number; raison: number }): ReponseMoteur => ({
  niveau: r.position as Niveau, raison: r.raison === 0 ? 'aucune' : (r.raison as RangRaison),
});

/** Les réponses des joueurs donnés, l'entrée et les textes des jours jusqu'à `jusquAu` compris, avec leurs textes et
 *  leurs versions (chaque calcul les lit ensuite par `texteAu`) ; seulement sur une tension si elle est dite. La base ne
 *  rend celles d'un proche qu'une fois leur texte fermé (P-26, migration 0002). `retard` : lire aussi si chacune a été
 *  donnée en retard (la phrase du dimanche, sur les réponses du joueur seul). Le filtre `tension` lit la tension
 *  d'aujourd'hui : celle d'un texte ouvert ne change jamais (une étiquette corrigée ne change que le sens et les pôles,
 *  C30 « champ hors de l'erratum » ; un `repondu` garde l'étiquette, C30 « étiquette changée par un repondu »). */
async function lireReponsesDatees(c: pg.ClientBase, cle: Buffer, joueurs: readonly string[],
  o: { readonly jusquAu: string; readonly tension?: CodeTension; readonly retard?: boolean }): Promise<ReponseLue[]> {
  if (joueurs.length === 0) return [];
  const lignes = (await c.query<{ joueur: string; texte: string; chiffre: Buffer; jour: string | null; retard: boolean }>(
    `SELECT r.joueur_id AS joueur, r.texte_id AS texte, r.chiffre, CASE WHEN r.moment = 'jour' THEN k.jour::text END AS jour,
            ($4::boolean AND r.en_retard) AS retard
       FROM reponse r JOIN texte t ON t.id = r.texte_id LEFT JOIN calendrier k ON k.texte_id = r.texte_id
      WHERE r.joueur_id = ANY ($1::uuid[]) AND (r.moment = 'entree' OR k.jour <= $2::date)
        AND ($3::text IS NULL OR t.tension = $3::text)`,
    [joueurs, o.jusquAu, o.tension ?? null, o.retard === true])).rows;
  const textes = await lireTextes(c, [...new Set(lignes.map((l) => l.texte))]);
  return lignes.map((l) => {
    const t = textes.get(l.texte);
    const x = dechiffrerReponse(cle, l.joueur, l.texte, l.chiffre);
    if (t === undefined || x === null) throw new Error('badges : une réponse ne s’ouvre pas');
    return { joueur: l.joueur, texte: t, jour: l.jour, reponse: reponseMoteur(x), enRetard: l.retard };
  });
}

/** Le texte pour le moteur, tel qu'il était au soir du jour de jeu `au` (en tête : « tel qu'il était ») : la version
 *  de ce jour, celle qui a été remplacée le plus tôt après lui (`texte_version`), sinon celle d'aujourd'hui ; sorti des
 *  portraits seulement si ce retrait date du jour `au` ou d'avant. Tout calcul daté lit ses textes par elle. */
export function texteAu(t: TexteGarde, au: string): TexteMoteur {
  const v = t.versions.find((x) => x.remplaceeLe > au);
  const { retireDesPortraits: _r, ...texte } = texteMoteur(v === undefined ? t : { ...t, ...v.texte });
  return t.retireDesPortraitsLe !== null && t.retireDesPortraitsLe <= au ? { ...texte, retireDesPortraits: true } : texte;
}

/** La réponse pour le moteur, telle qu'elle était au soir du jour `au`. Son instant : 0 pour l'entrée, le jour de son
 *  texte sinon (en tête : « le moment d'une réponse »). */
function dateeAu(r: ReponseLue, au: string): ReponseDatee {
  const jour = r.jour === null ? 0 : jourDeDateISO(r.jour);
  return { texte: texteAu(r.texte, au), reponse: r.reponse, entree: r.jour === null, jour, instant: jour };
}

/** Le portrait au soir du jour `au` : l'entrée et les textes des jours jusqu'à `au`, tels qu'ils étaient ce soir-là. */
const portraitAu = (reponses: readonly ReponseLue[], au: string): Portrait =>
  portrait(reponses.filter((r) => r.jour === null || r.jour <= au).map((r) => dateeAu(r, au)));

/** Des tensions en huit bits, dans l'ordre des tensions (`portrait_dimanche.nettes` et `nettes_avant` ; la même lecture
 *  que « Emporter mes données », emporter.ts). */
const enBits = (tensions: readonly CodeTension[]): number => tensions.reduce((b, t) => b | (1 << ORDRE_TENSIONS.indexOf(t)), 0);
const depuisBits = (b: number): CodeTension[] => ORDRE_TENSIONS.filter((_t, i) => ((b >> i) & 1) === 1);

// --- Le Pas de Côté ------------------------------------------------------------------------------------------------

/** Le verrou du cercle (`pg_advisory_xact_lock`, sa clé exacte : celle du déclencheur d'entrée, de « Quitter » et du
 *  figeage des tempéraments, temperaments.ts, garantie 5). Pris avant toute ligne qui désigne un membre du cercle : un
 *  départ qui le tient attend la fin de l'écriture, ou l'écriture attend le départ, puis relit. Il se reprend sans
 *  attendre dans la même transaction. Sa place dans l'ordre complet (routes/revelation.ts, « L'ORDRE DES VERROUS ») :
 *  1. joueurs, classe 1811 ; 2. cercles, en ordre croissant, sur la clé canonique
 *  `hashtextextended('cercle:' || $1::uuid::text, 0)` ; 3. la clé `'joueur:'` du déclencheur d'entrée ; 4. les lignes. */
export async function verrouillerLeCercle(c: pg.ClientBase, cercle: string): Promise<void> {
  await c.query("SELECT pg_advisory_xact_lock(hashtextextended('cercle:' || $1::uuid::text, 0))", [cercle]);
}

/** Un membre, tel que la révélation le lit. */
export type MembreDuBadge = { readonly membre: string; readonly joueur: string; readonly arrive: Date };

/** La garde des badges rares (en tête) : l'instant où ce serveur a démarré, à son horloge, celui où il commence d'écouter
 *  (`demarrerLaGarde`) ; `fermee`, vraie dès l'ordre d'arrêt (`fermerLaGarde`). null : aucune garde (les tests, sauf
 *  ceux des jours des badges, et le serveur local, principal.ts). */
export type GardeDesBadges = { demarrage: Date; fermee?: boolean } | null;

/** L'écoute du port (principal.ts, en tête du rappel de `listen`) : l'heure de démarrage de la garde devient celle-ci
 *  (revue de la table des jours des badges, remarque d). Prise plus tôt, après les migrations, elle avançait de la durée
 *  du démarrage (l'import des textes, la carte, les pages), dans le sens le moins sûr. Elle ne recule jamais, et une garde
 *  fermée le reste. Avant l'écoute, rien ne la lit : ni une demande (le port n'écoute pas), ni le planificateur (il
 *  démarre dans ce même rappel). */
export function demarrerLaGarde(garde: GardeDesBadges, maintenant: Date): void {
  if (garde === null || garde.fermee === true) return;
  if (maintenant.getTime() > garde.demarrage.getTime()) garde.demarrage = maintenant;
}

/** L'ordre d'arrêt (SIGTERM, principal.ts, avant tout le reste) : la garde se ferme. Le serveur qui s'en va ne sert plus
 *  aucun 18h à coup sûr, une autre version reçoit déjà les joueurs (revue de la table des jours des badges, constat 2) :
 *  il n'écrit plus la ligne du jour, et ses badges ne viennent plus que de cette ligne, écrite avant. */
export function fermerLaGarde(garde: GardeDesBadges): void {
  if (garde !== null) garde.fermee = true;
}

/** 17h45 : un serveur qui tourne depuis cette heure-là au plus tard sert la révélation de 18h ; démarré après, l'ancienne
 *  version a pu la servir (une installation fait tourner deux conteneurs un moment). */
const DEMARRE_AVANT = { heure: 17, minute: 45 } as const;

/** Ce serveur sert-il, à coup sûr, la révélation de 18h du jour `jour` ? Il a démarré avant 17h45 ce jour-là, ou un jour
 *  d'avant. Après 18h, c'est un fait : il tourne encore, il tournait donc à 18h. Avant, c'est ce qu'il fera. Sa garde
 *  fermée (l'ordre d'arrêt reçu), jamais : il ne fera plus rien. */
export function serveurDu18h(jour: string, garde: NonNullable<GardeDesBadges>): boolean {
  return garde.fermee !== true
    && garde.demarrage.getTime() < instantParis(jour, DEMARRE_AVANT.heure, DEMARRE_AVANT.minute).getTime();
}

/** Les badges rares du jour `jour` (le jour d'une révélation, ou le dimanche d'une semaine) peuvent-ils se calculer
 *  (en tête) ? Sans garde, toujours. Sinon, si ce serveur sert la révélation de 18h de ce jour (`serveurDu18h`), ou si
 *  ce jour a sa ligne dans `jour_des_badges`. Une lecture au nom du jeu ou du ménage, jamais d'un autre module : elle
 *  échouerait en mode « roles » (permission refusée), et rendrait faux sans erreur en mode « repli », la règle de
 *  lecture n'y montrant aucune ligne (revue de la table des jours des badges, remarque c). */
export async function badgesDuJour(c: pg.ClientBase, jour: string, garde: GardeDesBadges): Promise<boolean> {
  if (garde === null || serveurDu18h(jour, garde)) return true;
  return ((await c.query('SELECT 1 FROM jour_des_badges WHERE jour = $1', [jour])).rowCount ?? 0) > 0;
}

/** Pour le planificateur, à chaque tour : après 18h, la ligne du jour dont la révélation vient de commencer, si ce
 *  serveur la sert (`serveurDu18h`), sous le module du ménage, une fois par jour. Rend vrai si elle vient d'être
 *  écrite (ou l'était déjà). Rien d'un joueur. */
export function creerNoteDuJourDesBadges(d: { pool: pg.Pool; garde: NonNullable<GardeDesBadges> }): (maintenant: Date) => Promise<boolean> {
  let note: string | null = null;
  return async (maintenant) => {
    const jour = ajouterJours(jourDeJeu(maintenant), -1);
    if (note === jour || !serveurDu18h(jour, d.garde)) return false;
    await enTransaction(d.pool, { instant: maintenant }, (c) =>
      c.query('INSERT INTO jour_des_badges (jour) VALUES ($1) ON CONFLICT (jour) DO NOTHING', [jour]));
    note = jour;
    return true;
  };
}

/**
 * Les Pas de Côté d'un cercle à la révélation du texte X (règle 14 ; en tête) : les membres qui le décrochent, dans
 * l'ordre des membres donnés. Figés : ceux déjà écrits pour ce texte ; sinon calculés, et écrits si `figer`. Deux
 * lectures en même temps n'écrivent qu'une fois : la seconde attend la première (le verrou du cercle, `verrouillerLeCercle`,
 * le même que celui d'une entrée, d'un départ et du figeage des tempéraments), puis relit ce qu'elle a écrit. Un membre
 * parti pendant l'attente n'est pas écrit. Sans `figer`, `besoin` est appelé quand il y aurait à écrire : la révélation
 * prend alors ses verrous dans l'ordre, puis refait le calcul (routes/revelation.ts, « L'ordre des verrous »).
 *
 * `reponsesAuTexte` : les réponses à X, par joueur, déjà lues par la révélation (celles des membres absents manquent).
 */
export async function pasDeCoteDuCercle(c: pg.ClientBase, cle: Buffer, o: {
  readonly cercle: string;
  readonly membres: readonly MembreDuBadge[];
  readonly texte: TexteGarde;
  /** Le jour de X (« AAAA-MM-JJ »). */
  readonly jourTexte: string;
  /** Le jour de la révélation : X se révèle à sa fin (18h). */
  readonly jourRevele: string;
  readonly reponsesAuTexte: ReadonlyMap<string, ReponseMoteur>;
  readonly figer: boolean;
  readonly besoin?: () => void;
  /** La garde des badges rares (en tête, `badgesDuJour`) : un jour sans elle, rien ne se calcule ni ne s'écrit. */
  readonly garde: GardeDesBadges;
}): Promise<string[]> {
  const lireFiges = async (): Promise<Set<string>> => new Set((await c.query<{ membre: string }>(
    `SELECT membre_id AS membre FROM titre
      WHERE cercle_id = $1 AND sorte = 'pas_de_cote' AND jour = $2 AND texte_id = $3 AND membre_id IS NOT NULL`,
    [o.cercle, o.jourRevele, o.texte.id])).rows.map((l) => l.membre));
  const dansLOrdre = (s: ReadonlySet<string>): string[] => o.membres.filter((m) => s.has(m.membre)).map((m) => m.membre);
  const figes = await lireFiges();
  if (figes.size > 0) return dansLOrdre(figes);
  // Une révélation que cette version n'a pas servie dès 18h : rien à calculer, rien à écrire (en tête).
  if (!(await badgesDuJour(c, o.jourRevele, o.garde))) return [];

  const calcules = await calculerLesPasDeCote(c, cle, o);
  if (calcules.length === 0) return calcules;
  if (!o.figer) {
    o.besoin?.();
    return calcules;
  }
  await verrouillerLeCercle(c, o.cercle);
  const relus = await lireFiges();
  if (relus.size > 0) return dansLOrdre(relus);
  const restes = new Set((await c.query<{ id: string }>('SELECT id FROM membre WHERE id = ANY ($1::uuid[])', [calcules])).rows.map((l) => l.id));
  for (const membre of calcules.filter((m) => restes.has(m))) {
    await c.query(
      `INSERT INTO titre (id, cercle_id, sorte, jour, membre_id, texte_id) VALUES (gen_random_uuid(), $1, 'pas_de_cote', $2, $3, $4)`,
      [o.cercle, o.jourRevele, membre, o.texte.id]);
  }
  return calcules.filter((m) => restes.has(m));
}

async function calculerLesPasDeCote(c: pg.ClientBase, cle: Buffer, o: Parameters<typeof pasDeCoteDuCercle>[2]): Promise<string[]> {
  const fermeture = fermetureDuJour(o.jourTexte).getTime();
  const X = texteAu(o.texte, o.jourRevele);
  if (X.retireDesPortraits === true) return [];
  // Seule une réponse qui fait nettement passer une valeur avant l'autre peut en être un (w = 1) : les autres membres ne
  // sont pas lus plus loin.
  const candidats = o.membres.filter((m) => {
    const r = o.reponsesAuTexte.get(m.joueur);
    return m.arrive.getTime() < fermeture && r !== undefined && classer(X, r).classe === 'arbitrage';
  });
  if (candidats.length === 0) return [];
  const reponses = await lireReponsesDatees(c, cle, candidats.map((m) => m.joueur), { jusquAu: o.jourTexte, tension: o.texte.tension });
  return candidats.filter((m) => {
    const siennes = reponses.filter((r) => r.joueur === m.joueur).map((r) => dateeAu(r, o.jourRevele));
    const surX = siennes.find((r) => r.texte.id === o.texte.id && !r.entree);
    return surX !== undefined && pasDeCote(siennes, surX);
  }).map((m) => m.membre);
}

// --- La phrase de la semaine ------------------------------------------------------------------------------------

/** Une écriture de la lecture gardée : la requête et ses valeurs. */
export type Garde = { readonly texte: string; readonly valeurs: readonly unknown[] };

export type PhraseDuDimanche = {
  /** null : pas de phrase ce dimanche (règle 18, forme 4) ; l'étape n'existe pas. */
  readonly phrase: string | null;
  /** Le curseur du portrait du dimanche sur la tension de la phrase ; null si elle n'en a pas (portrait encore flou). */
  readonly curseur: CurseurAffiche | null;
  /** Ce que cette lecture écrit pour garder la lecture du dimanche (en tête), si elle la montre ; null : rien ne change. */
  readonly garde: Garde | null;
};

/**
 * La phrase du dimanche `dimanche` pour ce joueur (règle 18 ; en tête), et l'écriture qui garde sa lecture : la ligne
 * de `portrait_dimanche` passe à ce dimanche, avec les tensions annoncées d'avant lui, la référence de la phrase ; déjà
 * à ce dimanche, la relecture redit la tension du jour si elle est encore nette, et retire de la ligne les tensions qui
 * ne le sont plus. La route l'écrit, ou non (routes/revelation.ts).
 */
export async function phraseDuDimanche(c: pg.ClientBase, cle: Buffer, joueur: string, dimanche: string): Promise<PhraseDuDimanche> {
  // La ligne d'abord, les réponses ensuite : une tension que la ligne porte a été annoncée sur une vue plus ancienne que
  // le portrait de cette lecture. Ainsi, une tension que cette lecture retire (plus bas) n'est plus nette sur une vue plus
  // récente que celle qui l'a annoncée ; une tension que la première lecture vient d'annoncer n'est jamais retirée sur
  // un portrait d'avant la réponse qui l'a rendue nette (revue du lot 3, sixième tour, constat 3).
  const ligne = (await c.query<{ jour: string; nettes: number; avant: number | null }>(
    'SELECT jour::text AS jour, nettes, nettes_avant AS avant FROM portrait_dimanche WHERE joueur_id = $1', [joueur])).rows[0];
  const reponses = await lireReponsesDatees(c, cle, [joueur], { jusquAu: dimanche, retard: true });
  const p = portraitAu(reponses, dimanche);
  // Les tensions déjà annoncées avant ce dimanche (en tête) : celles de la ligne, si elle porte un dimanche d'avant ; ce
  // dimanche déjà gardé (relu jusqu'au lundi 18h), celles d'avant lui ; sinon aucune (le premier dimanche). Une ligne d'un
  // dimanche plus récent (l'horloge ne recule pas en ligne) ne dit rien de ce qui précédait celui-ci : aucune. Relu, le
  // dimanche a sa tension du jour : celle de `nettes` qui n'est pas dans `nettes_avant` (en tête). Une ligne écrite sans
  // `nettes_avant` (avant la migration de la lecture d'avant) n'en a pas : toutes ses tensions comptent comme d'avant,
  // et rien n'est annoncé. Si la ligne en séparait plusieurs (aucun code ne l'écrit), aucune ne l'est non plus.
  const relue = ligne?.jour === dimanche;
  const dAvant = relue ? (ligne.avant ?? ligne.nettes) : 0;
  const annonceesAvant = ligne === undefined || ligne.jour > dimanche ? []
    : ligne.jour < dimanche ? depuisBits(ligne.nettes) : depuisBits(dAvant);
  const duJour = relue ? depuisBits(ligne.nettes & ~dAvant) : [];
  // La garde du retard (en tête) : à la relecture d'une tension du jour, le second portrait, sans la réponse en retard
  // de ce dimanche (son texte est celui du jour D : une seule, règle 6), calculé en mémoire sur les réponses déjà lues.
  const tensionDuJour = duJour.length === 1 ? duJour[0] as CodeTension : null;
  const retard = tensionDuJour === null ? undefined : reponses.find((x) => x.enRetard && x.jour === dimanche);
  const debut = ajouterJours(dimanche, -6);
  const r = phraseDimanche({
    portrait: p,
    annonceesAuparavant: annonceesAvant,
    reponsesSemaine: reponses.filter((x) => x.jour !== null && x.jour >= debut && x.jour <= dimanche).map((x) => dateeAu(x, dimanche)),
    ...(relue ? { relue: { tension: tensionDuJour,
      ...(retard === undefined ? {} : { sansRetard: portraitAu(reponses.filter((x) => x !== retard), dimanche) }) } } : {}),
  });
  // Quatre écritures, chacune sans effet si une lecture en même temps l'a déjà faite. Les deux premières font la ligne
  // du dimanche, à sa première lecture. Les deux autres, celles d'une relecture, n'ajoutent jamais de tension (en tête) :
  // elles retirent seulement, dans la requête, celles que cette lecture a lues dans la ligne et trouvées non nettes. La
  // ligne d'abord, les réponses ensuite (plus haut) : une tension retirée n'est plus nette sur une vue plus récente que
  // celle qui l'a annoncée. Ainsi deux relectures en même temps ne s'écrasent pas : aucune ne remet une tension que
  // l'autre vient de retirer, aucune ne retire une tension que la première lecture vient d'annoncer (revue du lot 3,
  // sixième tour, constat 3). La relecture ordinaire ne nomme pas `nettes_avant`, et n'a pas besoin de son droit (second
  // tour, constat 2). Sauf un cas rare : une tension de `nettes_avant` qui n'est plus nette à la relecture. La relecture
  // la retire alors aussi de `nettes_avant`, pour que celles d'avant restent parmi les annoncées (Juridique, 24 décembre,
  // noms-export-d122-juridique-suite.md, partie 4). Seule cette écriture-là nomme `nettes_avant` : sans son droit, elle
  // échoue en bloc, la ligne reste telle quelle jusqu'à la lecture gardée suivante, et la route le journalise (constat
  // 4). Limite (troisième tour, E) : deux premières lectures au même instant, de part et d'autre d'une réponse en retard
  // du joueur ; celle qui l'a vue ne trouve plus de ligne d'avant et n'écrit rien. Si sa phrase annonçait une autre
  // tension que la ligne, celle-ci est redite le dimanche suivant ; les relectures, elles, redisent celle de la ligne.
  // Limite (revue du lot 3, septième tour, constat 2) : un retrait décidé sur une vue périmée. Une tension annoncée cesse
  // d'être nette ; une relecture A le voit et prépare son retrait ; la tension redevient nette ; une relecture B la redit,
  // et n'écrit rien ; l'écriture de A arrive et la retire. La ligne ne la porte plus, alors que le joueur vient de la
  // relire : elle lui est annoncée de nouveau le dimanche suivant, une redite. Le fermer demanderait un verrou sur la
  // ligne dès sa lecture. Il faut une perte et un retour de netteté du portrait du dimanche entre deux demandes du même
  // joueur. Depuis les versions datées des textes et le retrait daté par jour de jeu, plus rien dans le jeu ne
  // fait perdre sa netteté à une tension de ce portrait après sa première lecture : une réponse en retard ne fait
  // qu'ajouter du poids (W ne baisse pas), et une correction de jour de jeu D ou d'avant est faite avant le dimanche
  // 18h. Restent un changement de code mis en ligne entre deux lectures, et une base changée à la main. Il en va de
  // même du « cas rare » plus haut, et d'une tension qui cesse d'être nette puis le redevient le même soir (revue du
  // septième tour, remarque 1).
  const avant = enBits(r.nettes.filter((t) => annonceesAvant.includes(t)));
  const nonNettes = (bits: number | null) => enBits(bits === null ? [] : depuisBits(bits).filter((t) => !r.nettes.includes(t)));
  const garde: Garde | null = ligne === undefined
    ? { texte: `INSERT INTO portrait_dimanche (joueur_id, jour, nettes, nettes_avant) VALUES ($1, $2, $3, $4)
                ON CONFLICT (joueur_id) DO NOTHING`, valeurs: [joueur, dimanche, enBits(r.annoncees), avant] }
    : ligne.jour < dimanche
      ? { texte: 'UPDATE portrait_dimanche SET jour = $2, nettes = $3, nettes_avant = $4 WHERE joueur_id = $1 AND jour < $2',
          valeurs: [joueur, dimanche, enBits(r.annoncees), avant] }
      : ligne.jour !== dimanche ? null
        : nonNettes(ligne.avant) !== 0
          ? { texte: `UPDATE portrait_dimanche SET nettes = nettes & ~$3::smallint, nettes_avant = nettes_avant & ~$4::smallint
                       WHERE joueur_id = $1 AND jour = $2`, valeurs: [joueur, dimanche, nonNettes(ligne.nettes), nonNettes(ligne.avant)] }
          : nonNettes(ligne.nettes) !== 0
            ? { texte: 'UPDATE portrait_dimanche SET nettes = nettes & ~$3::smallint WHERE joueur_id = $1 AND jour = $2',
                valeurs: [joueur, dimanche, nonNettes(ligne.nettes)] }
            : null;
  return { phrase: r.phrase, curseur: r.tension === null ? null : curseurAffiche(r.tension, p[r.tension]), garde };
}
