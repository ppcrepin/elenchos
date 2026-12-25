// Restaurer une sauvegarde : les gestes qui lisent puis rejouent les deux journaux (P-32 ; pour les départs, Juridique,
// docs/etape-6/rapports/qui-duree-droits-forme-juridique.md, partie 1.4, point 3 ; lot 7). La procédure, dans l'ordre,
// est dans src/base/LISEZMOI.md, « Restaurer une sauvegarde », la référence pour un développeur :
// 0. arrêter tous les serveurs du jeu, jusqu'au pas 5, et vérifier qu'aucun ne tourne. Couper le jeu ne suffit pas :
//    l'état de la coupure est une ligne de la base, et la copie restaurée ramène la sienne (revue de code du cinquième
//    tour, constat 2). Les gestes se lancent depuis la version en service, celle qui redémarrera, vérifiée sur le poste
//    pour tous les gestes (huitième tour, constat 4) ; ni installation ni retour en arrière pendant l'opération ;
// 1. avant de restaurer, lire les deux journaux de la base perdue (`lireLesJournaux`, sous le rôle propriétaire), la
//    liste de ses cercles (`lireLesCerclesEnService`, sous le module du ménage), celle des choix de ses joueurs
//    (`lireLesChoix`, de même) et celle de ses liens servis et de ses scores du défi encore là (`lireLesLiens`, de
//    même ; neuvième tour, constat 4), et les garder hors de la base ; si une de ces lectures échoue, on s'arrête là
//    (restaurer quand même : LISEZMOI, ce qui reste possible) ; le pas 2 les suit de deux heures au plus ;
// 2. restaurer la copie, puis, avant tout rejeu, lire ses cercles habités et ses cercles déjà vides
//    (`lireLesCerclesDeLaCopie`, sous le ménage) ; puis jouer les migrations et les droits avec le code en service
//    (`npm run migrer`), serveurs toujours arrêtés : une copie plus vieille que la dernière migration ferait échouer les
//    rejeux (revue de code du sixième tour, constat 2). De préférence chez l'hébergeur, dans un conteneur d'une seule
//    commande, qui porte le code installé ; le nombre de migrations jouées se lit (septième tour, constat 2). Une copie
//    restaurée sans ses droits, en mode « roles », ne se lit pas : ce pas d'abord, puis la lecture (constat 3). Enfin,
//    toujours avant tout rejeu, le contrôle des listes : `verifierLaRestauration` une fois, qui ne doit pas refuser ;
//    s'il refuse, la branche se choisit avant de rejouer (huitième tour, constat 3) ;
// 3. rejouer les effacements (`rejouerLesEffacements`), puis les départs (`rejouerLesDeparts`), qui laissent tous deux
//    les cercles de la liste « en service », même vides ; puis l'effacement des cercles disparus, en deux temps : le
//    passage à blanc (`viserLesCerclesDisparus`), puis l'effacement des cercles qu'il a rendus, confirmés
//    (`effacerLesCerclesDisparus`) ; puis le rejeu des liens (`rejouerLesLiens`), qui ferme comme servis les liens que
//    la copie a rouverts et efface les scores du défi déjà lus depuis (neuvième tour, constat 4) ; puis la carte
//    d'accord que servait la base perdue, rangée comme au démarrage du serveur (`rangerLaCarteEnService` ; neuvième
//    tour, constat 1) ; enfin le rejeu des choix (`rejouerLesChoix`), qui supprime les appareils déconnectés ou
//    retirés depuis la copie et remet les refus posés depuis. S'il ne peut pas se faire faute de liste, la décision du
//    porteur de tout déconnecter (`toutDeconnecter`) ; faute de liste des liens, de même, sa décision d'effacer les
//    liens d'invitation jamais servis (`effacerLesLiensOuverts` ; Juridique, ajout B) ;
// 4. vérifier (`verifierLaRestauration`) ; sans la liste « en service », celle des choix ou celle des liens, les seuls
//    rejeux (`verifierLesRejeux`) ;
// 5. prévenir le porteur de ce qui reste perdu (huitième tour, constat 5) ; rouvrir le jeu : redémarrer les serveurs,
//    revoir la coupure ; noter l'opération au registre des violations, puis effacer les listes gardées. De 17h30 à
//    18h30, ni redémarrer les serveurs, ni rouvrir le jeu par le lien de coupure : de 18h00 à 18h30, l'un et l'autre
//    rattrapent le message de 18h, qui repartirait s'il était parti avant l'arrêt ; la demi-heure d'avant est une marge
//    (septième tour, constat 6).
// Chaque journal et chaque liste de cercles est étiqueté (sa sorte, sa date, son nombre, son empreinte), et les gestes
// qui les reçoivent n'acceptent qu'un journal ou une liste intacts, à leur place, lus dans l'ordre : coupés, échangés,
// recopiés de travers ou d'une opération précédente, ils sont refusés, et rien n'est effacé (revue de code du cinquième
// tour, constat 1 ; sixième tour, constat 3 et remarques). L'outil qui fait ces gestes pour le porteur, chez
// l'hébergeur, viendra avec son pas-à-pas (P-32) ; ils sont essayés sur une base inventée, avec une vraie sauvegarde et
// une vraie restauration (tests/socle/quitter.test.ts, tests/socle/restauration-choix.test.ts,
// tests/socle/restauration-liens.test.ts). Aucune ligne au journal du serveur : les journaux de la base ne
// contiennent que des identifiants tirés au hasard et des jours, et rien de cela n'en sort.

import { createHash } from 'node:crypto';
import type pg from 'pg';
import { enTransaction } from '../base/connexion.ts';
import { cerclesVidesEffaces, effacerCercleQuitte, effacerJoueurs, effacerLesCerclesVides, restesDuJoueur } from '../base/effacement.ts';
import { composerLaCarte, enregistrerLaCarte } from './accord.ts';
import { partiesParis } from './horloge.ts';
import { partir, type Depart } from './routes/quitter.ts';
import type { AvantDepart } from './routes/reglages.ts';

/** Une ligne du journal des effacements : le joueur effacé, et le jour de son effacement (« AAAA-MM-JJ »). */
export type Effacement = { readonly joueur: string; readonly le: string };

/** Les deux journaux lus au geste 1. */
export type SorteDeJournal = 'effacements' | 'departs';
type LigneDe<S extends SorteDeJournal> = S extends 'effacements' ? Effacement : Depart;

/** Un journal lu au geste 1, étiqueté comme les listes de cercles (plus bas) : sa sorte, la date de sa lecture, son
 *  nombre de lignes, son empreinte (SHA-256 de la sorte, de la date, du nombre et des lignes rangées), et ses lignes. Il
 *  se garde tel quel, en JSON
 *  (LISEZMOI, pas 1) ; les gestes qui le reçoivent recalculent tout, et refusent un journal d'une autre sorte, coupé,
 *  retouché, ou dont une ligne n'a pas sa forme : un journal coupé laisserait revenir des personnes effacées ou parties,
 *  sans que la vérification le voie (revue de code du sixième tour, remarques). */
export type JournalLu<S extends SorteDeJournal = SorteDeJournal> = {
  readonly sorte: S;
  /** L'instant de la lecture, à la milliseconde, en temps universel (« AAAA-MM-JJTHH:MM:SS.mmmZ »). */
  readonly lecture: string;
  readonly nombre: number;
  readonly empreinte: string;
  readonly lignes: readonly LigneDe<S>[];
};

/** Les deux journaux du geste 1. */
export type JournauxLus = { readonly effacements: JournalLu<'effacements'>; readonly departs: JournalLu<'departs'> };

/** Geste 1 : les deux journaux de la base actuelle, AVANT de restaurer (une copie restaurée les remplace par leur
 *  ancienne version), d'une seule lecture, étiquetés et datés. `proprietaire` : le module du propriétaire, seul à les
 *  lire. `lecture` : l'heure de la lecture ; par défaut, l'horloge de la machine de l'opération (seuls les tests la
 *  donnent). */
export async function lireLesJournaux(proprietaire: pg.Pool, lecture: Date = new Date()): Promise<JournauxLus> {
  return enTransaction(proprietaire, {}, async (c) => ({
    effacements: etiqueterLeJournal('effacements', (await c.query<Effacement>(
      'SELECT joueur_id AS joueur, efface_le::text AS le FROM effacement ORDER BY 2, 1')).rows.map((l) => ({ joueur: l.joueur, le: l.le })), lecture),
    departs: etiqueterLeJournal('departs', (await c.query<Depart>(
      'SELECT membre_id AS membre, joueur_id AS joueur, cercle_id AS cercle, parti_le::text AS le FROM depart ORDER BY 4, 2, 3, 1')).rows
      .map((l) => ({ membre: l.membre, joueur: l.joueur, cercle: l.cercle, le: l.le })), lecture),
  }), { lectureSeule: true });
}

/** La garde des gestes sur les cercles (revue de code du quatrième tour, constat 1). Sous un autre module que le
 *  ménage, la base ne montre pas tous les cercles : le propriétaire n'en voit aucun, et en mode « repli » chaque module
 *  ne voit que ce que ses règles lui montrent, sans erreur. Une liste vide ou partielle ferait effacer des cercles encore
 *  en service, avec leur histoire. Lève une erreur : rien n'est lu ni effacé. */
async function exigerLeMenage(c: pg.ClientBase, geste: string): Promise<void> {
  const m = (await c.query<{ m: string }>('SELECT module_courant() AS m')).rows[0]?.m;
  if (m !== 'menage') throw new Error(`restauration : ${geste} se fait sous le module du ménage`);
}

function refuser(raison: string): never {
  throw new Error(`restauration : ${raison} ; rien n’est effacé`);
}

/** Les sortes de listes de cercles : lues au geste 1 (`en_service`), au geste 2 (`habites`, `deja_vides`), rendue par
 *  le passage à blanc (`vises`). */
export type SorteDeListe = 'en_service' | 'habites' | 'deja_vides' | 'vises';

/** Une liste de cercles étiquetée : sa sorte, la date de sa lecture, son nombre, son empreinte (SHA-256 de la sorte, de
 *  la date, du nombre et des numéros rangés), et les numéros, rangés. Elle se garde telle quelle, en JSON (LISEZMOI,
 *  pas 1) ; les gestes qui la reçoivent recalculent tout, et refusent une liste d'une autre sorte (deux listes
 *  échangées), dont le nombre ou l'empreinte ne correspond plus (une liste coupée, ou retouchée, sa date comprise), ou
 *  dont un numéro n'a pas la forme d'un identifiant (recopié de travers : espace, guillemets, accolades, tirets ôtés,
 *  majuscules). */
export type ListeDeCercles<S extends SorteDeListe = SorteDeListe> = {
  readonly sorte: S;
  /** L'instant de la lecture (pour `vises`, du passage à blanc), comme celui d'un journal. */
  readonly lecture: string;
  readonly nombre: number;
  readonly empreinte: string;
  readonly ids: readonly string[];
};

/** Un identifiant tel que la base l'écrit : 32 chiffres hexadécimaux en minuscules, en cinq groupes. */
const IDENTIFIANT = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

/** Un instant tel que `toISOString` l'écrit : la date de lecture d'un journal ou d'une liste. */
const INSTANT = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/;

function instantLisible(x: unknown): x is string {
  return typeof x === 'string' && INSTANT.test(x) && Number.isFinite(Date.parse(x)) && new Date(x).toISOString() === x;
}

/** L'empreinte d'une liste ou d'un journal : sa sorte, la date de sa lecture, son nombre d'éléments, et ses éléments
 *  rangés. */
function empreinteDe(sorte: SorteDeListe | SorteDeJournal | 'choix' | 'liens', lecture: string, elements: readonly string[]): string {
  return createHash('sha256')
    .update(['elenchos-restauration', sorte, lecture, String(elements.length), ...[...elements].sort()].join('\n')).digest('hex');
}

function etiqueter<S extends SorteDeListe>(sorte: S, ids: readonly string[], lecture: Date): ListeDeCercles<S> {
  const ranges = [...ids].sort();
  const quand = lecture.toISOString();
  return { sorte, lecture: quand, nombre: ranges.length, empreinte: empreinteDe(sorte, quand, ranges), ids: ranges };
}

const NOMS_DES_LISTES: Record<SorteDeListe, string> = {
  en_service: 'la liste « en service »', habites: 'la liste des cercles habités de la copie',
  deja_vides: 'la liste des cercles déjà vides de la copie', vises: 'la liste confirmée',
};

/** Vérifie une liste étiquetée reçue, attendue de la sorte `sorte`. Lève une erreur au premier défaut. */
function verifierLaListe<S extends SorteDeListe>(liste: unknown, sorte: S): ListeDeCercles<S> {
  const nom = NOMS_DES_LISTES[sorte];
  if (liste === null || typeof liste !== 'object' || Array.isArray(liste)) refuser(`${nom} n’est pas une liste étiquetée`);
  const l = liste as Record<string, unknown>;
  if (Object.keys(l).sort().join(',') !== 'empreinte,ids,lecture,nombre,sorte') refuser(`${nom} n’a pas la forme d’une liste étiquetée`);
  if (l.sorte !== sorte) {
    refuser(`${nom} attendue, une liste « ${String(l.sorte)} » reçue : deux listes ont-elles été échangées ?`);
  }
  const ids = l.ids;
  if (!Array.isArray(ids) || !ids.every((k): k is string => typeof k === 'string' && IDENTIFIANT.test(k))) {
    refuser(`${nom} contient un numéro qui n’a pas la forme d’un identifiant`);
  }
  if (new Set(ids).size !== ids.length) refuser(`${nom} contient deux fois le même numéro`);
  if (!instantLisible(l.lecture)) refuser(`${nom} n’a pas une date de lecture lisible`);
  if (l.nombre !== ids.length) refuser(`${nom} annonce ${String(l.nombre)} cercles et en contient ${ids.length} : a-t-elle été coupée ?`);
  if (l.empreinte !== empreinteDe(sorte, l.lecture, ids)) refuser(`${nom} ne correspond plus à son empreinte : elle a changé depuis sa lecture`);
  return { sorte, lecture: l.lecture, nombre: ids.length, empreinte: l.empreinte as string, ids: [...ids].sort() };
}

/** Un jour du journal, tel que la base l'écrit : « AAAA-MM-JJ ». */
const JOUR = /^\d{4}-\d{2}-\d{2}$/;

/** Les champs d'une ligne de chaque journal, dans l'ordre de son empreinte ; le premier ne se répète pas (la clé). */
const CHAMPS: { readonly [S in SorteDeJournal]: readonly (keyof LigneDe<S>)[] } = {
  effacements: ['joueur', 'le'], departs: ['membre', 'joueur', 'cercle', 'le'],
};

const NOMS_DES_JOURNAUX: Record<SorteDeJournal, string> = { effacements: 'le journal des effacements', departs: 'le journal des départs' };

function ligneEnTexte<S extends SorteDeJournal>(sorte: S, l: LigneDe<S>): string {
  return (CHAMPS[sorte] as readonly string[]).map((k) => (l as Record<string, string>)[k]).join(' ');
}

function etiqueterLeJournal<S extends SorteDeJournal>(sorte: S, lignes: readonly LigneDe<S>[], lecture: Date): JournalLu<S> {
  const quand = lecture.toISOString();
  return { sorte, lecture: quand, nombre: lignes.length, empreinte: empreinteDe(sorte, quand, lignes.map((l) => ligneEnTexte(sorte, l))), lignes };
}

/** Vérifie un journal étiqueté reçu, attendu de la sorte `sorte`. Lève une erreur au premier défaut. */
function verifierLeJournal<S extends SorteDeJournal>(journal: unknown, sorte: S): JournalLu<S> {
  const nom = NOMS_DES_JOURNAUX[sorte];
  if (journal === null || typeof journal !== 'object' || Array.isArray(journal)) refuser(`${nom} n’est pas un journal étiqueté`);
  const j = journal as Record<string, unknown>;
  if (Object.keys(j).sort().join(',') !== 'empreinte,lecture,lignes,nombre,sorte') refuser(`${nom} n’a pas la forme d’un journal étiqueté`);
  if (j.sorte !== sorte) refuser(`${nom} attendu, un journal « ${String(j.sorte)} » reçu : les deux journaux ont-ils été échangés ?`);
  const champs = CHAMPS[sorte] as readonly string[];
  const lignes = j.lignes;
  const bonne = (l: unknown): boolean => l !== null && typeof l === 'object' && !Array.isArray(l)
    && Object.keys(l).sort().join(',') === [...champs].sort().join(',')
    && champs.every((k) => typeof (l as Record<string, unknown>)[k] === 'string'
      && (k === 'le' ? JOUR : IDENTIFIANT).test((l as Record<string, string>)[k] as string));
  if (!Array.isArray(lignes) || !lignes.every(bonne)) refuser(`${nom} contient une ligne qui n’a pas la forme attendue`);
  const cles = (lignes as Record<string, string>[]).map((l) => l[champs[0] as string]);
  if (new Set(cles).size !== cles.length) refuser(`${nom} contient deux fois la même ligne`);
  if (!instantLisible(j.lecture)) refuser(`${nom} n’a pas une date de lecture lisible`);
  if (j.nombre !== lignes.length) refuser(`${nom} annonce ${String(j.nombre)} lignes et en contient ${lignes.length} : a-t-il été coupé ?`);
  const textes = (lignes as LigneDe<S>[]).map((l) => ligneEnTexte(sorte, l));
  if (j.empreinte !== empreinteDe(sorte, j.lecture, textes)) refuser(`${nom} ne correspond plus à son empreinte : il a changé depuis sa lecture`);
  return { sorte, lecture: j.lecture, nombre: lignes.length, empreinte: j.empreinte as string, lignes: lignes as LigneDe<S>[] };
}

/** Geste 1, aussi : la liste des cercles de la base perdue, AVANT de restaurer, étiquetée `en_service`. Un cercle de la
 *  copie qui n'y est plus avait été effacé depuis la copie ; s'il est vide après les deux rejeux, et qu'il avait un
 *  membre dans la copie, l'effacement des cercles disparus l'efface. `menage` : le module du ménage, qui voit tous les
 *  cercles ; sous un autre, elle lève une erreur (`exigerLeMenage`). `lecture` : comme pour `lireLesJournaux`. Seulement
 *  des identifiants tirés au hasard. */
export async function lireLesCerclesEnService(menage: pg.Pool, lecture: Date = new Date()): Promise<ListeDeCercles<'en_service'>> {
  return enTransaction(menage, {}, async (c) => {
    await exigerLeMenage(c, 'la liste des cercles en service');
    return etiqueter('en_service', (await c.query<{ id: string }>('SELECT id FROM cercle ORDER BY id')).rows.map((l) => l.id), lecture);
  }, { lectureSeule: true });
}

/** Les parties de la liste des choix : les appareils encore là dans la base perdue (ses sessions, ses abonnements
 *  d'Apple, ses abonnements des navigateurs), chacun par son seul numéro de ligne ; puis les trois refus, chacun par le
 *  numéro de son joueur : le refus d'être compté (`mesures_refusees`), le message de 18h coupé (`message_coupe`), la
 *  nouvelle carte d'accord vue et pas acceptée (la marque `vu` « carte »). */
const APPAREILS = ['sessions', 'abonnements', 'abonnementsWeb'] as const;
const REFUS = ['mesuresRefusees', 'messagesCoupes', 'cartesRefusees'] as const;
const PARTIES_DES_CHOIX = [...APPAREILS, ...REFUS] as const;
type PartieDesChoix = (typeof PARTIES_DES_CHOIX)[number];
type Refus = (typeof REFUS)[number];

/** Où se lit chaque refus, sous le module du ménage (qui voit toutes les lignes). */
const LECTURE_DU_REFUS: Record<Refus, string> = {
  mesuresRefusees: 'SELECT joueur_id AS id FROM mesures_refusees ORDER BY joueur_id',
  messagesCoupes: 'SELECT joueur_id AS id FROM message_coupe ORDER BY joueur_id',
  cartesRefusees: "SELECT DISTINCT joueur_id AS id FROM vu WHERE objet = 'carte' ORDER BY joueur_id",
};

/** Le joueur `j` est un compte qui a déjà donné un accord, et cet accord n'est pas à jour : les conditions mêmes de la
 *  route qui pose la marque de la carte (routes/reglages.ts, `carte` ; routes/etat.ts, `accordAJour`). Hors d'elles, la
 *  marque ne s'ajoute pas : à un accord à jour, elle couperait le message à qui a accepté (Juridique, partie 2,
 *  condition 4). */
const CARTE_A_MARQUER = `j.etat = 'compte'
  AND EXISTS (SELECT 1 FROM consentement c WHERE c.joueur_id = j.id AND c.donne_le <= instant_du_jeu())
  AND NOT EXISTS (SELECT 1 FROM consentement c WHERE c.joueur_id = j.id AND c.donne_le <= instant_du_jeu()
    AND c.version >= coalesce((SELECT max(a.version) FROM carte_accord a WHERE a.nouvel_accord), 0))`;

/** Geste 1, aussi : les choix des joueurs dans la base perdue, que la copie n'a pas forcément (Juridique,
 *  docs/etape-6/rapports/restauration-choix-miroir-juridique.md, partie 2 ; revue de code du huitième tour, point 5).
 *  Les appareils encore là : un appareil déconnecté depuis la copie (« Me déconnecter » ; sa session part, son
 *  abonnement avec elle), ou retiré (Apple ou le navigateur refusent son adresse ; l'abonnement part), n'y est plus, et
 *  la copie le ramène. Les trois refus : un refus posé depuis la copie n'y est pas, et la copie le perd. Étiquetée comme les listes de cercles (sa sorte « choix », la date de sa lecture, son nombre, son
 *  empreinte), et gardée de même, dans le fichier des listes, effacé au pas 5. **Seulement des numéros de lignes**,
 *  tirés au hasard à leur création (ceux des joueurs, pour les refus) : jamais un jeton, une empreinte de jeton, une adresse d'envoi, une clé ni un pseudo ;
 *  et, à part, l'empreinte de la carte d'accord que servait la base perdue (`carte`), celle d'un texte public.
 *  Un numéro de session n'ouvre aucune session (la base ne reconnaît un appareil qu'à l'empreinte de son jeton, faite
 *  avec un secret hors de la base), et un numéro d'abonnement n'envoie aucun message (l'adresse d'envoi est une autre
 *  colonne) : tests/socle/restauration-choix.test.ts. */
export type ChoixLus = {
  readonly sorte: 'choix';
  readonly lecture: string;
  /** Le nombre de numéros, toutes parties comprises. */
  readonly nombre: number;
  readonly empreinte: string;
  /** L'empreinte de la dernière carte d'accord rangée dans la base perdue, celle que le serveur servait, ou null s'il
   *  n'y en avait aucune : l'empreinte SHA-256 d'un texte public, le même pour tous (accord.ts, `composerLaCarte`), pas
   *  une donnée de joueur. Le rejeu des choix et la vérification s'en servent pour la marque de la carte (revue de code
   *  du neuvième tour, constat 1 : `rangerLaCarteEnService`). */
  readonly carte: string | null;
} & { readonly [P in PartieDesChoix]: readonly string[] };

const NOM_DES_CHOIX = 'la liste des choix';

const EMPREINTE_DE_CARTE = /^[0-9a-f]{64}$/;

/** Ce que couvre l'empreinte d'une liste des choix : chaque numéro, à sa partie, puis la carte. */
function elementsDesChoix(parties: Record<PartieDesChoix, readonly string[]>, carte: string | null): string[] {
  return [...PARTIES_DES_CHOIX.flatMap((k) => parties[k].map((id) => `${k} ${id}`)), `carte ${carte ?? 'aucune'}`];
}

function etiqueterLesChoix(parties: Record<PartieDesChoix, readonly string[]>, carte: string | null, lecture: Date): ChoixLus {
  const quand = lecture.toISOString();
  const ranges = Object.fromEntries(PARTIES_DES_CHOIX.map((k) => [k, [...parties[k]].sort()])) as Record<PartieDesChoix, string[]>;
  const nombre = PARTIES_DES_CHOIX.reduce((n, k) => n + ranges[k].length, 0);
  return { sorte: 'choix', lecture: quand, nombre, empreinte: empreinteDe('choix', quand, elementsDesChoix(ranges, carte)), carte, ...ranges };
}

/** Vérifie une liste des choix reçue. Lève une erreur au premier défaut : comme pour une liste de cercles. */
function verifierLesChoix(choix: unknown): ChoixLus {
  const nom = NOM_DES_CHOIX;
  if (choix === null || typeof choix !== 'object' || Array.isArray(choix)) refuser(`${nom} n’est pas une liste étiquetée`);
  const l = choix as Record<string, unknown>;
  if (Object.keys(l).sort().join(',') !== ['carte', 'empreinte', 'lecture', 'nombre', 'sorte', ...PARTIES_DES_CHOIX].sort().join(',')) {
    refuser(`${nom} n’a pas la forme d’une liste étiquetée`);
  }
  if (l.sorte !== 'choix') refuser(`${nom} attendue, une liste « ${String(l.sorte)} » reçue : deux listes ont-elles été échangées ?`);
  const parties = {} as Record<PartieDesChoix, string[]>;
  for (const k of PARTIES_DES_CHOIX) {
    const ids = l[k];
    if (!Array.isArray(ids) || !ids.every((x): x is string => typeof x === 'string' && IDENTIFIANT.test(x))) {
      refuser(`${nom} contient un numéro qui n’a pas la forme d’un identifiant`);
    }
    if (new Set(ids).size !== ids.length) refuser(`${nom} contient deux fois le même numéro`);
    parties[k] = [...ids].sort();
  }
  if (!instantLisible(l.lecture)) refuser(`${nom} n’a pas une date de lecture lisible`);
  const carte = l.carte;
  if (carte !== null && (typeof carte !== 'string' || !EMPREINTE_DE_CARTE.test(carte))) refuser(`${nom} n’a pas une empreinte de carte lisible`);
  const nombre = PARTIES_DES_CHOIX.reduce((n, k) => n + parties[k].length, 0);
  if (l.nombre !== nombre) refuser(`${nom} annonce ${String(l.nombre)} numéros et en contient ${nombre} : a-t-elle été coupée ?`);
  if (l.empreinte !== empreinteDe('choix', l.lecture, elementsDesChoix(parties, carte))) refuser(`${nom} ne correspond plus à son empreinte : elle a changé depuis sa lecture`);
  return { sorte: 'choix', lecture: l.lecture, nombre, empreinte: l.empreinte as string, carte, ...parties };
}

/** Geste 1, aussi : la liste des choix de la base perdue, AVANT de restaurer. `menage` : le module du ménage, qui voit
 *  toutes ces lignes ; sous un autre, une erreur. `lecture` : comme pour `lireLesJournaux`. */
export async function lireLesChoix(menage: pg.Pool, lecture: Date = new Date()): Promise<ChoixLus> {
  return enTransaction(menage, {}, async (c) => {
    await exigerLeMenage(c, 'la liste des choix');
    const ids = async (sql: string) => (await c.query<{ id: string }>(sql)).rows.map((l) => l.id);
    const table = (t: string) => `SELECT id FROM ${t} ORDER BY id`;
    return etiqueterLesChoix({
      sessions: await ids(table('session')), abonnements: await ids(table('abonnement')), abonnementsWeb: await ids(table('abonnement_web')),
      mesuresRefusees: await ids(LECTURE_DU_REFUS.mesuresRefusees), messagesCoupes: await ids(LECTURE_DU_REFUS.messagesCoupes),
      cartesRefusees: await ids(LECTURE_DU_REFUS.cartesRefusees),
    }, await derniereCarte(c), lecture);
  }, { lectureSeule: true });
}

/** L'empreinte de la dernière carte d'accord rangée dans la base, ou null. */
async function derniereCarte(c: pg.ClientBase): Promise<string | null> {
  return (await c.query<{ empreinte: string }>('SELECT empreinte FROM carte_accord ORDER BY version DESC LIMIT 1')).rows[0]?.empreinte ?? null;
}

/** La carte que servait la base perdue (`choix.carte`) est-elle la dernière rangée dans la base ? Vrai aussi si la base
 *  perdue n'en avait aucune. */
async function carteEnService(c: pg.ClientBase, choix: ChoixLus): Promise<boolean> {
  return choix.carte === null || (await derniereCarte(c)) === choix.carte;
}

/** Geste 3, juste avant le rejeu des choix : ranger dans la base restaurée la carte d'accord que servait la base perdue
 *  (revue de code du neuvième tour, constat 1). Une carte rangée après la copie n'est pas dans la base restaurée : un
 *  joueur qui l'a vue sans l'accepter y paraît à jour, sa marque ne revient pas, et la vérification ne l'attend pas ; au
 *  démarrage, le serveur range la carte, et le message de 18h repart vers lui chaque soir (D-117, point 7 a).
 *  C'est le geste même du serveur à son démarrage (src/serveur/principal.ts : `enregistrerLaCarte`, accord.ts), avancé.
 *  Ce geste ne fait rien d'autre : il lit la dernière version rangée ; si son empreinte n'est pas celle de la carte
 *  d'aujourd'hui, il range cette carte à la version suivante, marquée « nouvel accord » ; sinon il ne change rien.
 *  Aucun déclencheur sur cette table. L'effet de la ligne rangée est celui du redémarrage, plus tôt : un compte dont
 *  l'accord est plus ancien doit le redonner avant sa prochaine réponse, et la carte se sert. Rien n'est rangé, et une
 *  erreur est levée : sous un autre module que le propriétaire ; une liste des choix fausse ; sans responsable
 *  (`responsable` : celui du serveur en service, `responsableDeLaCarte` de sa configuration) alors que la base perdue
 *  servait une carte ; une carte d'aujourd'hui qui n'est pas celle de la base perdue (le code n'est pas la version en
 *  service, ou le réglage RESPONSABLE a changé). Rend la version de la carte, rangée ou déjà là, ou null si la base
 *  perdue n'avait aucune carte (rien à ranger). Rejoué, sans effet. */
export async function rangerLaCarteEnService(proprietaire: pg.Pool, choix: ChoixLus, responsable: string | null): Promise<number | null> {
  const l = verifierLesChoix(choix);
  const m = (await proprietaire.query<{ m: string }>('SELECT module_courant() AS m')).rows[0]?.m;
  if (m !== 'proprietaire') throw new Error('restauration : la carte en service se range sous le module du propriétaire');
  if (l.carte === null) return null;
  if (responsable === null) refuser('la base perdue servait une carte d’accord, et ce serveur n’a pas de responsable (RESPONSABLE) : il ne servirait pas de carte');
  const carte = composerLaCarte(responsable);
  if (carte.empreinte !== l.carte) {
    refuser('la carte de ce code n’est pas celle que servait la base perdue : le code n’est pas la version en service, ou le réglage RESPONSABLE a changé (LISEZMOI de src/base, « La version du code »)');
  }
  return enregistrerLaCarte(proprietaire, carte);
}

/** Les parties de la liste des liens : les liens servis dans la base perdue (`servis`, ceux dont l'heure de liaison
 *  est remplie), et les liens dont le score du défi y était encore (`scores`, pas encore lu). Chacun par le seul numéro
 *  de sa ligne (`invitation.id`, tiré au hasard à sa création). */
const PARTIES_DES_LIENS = ['servis', 'scores'] as const;
type PartieDesLiens = (typeof PARTIES_DES_LIENS)[number];

/** Geste 1, aussi : la liste des liens de la base perdue (revue de code du neuvième tour, constat 4 et point 10). La
 *  copie rouvre un lien servi depuis : par une personne arrivée depuis, ou par un compte déjà dans la copie ; qui en
 *  garde l'adresse y entre, et lit les trois réponses de l'invitant, alors que le lien « ne sert qu'une fois ». Elle
 *  ramène aussi le score d'un défi déjà lu, et avec lui l'annonce et le miroir : l'invitant revoit l'annonce, et rejoue
 *  le miroir, donc revoit les trois réponses de l'invitée. **Seulement des numéros de lignes** : jamais l'empreinte d'un
 *  lien, un score, une heure ni un joueur. Étiquetée comme la liste des choix (sa sorte « liens », la date de sa
 *  lecture, son nombre, son empreinte), et gardée de même, dans le fichier des listes, effacé au pas 5. */
export type LiensLus = {
  readonly sorte: 'liens';
  readonly lecture: string;
  /** Le nombre de numéros, les deux parties comprises. */
  readonly nombre: number;
  readonly empreinte: string;
} & { readonly [P in PartieDesLiens]: readonly string[] };

const NOM_DES_LIENS = 'la liste des liens';

function elementsDesLiens(parties: Record<PartieDesLiens, readonly string[]>): string[] {
  return PARTIES_DES_LIENS.flatMap((k) => parties[k].map((id) => `${k} ${id}`));
}

function etiqueterLesLiens(parties: Record<PartieDesLiens, readonly string[]>, lecture: Date): LiensLus {
  const quand = lecture.toISOString();
  const ranges = Object.fromEntries(PARTIES_DES_LIENS.map((k) => [k, [...parties[k]].sort()])) as Record<PartieDesLiens, string[]>;
  const elements = elementsDesLiens(ranges);
  return { sorte: 'liens', lecture: quand, nombre: elements.length, empreinte: empreinteDe('liens', quand, elements), ...ranges };
}

/** Vérifie une liste des liens reçue. Lève une erreur au premier défaut : comme pour la liste des choix. */
function verifierLesLiens(liens: unknown): LiensLus {
  const nom = NOM_DES_LIENS;
  if (liens === null || typeof liens !== 'object' || Array.isArray(liens)) refuser(`${nom} n’est pas une liste étiquetée`);
  const l = liens as Record<string, unknown>;
  if (Object.keys(l).sort().join(',') !== ['empreinte', 'lecture', 'nombre', 'sorte', ...PARTIES_DES_LIENS].sort().join(',')) {
    refuser(`${nom} n’a pas la forme d’une liste étiquetée`);
  }
  if (l.sorte !== 'liens') refuser(`${nom} attendue, une liste « ${String(l.sorte)} » reçue : deux listes ont-elles été échangées ?`);
  const parties = {} as Record<PartieDesLiens, string[]>;
  for (const k of PARTIES_DES_LIENS) {
    const ids = l[k];
    if (!Array.isArray(ids) || !ids.every((x): x is string => typeof x === 'string' && IDENTIFIANT.test(x))) {
      refuser(`${nom} contient un numéro qui n’a pas la forme d’un identifiant`);
    }
    if (new Set(ids).size !== ids.length) refuser(`${nom} contient deux fois le même numéro`);
    parties[k] = [...ids].sort();
  }
  if (!instantLisible(l.lecture)) refuser(`${nom} n’a pas une date de lecture lisible`);
  const elements = elementsDesLiens(parties);
  if (l.nombre !== elements.length) refuser(`${nom} annonce ${String(l.nombre)} numéros et en contient ${elements.length} : a-t-elle été coupée ?`);
  if (l.empreinte !== empreinteDe('liens', l.lecture, elements)) refuser(`${nom} ne correspond plus à son empreinte : elle a changé depuis sa lecture`);
  return { sorte: 'liens', lecture: l.lecture, nombre: elements.length, empreinte: l.empreinte as string, ...parties };
}

/** Geste 1, aussi : la liste des liens de la base perdue, AVANT de restaurer. `menage` : le module du ménage, qui voit
 *  tous les liens ; sous un autre, une erreur. `lecture` : comme pour `lireLesJournaux`. */
export async function lireLesLiens(menage: pg.Pool, lecture: Date = new Date()): Promise<LiensLus> {
  return enTransaction(menage, {}, async (c) => {
    await exigerLeMenage(c, 'la liste des liens');
    const ids = async (sql: string) => (await c.query<{ id: string }>(sql)).rows.map((l) => l.id);
    return etiqueterLesLiens({
      servis: await ids('SELECT id FROM invitation WHERE lie_le IS NOT NULL ORDER BY id'),
      scores: await ids('SELECT id FROM invitation WHERE score_entree IS NOT NULL ORDER BY id'),
    }, lecture);
  }, { lectureSeule: true });
}

/** Les deux listes de la copie, lues au geste 2. */
export type ListesDeLaCopie = { readonly habites: ListeDeCercles<'habites'>; readonly dejaVides: ListeDeCercles<'deja_vides'> };

/** Geste 2, aussitôt la copie restaurée, avant tout rejeu, en une seule lecture : ses cercles qui ont au moins un membre
 *  (`habites`), et ceux qui n'en ont aucun (`dejaVides`). L'effacement des cercles disparus ne vise que des cercles
 *  habités : l'interrupteur éteint, un cercle déjà vide dans la copie n'a pas pu être effacé en service depuis (revue du
 *  quatrième tour, constat 1, l'option ; allumé, le ménage l'efface : `videsHorsService`). La vérification du geste 4
 *  se sert des deux (revue du cinquième tour, constat 3). `menage` : le module du ménage ; sous un autre, une erreur.
 *  `lecture` : comme pour `lireLesJournaux`. */
export async function lireLesCerclesDeLaCopie(menage: pg.Pool, lecture: Date = new Date()): Promise<ListesDeLaCopie> {
  return enTransaction(menage, {}, async (c) => {
    await exigerLeMenage(c, 'les listes de la copie');
    const l = (await c.query<{ id: string; habite: boolean }>(
      'SELECT c.id, EXISTS (SELECT 1 FROM membre m WHERE m.cercle_id = c.id) AS habite FROM cercle c ORDER BY c.id')).rows;
    return {
      habites: etiqueter('habites', l.filter((x) => x.habite).map((x) => x.id), lecture),
      dejaVides: etiqueter('deja_vides', l.filter((x) => !x.habite).map((x) => x.id), lecture),
    };
  }, { lectureSeule: true });
}

/** Geste 3, d'abord : chaque ligne du journal des effacements (`journal`, geste 1, vérifié comme aux gestes suivants)
 *  revient avec sa date d'origine (sa durée court toujours
 *  depuis l'effacement), puis chaque joueur est effacé comme par « Tout effacer », en une transaction du ménage, à
 *  l'heure `instant`. Un cercle qu'il laisse vide part avec lui, sauf s'il est dans la liste « en service » (`enService`,
 *  geste 1, vérifiée comme aux gestes suivants) : il était encore en service, il reste, vide, quelle que soit la position
 *  de l'interrupteur des cercles vides (allumé, le ménage l'efface à son passage, comme en service). Exemple (revue de
 *  code du sixième tour, constat 1) : la copie contient « Solo », dont Ana est la seule membre ; depuis, Ana a quitté
 *  « Solo », qui est resté, vide, l'interrupteur éteint, puis elle a tout effacé ; « Solo » est dans la liste « en
 *  service ». Sans cette garde, le rejeu efface Ana dans « Solo », et « Solo » part avec elle. Rejoué, sans effet.
 *  `menage` : le module du ménage. Rend les joueurs effacés de nouveau. */
export async function rejouerLesEffacements(menage: pg.Pool, journal: JournalLu<'effacements'>, instant: Date,
  enService: ListeDeCercles<'en_service'>): Promise<string[]> {
  const effacements = verifierLeJournal(journal, 'effacements').lignes;
  const garder = verifierLaListe(enService, 'en_service').ids;
  return enTransaction(menage, { instant }, async (c) => {
    await c.query(
      `INSERT INTO effacement (joueur_id, efface_le) SELECT l.joueur, l.le FROM unnest($1::uuid[], $2::date[]) AS l (joueur, le)
       ON CONFLICT (joueur_id) DO NOTHING`,
      [effacements.map((l) => l.joueur), effacements.map((l) => l.le)]);
    return (await effacerJoueurs(c, effacements.map((l) => l.joueur), partiesParis(instant).dateISO, [], undefined, garder)).effaces;
  });
}

/** Geste 3, ensuite : refait les départs du journal lu au geste 1 (`journal`, vérifié comme aux gestes suivants), après
 *  le rejeu des effacements. Chaque ligne revient
 *  au journal avec sa date d'origine, sauf celle d'un joueur effacé (le journal des effacements la remplace). Puis
 *  chaque départ dont la copie restaurée contient la place notée est refait, comme par « Quitter » (`partir`), au nom
 *  du joueur et à l'heure `instant` : cette place-là seulement (revue de code du second tour, constat 1 ; Juridique,
 *  docs/etape-6/rapports/heure-du-depart-juridique.md). Un joueur revenu dans le cercle par un lien, après son départ, y
 *  a une autre place : le rejeu la laisse. Sans effet pour une place que la copie ne contient pas : rejoué, le rejeu ne
 *  change rien. Un cercle resté sans membre part avec son histoire, l'interrupteur des cercles vides allumé
 *  (src/base/effacement.ts), sauf s'il est dans la liste « en service » (`enService`, geste 1, vérifiée comme aux
 *  gestes suivants) : il reste, comme au rejeu des effacements. Exemple (revue de code du septième tour, constat 1) :
 *  la copie contient « Clan », dont Ana est la seule membre ; depuis, Bob y est entré, puis Ana l'a quitté ; « Clan »
 *  est en service, avec Bob. La copie remet Ana seule dans « Clan » ; sans cette garde, le rejeu refait son départ et
 *  efface « Clan ». `pools` : les modules du jeu et du ménage. `avantDepart` : l'accroche des départs de Deviner, comme
 *  pour la route. Rend le nombre de départs refaits et de cercles effacés. */
export async function rejouerLesDeparts(pools: { jeu: pg.Pool; menage: pg.Pool }, journal: JournalLu<'departs'>, instant: Date,
  enService: ListeDeCercles<'en_service'>, avantDepart: AvantDepart): Promise<{ refaits: number; cerclesEffaces: number }> {
  const departs = verifierLeJournal(journal, 'departs').lignes;
  const garder = new Set(verifierLaListe(enService, 'en_service').ids);
  await enTransaction(pools.menage, { instant }, (c) => c.query(
    `INSERT INTO depart (membre_id, joueur_id, cercle_id, parti_le)
       SELECT l.membre, l.joueur, l.cercle, l.le
         FROM unnest($1::uuid[], $2::uuid[], $3::uuid[], $4::date[]) AS l (membre, joueur, cercle, le)
        WHERE NOT EXISTS (SELECT 1 FROM effacement e WHERE e.joueur_id = l.joueur)
     ON CONFLICT DO NOTHING`,
    [departs.map((l) => l.membre), departs.map((l) => l.joueur), departs.map((l) => l.cercle), departs.map((l) => l.le)]));
  let refaits = 0;
  let cerclesEffaces = 0;
  for (const l of [...departs].sort((x, y) => x.le.localeCompare(y.le))) {
    const quitte = await enTransaction(pools.jeu, { joueur: l.joueur, instant }, (c) =>
      partir(c, { joueur: l.joueur, cercle: l.cercle, instant, jour: l.le, membre: l.membre }, avantDepart));
    if (quitte === null) continue;
    refaits += 1;
    if (!garder.has(quitte) && await effacerCercleQuitte(pools.menage, quitte, instant)) cerclesEffaces += 1;
  }
  return { refaits, cerclesEffaces };
}

/** Les demandes expresses de l'effacement des cercles disparus, chacune nommée, chacune refusée si son cas n'est pas
 *  là (une demande « au cas où » ne passe pas). Sans elles, le geste refuse dans ces quatre cas. Chacune fait continuer
 *  sur une liste que le geste juge suspecte : les cercles qu'elle laisse passer ne sont jamais visés, mais les autres
 *  cercles vides absents de cette liste seront effacés (revue de code du sixième tour, constat 7 ; LISEZMOI, pas 3, ce
 *  qu'il faut vérifier avant chacune). */
export type DemandesExpresses = {
  /** La base perdue n'avait aucun cercle : accepter une liste « en service » vide. */
  readonly enServiceVide?: true;
  /** Aucun cercle de la copie n'est dans la liste « en service » : c'est d'ordinaire le signe d'une liste lue sur une
   *  autre base ; sinon, d'une copie si vieille que tous ses cercles ont été effacés depuis (revue de code du sixième
   *  tour, constat 3). */
  readonly aucunCercleCommun?: true;
  /** Des cercles encore habités après les rejeux sont absents de la liste « en service » : c'est d'ordinaire le signe
   *  d'une liste fausse, sinon d'une copie plus vieille que les 35 jours du journal des départs. Continuer quand même ;
   *  ces cercles ne sont jamais visés. */
  readonly habitesHorsService?: true;
  /** Des cercles déjà vides dans la copie sont absents de la liste « en service » : l'interrupteur éteint, ils n'ont pas
   *  pu être effacés en service, et c'est le signe d'une liste fausse, ou des listes de la copie lues après les rejeux.
   *  Continuer quand même : l'interrupteur des cercles vides allumé depuis la copie, le ménage les a effacés en service,
   *  et les effacera de nouveau à son passage. Refusée tant que l'interrupteur est éteint, comme aujourd'hui : elle n'a
   *  alors aucun cas ordinaire. Ces cercles ne sont jamais visés. */
  readonly videsHorsService?: true;
};

const DEMANDES = ['enServiceVide', 'aucunCercleCommun', 'habitesHorsService', 'videsHorsService'] as const;

/** La fin d'un refus qui a sa demande expresse : elle se nomme, mais ne se donne pas par réflexe (revue de code du
 *  sixième tour, constat 7). */
function avantLaDemande(demande: (typeof DEMANDES)[number]): string {
  return `avant toute demande expresse (« ${demande} »), lire le LISEZMOI de src/base, pas 3 : elle ferait effacer les autres cercles vides absents de la liste`;
}

function verifierLesDemandes(expres: unknown): DemandesExpresses {
  if (expres === undefined) return {};
  if (expres === null || typeof expres !== 'object' || Array.isArray(expres)) refuser('les demandes expresses ne sont pas un objet');
  for (const [cle, valeur] of Object.entries(expres)) {
    if (!(DEMANDES as readonly string[]).includes(cle)) refuser(`demande expresse inconnue : « ${cle} »`);
    if (valeur !== true) refuser(`la demande expresse « ${cle} » vaut true, ou n’est pas donnée`);
  }
  return expres as DemandesExpresses;
}

/** Ce que reçoivent le passage à blanc, l'effacement des cercles disparus, le rejeu des liens, le rejeu des choix et la
 *  vérification : les deux journaux, la liste « en service », la liste des choix et la liste des liens lus au geste 1,
 *  les deux listes de la copie lues au geste 2, et les demandes expresses. */
export type ListesDeLaRestauration = ListesDeLaCopie & {
  readonly journaux: JournauxLus;
  readonly enService: ListeDeCercles<'en_service'>;
  readonly choix: ChoixLus;
  readonly liens: LiensLus;
  readonly expres?: DemandesExpresses;
};

/** Ce que les rejeux n'ont pas encore fait : les joueurs du journal des effacements encore en base, ou dont la ligne
 *  manque ; les places du journal des départs encore en base, ou dont la ligne manque (sauf celle d'un joueur effacé,
 *  que le journal des effacements remplace). Vide : les deux rejeux sont faits. */
async function rejeuxPasFaits(c: pg.ClientBase, j: { readonly effacements: readonly Effacement[]; readonly departs: readonly Depart[] }):
  Promise<{ effaces: string[]; places: string[] }> {
  const effaces = (await c.query<{ id: string }>(
    `SELECT l.joueur::text AS id FROM unnest($1::uuid[]) AS l (joueur)
      WHERE EXISTS (SELECT 1 FROM joueur x WHERE x.id = l.joueur)
         OR NOT EXISTS (SELECT 1 FROM effacement e WHERE e.joueur_id = l.joueur) ORDER BY 1`,
    [j.effacements.map((l) => l.joueur)])).rows.map((l) => l.id);
  const places = (await c.query<{ id: string }>(
    `SELECT l.membre::text AS id FROM unnest($1::uuid[], $2::uuid[]) AS l (membre, joueur)
      WHERE EXISTS (SELECT 1 FROM membre m WHERE m.id = l.membre)
         OR (NOT EXISTS (SELECT 1 FROM depart d WHERE d.membre_id = l.membre)
             AND NOT EXISTS (SELECT 1 FROM effacement e WHERE e.joueur_id = l.joueur)) ORDER BY 1`,
    [j.departs.map((l) => l.membre), j.departs.map((l) => l.joueur)])).rows.map((l) => l.id);
  return { effaces, places };
}

/** Ce que rend le passage à blanc : la liste visée, étiquetée, les dates des lectures qu'il a reçues, et des nombres
 *  qu'une personne peut juger (LISEZMOI, pas 3) : les cercles de la copie (les deux listes du pas 2), ceux de la base
 *  perdue (la liste « en service »), ceux de la copie absents de cette liste, ceux-là déjà partis avec les rejeux (un
 *  membre seul qui avait tout effacé ; revue de code du sixième tour, constat 4), et ceux qui sont visés. Sans demande
 *  expresse, `absentsDuService` vaut exactement `dejaPartis` + `vises` : un absent encore en base est vide et habité
 *  dans la copie (visé), sinon le geste refuse. */
export type PassageABlanc = {
  readonly vises: ListeDeCercles<'vises'>;
  readonly lectures: {
    readonly effacements: string; readonly departs: string; readonly enService: string; readonly choix: string; readonly liens: string;
    readonly habites: string; readonly dejaVides: string;
  };
  readonly nombres: {
    readonly copie: number; readonly enService: number; readonly absentsDuService: number; readonly dejaPartis: number; readonly vises: number;
  };
};

type EtatDesCercles = {
  /** Les deux journaux, vérifiés. */
  readonly journaux: JournauxLus;
  readonly enService: ListeDeCercles<'en_service'>;
  readonly choix: ChoixLus;
  readonly liens: LiensLus;
  readonly habites: ListeDeCercles<'habites'>;
  readonly dejaVides: ListeDeCercles<'deja_vides'>;
  readonly expres: DemandesExpresses;
  /** Les cercles de la base, avec leur nombre de membres. */
  readonly cercles: readonly { readonly id: string; readonly membres: number }[];
  /** Les cercles habités absents de la liste « en service » ; les cercles vides, absents d'elle, déjà vides dans la
   *  copie. Chacun n'est admis qu'avec sa demande expresse ; chaque demande, seulement avec son cas. */
  readonly habitesHors: readonly string[];
  readonly videsHors: readonly string[];
};

/** L'écart le plus grand admis entre une lecture du pas 1 (un journal, la liste « en service ») et les listes de la
 *  copie (pas 2) : deux heures. Les deux pas se suivent, serveurs arrêtés, sans autre geste entre eux que la restauration
 *  de la copie, quelques minutes pour une base de cette taille (une estimation, à mesurer chez l'hébergeur : LISEZMOI,
 *  pas 1, qui dit aussi l'issue d'un écart dépassé) ; deux heures laissent de quoi la faire lentement, ou
 *  deux fois, et refusent le fichier d'une opération précédente, repris par erreur (revue de code du sixième tour,
 *  constat 3). Un refus n'efface rien ; une liste trop vieille acceptée efface un cercle encore en service, avec son
 *  histoire, pour de bon : le seuil est serré. Il ne se compare pas à l'heure du geste : après le pas 2, la base perdue
 *  n'existe plus, et une liste « en service » ne se relit pas. */
const ECART_MAXIMAL_DES_LECTURES_MS = 2 * 60 * 60 * 1000;

const DE_LA_LECTURE: Record<'effacements' | 'departs' | 'en_service' | 'choix' | 'liens', string> = {
  effacements: 'du journal des effacements', departs: 'du journal des départs', en_service: 'de la liste « en service »',
  choix: 'de la liste des choix', liens: 'de la liste des liens',
};

/** Chaque lecture du pas 1 précède celles du pas 2, de deux heures au plus. */
function verifierLesLectures(pas1: readonly { readonly sorte: keyof typeof DE_LA_LECTURE; readonly lecture: string }[],
  pas2: readonly { readonly lecture: string }[]): void {
  const debut = Math.min(...pas2.map((l) => Date.parse(l.lecture)));
  const fin = Math.max(...pas2.map((l) => Date.parse(l.lecture)));
  const copie = (t: number) => new Date(t).toISOString();
  for (const l of pas1) {
    const t = Date.parse(l.lecture);
    if (t > debut) {
      refuser(`la lecture ${DE_LA_LECTURE[l.sorte]} (${l.lecture}) suit celle des listes de la copie (${copie(debut)}) : les lectures du pas 1 se font avant de restaurer`);
    }
    if (fin - t > ECART_MAXIMAL_DES_LECTURES_MS) {
      refuser(`la lecture ${DE_LA_LECTURE[l.sorte]} (${l.lecture}) précède de plus de deux heures celle des listes de la copie (${copie(fin)}) : c’est sans doute celle d’une opération précédente ; si elle est bien de celle-ci, LISEZMOI de src/base, pas 1, la branche « avec les journaux, sans la liste »`);
    }
  }
}

/** Les gardes communes au passage à blanc, à l'effacement, au rejeu des choix et à la vérification, dans une transaction
 *  du ménage déjà ouverte. Refusé, sans rien lire d'autre : sous un autre module ; un journal ou une liste mal étiquetés, d'une autre
 *  sorte, coupés ou recopiés de travers ; une demande expresse inconnue ; une lecture du pas 1 qui suit les listes de la
 *  copie, ou les précède de plus de deux heures ; une liste « en service » vide sans `enServiceVide`, ou
 *  `enServiceVide` avec une liste non vide ; deux listes de la copie qui se recoupent ; un cercle de la base qui n'est
 *  dans aucune des deux (elles viennent d'une autre base) ; aucun cercle de la copie dans la liste « en service » sans
 *  `aucunCercleCommun` ; une demande expresse sans son cas, à la vérification comme à l'effacement (revue de code du
 *  sixième tour, constat 5) ; deux listes de la copie qui n'ont pas la même date (septième tour, remarques). */
async function lesListesEtLaBase(c: pg.ClientBase, listes: ListesDeLaRestauration, geste: string): Promise<EtatDesCercles> {
  await exigerLeMenage(c, geste);
  const j = (listes.journaux ?? {}) as Partial<Record<SorteDeJournal, unknown>>;
  const journaux = { effacements: verifierLeJournal(j.effacements, 'effacements'), departs: verifierLeJournal(j.departs, 'departs') };
  const enService = verifierLaListe(listes.enService, 'en_service');
  const choix = verifierLesChoix(listes.choix);
  const liens = verifierLesLiens(listes.liens);
  const habites = verifierLaListe(listes.habites, 'habites');
  const dejaVides = verifierLaListe(listes.dejaVides, 'deja_vides');
  const expres = verifierLesDemandes(listes.expres);
  if (habites.lecture !== dejaVides.lecture) {
    refuser(`les deux listes de la copie n’ont pas la même date de lecture (${habites.lecture}, ${dejaVides.lecture}) : elles viennent d’une seule lecture, \`lireLesCerclesDeLaCopie\``);
  }
  verifierLesLectures([journaux.effacements, journaux.departs, enService, choix, liens], [habites, dejaVides]);
  if (expres.videsHorsService === true && !cerclesVidesEffaces()) {
    refuser('« videsHorsService » est refusé : l’interrupteur des cercles vides est éteint (src/base/effacement.ts), et un cercle déjà vide dans la copie n’a pas pu être effacé en service');
  }
  if (enService.nombre === 0 && expres.enServiceVide !== true) refuser(`la liste « en service » est vide ; ${avantLaDemande('enServiceVide')}`);
  if (enService.nombre > 0 && expres.enServiceVide === true) refuser('« enServiceVide » est demandé, mais la liste « en service » n’est pas vide');
  const V = new Set(dejaVides.ids);
  if (habites.ids.some((k) => V.has(k))) refuser('un cercle est à la fois habité et déjà vide : les deux listes de la copie ne viennent pas de la même lecture');
  const H = new Set(habites.ids);
  const cercles = (await c.query<{ id: string; membres: number }>(
    'SELECT c.id, (SELECT count(*) FROM membre m WHERE m.cercle_id = c.id)::int AS membres FROM cercle c ORDER BY c.id')).rows;
  const inconnus = cercles.filter((l) => !H.has(l.id) && !V.has(l.id)).length;
  if (inconnus > 0) refuser(`${inconnus} cercles de la base ne sont dans aucune des deux listes de la copie : elles ont été lues sur une autre base`);
  const S = new Set(enService.ids);
  const sansCommun = habites.nombre + dejaVides.nombre > 0 && enService.nombre > 0 && ![...habites.ids, ...dejaVides.ids].some((k) => S.has(k));
  if (sansCommun && expres.aucunCercleCommun !== true) {
    refuser(`aucun cercle de la copie n’est dans la liste « en service » : elle a sans doute été lue sur une autre base ; ${avantLaDemande('aucunCercleCommun')}`);
  }
  if (!sansCommun && expres.aucunCercleCommun === true) refuser('« aucunCercleCommun » est demandé sans objet');
  const habitesHors = cercles.filter((l) => l.membres > 0 && !S.has(l.id)).map((l) => l.id);
  if (habitesHors.length === 0 && expres.habitesHorsService === true) refuser('« habitesHorsService » est demandé sans objet');
  const videsHors = cercles.filter((l) => l.membres === 0 && !S.has(l.id) && V.has(l.id)).map((l) => l.id);
  if (videsHors.length === 0 && expres.videsHorsService === true) refuser('« videsHorsService » est demandé sans objet');
  return { journaux, enService, choix, liens, habites, dejaVides, expres, cercles, habitesHors, videsHors };
}

/** Les cercles que vise l'effacement des cercles disparus, après toutes les gardes. Dans une transaction du ménage déjà
 *  ouverte. Visés : vides maintenant, absents de la liste « en service », habités dans la copie. Refusé, sans rien
 *  viser, en plus des gardes communes (`lesListesEtLaBase`) : des rejeux pas faits en entier ; un cercle habité absent
 *  de la liste « en service » sans `habitesHorsService`, ou un cercle déjà vide dans la copie absent d'elle sans
 *  `videsHorsService` (revue de code du cinquième tour, constat 1). */
async function cerclesVises(c: pg.ClientBase, listes: ListesDeLaRestauration): Promise<PassageABlanc> {
  const { journaux, enService, choix, liens, habites, dejaVides, expres, cercles, habitesHors, videsHors } =
    await lesListesEtLaBase(c, listes, 'l’effacement des cercles disparus');
  const pas = await rejeuxPasFaits(c, { effacements: journaux.effacements.lignes, departs: journaux.departs.lignes });
  if (pas.effaces.length > 0 || pas.places.length > 0) {
    refuser(`les rejeux ne sont pas faits en entier (${pas.effaces.length} joueurs à effacer, ${pas.places.length} départs à refaire)`);
  }
  const S = new Set(enService.ids);
  const H = new Set(habites.ids);
  if (habitesHors.length > 0 && expres.habitesHorsService !== true) {
    refuser(`${habitesHors.length} cercles habités sont absents de la liste « en service » (${habitesHors.join(', ')}) : elle est sans doute fausse ; ${avantLaDemande('habitesHorsService')}`);
  }
  if (videsHors.length > 0 && expres.videsHorsService !== true) {
    refuser(`${videsHors.length} cercles déjà vides dans la copie sont absents de la liste « en service » (${videsHors.join(', ')}) : une liste est fausse, ou celles de la copie ont été lues après les rejeux ; ${
      cerclesVidesEffaces() ? avantLaDemande('videsHorsService') : 'l’interrupteur des cercles vides éteint, aucune demande expresse ne le permet'}`);
  }
  const vises = cercles.filter((l) => l.membres === 0 && !S.has(l.id) && H.has(l.id)).map((l) => l.id);
  const enBase = new Set(cercles.map((l) => l.id));
  const absents = [...habites.ids, ...dejaVides.ids].filter((k) => !S.has(k));
  return {
    vises: etiqueter('vises', vises, new Date()),
    lectures: {
      effacements: journaux.effacements.lecture, departs: journaux.departs.lecture, enService: enService.lecture,
      choix: choix.lecture, liens: liens.lecture, habites: habites.lecture, dejaVides: dejaVides.lecture,
    },
    nombres: {
      copie: habites.nombre + dejaVides.nombre, enService: enService.nombre,
      absentsDuService: absents.length, dejaPartis: absents.filter((k) => !enBase.has(k)).length, vises: vises.length,
    },
  };
}

/** Geste 3, enfin, le premier temps de l'effacement des cercles disparus : le passage à blanc. Rend la liste visée,
 *  étiquetée, et ses nombres, sans rien effacer (transaction en lecture seule). L'opérateur juge les nombres
 *  (LISEZMOI), puis confirme la liste à `effacerLesCerclesDisparus`. */
export async function viserLesCerclesDisparus(menage: pg.Pool, listes: ListesDeLaRestauration): Promise<PassageABlanc> {
  return enTransaction(menage, {}, (c) => cerclesVises(c, listes), { lectureSeule: true });
}

/** Geste 3, enfin, le second temps : efface chaque cercle de la copie restaurée qui est vide, que la base perdue
 *  n'avait plus (`enService`, geste 1) et qui avait un membre dans la copie (`habites`, geste 2), avec son histoire,
 *  comme le ménage. `confirmes` : la liste `vises` rendue par le passage à blanc. Le geste refait toutes les gardes de
 *  `cerclesVises` ; si les cercles visés ne sont plus exactement ceux de `confirmes`, il lève une erreur et n'efface
 *  rien. Ces cercles avaient déjà été effacés : ce geste ne dépend pas de l'interrupteur des cercles vides
 *  (src/base/effacement.ts). Exemple (revue de code du troisième tour, constat 1) : la copie contient le cercle d'Eve et
 *  de Quentin ; depuis, Quentin l'a quitté, puis Eve, seule, a tout effacé, et le cercle est parti avec elle. Le rejeu
 *  des effacements efface Eve, et le cercle reste, Quentin y étant encore ; le rejeu des départs retire Quentin, et le
 *  cercle, vide, resterait, l'interrupteur éteint. Un cercle vide encore en service (« Quitter », l'interrupteur éteint)
 *  reste, comme dans la base perdue ; un cercle disparu qui a encore un membre reste aussi : rien ne dit de l'effacer.
 *  En une transaction du ménage, à l'heure `instant`, tous les cercles visés verrouillés avant le premier effacement
 *  (« L'ORDRE DES VERROUS »). Rejoué, le passage à blanc ne vise plus rien, et le geste, confirmé sur cette liste vide,
 *  n'efface rien. `menage` : le module du ménage. Rend le nombre de cercles effacés. */
export async function effacerLesCerclesDisparus(menage: pg.Pool, listes: ListesDeLaRestauration & { readonly confirmes: ListeDeCercles<'vises'> },
  instant: Date): Promise<number> {
  return enTransaction(menage, { instant }, async (c) => {
    const { vises } = await cerclesVises(c, listes);
    const confirmes = verifierLaListe(listes.confirmes, 'vises');
    if (confirmes.ids.join(',') !== vises.ids.join(',')) refuser('les cercles visés ne sont plus ceux du passage à blanc');
    return vises.nombre === 0 ? 0 : effacerLesCerclesVides(c, vises.ids);
  });
}

/** Ce que rend le rejeu des liens : les liens fermés, les scores effacés, et les miroirs partis avec eux. */
export type LiensRejoues = { readonly liensFermes: number; readonly scoresEffaces: number; readonly miroirsEffaces: number };

/** Geste 3, après l'effacement des cercles disparus : le rejeu des liens (revue de code du neuvième tour, constat 4).
 *  De l'ordre de « rétablir une coupure », dans un seul sens, inscrit ici : il ferme et il efface, et ne crée ni ne
 *  rouvre jamais rien ; il ne relie aucun lien à personne.
 *  - Les liens servis : chaque lien de la liste (`listes.liens.servis`, geste 1) encore ouvert dans la base restaurée
 *    est fermé comme servi, de la façon dont un départ ferme le lien de l'invité qui part (le déclencheur
 *    `membre_avant_depart`) : son heure de liaison devient le 1er janvier 1970, et il ne désigne personne. Le jeu le
 *    lit « déjà servi », pour tous, y compris pour la personne qui l'avait servi depuis la copie ; le ménage efface,
 *    à son passage, un défi en cours qui le suivait ; l'invitant peut en envoyer un autre. Un lien servi par une
 *    personne arrivée depuis la copie, comme par un compte déjà dans la copie : le même geste.
 *  - Les scores déjà lus : chaque score de la base restaurée absent de la liste (`listes.liens.scores`) est effacé, comme
 *    l'efface la lecture de l'annonce (`oublier_scores`) ; le miroir part avec lui (déclencheur `miroir_apres_score`).
 *    L'annonce, qui se lit sur le score, ne revient pas. Un score absent de la base perdue a été effacé en service : par
 *    la lecture de l'annonce, le ménage, une arrivée qui ne s'annonce pas, ou un départ.
 *  Les mêmes listes et les mêmes demandes que la vérification, avec les mêmes gardes communes (`lesListesEtLaBase`) ; et
 *  refusé, sans rien changer, si les deux rejeux ne sont pas faits en entier. En une transaction du ménage, à l'heure
 *  `instant`. Rejoué, sans effet. `menage` : le module du ménage ; sous un autre, une erreur. */
export async function rejouerLesLiens(menage: pg.Pool, listes: ListesDeLaRestauration, instant: Date): Promise<LiensRejoues> {
  return enTransaction(menage, { instant }, async (c) => {
    const { journaux, liens } = await lesListesEtLaBase(c, listes, 'le rejeu des liens');
    const pas = await rejeuxPasFaits(c, { effacements: journaux.effacements.lignes, departs: journaux.departs.lignes });
    if (pas.effaces.length > 0 || pas.places.length > 0) {
      refuser(`les rejeux ne sont pas faits en entier (${pas.effaces.length} joueurs à effacer, ${pas.places.length} départs à refaire) : le rejeu des liens vient après eux`);
    }
    const miroirs = async () => (await c.query<{ n: number }>('SELECT count(*)::int AS n FROM miroir')).rows[0]?.n ?? 0;
    const avant = await miroirs();
    const fermes = (await c.query(`UPDATE invitation SET lie_le = timestamptz 'epoch'
      WHERE id = ANY ($1::uuid[]) AND lie_le IS NULL`, [liens.servis])).rowCount ?? 0;
    const scores = (await c.query(`UPDATE invitation SET score_entree = NULL
      WHERE score_entree IS NOT NULL AND NOT (id = ANY ($1::uuid[]))`, [liens.scores])).rowCount ?? 0;
    return { liensFermes: fermes, scoresEffaces: scores, miroirsEffaces: avant - (await miroirs()) };
  });
}

/** Ce que rend le rejeu des choix : combien de lignes il a supprimées, partie par partie (les abonnements d'une session
 *  supprimée partent avec elle, sans être comptés) ; combien de refus il a ajoutés, refus par refus ; et `sansJoueur`,
 *  les refus de la liste dont le joueur n'est pas dans la base (effacé depuis la copie, ou venu après elle) : rien n'est
 *  écrit pour eux. */
export type ChoixRejoues = {
  readonly sessions: number; readonly abonnements: number; readonly abonnementsWeb: number;
  readonly mesuresRefusees: number; readonly messagesCoupes: number; readonly cartesRefusees: number; readonly sansJoueur: number;
};

/** Ajoute, sous le module du jeu, comme le joueur, les refus de la liste qui manquent à ce joueur : les écritures
 *  mêmes des routes (routes/reglages.ts), sans rien retirer. Rend ce qui a été ajouté. */
async function ajouterLesRefus(jeu: pg.Pool, joueur: string, refus: ReadonlySet<Refus>, instant: Date): Promise<Record<Refus, number>> {
  return enTransaction(jeu, { joueur, instant }, async (c) => {
    const n = async (sql: string) => ((await c.query(sql, [joueur])).rowCount ?? 0);
    const ajoutes: Record<Refus, number> = { mesuresRefusees: 0, messagesCoupes: 0, cartesRefusees: 0 };
    if (refus.has('mesuresRefusees')) ajoutes.mesuresRefusees = await n('INSERT INTO mesures_refusees (joueur_id) VALUES ($1) ON CONFLICT (joueur_id) DO NOTHING');
    if (refus.has('messagesCoupes')) ajoutes.messagesCoupes = await n('INSERT INTO message_coupe (joueur_id) VALUES ($1) ON CONFLICT (joueur_id) DO NOTHING');
    if (refus.has('cartesRefusees')) {
      // Sous la clé « carte: » du joueur, comme la route et le déclencheur qui efface la marque à l'accord.
      await c.query("SELECT pg_advisory_xact_lock(hashtextextended('carte:' || $1::uuid::text, 0))", [joueur]);
      ajoutes.cartesRefusees = await n(`INSERT INTO vu (joueur_id, objet) SELECT j.id, 'carte' FROM joueur j
        WHERE j.id = $1 AND ${CARTE_A_MARQUER} ON CONFLICT DO NOTHING`);
    }
    return ajoutes;
  });
}

/** Geste 3, après l'effacement des cercles disparus et avant la vérification : le rejeu des choix des joueurs (Juridique,
 *  docs/etape-6/rapports/restauration-choix-miroir-juridique.md, partie 2, ses huit conditions). La copie ramène les
 *  appareils déconnectés ou retirés depuis, et perd les refus posés depuis.
 *  - Les appareils : le rejeu supprime chaque session, chaque abonnement d'Apple et chaque abonnement d'un navigateur de
 *    la base restaurée qui n'est pas dans la liste des choix (`listes.choix`, geste 1). **Un seul sens, inscrit ici** :
 *    il supprime, et ne crée jamais rien. Une session ou un abonnement de la liste absent de la base (ouvert depuis la
 *    copie) ne revient pas : l'appareil se reconnecte. Une session prolongée depuis la copie garde l'échéance de la copie.
 *  - Les trois refus : il ajoute chaque refus de la liste qui manque, **et n'en retire jamais aucun** : un refus levé
 *    depuis la copie revient (le moins, accepté par Juridique). La marque de la carte ne s'ajoute que si l'accord du
 *    joueur n'est pas à jour dans la base restaurée (`CARTE_A_MARQUER`).
 *  Il ne touche que les joueurs encore là : ceux que les rejeux ont effacés n'ont plus d'appareil, et rien n'est écrit
 *  pour eux. Aucune marque « restaurée » sur aucune ligne.
 *  Les mêmes listes et les mêmes demandes que la vérification, avec les mêmes gardes communes (`lesListesEtLaBase`) ; et
 *  refusé, sans rien changer, si les deux rejeux ne sont pas faits en entier, ou si la carte que servait la base perdue
 *  n'est pas rangée (`rangerLaCarteEnService`). Les appareils en une transaction du ménage,
 *  qui a ces droits ; puis les refus, joueur par joueur, sous le module du jeu, comme le joueur lui-même (les écritures
 *  mêmes des routes : le ménage ne crée aucune ligne), à l'heure `instant`. Rejoué, sans effet ; interrompu, il se
 *  rejoue. `pools.menage` : le module du ménage ; sous un autre, une erreur. */
export async function rejouerLesChoix(pools: { jeu: pg.Pool; menage: pg.Pool }, listes: ListesDeLaRestauration, instant: Date): Promise<ChoixRejoues> {
  const { appareils, refus, sansJoueur } = await enTransaction(pools.menage, { instant }, async (c) => {
    const { journaux, choix } = await lesListesEtLaBase(c, listes, 'le rejeu des choix');
    const pas = await rejeuxPasFaits(c, { effacements: journaux.effacements.lignes, departs: journaux.departs.lignes });
    if (pas.effaces.length > 0 || pas.places.length > 0) {
      refuser(`les rejeux ne sont pas faits en entier (${pas.effaces.length} joueurs à effacer, ${pas.places.length} départs à refaire) : le rejeu des choix vient après eux`);
    }
    if (!(await carteEnService(c, choix))) {
      refuser('la carte d’accord que servait la base perdue n’est pas rangée dans la base : `rangerLaCarteEnService` d’abord, sans quoi la marque de la carte ne se remet pas (LISEZMOI de src/base, pas 3)');
    }
    const supprimer = async (table: string, garder: readonly string[]) =>
      (await c.query(`DELETE FROM ${table} WHERE NOT (id = ANY ($1::uuid[]))`, [garder])).rowCount ?? 0;
    // Les abonnements d'abord : ceux d'une session supprimée ensuite partent avec elle, sans compter deux fois.
    const abonnements = await supprimer('abonnement', choix.abonnements);
    const abonnementsWeb = await supprimer('abonnement_web', choix.abonnementsWeb);
    const sessions = await supprimer('session', choix.sessions);
    // Les joueurs des refus encore là, et leurs refus ; les autres, seulement comptés.
    const tous = [...new Set(REFUS.flatMap((k) => choix[k]))];
    const la = new Set((await c.query<{ id: string }>('SELECT id FROM joueur WHERE id = ANY ($1::uuid[])', [tous])).rows.map((l) => l.id));
    const parJoueur = new Map<string, Set<Refus>>();
    let absents = 0;
    for (const k of REFUS) {
      for (const j of choix[k]) {
        if (!la.has(j)) { absents += 1; continue; }
        const r = parJoueur.get(j) ?? new Set<Refus>();
        r.add(k);
        parJoueur.set(j, r);
      }
    }
    return { appareils: { sessions, abonnements, abonnementsWeb }, refus: [...parJoueur].sort(([a], [b]) => (a < b ? -1 : 1)), sansJoueur: absents };
  });
  const ajoutes: Record<Refus, number> = { mesuresRefusees: 0, messagesCoupes: 0, cartesRefusees: 0 };
  for (const [joueur, siens] of refus) {
    const a = await ajouterLesRefus(pools.jeu, joueur, siens, instant);
    for (const k of REFUS) ajoutes[k] += a[k];
  }
  return { ...appareils, ...ajoutes, sansJoueur };
}

/** Le repli, quand le rejeu des choix ne peut pas se faire faute de liste (Juridique, même partie, condition 8 ; la
 *  branche « avec les journaux, sans la liste ») : déconnecter tout le monde avant de rouvrir. On conclut alors comme
 *  cette branche, par `verifierLesRejeux`. Les listes présentes, il ne sert pas : le rejeu des choix ne refuse que pour
 *  un pas oublié ou une liste fausse, que la vérification voit aussi, et après ce repli elle ne rendrait pas `ok`
 *  (revue de code du neuvième tour, constat 3). Supprime toutes les sessions ; les abonnements partent avec elles (clé
 *  étrangère) : plus personne ne reçoit le message de 18h avant de s'être reconnecté. **Une décision du porteur, au
 *  moment de l'opération** (LISEZMOI de src/base, pas 3). `menage` : le module du ménage ; sous un autre, une erreur.
 *  Rend le nombre de sessions supprimées. */
export async function toutDeconnecter(menage: pg.Pool): Promise<number> {
  return enTransaction(menage, {}, async (c) => {
    await exigerLeMenage(c, 'la déconnexion de tous');
    return (await c.query('DELETE FROM session')).rowCount ?? 0;
  });
}

/** Le repli des liens, quand le rejeu des liens ne peut pas se faire faute de liste (Juridique,
 *  docs/etape-6/rapports/liens-servis-restauration-juridique.md, partie 3, ajout B ; la branche « avec les journaux,
 *  sans la liste ») : effacer les liens d'invitation jamais servis de la base restaurée, ouverts ou échus. Tout
 *  déconnecter ne suffit pas : un lien se lit sans session, et un lien servi depuis la copie, rouvert par elle, montrerait
 *  les trois réponses de l'invitant à qui en garde l'adresse. On les efface, on ne les ferme pas : fermé, un lien jamais
 *  servi resterait aussi longtemps que son invitant dans le cercle, et le fichier de l'invitant le dirait servi, à tort.
 *  Un défi en cours sur l'un d'eux part avec lui (clé étrangère). Ni les liens de créateur ni ceux de relecture, qui
 *  n'ouvrent les réponses de personne, ni un lien servi, ni un score. **Une décision du porteur, au moment de
 *  l'opération** (LISEZMOI de src/base, pas 3), pour de bon (D-102 point 3). Elle ne sert que dans la branche « avec
 *  les journaux, sans la liste », jamais à côté du rejeu des liens : elle ne garde que le module, sans lire ni liste ni
 *  journal, et rien d'autre ne l'arrête ailleurs (revue de code du lot 7, onzième tour, remarque 5). `menage` : le
 *  module du ménage ; sous un autre, une erreur. Rend le nombre de liens effacés ; rejoué, 0. */
export async function effacerLesLiensOuverts(menage: pg.Pool): Promise<number> {
  return enTransaction(menage, {}, async (c) => {
    await exigerLeMenage(c, 'le repli des liens');
    return (await c.query("DELETE FROM invitation WHERE sorte = 'invite' AND lie_le IS NULL")).rowCount ?? 0;
  });
}

/** Ce que dit la vérification du geste 4. `ok` : tout est en ordre. Sinon, chaque nombre ou liste non vide dit quoi. */
export type Verification = {
  readonly ok: boolean;
  /** Joueurs du journal des effacements dont une ligne reste quelque part (`restesDuJoueur`), ou dont la ligne manque. */
  readonly effacesPasEnOrdre: number;
  /** Places du journal des départs encore en base, ou dont la ligne manque : un partant encore dans son cercle. */
  readonly departsPasFaits: number;
  /** Cercles vides, absents de la liste « en service », qui n'étaient pas déjà vides dans la copie : revenus vides,
   *  l'effacement des cercles disparus n'a pas été fait, ou pas en entier (revue du cinquième tour, constat 3). */
  readonly revenusVides: readonly string[];
  /** Cercles vides, absents de la liste « en service », déjà vides dans la copie : attendus seulement avec la demande
   *  expresse « videsHorsService » ; sans elle, le signe d'une liste fausse ou des listes de la copie lues trop tard. */
  readonly videsDeLaCopieHorsService: readonly string[];
  /** Cercles habités absents de la liste « en service » : attendus seulement avec la demande expresse
   *  « habitesHorsService » ; sans elle, le signe d'une liste fausse (revue du sixième tour, constat 5). */
  readonly habitesHorsService: readonly string[];
  /** Cercles des listes de la copie, dans la liste « en service », absents de la base : effacés alors qu'ils étaient
   *  encore en service (revue du sixième tour, constat 1). */
  readonly effacesEnService: readonly string[];
  /** Sessions de la base absentes de la liste des choix : des appareils déconnectés depuis la copie, revenus avec elle ;
   *  le rejeu des choix n'est pas fait (Juridique, partie 2, condition 6). */
  readonly sessionsHorsChoix: number;
  /** Abonnements, d'Apple et des navigateurs, absents de la liste des choix : de même, des appareils retirés depuis. */
  readonly abonnementsHorsChoix: number;
  /** Refus de la liste des choix absents de la base, pour un joueur encore là : un refus d'être compté, un message
   *  coupé, ou une marque de la carte quand l'accord du joueur n'est pas à jour. Le rejeu des choix n'est pas fait
   *  (Juridique, partie 2, condition 6). Compté juste seulement si `carteEnService`. */
  readonly refusPasRetablis: number;
  /** La carte que servait la base perdue est la dernière rangée dans la base (`rangerLaCarteEnService`) : sans elle,
   *  un accord y paraît à jour alors qu'il ne l'était pas, et une marque de la carte manquante ne se voit pas (revue de
   *  code du neuvième tour, constat 1). */
  readonly carteEnService: boolean;
  /** Liens servis dans la base perdue (la liste des liens), ouverts dans la base : rouverts par la copie ; le rejeu
   *  des liens n'est pas fait (revue de code du neuvième tour, constat 4). */
  readonly liensRouverts: number;
  /** Scores du défi en base absents de la liste des liens : déjà lus, ou effacés en service, revenus avec la copie, et
   *  avec eux l'annonce et le miroir ; de même. */
  readonly scoresDejaLus: number;
};

/** Les joueurs du journal des effacements pas encore en ordre : ceux que `rejeuxPasFaits` a rendus, et ceux dont une
 *  ligne reste quelque part (`restesDuJoueur`). */
async function effacesAvecRestes(menage: pg.Pool, effaces: readonly string[], lignes: readonly Effacement[]): Promise<Set<string>> {
  const avecRestes = new Set(effaces);
  for (const l of lignes) {
    if ((await restesDuJoueur(menage, l.joueur)).length > 0) avecRestes.add(l.joueur);
  }
  return avecRestes;
}

/** La vérification des seuls rejeux, pour la branche « avec les journaux, sans la liste » (LISEZMOI, pas 1 ; revue
 *  de code du septième tour, remarques) : sans les listes de cercles, ou sans celle des choix ou celle des liens (revue
 *  du neuvième tour, constat 3), ni l'effacement des cercles disparus ni la vérification du geste 4 ne se font, mais
 *  les deux journaux suffisent à dire si les rejeux sont faits ; `ok` vrai, elle tient lieu du geste 4. Mêmes
 *  `effacesPasEnOrdre` et `departsPasFaits` qu'au geste 4 ; les journaux vérifiés comme partout. `menage` : le module du
 *  ménage ; sous un autre, une erreur. Ne change rien. */
export async function verifierLesRejeux(menage: pg.Pool, journaux: JournauxLus):
  Promise<Pick<Verification, 'ok' | 'effacesPasEnOrdre' | 'departsPasFaits'>> {
  const j = (journaux ?? {}) as Partial<Record<SorteDeJournal, unknown>>;
  const effacements = verifierLeJournal(j.effacements, 'effacements').lignes;
  const departs = verifierLeJournal(j.departs, 'departs').lignes;
  const pas = await enTransaction(menage, {}, async (c) => {
    await exigerLeMenage(c, 'la vérification des rejeux');
    return rejeuxPasFaits(c, { effacements, departs });
  }, { lectureSeule: true });
  const avecRestes = await effacesAvecRestes(menage, pas.effaces, effacements);
  return { ok: avecRestes.size === 0 && pas.places.length === 0, effacesPasEnOrdre: avecRestes.size, departsPasFaits: pas.places.length };
}

/** Geste 4 : vérifie la base restaurée et rejouée, sans rien changer (transaction en lecture seule, puis
 *  `restesDuJoueur` pour chaque joueur effacé). Mêmes listes et mêmes demandes que le passage à blanc, avec les mêmes
 *  gardes communes (`lesListesEtLaBase`) : des listes fausses ou une demande sans objet ne donnent pas de vérification.
 *  `menage` : le module du ménage ; sous un autre, une erreur. */
export async function verifierLaRestauration(menage: pg.Pool, listes: ListesDeLaRestauration): Promise<Verification> {
  const r = await enTransaction(menage, {}, async (c) => {
    const { journaux, enService, choix, liens, habites, dejaVides, expres, cercles, habitesHors, videsHors } = await lesListesEtLaBase(c, listes, 'la vérification');
    const S = new Set(enService.ids);
    const V = new Set(dejaVides.ids);
    const enBase = new Set(cercles.map((l) => l.id));
    const hors = async (table: string, garder: readonly string[]) => (await c.query<{ n: number }>(
      `SELECT count(*)::int AS n FROM ${table} WHERE NOT (id = ANY ($1::uuid[]))`, [garder])).rows[0]?.n ?? 0;
    const manquants = async (ids: readonly string[], manque: string) => (await c.query<{ n: number }>(
      `SELECT count(*)::int AS n FROM joueur j WHERE j.id = ANY ($1::uuid[]) AND ${manque}`, [ids])).rows[0]?.n ?? 0;
    const compte = async (sql: string, ids: readonly string[]) => (await c.query<{ n: number }>(sql, [ids])).rows[0]?.n ?? 0;
    return {
      liensRouverts: await compte('SELECT count(*)::int AS n FROM invitation WHERE id = ANY ($1::uuid[]) AND lie_le IS NULL', liens.servis),
      scoresDejaLus: await compte('SELECT count(*)::int AS n FROM invitation WHERE score_entree IS NOT NULL AND NOT (id = ANY ($1::uuid[]))', liens.scores),
      carteEnService: await carteEnService(c, choix),
      refusPasRetablis: await manquants(choix.mesuresRefusees, 'NOT EXISTS (SELECT 1 FROM mesures_refusees r WHERE r.joueur_id = j.id)')
        + await manquants(choix.messagesCoupes, 'NOT EXISTS (SELECT 1 FROM message_coupe m WHERE m.joueur_id = j.id)')
        + await manquants(choix.cartesRefusees, `${CARTE_A_MARQUER} AND NOT EXISTS (SELECT 1 FROM vu v WHERE v.joueur_id = j.id AND v.objet = 'carte')`),
      sessionsHorsChoix: await hors('session', choix.sessions),
      abonnementsHorsChoix: await hors('abonnement', choix.abonnements) + await hors('abonnement_web', choix.abonnementsWeb),
      pas: await rejeuxPasFaits(c, { effacements: journaux.effacements.lignes, departs: journaux.departs.lignes }), expres,
      effacements: journaux.effacements.lignes,
      revenusVides: cercles.filter((l) => l.membres === 0 && !S.has(l.id) && !V.has(l.id)).map((l) => l.id),
      videsDeLaCopieHorsService: videsHors, habitesHorsService: habitesHors,
      effacesEnService: [...habites.ids, ...dejaVides.ids].filter((k) => S.has(k) && !enBase.has(k)).sort(),
    };
  }, { lectureSeule: true });
  const avecRestes = await effacesAvecRestes(menage, r.pas.effaces, r.effacements);
  const ok = avecRestes.size === 0 && r.pas.places.length === 0 && r.revenusVides.length === 0 && r.effacesEnService.length === 0
    && r.sessionsHorsChoix === 0 && r.abonnementsHorsChoix === 0 && r.refusPasRetablis === 0 && r.carteEnService
    && r.liensRouverts === 0 && r.scoresDejaLus === 0
    && (r.videsDeLaCopieHorsService.length === 0 || r.expres.videsHorsService === true)
    && (r.habitesHorsService.length === 0 || r.expres.habitesHorsService === true);
  return {
    ok, effacesPasEnOrdre: avecRestes.size, departsPasFaits: r.pas.places.length, revenusVides: r.revenusVides,
    videsDeLaCopieHorsService: r.videsDeLaCopieHorsService, habitesHorsService: r.habitesHorsService, effacesEnService: r.effacesEnService,
    sessionsHorsChoix: r.sessionsHorsChoix, abonnementsHorsChoix: r.abonnementsHorsChoix, refusPasRetablis: r.refusPasRetablis,
    carteEnService: r.carteEnService, liensRouverts: r.liensRouverts, scoresDejaLus: r.scoresDejaLus,
  };
}
