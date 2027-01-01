// Le planificateur : le message de 18h et le ménage quotidien. Étape 1, travail D (16 octobre 2026).
// Origine : test-18h/src/planificateur.ts (12 octobre 2026, « REPRIS pour le vrai jeu »), adapté
// (DECISIONS-TECHNIQUES 1.13 et 2.1). Repris tels quels :
// - il tient l'horloge lui-même (pas l'outil d'horaires de Scalingo, qui peut sauter une exécution) ;
// - avant chaque envoi, il prend un verrou en base : une ligne « envoi » unique par soir et par abonnement
//   (`envoi_un_par_soir`, migration 0001). Deux serveurs qui tournent en même temps (une mise en ligne) : un seul gagne ;
// - redémarré à 18h00 et 30 secondes, il voit que l'envoi n'a pas eu lieu et le fait ; après 18h30, il ne rattrape
//   plus rien (le message serait « manqué » de toute façon, et Apple ne le livrerait plus : apns.ts) ;
// - s'il s'arrête entre le verrou et l'envoi, la ligne reste sans réponse et rien n'est renvoyé : ne jamais envoyer
//   deux fois passe avant tout.
// Changé :
// - un envoi par soir vers chaque abonnement actif (un par appareil, CONTRAT.md, 2.13), au lieu des soirs et des
//   téléphones numérotés du test ; un joueur qui a coupé le message n'en reçoit plus (D-029 ; CONTRAT.md, 2.12) ; un
//   joueur en pause en reçoit toujours (D-029) ; un joueur sans aucun cercle n'en reçoit pas, son abonnement gardé, et
//   le retrouve rentré dans un cercle (lot 7, demande du coordinateur : après « Quitter » de son dernier cercle, le
//   message annoncerait une révélation et une question qu'il ne peut ni voir ni jouer ; lecture prudente, aucune règle
//   n'en parle ; `cloison_a_un_cercle`, migration des départs) ; un compte à qui l'écran a montré une nouvelle carte
//   d'accord, qu'il n'a pas acceptée, n'en reçoit pas tant que son accord n'est pas à jour, et le retrouve le soir de
//   l'accord (Juridique, lot 7, troisième tour ; `cloison_carte_refusee`, migration des départs, partie 5) ; ces filtres
//   passent sur chaque abonnement, avant d'en garder un par appareil : deux abonnements qui portent le même jeton
//   d'appareil (deux comptes sur un même iPhone) ne font partir qu'un message, à celui des deux qui le reçoit encore ;
// - l'envoi part directement chez Apple (apns.ts) ; un abonnement qu'Apple déclare inactif est retiré ;
// - le texte est un des six de `MESSAGES_18H`, choisi selon ce qui attend le joueur (E1 ; `formeMessage18h`, le moteur) ;
// - « message envoyé » se compte quand Apple accepte, au nom du joueur de l'abonnement, dans un total du jour sans
//   personne (D-066, point 4 ; la base écarte celui qui a refusé qu'on compte ses gestes, point 3) ; « message reçu »
//   se compte à `POST /api/recu` (routes.ts) ;
// - le ménage quotidien (src/base/menage.ts), à 4h, heure de Paris (proposé), ou dès que possible s'il n'a pas pu
//   tourner, jamais de 17h30 à 18h30 (P-31) : de 4h à 17h30. Sa ligne de `tache_du_jour` (migration 0004) le fait
//   tourner une fois par jour, jamais deux fois en même temps, même avec deux serveurs ou après un redémarrage.
// Rien ne se calcule à 18h pile (D-043) : à 18h, le planificateur compare l'heure et envoie. Ce qui attend chaque
// joueur (`ceQuiAttend`) est noté au moment des gestes et seulement lu à 18h : à l'étape 1, c'était une constante
// (`rienNAttendEncore`, sans base ni calcul, gardée ici comme forme de repli) ; à l'étape 2 (travail 2-8), c'est la
// lecture de ce que les gestes de la journée ont écrit (une manche ouverte avec ses cartes, une réponse enregistrée, les
// comptes d'une semaine qui aura des titres), telle qu'au dernier instant du jour de jeu, par la règle unique de
// attente.ts, celle du compte à rebours et de la révélation. principal.ts la branche (`creerCeQuiAttend`). On ne peut
// pas le préparer hors de 15h–19h : un joueur qui ouvre Deviner à 17h change ce qui l'attend, et le message doit dire
// ce qui attend vraiment (E1).
// Le journal ne reçoit aucune valeur de joueur : ni jeton d'appareil, ni identifiant, ni texte.
// Le lot de lancement (D-075, 21 décembre 2026) : le lot s'allonge par la fin, et pourrait s'épuiser. Chaque jour, dans
// le créneau du ménage, le journal dit le nombre de jours encore à servir quand il en reste moins de sept (« jours
// bientot epuises »), si principal.ts le branche.
// Le soir sans texte (D-197 point 4 et D-198 points 1 et 2, 1er janvier 2027 ; modifient D-077 point 3, qui coupait le
// message ce soir-là). principal.ts branche la lecture du calendrier (`texteCeSoir`) ; absente, chaque soir a un texte.
// - Un soir où aucun texte ne s'ouvre, le message dit ce qui se révèle, sans « la question d'aujourd'hui » : un des cinq
//   textes de `MESSAGES_18H_SANS_TEXTE` (`texteDuMessage18hSansTexte`, la même forme que `formeMessage18h`). À qui rien
//   ne se révèle, rien ne part, et aucun verrou n'est pris : ce qui l'attend se lit avant le verrou, et le serveur s'en
//   souvient jusqu'à la fin du soir (le journal en dit le nombre, « rien a reveler »). Un joueur en pause suit la même
//   règle (D-198 point 3). Une lecture qui échoue ne fait rien partir, et se refait au réveil suivant, jusqu'à 18h30 :
//   ce soir-là, aucune forme n'est vraie pour tous. Le journal dit le soir une fois (« aucun texte ce soir »), et une
//   lecture qui échoue une fois par soir et par file. Les abonnements à qui rien ne se révèle sont écartés dans la
//   requête, avant le choix d'un abonnement par appareil : deux comptes sur un même appareil, l'autre est lu.
// - Un soir ordinaire, rien ne change : le verrou, puis la lecture, et sur une lecture qui échoue la forme la plus
//   neutre (`rienNAttendEncore`, « La question d'aujourd'hui t'attend. »), vraie ce soir-là.
// - Le calendrier se lit dans la journée : au démarrage (au premier réveil du jour), puis à chaque réveil de 17h45 à
//   18h, et se relit à chaque réveil du créneau. Une lecture du créneau qui échoue prend la dernière lecture réussie du
//   jour ; sans elle, le soir est inconnu : rien ne part, aucun verrou n'est pris, et le réveil suivant relit, jusqu'à
//   18h30 (le journal le dit une fois, « soir inconnu », et l'erreur de lecture une fois par jour et par moment).
//   Aucun message plutôt qu'un message faux.
// - Ce qui survit à un redémarrage, c'est le calendrier lui-même : le gel des soirs vides (textes.ts, `soirFigeVide`)
//   fige l'absence d'un texte dès la veille à 17h30, et sa présence ne change plus que par un retrait. Un serveur
//   redémarré relit donc la même chose que celui d'avant ; seule sa copie en mémoire est perdue, et elle ne sert que
//   si la lecture de 18h échoue. Aucune table de plus, aucune migration.
// La porte web (D-094, 22 décembre 2026 ; CONTRAT.md, partie 12, C8) : le même message part aussi vers les navigateurs
// abonnés (`abonnement_web`, migration 0012), par l'envoyeur web (message-web.ts). Sa file est à part : lancée à chaque
// réveil du créneau sans être attendue, avec ses propres ouvriers, son propre verrou par soir (`envoi_web_un_par_soir`),
// et 15 secondes au plus par envoi ; elle ne retarde jamais celle d'Apple, et un service qui ne répond pas n'arrête
// qu'elle. Deux abonnements au même chemin (deux comptes dans un même navigateur) ne font partir qu'un message. Un
// abonnement que le service déclare inconnu ou expiré (404, 410) est retiré. Absent (réglage VOIE_WEB éteint, pas de
// clés VAPID, ou en local), rien de cela ne tourne, et la file d'Apple est exactement celle d'avant.
// L'alerte au porteur d'un jour sans ménage réussi (D-125 point 2 ; D-126 point 8 ; alerte.ts), que principal.ts
// branche (absente, rien ne change) : à partir de 9h, heure de Paris, et jusqu'à 17h30, la fin du créneau du ménage ;
// toujours après un essai du ménage par ce serveur, le jour même, et seulement si aucun n'a réussi. Un jour normal, ce
// serveur le sait en mémoire (`menageFait`) : aucune requête de plus. Une fois regardé sans erreur, ce jour-là n'est
// plus regardé ; une erreur est retentée un quart d'heure plus tard, comme le ménage. Coupé, rien ne part.

import { randomUUID } from 'node:crypto';
import type pg from 'pg';
import { MESSAGES_18H, MESSAGES_18H_SANS_TEXTE, type Message18h, type Message18hSansTexte, type MessageApns } from '../contrat.ts';
import { enTransaction } from '../base/connexion.ts';
import { menageDuJour } from '../base/menage.ts';
import { formeMessage18h } from '../regles/cercle.ts';
import type { EnvoyeurApns } from './apns.ts';
import { ALERTE_DEBUT_MINUTES } from './alerte.ts';
import { ajouterJours, instantParis, partiesParis, type Horloge } from './horloge.ts';
import { typeErreur, type Journal } from './journal.ts';
import { messageWeb, type EnvoyeurWeb } from './message-web.ts';

/** Le message part à 18h00, heure de Paris ; il se rattrape jusqu'à 18h30. */
export const RATTRAPAGE_MS = 30 * 60_000;
/** Le ménage : à partir de 4h (proposé), jusqu'à 17h30 au plus tard (jamais de 17h30 à 18h30, P-31). */
export const MENAGE_DEBUT_MINUTES = 4 * 60;
export const MENAGE_FIN_MINUTES = 17 * 60 + 30;
const PAS_EN_CRENEAU_MS = 15_000;
const PAS_HORS_CRENEAU_MS = 60_000;
/** Un ménage qui a échoué (la base ne répondait pas) est retenté un quart d'heure plus tard. */
const MENAGE_REESSAI_MS = 15 * 60_000;
const ENVOIS_EN_PARALLELE = 8;
const ENVOIS_WEB_EN_PARALLELE = 8;

/** Ce qui attend un joueur à 18h, tous cercles confondus (E1 ; CONTRAT.md, 2.13). Préparé avant 18h, seulement lu à
 *  18h (D-043). */
export type Attente = {
  /** Des cartes dans la manche qui se révèle, dans un de ses cercles. */
  avaitDesCartes: boolean;
  /** Il avait répondu au texte qui se révèle : le vote l'attend. */
  avaitReponduAuTexteRevele: boolean;
  /** Le dimanche, un titre dans un de ses cercles. */
  titresCeSoir: boolean;
};
export type CeQuiAttend = (joueur: string, jour: string) => Promise<Attente>;

/** À L'ÉTAPE 1, SANS JEU : rien n'attend que la question du jour (aucune manche, aucune réponse, aucun titre n'existe
 *  encore). Le texte qui part est donc « 18h. La question d'aujourd'hui t'attend. », la forme que le contrat donne
 *  quand ni cartes ni vote n'attendent (E1), et le dimanche aussi, puisqu'il n'y a pas de titres. À l'étape 2, la vraie
 *  (attente.ts, `creerCeQuiAttend`) la remplace, sans rien changer d'autre ; celle-ci reste la forme la plus neutre,
 *  envoyée si la lecture échoue, et la valeur par défaut sans base. */
export const rienNAttendEncore: CeQuiAttend = () =>
  Promise.resolve({ avaitDesCartes: false, avaitReponduAuTexteRevele: false, titresCeSoir: false });

/** Le texte du message de 18h : un des six de `MESSAGES_18H`, jamais un autre (liste fermée, P-05). */
export function texteDuMessage18h(a: Attente): Message18h {
  const { forme, titres } = formeMessage18h(a);
  const i = (forme === 'cartes' ? 0 : forme === 'vote' ? 1 : 2) + (titres ? 3 : 0);
  return MESSAGES_18H[i] as Message18h;
}

/** Le texte du message de 18h un soir sans texte (D-198 point 1) : un des cinq de `MESSAGES_18H_SANS_TEXTE`, dans l'ordre
 *  de `formeMessage18h` (des cartes, puis le vote, puis les titres seuls) ; null quand rien ne se révèle pour ce joueur :
 *  rien ne lui part (D-198 point 2). */
export function texteDuMessage18hSansTexte(a: Attente): Message18hSansTexte | null {
  const { forme, titres } = formeMessage18h(a);
  if (forme === 'question') return titres ? MESSAGES_18H_SANS_TEXTE[4] : null;
  return MESSAGES_18H_SANS_TEXTE[(forme === 'cartes' ? 0 : 1) + (titres ? 2 : 0)] as Message18hSansTexte;
}

/** Ce que le planificateur sait du soir : un texte s'ouvre à 18h, aucun, ou il ne le sait pas (rien ne part). */
export type EtatDuSoir = 'texte' | 'sans texte' | 'inconnu';

/** À partir de 17h45, chaque réveil relit le calendrier avant 18h (la lecture du jour, le plus tard possible). */
export const RELECTURE_DU_SOIR_MINUTES = 17 * 60 + 45;

/** Le contenu d'un message de 18h (`MessageApns`) : rien de personnel, sauf le numéro d'envoi tiré au hasard. */
export function messageDu18h(texte: Message18h | Message18hSansTexte, envoi: string): MessageApns {
  return { aps: { alert: { title: 'Elenchos', body: texte }, sound: 'default', 'mutable-content': 1 }, envoi };
}

/** Le jour (civil, à Paris) dont le message de 18h est en cours d'envoi ou de rattrapage ; null hors de 18h–18h30. */
export function creneauDuSoir(maintenant: Date): string | null {
  const jour = partiesParis(maintenant).dateISO;
  const debut = instantParis(jour, 18, 0).getTime();
  const t = maintenant.getTime();
  return t >= debut && t < debut + RATTRAPAGE_MS ? jour : null;
}

/** Le jour dont le ménage peut tourner maintenant ; null hors de 4h–17h30. */
export function creneauDuMenage(maintenant: Date): string | null {
  const p = partiesParis(maintenant);
  const m = p.heure * 60 + p.minute;
  return m >= MENAGE_DEBUT_MINUTES && m < MENAGE_FIN_MINUTES ? p.dateISO : null;
}

/** Les minutes écoulées depuis minuit, heure de Paris. */
function minutesParis(maintenant: Date): number {
  const p = partiesParis(maintenant);
  return p.heure * 60 + p.minute;
}

export type Minuteur = { attendre(ms: number, suite: () => void): { annuler(): void } };
const minuteurSysteme: Minuteur = {
  attendre(ms, suite) {
    const t = setTimeout(suite, ms);
    return { annuler: () => clearTimeout(t) };
  },
};

export type DependancesPlanificateur = {
  pools: { envoi: pg.Pool; menage: pg.Pool };
  /** null : le message de 18h est coupé (pas de clé, ou en local : aucun message ne part). */
  envoyeur: EnvoyeurApns | null;
  /** La porte web : l'envoyeur vers les navigateurs, et l'adresse publique (l'adresse à ouvrir, `/jouer/`). Absent ou
   *  null : rien ne part par le web. */
  web?: { envoyeur: EnvoyeurWeb; adressePublique: string } | null;
  horloge: Horloge;
  journal: Journal;
  ceQuiAttend?: CeQuiAttend;
  /** Les titres du dernier dimanche, figés même si personne n'a ouvert la révélation (travail 2-7 ;
   *  routes/revelation.ts, `figerLesTitresEnAttente`) : chaque jour, juste avant le ménage, qui efface le mardi les
   *  comptes qu'ils lisent (CONTRAT.md, partie 9, point 11). Absent : rien. */
  titresEnAttente?: (maintenant: Date) => Promise<unknown>;
  /** Le jour des badges rares (badges.ts, en tête, `creerNoteDuJourDesBadges`) : à chaque tour, en tête, sans être
   *  attendue avant le message du soir, la ligne du jour dont la révélation vient de commencer, si ce serveur la sert ;
   *  elle fait foi pour un serveur redémarré ce soir-là. Vrai : la ligne est en place, une fois par jour ; le journal le
   *  dit (« jour des badges note »). Absent (en local, dans les tests) : rien. */
  jourDesBadges?: (maintenant: Date) => Promise<boolean>;
  /** Le cercle de démonstration du relecteur d'Apple (travail 2-10 ; demonstration.ts, `matinDeLaDemonstration`) : ses
   *  membres inventés répondent au texte du jour, et un relecteur arrivé il y a 30 jours part. Une fois par jour, dans le
   *  créneau du ménage, à part de lui (un échec se retente un quart d'heure plus tard, sans retarder le ménage).
   *  Absent : rien. */
  demonstration?: (maintenant: Date) => Promise<unknown>;
  /** Vrai si un texte s'ouvre à 18h ce jour civil (textes.ts, `texteSOuvreLe`). Faux : le soir sans texte (en tête ;
   *  D-198 points 1 et 2). Lu dans la journée et dans le créneau ; une lecture qui échoue prend la dernière réussie du
   *  jour, et sans elle rien ne part. Absent : chaque soir a un texte. */
  texteCeSoir?: (jour: string) => Promise<boolean>;
  /** D-075 : le nombre de jours du calendrier encore à servir (textes.ts, `joursAServir`), lu une fois par jour dans le
   *  créneau du ménage ; sous `seuilJours` (7), une ligne au journal. Absent : rien. */
  joursAServir?: (maintenant: Date) => Promise<number>;
  seuilJours?: number;
  /** L'alerte au porteur d'un jour sans ménage réussi (alerte.ts, `verifier`) : le jour, et `encore`, faux si le jeu a
   *  été coupé depuis le début du tour. Absent : rien. */
  alerte?: (jour: string, encore: () => boolean) => Promise<void>;
  minuteur?: Minuteur;
  /** 1 en ligne ; l'horloge accélérée du développement local avance plus vite que les minuteurs. */
  vitesse?: number;
};

export type Planificateur = {
  tic(): Promise<void>;
  demarrer(): void;
  arreter(): void;
  /** La file web en cours, s'il y en a une (pour les tests : elle n'est jamais attendue par `tic`). */
  attendreLeWeb(): Promise<void>;
  /** Le nombre d'envois retenus par la coupure, encore en mémoire (pour les tests). */
  retenusEnMemoire(): number;
};

type LigneAbonnement = { id: string; jeton: string; joueur_id: string };
type LigneAbonnementWeb = { id: string; jeton_web: string; p256dh: string; auth: string; joueur_id: string };

export function creerPlanificateur(d: DependancesPlanificateur): Planificateur {
  const minuteur = d.minuteur ?? minuteurSysteme;
  const ceQuiAttend = d.ceQuiAttend ?? rienNAttendEncore;
  const vitesse = d.vitesse ?? 1;
  let envoiEnCours = false;
  let envoiWeb: Promise<void> | null = null;
  let menageEnCours = false;
  let menageFait: string | null = null;
  let menageEchoueLe = -Infinity;
  let menageEssaye: string | null = null; // le dernier jour où ce serveur a essayé le ménage
  let alerteEnCours = false;
  let alerteFaite: string | null = null; // le dernier jour regardé sans erreur
  let alerteEchoueeLe = -Infinity;
  let demonstrationEnCours = false;
  let demonstrationFaite: string | null = null;
  let demonstrationEchoueeLe = -Infinity;
  let soirSansTexte: string | null = null; // le dernier soir sans texte, déjà écrit au journal
  let soirInconnu: string | null = null; // le dernier soir inconnu, déjà écrit au journal
  // La dernière lecture réussie du calendrier : le jour civil, et si un texte s'ouvre à son 18h (en tête).
  let lecture: { jour: string; ouvre: boolean } | null = null;
  let prelectureEnCours = false;
  // Un soir sans texte, les abonnements à qui rien ne se révèle : lus une fois, sans verrou, jamais relus ce soir-là.
  let rienCeSoir = { jour: '', apple: new Set<string>(), web: new Set<string>() };
  // Les erreurs de lecture déjà écrites au journal, une ligne par soir (ou par jour, pour la lecture de la journée) :
  // une lecture qui échoue durablement, réveil après réveil, ne remplit pas le journal (revue de code, constat 8).
  let erreursDites = { jour: '', apple: false, web: false, journee: false, creneau: false };
  let joursLus: string | null = null;
  let joursEchouesLe = -Infinity;
  let attente: { annuler(): void } | null = null;
  let arrete = true;
  // Chaque `demarrer` et chaque `arreter` ouvrent une nouvelle génération (la coupure, coupure.ts, arrête et relance le
  // planificateur sans redémarrer le serveur). Une boucle d'une génération passée s'éteint d'elle-même au lieu de se
  // relancer à côté de la nouvelle. Chaque tour prend la génération en tête, avant toute lecture (revue de code de la
  // coupure, constat 1) : un `arreter` qui tombe pendant une lecture du tour (« un texte s'ouvre-t-il ce soir ? », la
  // liste des abonnements) arrête aussi ce qui suit. Elle est revue avant chaque verrou et juste avant chaque envoi.
  let generation = 0;
  // Les envois retenus par la coupure : leur verrou est pris (la ligne « envoi » existe, sans réponse), mais la coupure
  // est tombée avant le départ. Ce serveur seul les tient, en mémoire ; rouvert le même soir, il les envoie d'abord, sous
  // le même verrou : aucun autre serveur ne les enverra (la ligne existe), et lui une seule fois. Un redémarrage les
  // perd, comme un arrêt entre le verrou et l'envoi (en tête) : jamais deux fois passe avant tout. Seconde revue de code
  // de la coupure : la génération est revue juste après le verrou (constat A : coupé pendant le verrou, plus aucune
  // lecture de ce qui attend le joueur) ; à la reprise, une requête confirme que l'abonnement existe encore et que le
  // joueur n'a pas coupé le message, et relit son jeton (constat B) ; `demarrer` jette ceux qui ne sont pas du soir en
  // cours (constat B : rien ne reste en mémoire des jours durant).
  let retenus: { ab: LigneAbonnement; id: string; jour: string }[] = [];
  let retenusWeb: { ab: LigneAbonnementWeb; id: string; jour: string }[] = [];

  /** Les envois retenus de `jour`, confirmés en base : l'abonnement existe encore, et son joueur recevrait encore le
   *  message ce soir (il ne l'a pas coupé ; il a au moins un cercle ; aucune nouvelle carte d'accord ne le retient) ;
   *  avec le jeton d'appareil relu. Les autres sont laissés (leur verrou reste sans réponse : rien ne part). */
  async function retenusConfirmes(jour: string): Promise<{ ab: LigneAbonnement; verrou: string }[]> {
    const candidats = retenus.filter((x) => x.jour === jour);
    if (candidats.length === 0) return [];
    const r = await d.pools.envoi.query<LigneAbonnement>(
      `SELECT a.id, a.jeton, a.joueur_id FROM abonnement a
        WHERE a.id = ANY($1) AND NOT EXISTS (SELECT 1 FROM message_coupe c WHERE c.joueur_id = a.joueur_id)
          AND cloison_a_un_cercle(a.joueur_id) AND NOT cloison_carte_refusee(a.joueur_id, $2)`,
      [candidats.map((x) => x.ab.id), d.horloge.maintenant()]);
    const verrous = new Map(candidats.map((x) => [x.ab.id, x.id]));
    return r.rows.flatMap((ab) => { const v = verrous.get(ab.id); return v === undefined ? [] : [{ ab, verrou: v }]; });
  }

  async function retenusWebConfirmes(jour: string): Promise<{ ab: LigneAbonnementWeb; verrou: string }[]> {
    const candidats = retenusWeb.filter((x) => x.jour === jour);
    if (candidats.length === 0) return [];
    const r = await d.pools.envoi.query<LigneAbonnementWeb>(
      `SELECT a.id, a.jeton_web, a.cle_publique AS p256dh, a.cle_auth AS auth, a.joueur_id FROM abonnement_web a
        WHERE a.id = ANY($1) AND NOT EXISTS (SELECT 1 FROM message_coupe c WHERE c.joueur_id = a.joueur_id)
          AND cloison_a_un_cercle(a.joueur_id) AND NOT cloison_carte_refusee(a.joueur_id, $2)`,
      [candidats.map((x) => x.ab.id), d.horloge.maintenant()]);
    const verrous = new Map(candidats.map((x) => [x.ab.id, x.id]));
    return r.rows.flatMap((ab) => { const v = verrous.get(ab.id); return v === undefined ? [] : [{ ab, verrou: v }]; });
  }

  /** `sauf` : les abonnements à qui rien ne se révèle ce soir sans texte, écartés avant le `DISTINCT ON` : deux comptes
   *  sur un même appareil, celui qui n'a rien à révéler ne masque pas l'autre (revue de code, constat 1). */
  async function abonnementsSansEnvoi(jour: string, sauf: readonly string[]): Promise<LigneAbonnement[]> {
    const r = await d.pools.envoi.query<LigneAbonnement>(
      `SELECT DISTINCT ON (a.jeton) a.id, a.jeton, a.joueur_id FROM abonnement a
        WHERE NOT EXISTS (SELECT 1 FROM message_coupe c WHERE c.joueur_id = a.joueur_id)
          AND cloison_a_un_cercle(a.joueur_id) AND NOT cloison_carte_refusee(a.joueur_id, $2)
          AND NOT EXISTS (SELECT 1 FROM envoi e JOIN abonnement b ON b.id = e.abonnement_id
                           WHERE b.jeton = a.jeton AND e.jour = $1 AND e.sorte = 'soir')
          AND a.id <> ALL($3::uuid[])
        ORDER BY a.jeton, a.id`, [jour, d.horloge.maintenant(), sauf]);
    return r.rows;
  }

  /** Un soir sans texte, ce qui attend le joueur, lu avant le verrou (en tête) : le texte du message, ou null si rien ne
   *  part. Rien ne se révèle : l'abonnement n'est plus relu ce soir-là. Une lecture qui échoue : rien ne part, et le
   *  réveil suivant relit (aucune forme n'est vraie pour tous ce soir-là, D-198 point 2). */
  async function texteAvantLeVerrou(ab: { id: string; joueur_id: string }, jour: string, sorte: 'apple' | 'web'): Promise<Message18hSansTexte | null> {
    let attente: Attente;
    try {
      attente = await ceQuiAttend(ab.joueur_id, jour);
    } catch (e) {
      // Une ligne par soir et par file : la lecture se refait à chaque réveil, pour chaque abonnement (en tête).
      if (premiereErreur(jour, sorte)) {
        d.journal.ecrire({ evenement: 'erreur', detail: sorte === 'apple' ? 'creneau' : 'creneau web', erreur: typeErreur(e) });
      }
      return null;
    }
    const texte = texteDuMessage18hSansTexte(attente);
    if (texte === null) rienDuSoir(jour)[sorte].add(ab.id);
    return texte;
  }

  /** Vrai la première fois, ce jour-là, qu'une lecture de cette sorte échoue : elle seule va au journal. */
  function premiereErreur(jour: string, sorte: 'apple' | 'web' | 'journee' | 'creneau'): boolean {
    if (erreursDites.jour !== jour) erreursDites = { jour, apple: false, web: false, journee: false, creneau: false };
    if (erreursDites[sorte]) return false;
    erreursDites[sorte] = true;
    return true;
  }

  /** Les abonnements à qui rien ne se révèle ce soir sans texte ; la liste repart vide chaque soir. */
  function rienDuSoir(jour: string): typeof rienCeSoir {
    if (rienCeSoir.jour !== jour) rienCeSoir = { jour, apple: new Set(), web: new Set() };
    return rienCeSoir;
  }

  /** Ce qui attend le joueur, lu une fois le verrou pris : un soir ordinaire, la lecture qui échoue donne la forme la
   *  plus neutre, vraie ce soir-là (le verrou est pris, il n'y aura pas d'autre essai) ; un soir sans texte (un envoi
   *  retenu), elle ne fait rien partir (D-198 point 2). */
  async function texteApresLeVerrou(ab: { joueur_id: string }, jour: string, etat: 'texte' | 'sans texte',
    sorte: 'apple' | 'web'): Promise<Message18h | Message18hSansTexte | null> {
    let attente: Attente;
    try {
      attente = await ceQuiAttend(ab.joueur_id, jour);
    } catch (e) {
      d.journal.ecrire({ evenement: 'erreur', detail: sorte === 'apple' ? 'creneau' : 'creneau web', erreur: typeErreur(e) });
      if (etat === 'sans texte') return null;
      attente = await rienNAttendEncore(ab.joueur_id, jour);
    }
    return etat === 'sans texte' ? texteDuMessage18hSansTexte(attente) : texteDuMessage18h(attente);
  }

  /** Un envoi : le verrou d'abord ; sans lui, rien. `verrou` : celui d'un envoi retenu par la coupure, déjà pris. Un soir
   *  sans texte (`etat`), ce qui attend le joueur se lit avant le verrou (`texteAvantLeVerrou`), sauf pour un envoi
   *  retenu, qui a déjà le sien. Rend vrai si ce serveur a envoyé. */
  async function envoyerA(envoyeur: EnvoyeurApns, ab: LigneAbonnement, jour: string, g: number, etat: 'texte' | 'sans texte',
    verrou?: string): Promise<boolean> {
    const id = verrou ?? randomUUID();
    let avant: Message18hSansTexte | null = null;
    if (etat === 'sans texte' && verrou === undefined) {
      avant = await texteAvantLeVerrou(ab, jour, 'apple');
      if (avant === null || g !== generation) return false;
    }
    if (verrou === undefined) {
      const pris = await d.pools.envoi.query(
        `INSERT INTO envoi (id, abonnement_id, sorte, jour, envoye_a) VALUES ($1, $2, 'soir', $3, $4)
         ON CONFLICT (abonnement_id, jour) WHERE sorte = 'soir' DO NOTHING RETURNING id`,
        [id, ab.id, jour, d.horloge.maintenant()]);
      if (pris.rowCount !== 1) return false; // déjà envoyé, par ce serveur ou par un autre
    }
    // Coupé pendant le verrou : l'envoi est retenu tout de suite, sans lire ce qui attend le joueur.
    if (g !== generation) {
      retenus.push({ ab, id, jour });
      return false;
    }
    const texte = avant ?? await texteApresLeVerrou(ab, jour, etat, 'apple');
    // Un envoi retenu, un soir sans texte, à qui plus rien ne se révèle (un départ pendant la coupure) : rien ne part, et
    // son verrou reste sans réponse, comme un envoi interrompu (en tête).
    if (texte === null) return false;
    // Coupé depuis le verrou : rien ne part ; l'envoi est gardé pour la réouverture, avec son verrou.
    if (g !== generation) {
      retenus.push({ ab, id, jour });
      return false;
    }
    const r = await envoyeur.envoyer(ab.jeton, messageDu18h(texte, id));
    await enTransaction(d.pools.envoi, { joueur: ab.joueur_id, instant: d.horloge.maintenant() }, async (c) => {
      await c.query('UPDATE envoi SET reponse_code = $2 WHERE id = $1', [id, r.statut]);
      if (r.statut === 200) await c.query("SELECT ajouter_compteur('message_envoye', $1::date)", [jour]);
      if (r.retirer) await c.query('DELETE FROM abonnement WHERE id = $1', [ab.id]);
    });
    d.journal.ecrire({
      evenement: 'envoi', detail: r.retirer ? 'abonnement retire' : 'creneau', statut: r.statut ?? 0,
      ...(r.raison ? { erreur: r.raison } : {}),
    });
    return true;
  }

  // --- La file web ---------------------------------------------------------------------------------------------------

  /** `sauf` : comme pour Apple (`abonnementsSansEnvoi`), écartés avant le `DISTINCT ON`. */
  async function abonnementsWebSansEnvoi(jour: string, sauf: readonly string[]): Promise<LigneAbonnementWeb[]> {
    const r = await d.pools.envoi.query<LigneAbonnementWeb>(
      `SELECT DISTINCT ON (a.jeton_web) a.id, a.jeton_web, a.cle_publique AS p256dh, a.cle_auth AS auth, a.joueur_id FROM abonnement_web a
        WHERE NOT EXISTS (SELECT 1 FROM message_coupe c WHERE c.joueur_id = a.joueur_id)
          AND cloison_a_un_cercle(a.joueur_id) AND NOT cloison_carte_refusee(a.joueur_id, $2)
          AND NOT EXISTS (SELECT 1 FROM envoi_web e JOIN abonnement_web b ON b.id = e.abonnement_web_id
                           WHERE b.jeton_web = a.jeton_web AND e.jour = $1 AND e.sorte = 'soir')
          AND a.id <> ALL($3::uuid[])
        ORDER BY a.jeton_web, a.id`, [jour, d.horloge.maintenant(), sauf]);
    return r.rows;
  }

  /** Un envoi par le web, comme `envoyerA` : le verrou d'abord. « Message envoyé » se compte quand le service accepte
   *  (201 pour celui de Chrome : tout code 2xx). */
  async function envoyerAWeb(web: { envoyeur: EnvoyeurWeb; adressePublique: string }, ab: LigneAbonnementWeb, jour: string,
    g: number, etat: 'texte' | 'sans texte', verrou?: string): Promise<boolean> {
    const id = verrou ?? randomUUID();
    let avant: Message18hSansTexte | null = null;
    if (etat === 'sans texte' && verrou === undefined) {
      avant = await texteAvantLeVerrou(ab, jour, 'web');
      if (avant === null || g !== generation) return false;
    }
    if (verrou === undefined) {
      const pris = await d.pools.envoi.query(
        `INSERT INTO envoi_web (id, abonnement_web_id, sorte, jour, envoye_a) VALUES ($1, $2, 'soir', $3, $4)
         ON CONFLICT (abonnement_web_id, jour) WHERE sorte = 'soir' DO NOTHING RETURNING id`,
        [id, ab.id, jour, d.horloge.maintenant()]);
      if (pris.rowCount !== 1) return false;
    }
    if (g !== generation) {
      retenusWeb.push({ ab, id, jour });
      return false;
    }
    const texte = avant ?? await texteApresLeVerrou(ab, jour, etat, 'web');
    if (texte === null) return false;
    if (g !== generation) {
      retenusWeb.push({ ab, id, jour });
      return false;
    }
    const r = await web.envoyeur.envoyer({ jetonWeb: ab.jeton_web, p256dh: ab.p256dh, auth: ab.auth },
      messageWeb(texte, id, web.adressePublique));
    const accepte = r.statut !== null && r.statut >= 200 && r.statut < 300;
    await enTransaction(d.pools.envoi, { joueur: ab.joueur_id, instant: d.horloge.maintenant() }, async (c) => {
      await c.query('UPDATE envoi_web SET reponse_code = $2 WHERE id = $1', [id, r.statut]);
      if (accepte) await c.query("SELECT ajouter_compteur('message_envoye', $1::date)", [jour]);
      if (r.retirer) await c.query('DELETE FROM abonnement_web WHERE id = $1', [ab.id]);
    });
    d.journal.ecrire({
      evenement: 'envoi', detail: r.retirer ? 'abonnement web retire' : 'creneau web', statut: r.statut ?? 0,
      ...(r.raison ? { erreur: r.raison } : {}),
    });
    return true;
  }

  async function envoyerLeSoirParLeWeb(web: { envoyeur: EnvoyeurWeb; adressePublique: string }, jour: string, g: number,
    etat: 'texte' | 'sans texte'): Promise<void> {
    const rien = rienDuSoir(jour).web;
    const avant = rien.size;
    const nouveaux = await abonnementsWebSansEnvoi(jour, etat === 'texte' ? [] : [...rien]);
    // Les envois retenus par une coupure de ce soir passent d'abord, sous leur verrou, une fois confirmés ; ceux d'un
    // autre soir sont perdus. Une lecture qui échoue les garde pour le tour suivant.
    const repris = await retenusWebConfirmes(jour);
    retenusWeb = [];
    const file: { ab: LigneAbonnementWeb; verrou?: string }[] = [...repris, ...nouveaux.map((ab) => ({ ab }))];
    if (file.length === 0) return;
    let envoyes = 0;
    const ouvriers = Array.from({ length: Math.min(ENVOIS_WEB_EN_PARALLELE, file.length) }, async () => {
      for (let x = file.shift(); x !== undefined; x = file.shift()) {
        if (g !== generation) {
          if (x.verrou !== undefined) retenusWeb.push({ ab: x.ab, id: x.verrou, jour });
          continue;
        }
        try {
          if (await envoyerAWeb(web, x.ab, jour, g, etat, x.verrou)) envoyes += 1;
        } catch (e) {
          d.journal.ecrire({ evenement: 'erreur', detail: 'envoi interrompu', erreur: typeErreur(e) });
        }
      }
    });
    await Promise.all(ouvriers);
    if (rien.size > avant) d.journal.ecrire({ evenement: 'planificateur', detail: 'rien a reveler web', nombre: rien.size - avant });
    // Un soir sans texte, la file ne se vide pas tant qu'une lecture de ce qui attend échoue : « soir fini » ne s'écrit
    // que si le tour a fait quelque chose, sinon une ligne par réveil (revue de code 2, G). Un soir ordinaire, inchangé.
    if (etat === 'texte' || envoyes > 0 || rien.size > avant) {
      d.journal.ecrire({ evenement: 'planificateur', detail: 'soir web fini', nombre: envoyes });
    }
  }

  /** Lance la file web du soir si elle ne tourne pas déjà, sans l'attendre. Ne lève jamais. `g` : la génération du
   *  tour qui la lance ; `etat` : ce que ce tour sait du soir. */
  function lancerLeWeb(soir: string, g: number, etat: 'texte' | 'sans texte'): void {
    const web = d.web;
    if (!web || envoiWeb !== null) return;
    envoiWeb = (async () => {
      try {
        if (g === generation) await envoyerLeSoirParLeWeb(web, soir, g, etat);
      } catch (e) {
        d.journal.ecrire({ evenement: 'erreur', detail: 'envoi interrompu', erreur: typeErreur(e) });
      }
    })().finally(() => { envoiWeb = null; });
  }

  async function envoyerLeSoir(envoyeur: EnvoyeurApns, jour: string, g: number, etat: 'texte' | 'sans texte'): Promise<void> {
    const rien = rienDuSoir(jour).apple;
    const avant = rien.size;
    const nouveaux = await abonnementsSansEnvoi(jour, etat === 'texte' ? [] : [...rien]);
    const repris = await retenusConfirmes(jour);
    retenus = [];
    const file: { ab: LigneAbonnement; verrou?: string }[] = [...repris, ...nouveaux.map((ab) => ({ ab }))];
    if (file.length === 0) return;
    let envoyes = 0;
    const ouvriers = Array.from({ length: Math.min(ENVOIS_EN_PARALLELE, file.length) }, async () => {
      for (let x = file.shift(); x !== undefined; x = file.shift()) {
        if (g !== generation) {
          if (x.verrou !== undefined) retenus.push({ ab: x.ab, id: x.verrou, jour });
          continue;
        }
        try {
          if (await envoyerA(envoyeur, x.ab, jour, g, etat, x.verrou)) envoyes += 1;
        } catch (e) {
          d.journal.ecrire({ evenement: 'erreur', detail: 'envoi interrompu', erreur: typeErreur(e) });
        }
      }
    });
    await Promise.all(ouvriers);
    envoyeur.fermer();
    if (rien.size > avant) d.journal.ecrire({ evenement: 'planificateur', detail: 'rien a reveler', nombre: rien.size - avant });
    // Un soir sans texte : « soir fini » seulement si le tour a fait quelque chose (revue de code 2, G ; plus haut).
    if (etat === 'texte' || envoyes > 0 || rien.size > avant) {
      d.journal.ecrire({ evenement: 'planificateur', detail: 'soir fini', nombre: envoyes });
    }
  }

  /** Lit le calendrier : un texte s'ouvre-t-il à 18h le jour civil `jour` ? Garde la lecture réussie (en tête) ; rend null
   *  si elle échoue, et le journal le dit (`detail`, dans le créneau). */
  async function lireLeSoir(jour: string, dansLeCreneau: boolean): Promise<boolean | null> {
    if (!d.texteCeSoir) return true;
    try {
      const ouvre = await d.texteCeSoir(jour);
      lecture = { jour, ouvre };
      return ouvre;
    } catch (e) {
      // Une ligne par jour pour la lecture de la journée, une par soir pour celle du créneau (revue de code, constat 8).
      if (premiereErreur(jour, dansLeCreneau ? 'creneau' : 'journee')) {
        d.journal.ecrire({ evenement: 'erreur', ...(dansLeCreneau ? { detail: 'creneau' as const } : {}), erreur: typeErreur(e) });
      }
      return null;
    }
  }

  /** Ce que le tour sait du soir `jour` (en tête) : la lecture du créneau, sinon la dernière lecture réussie du jour,
   *  sinon inconnu. Le journal dit une fois par soir un soir sans texte, et un soir inconnu. */
  async function etatDuSoir(jour: string): Promise<EtatDuSoir> {
    const lu = await lireLeSoir(jour, true);
    const ouvre = lu ?? (lecture?.jour === jour ? lecture.ouvre : null);
    if (ouvre === null) {
      if (soirInconnu !== jour) {
        soirInconnu = jour;
        d.journal.ecrire({ evenement: 'planificateur', detail: 'soir inconnu' });
      }
      return 'inconnu';
    }
    if (!ouvre && soirSansTexte !== jour) {
      soirSansTexte = jour;
      d.journal.ecrire({ evenement: 'planificateur', detail: 'aucun texte ce soir' });
    }
    return ouvre ? 'texte' : 'sans texte';
  }

  /** La lecture du calendrier dans la journée, hors du créneau (en tête) : au premier réveil du jour, puis à chaque réveil
   *  de 17h45 à 18h ; jamais deux à la fois. Ne lève jamais. */
  function prelireLeSoir(maintenant: Date): Promise<void> {
    if (!d.texteCeSoir || prelectureEnCours) return Promise.resolve();
    const jour = partiesParis(maintenant).dateISO;
    if (maintenant.getTime() >= instantParis(jour, 18, 0).getTime()) return Promise.resolve();
    if (lecture?.jour === jour && minutesParis(maintenant) < RELECTURE_DU_SOIR_MINUTES) return Promise.resolve();
    prelectureEnCours = true;
    return lireLeSoir(jour, false).then(() => undefined).finally(() => { prelectureEnCours = false; });
  }

  /** La note du jour des badges rares, lancée sans être attendue. La ligne en place, une ligne au journal (revue de la
   *  table des jours des badges, constat 4). Ne lève jamais : une erreur va au journal, et la note se retente au tour
   *  suivant. */
  function noterLeJourDesBadges(maintenant: Date): Promise<void> {
    const noter = d.jourDesBadges;
    if (!noter) return Promise.resolve();
    return (async () => {
      try {
        if (await noter(maintenant)) d.journal.ecrire({ evenement: 'planificateur', detail: 'jour des badges note' });
      } catch (e) {
        d.journal.ecrire({ evenement: 'erreur', erreur: typeErreur(e) });
      }
    })();
  }

  async function tic(): Promise<void> {
    // La génération de ce tour, avant tout `await` : coupé pendant une de ses lectures, le tour ne fait plus rien de neuf.
    const g = generation;
    const maintenant = d.horloge.maintenant();
    const soir = creneauDuSoir(maintenant);
    // Le jour des badges rares en tête, sans l'attendre (revue de la table des jours des badges, constat 3) : la ligne
    // s'écrit avant le message du soir, une seule insertion, et ne le retarde jamais. Un serveur qui tombe pendant
    // l'envoi l'a déjà écrite. Elle est attendue après le message, avant le ménage.
    const note = noterLeJourDesBadges(maintenant);
    // La lecture du calendrier dans la journée (hors du créneau), sans l'attendre avant la note.
    const prelecture = soir === null ? prelireLeSoir(maintenant) : Promise.resolve();
    // Une seule lecture du soir par tour, pour les deux files, et seulement si l'une des deux a à faire.
    const webAFaire = soir !== null && d.web !== undefined && d.web !== null && envoiWeb === null;
    const appleAFaire = soir !== null && d.envoyeur !== null && !envoiEnCours;
    if (soir !== null && (webAFaire || appleAFaire)) {
      if (appleAFaire) envoiEnCours = true;
      try {
        const etat = await etatDuSoir(soir);
        // La file web d'abord, sans l'attendre : elle ne retarde jamais celle d'Apple (en tête).
        if (etat !== 'inconnu' && g === generation && webAFaire) lancerLeWeb(soir, g, etat);
        if (etat !== 'inconnu' && g === generation && appleAFaire && d.envoyeur) await envoyerLeSoir(d.envoyeur, soir, g, etat);
      } catch (e) {
        d.journal.ecrire({ evenement: 'erreur', detail: 'envoi interrompu', erreur: typeErreur(e) });
      } finally {
        if (appleAFaire) envoiEnCours = false;
      }
    }
    // La note, lancée en tête : attendue ici, avant le ménage ; la lecture du jour aussi.
    await note;
    await prelecture;
    // Coupé pendant le message du soir ou pendant la note : ni ménage, ni compte des jours, ni démonstration ne
    // commencent. Ce qui a déjà commencé va au bout (CONTRAT.md, partie 13). Cette première garde sert le matin, pour un
    // arrêt pendant la note ; le soir, elle est une prudence, les créneaux du soir et du ménage ne se croisant jamais
    // (P-31, tenu par planificateur-sans-base.test.ts). Aucun test ne la voit. Les trois suivantes servent : un arrêt
    // pendant les titres ou le compte des jours (coupure-sans-base.test.ts, « le matin »).
    if (g !== generation) return;
    const jourMenage = creneauDuMenage(maintenant);
    if (jourMenage !== null && menageFait !== jourMenage && !menageEnCours
      && maintenant.getTime() - menageEchoueLe >= MENAGE_REESSAI_MS) {
      menageEnCours = true;
      try {
        if (d.titresEnAttente) {
          try {
            await d.titresEnAttente(maintenant);
          } catch (e) {
            d.journal.ecrire({ evenement: 'erreur', erreur: typeErreur(e) });
          }
        }
        if (g === generation) {
          menageEssaye = jourMenage;
          await menageDuJour(d.pools.menage, maintenant, jourMenage, d.journal);
          menageFait = jourMenage;
        }
      } catch (e) {
        menageEchoueLe = maintenant.getTime();
        d.journal.ecrire({ evenement: 'menage', erreur: typeErreur(e) });
      } finally {
        menageEnCours = false;
      }
    }
    if (g !== generation) return;
    // L'alerte au porteur : après l'essai du ménage de ce tour, s'il y en a eu un, jamais avant (en tête).
    if (d.alerte && jourMenage !== null && minutesParis(maintenant) >= ALERTE_DEBUT_MINUTES && menageEssaye === jourMenage
      && menageFait !== jourMenage && alerteFaite !== jourMenage && !menageEnCours && !alerteEnCours
      && maintenant.getTime() - alerteEchoueeLe >= MENAGE_REESSAI_MS) {
      alerteEnCours = true;
      try {
        await d.alerte(jourMenage, () => g === generation);
        alerteFaite = jourMenage;
      } catch (e) {
        alerteEchoueeLe = maintenant.getTime();
        d.journal.ecrire({ evenement: 'alerte', erreur: typeErreur(e) });
      } finally {
        alerteEnCours = false;
      }
    }
    if (g !== generation) return;
    if (d.joursAServir && jourMenage !== null && joursLus !== jourMenage && maintenant.getTime() - joursEchouesLe >= MENAGE_REESSAI_MS) {
      joursLus = jourMenage;
      try {
        const n = await d.joursAServir(maintenant);
        if (n < (d.seuilJours ?? 7)) d.journal.ecrire({ evenement: 'planificateur', detail: 'jours bientot epuises', nombre: n });
      } catch (e) {
        joursLus = null;
        joursEchouesLe = maintenant.getTime();
        d.journal.ecrire({ evenement: 'erreur', erreur: typeErreur(e) });
      }
    }
    if (g !== generation) return;
    if (d.demonstration && jourMenage !== null && demonstrationFaite !== jourMenage && !demonstrationEnCours
      && maintenant.getTime() - demonstrationEchoueeLe >= MENAGE_REESSAI_MS) {
      demonstrationEnCours = true;
      try {
        await d.demonstration(maintenant);
        demonstrationFaite = jourMenage;
      } catch (e) {
        demonstrationEchoueeLe = maintenant.getTime();
        d.journal.ecrire({ evenement: 'erreur', erreur: typeErreur(e) });
      } finally {
        demonstrationEnCours = false;
      }
    }
  }

  /** Le prochain réveil : toutes les 15 secondes pendant le créneau du soir ; sinon à 18h00 ou à 4h00 pile s'ils
   *  sont proches, et au plus tard dans une minute. */
  function delaiSuivant(maintenant: Date): number {
    if (creneauDuSoir(maintenant) !== null) return PAS_EN_CRENEAU_MS / vitesse;
    const t = maintenant.getTime();
    const jour = partiesParis(maintenant).dateISO;
    const cibles = [instantParis(jour, 18, 0), instantParis(ajouterJours(jour, 1), 18, 0), instantParis(jour, 4, 0),
      instantParis(ajouterJours(jour, 1), 4, 0)].map((x) => x.getTime()).filter((x) => x > t);
    const prochain = Math.min(...cibles);
    return Math.max(0, Math.min(prochain - t, PAS_HORS_CRENEAU_MS)) / vitesse;
  }

  function boucle(g: number): void {
    if (arrete || g !== generation) return;
    attente = minuteur.attendre(delaiSuivant(d.horloge.maintenant()), () => {
      void tic().finally(() => boucle(g));
    });
  }

  return {
    tic,
    demarrer() {
      if (!arrete) return;
      arrete = false;
      generation += 1;
      const g = generation;
      // Les envois retenus d'un autre soir que celui en cours ne partiront jamais : ils quittent la mémoire.
      const soir = creneauDuSoir(d.horloge.maintenant());
      retenus = retenus.filter((x) => x.jour === soir);
      retenusWeb = retenusWeb.filter((x) => x.jour === soir);
      // `nombre` : 1 si le message de 18h part, 0 s'il est coupé (pas de clé, ou en local) ; le ménage tourne toujours.
      d.journal.ecrire({ evenement: 'planificateur', detail: 'horloge en marche', nombre: d.envoyeur ? 1 : 0 });
      void tic().finally(() => boucle(g));
    },
    arreter() {
      arrete = true;
      generation += 1;
      attente?.annuler();
      attente = null;
      d.envoyeur?.fermer();
    },
    async attendreLeWeb() {
      await envoiWeb;
    },
    retenusEnMemoire: () => retenus.length + retenusWeb.length,
  };
}
