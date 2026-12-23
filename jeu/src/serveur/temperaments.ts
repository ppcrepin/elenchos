// Les tempéraments du dimanche (règle 13, R9 ; CONTRAT.md 1.4, partie 3 et partie 8, lecture 1) : le calcul, écrit
// dans la table `temperament`, puis sa lecture par cercle et par personne. Lot 1 du jeu entier
// (docs/etape-6/plan-jeu-entier-avant-sortie.md, partie A) : seul auteur de ce fichier. Le moteur
// (src/regles/temperaments.ts) fait les comptes et juge les seuils et la marge ; ce module choisit ce qu'il lui donne,
// d'après la base, puis écrit ce qu'il rend. Il ne réécrit aucune règle.
//
// ---------------------------------------------------------------------------------------------------------------
// LES SIGNATURES, ET CE QU'ELLES GARANTISSENT
//
//   figerLesTemperaments(c: pg.ClientBase, cercle: string, dimanche: string, cle: Buffer): Promise<void>
//
//   - `c` : une transaction ouverte par l'aide des transactions (transaction.ts), sous le module du jeu, au nom d'un
//     membre actuel de ce cercle, à une heure déclarée au plus tôt le dimanche à 18h. C'est le cas du figeage des titres
//     (routes/revelation.ts, `titresDuCercle`) dans ses deux chemins : la première lecture de la révélation, et le
//     planificateur (`figerLesTitresEnAttente`), qui fige chaque cercle au nom d'un de ses membres. Elle écrit : elle ne
//     tourne pas dans une transaction en lecture seule (une lecture doit le dire, `figerUnCalcul`).
//   - `cercle` : l'identifiant du cercle. `dimanche` : le jour de jeu du dimanche, « AAAA-MM-JJ ».
//   - `cle` : la clé des réponses (`config.cleReponses`). Le plan écrivait `figerLesTemperaments(c, cercle, dimanche)` ;
//     les positions sont chiffrées par le programme (P-02), et rien ne se compte sans les ouvrir : la clé est donc un
//     quatrième paramètre. Ni `titresDuCercle` ni le planificateur (`figerLesTitresEnAttente`) ne l'ont encore : le
//     lot 3 la leur passe.
//   Garanties :
//   1. Elle lève une erreur, sans rien écrire, si le jour n'est pas un dimanche, si l'heure déclarée est avant le dimanche
//      18h (la réponse au texte du samedi n'est révélée qu'alors : P-27 a), si l'heure déclarée est au dimanche suivant
//      18h ou après (la table ne garde que l'état courant : figer un dimanche passé défairait le plus récent), ou si le
//      joueur déclaré n'est pas membre du cercle (le calcul lirait alors une base vide, et effacerait à tort). Le
//      figeage d'un dimanche se fait donc entre ce dimanche 18h et le dimanche suivant 18h, ce dernier instant exclu.
//   2. Elle calcule, pour chaque membre du cercle au dimanche 18h, ses tempéraments par le moteur (`temperaments`) :
//      L'Original et Le Pont dans ce cercle, Le Mesuré et Le Tranché pour la personne.
//   3. Elle écrit ce que le moteur rend : un tempérament obtenu entre dans la table, `depuis` = ce dimanche ; un
//      tempérament gardé ne change pas (son `depuis` reste) ; un tempérament perdu sort de la table. Rien d'autre n'est
//      écrit, ni journal, ni total (les comptes de mi-bêta restent éteints, src/base/totaux.ts).
//   4. Rejouée pour le même cercle et le même dimanche, elle ne change plus rien. Le Mesuré et Le Tranché, écrits pour
//      la personne, sortent identiques du calcul de chacun de ses cercles : il ne lit, pour eux, que des réponses que
//      chacun de ces cercles voit de la même façon (lecture E). Le premier cercle figé les écrit, les suivants les
//      retrouvent tels quels.
//   5. Avant toute lecture, elle prend le verrou du cercle, le même que celui d'une entrée (déclencheur
//      `membre_avant_entree`) et de « Quitter » : `pg_advisory_xact_lock(hashtextextended('cercle:' || id, 0))`, l'id
//      sous sa forme canonique. Un départ ou une entrée dans ce cercle attend la fin du figeage, ou le figeage attend la
//      leur, puis relit les membres. Un départ en même temps ne fait donc ni échouer le figeage, ni rester une ligne du
//      partant. Elle ne prend aucun verrou de joueur : l'ordre « le cercle, puis le joueur » tient pour qui en prend un
//      après elle. Un appelant qui, dans la même transaction, écrit avant elle une ligne qui pointe vers un membre de ce
//      cercle (un titre) doit prendre ce verrou avant cette écriture : sinon un départ, qui tient le verrou et attend
//      cette ligne, et ce figeage, qui attend le verrou, s'interbloquent.
//
//   temperamentsDuCercle(c: pg.ClientBase, cercle: string, membres: readonly { membre: string; joueur: string }[]):
//     Promise<ReadonlyMap<string, readonly Temperament[]>>
//
//   Sous un visage (règle 13, « Affichage » ; R9 ; 4.2 et 4.3) : le seul lecteur de la table pour un cercle (revue du
//   lot 4, constat 2), appelé par Le Cercle et l'écran d'un proche (routes/cercles.ts, `sousLesVisages`). `membres` est
//   la liste que rend `membresDuCercle` (routes/cercles.ts) : vide si le joueur déclaré n'est pas membre du cercle, et
//   alors rien n'est lu. Pour chaque membre donné (la clé est son identifiant de membre, dans l'ordre de la liste), ses
//   tempéraments, en codes, dans l'ordre L'Original, Le Pont, Le Mesuré, Le Tranché. L'Original et Le Pont de ce cercle
//   seulement ; Le Mesuré et Le Tranché de la personne. Une liste vide s'il n'en a pas. Un tempérament n'est lu qu'une
//   fois passé le 18h du dimanche dont il date (`depuis`) : rien d'annoncé plus tard (P-26). Le figeage n'écrit pas
//   avant ce 18h ; c'est une seconde garde, si l'horloge reculait ou si un calcul était un jour préparé d'avance. Elle ne
//   fait que lire. La base ne lui rend rien d'un cercle qui n'est pas celui du joueur déclaré (la règle
//   `temperament_jeu` du cloisonnement).
//
//   temperamentsDeLaPersonne(c: pg.ClientBase, joueur: string): Promise<readonly TemperamentAffiche[]>
//
//   Dans Moi et Mes titres (R9 ; 4.1, 5.2) : tous les tempéraments du joueur déclaré, dans l'ordre L'Original, Le Pont,
//   Le Mesuré, Le Tranché, et L'Original et Le Pont dans l'ordre d'entrée dans ses cercles, avec le nom du cercle (vide
//   si le cercle n'a pas de nom, comme routes/moi.ts) ; `cercle: null` pour Le Mesuré et Le Tranché. La même garde sur
//   `depuis` que sous un visage : Moi et Le Cercle disent la même chose au même instant. C'est la requête de
//   `sesTemperaments` (routes/moi.ts), que le lot 6 peut remplacer par celle-ci. Elle lève une erreur si `joueur` n'est
//   pas le joueur déclaré : jamais les tempéraments d'un proche, que la base laisse pourtant lire en partie. Elle ne
//   passe pas par ses cercles : un compte sans cercle lit son Mesuré et son Tranché, gardés tels quels (aucun figeage ne
//   les touche plus), dès que la base les lui laisse lire.
//
// ---------------------------------------------------------------------------------------------------------------
// LES LECTURES (regles.md, règle 13, ne les dit pas toutes ; les prudentes sont à confirmer par Game design)
//
// A. La fenêtre : les textes du calendrier des jours dimanche − 56 à dimanche − 1 (`fenetreTemperaments` du moteur ;
//    CONTRAT.md, partie 8, lecture 1). Le texte du dimanche n'y est pas : il n'est révélé que le lundi.
// B. Les membres comptés : les membres actuels arrivés avant le dimanche 18h, « au moment des titres ». La taille du
//    cercle est leur nombre, membres en pause compris (règle 1 ; un membre qui ne répond plus compte). Un membre arrivé
//    après 18h n'y entre pas : le résultat ne dépend pas de l'heure du figeage (le planificateur fige le lundi matin si
//    personne n'a ouvert la révélation). Un membre parti avant le figeage n'y est plus, ni ses réponses (règle 4).
// C. Les réponses d'un texte dans ce cercle : celles des membres comptés qui étaient déjà membres à sa fermeture (18h, le
//    jour du texte), réponses en retard comprises. C'est le critère de l'avis du cercle (règle 10 ; D-065, point 4 ;
//    CONTRAT.md, partie 3 : « un texte se répond, se devine et se révèle entre les mêmes personnes ») et des cartes
//    (règle 8). LECTURE PRUDENTE : le moteur dit « les membres actuels du cercle qui y ont répondu » ; sans ce critère,
//    la réponse d'un nouveau venu, donnée quand ce cercle n'était pas son public, ferait gagner ou perdre L'Original ou
//    Le Pont à d'autres, et en dirait un peu dans un cercle qui ne l'a jamais vue révélée (P-27 a).
// D. Ses réponses, pour Le Mesuré et Le Tranché : toutes ses réponses aux textes du jour de la fenêtre, tous cercles
//    confondus, réponses en retard comprises ; jamais celles de l'entrée, qui ne sont pas des textes d'un jour de jeu
//    (règle 15 : elles ne comptent ni pour les points ni pour les titres). Un texte sorti des portraits (règle 20) compte
//    encore : la règle 20 ne retire que des curseurs (« tout le reste tient »).
// E. « Une première réponse vieille de 56 jours au moins » (jour de cette réponse ≤ dimanche − 56, moteur) :
//    - dans le cercle (L'Original, Le Pont), c'est son arrivée dans ce cercle (moteur) ;
//    - pour la personne (Le Mesuré, Le Tranché), c'est le jour du premier texte du jour auquel elle a répondu.
//    LECTURE PRUDENTE. Une réponse d'entrée ne porte aucune date en base, et ses autres cercles ne se lisent pas d'ici
//    (cloisonnement) : prendre son arrivée la plus ancienne donnerait un jour différent selon le cercle qui calcule, et
//    le même dimanche, un cercle écrirait Le Mesuré que le suivant effacerait. Effet : un joueur qui n'a répondu à aucun
//    texte du jour pendant ses premiers jours attend d'autant ; jamais l'inverse. Aucune fonction de cloisonnement n'est
//    donc ajoutée : ce module ne vient avec aucune migration.
// F. Ce module ne regarde ni le sommeil ni la pause : la règle 13 ne les nomme pas, et le sommeil ne retire que les
//    titres de la règle 12. Lecture proposée au lot 3 : appeler `figerLesTemperaments` à chaque figeage des titres du
//    dimanche, que le cercle ait dormi ou non (« chaque dimanche », règle 13).
//
// Ce que la base laisse lire ici, au nom d'un membre (vérifié par tests/socle/temperaments.test.ts, dans ses deux modes) :
// les membres de ce cercle (`membre_jeu_lecture`) ; toutes les réponses de ses proches aux textes déjà fermés, quel que
// soit le cercle où ils les ont données (`reponse_jeu_lecture`, par joueur) ; les tempéraments de ce cercle et ceux de
// ses proches, en lecture et en écriture (`temperament_jeu`). Rien d'un autre cercle ne s'y lit.

import type pg from 'pg';
import type { Temperament, TemperamentAffiche } from '../contrat.ts';
import { jourDeJeu as jourDuMoteur, jourSemaine } from '../regles/heure.ts';
import { comptesTemperament, fenetreTemperaments, temperaments } from '../regles/temperaments.ts';
import { ORDRE_TEMPERAMENTS, type IdMembre, type Jour, type Niveau } from '../regles/types.ts';
import { dechiffrerReponse } from './crypto.ts';
import { dateDeJour, fermetureDuJour, jourDeDateISO } from './horloge.ts';

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
const PAR_CERCLE: readonly Temperament[] = ['original', 'pont'];
const PAR_PERSONNE: readonly Temperament[] = ['mesure', 'tranche'];

type MembreCompte = { readonly membre: string; readonly joueur: string; readonly arrive: Date };

/** Règle 13 : fige les tempéraments du dimanche `dimanche` dans le cercle `cercle` (voir l'en-tête). */
export async function figerLesTemperaments(c: pg.ClientBase, cercle: string, dimanche: string, cle: Buffer): Promise<void> {
  if (!UUID.test(cercle)) throw new Error('tempéraments : cercle illisible');
  const D: Jour = jourDeDateISO(dimanche);
  if (jourSemaine(D) !== 6) throw new Error('tempéraments : ce jour n’est pas un dimanche');
  const fenetre = fenetreTemperaments(D);
  const premier = dateDeJour(fenetre.premier);
  const dernier = dateDeJour(fenetre.dernier);

  // Garantie 5 : le verrou du cercle, avant toute lecture.
  await c.query("SELECT pg_advisory_xact_lock(hashtextextended('cercle:' || $1::uuid::text, 0))", [cercle]);

  // Garantie 1 : l'heure, puis le joueur déclaré.
  const moment = (await c.query<{ revele: boolean; depasse: boolean }>(
    `SELECT instant_du_jeu() >= fin_du_jour_de_jeu($1::date) AS revele,
            instant_du_jeu() >= fin_du_jour_de_jeu($1::date + 7) AS depasse`, [dimanche])).rows[0];
  if (moment?.revele !== true) throw new Error('tempéraments : le dimanche n’est pas encore révélé');
  if (moment.depasse) throw new Error('tempéraments : le dimanche suivant est déjà révélé');
  const declare = await c.query('SELECT 1 FROM membre WHERE cercle_id = $1 AND joueur_id = joueur_courant()', [cercle]);
  if (declare.rowCount !== 1) throw new Error('tempéraments : le joueur déclaré n’est pas membre de ce cercle');

  // Lecture B : les membres au dimanche 18h.
  const membres: MembreCompte[] = (await c.query<MembreCompte>(
    `SELECT id::text AS membre, joueur_id::text AS joueur, arrive_le AS arrive FROM membre
      WHERE cercle_id = $1 AND arrive_le < $2 ORDER BY arrive_le, id`, [cercle, fermetureDuJour(dimanche)])).rows;
  if (membres.length === 0) return;
  const joueurs = membres.map((m) => m.joueur);

  // Lectures C et D : leurs réponses aux textes du jour de la fenêtre, ouvertes.
  const lignes = (await c.query<{ joueur: string; texte: string; jour: string; chiffre: Buffer }>(
    `SELECT r.joueur_id::text AS joueur, r.texte_id AS texte, k.jour::text AS jour, r.chiffre
       FROM reponse r JOIN calendrier k ON k.texte_id = r.texte_id
      WHERE r.joueur_id = ANY ($1::uuid[]) AND k.jour BETWEEN $2::date AND $3::date`, [joueurs, premier, dernier])).rows;
  const parTexte = new Map<string, { readonly jour: string; readonly positions: Map<string, Niveau> }>();
  const parJoueur = new Map<string, Niveau[]>();
  for (const l of lignes) {
    const r = dechiffrerReponse(cle, l.joueur, l.texte, l.chiffre);
    if (r === null) throw new Error('tempéraments : une réponse ne s’ouvre pas');
    let t = parTexte.get(l.texte);
    if (!t) { t = { jour: l.jour, positions: new Map() }; parTexte.set(l.texte, t); }
    t.positions.set(l.joueur, r.position);
    let s = parJoueur.get(l.joueur);
    if (!s) { s = []; parJoueur.set(l.joueur, s); }
    s.push(r.position);
  }
  // Lecture C : pour chaque texte, les positions des membres qui l'étaient à sa fermeture, par identifiant de membre.
  const textesDuCercle: ReadonlyMap<IdMembre, Niveau>[] = [];
  for (const t of parTexte.values()) {
    const fermeture = fermetureDuJour(t.jour).getTime();
    const dansLeCercle = new Map<IdMembre, Niveau>();
    for (const m of membres) {
      const p = t.positions.get(m.joueur);
      if (p !== undefined && m.arrive.getTime() < fermeture) dansLeCercle.set(m.membre, p);
    }
    textesDuCercle.push(dansLeCercle);
  }

  // Lecture E : le jour de sa première réponse à un texte du jour (déjà fermé : toutes celles d'avant la fenêtre le sont).
  const premieres = new Map<string, Jour>((await c.query<{ joueur: string; jour: string }>(
    `SELECT r.joueur_id::text AS joueur, min(k.jour)::text AS jour
       FROM reponse r JOIN calendrier k ON k.texte_id = r.texte_id
      WHERE r.joueur_id = ANY ($1::uuid[]) AND k.jour <= $2::date GROUP BY r.joueur_id`, [joueurs, dernier])).rows
    .map((l) => [l.joueur, jourDeDateISO(l.jour)]));

  // Ceux qu'ils tiennent déjà, pour la marge des 4/5.
  const tenus = (await c.query<{ sorte: Temperament; membre: string | null; joueur: string | null }>(
    `SELECT sorte, membre_id::text AS membre, joueur_id::text AS joueur FROM temperament
      WHERE membre_id = ANY ($1::uuid[]) OR joueur_id = ANY ($2::uuid[])`, [membres.map((m) => m.membre), joueurs])).rows;

  for (const m of membres) {
    const precedents = new Set<Temperament>(tenus.filter((t) => t.membre === m.membre || t.joueur === m.joueur).map((t) => t.sorte));
    const r = temperaments({
      dimanche: D,
      comptes: comptesTemperament(m.membre, textesDuCercle, parJoueur.get(m.joueur) ?? []),
      tailleCercle: membres.length,
      premiereReponseCercle: jourDuMoteur(m.arrive.getTime()),
      // Sans aucune réponse à un texte du jour, rien ne la rend ancienne.
      premiereReponse: premieres.get(m.joueur) ?? D,
      precedents,
    });
    for (const sorte of PAR_CERCLE) {
      const voulu = r.cercle.includes(sorte);
      if (voulu && !precedents.has(sorte)) {
        await c.query(
          `INSERT INTO temperament (id, sorte, cercle_id, membre_id, depuis) VALUES (gen_random_uuid(), $1, $2, $3, $4)
           ON CONFLICT (sorte, membre_id) WHERE membre_id IS NOT NULL DO NOTHING`, [sorte, cercle, m.membre, dimanche]);
      } else if (!voulu && precedents.has(sorte)) {
        await c.query('DELETE FROM temperament WHERE sorte = $1 AND membre_id = $2', [sorte, m.membre]);
      }
    }
    for (const sorte of PAR_PERSONNE) {
      const voulu = r.personne.includes(sorte);
      if (voulu && !precedents.has(sorte)) {
        await c.query(
          `INSERT INTO temperament (id, sorte, joueur_id, depuis) VALUES (gen_random_uuid(), $1, $2, $3)
           ON CONFLICT (sorte, joueur_id) WHERE joueur_id IS NOT NULL DO NOTHING`, [sorte, m.joueur, dimanche]);
      } else if (!voulu && precedents.has(sorte)) {
        await c.query('DELETE FROM temperament WHERE sorte = $1 AND joueur_id = $2', [sorte, m.joueur]);
      }
    }
  }
}

const dansLOrdre = (s: ReadonlySet<Temperament>): Temperament[] => ORDRE_TEMPERAMENTS.filter((t) => s.has(t));

/** Règle 13, sous un visage : les tempéraments de chaque membre donné, d'après `membresDuCercle` (voir l'en-tête). */
export async function temperamentsDuCercle(c: pg.ClientBase, cercle: string, membres: readonly { readonly membre: string; readonly joueur: string }[]):
  Promise<ReadonlyMap<string, readonly Temperament[]>> {
  if (!UUID.test(cercle)) throw new Error('tempéraments : cercle illisible');
  if (membres.length === 0) return new Map();
  const lignes = (await c.query<{ sorte: Temperament; membre: string | null; joueur: string | null }>(
    `SELECT t.sorte, t.membre_id::text AS membre, t.joueur_id::text AS joueur FROM temperament t
      WHERE (t.cercle_id = $1 OR t.joueur_id = ANY ($2::uuid[])) AND fin_du_jour_de_jeu(t.depuis) <= instant_du_jeu()`,
    [cercle, membres.map((m) => m.joueur)])).rows;
  return new Map(membres.map((m) => [m.membre, dansLOrdre(new Set([
    ...lignes.filter((l) => l.membre === m.membre && PAR_CERCLE.includes(l.sorte)).map((l) => l.sorte),
    ...lignes.filter((l) => l.joueur === m.joueur && PAR_PERSONNE.includes(l.sorte)).map((l) => l.sorte),
  ]))]));
}

/** Règle 13, dans Moi : tous les tempéraments du joueur déclaré, avec le nom du cercle (voir l'en-tête). */
export async function temperamentsDeLaPersonne(c: pg.ClientBase, joueur: string): Promise<readonly TemperamentAffiche[]> {
  const declare = (await c.query<{ joueur: string | null }>('SELECT joueur_courant()::text AS joueur')).rows[0]?.joueur ?? null;
  if (declare === null || declare !== joueur) throw new Error('tempéraments : seulement ceux du joueur déclaré');
  const lignes = (await c.query<{ sorte: Temperament; nom: string | null; par_cercle: boolean }>(
    `SELECT t.sorte, k.intitule AS nom, t.membre_id IS NOT NULL AS par_cercle
       FROM temperament t
       LEFT JOIN membre m ON m.id = t.membre_id
       LEFT JOIN cercle k ON k.id = t.cercle_id
      WHERE (t.joueur_id = $1 OR m.joueur_id = $1) AND fin_du_jour_de_jeu(t.depuis) <= instant_du_jeu()
      ORDER BY array_position($2::text[], t.sorte), m.arrive_le NULLS FIRST, t.id`,
    [joueur, ORDRE_TEMPERAMENTS])).rows;
  return lignes.map((l) => ({ temperament: l.sorte, cercle: l.par_cercle ? l.nom ?? '' : null }));
}
