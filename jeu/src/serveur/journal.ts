// Origine : test-18h/src/journal.ts (REPRIS, 12 octobre 2026), copie adaptée : les listes fermées (événements,
// routes, détails) sont celles du jeu. Le mécanisme est inchangé.
// Un journal qui ne peut rien écrire de personnel (P-07) : chaque ligne n'a que des champs d'une liste fermée, et
// chaque texte vient d'une liste fermée ; aucune valeur reçue d'un téléphone, d'Apple ou de Google ne peut y entrer,
// par construction. Jamais : adresse internet, jeton d'appareil, identifiant, pseudo, adresse e-mail, code, contenu
// d'une demande. Scalingo garde ces journaux un an, hors d'atteinte de « Tout effacer » (P-07, vigilance).
//
// Les routes sont celles du contrat du jeu entier (jeu/CONTRAT.md, parties 2 et 7 ; les types `Routes` de
// jeu/src/contrat.ts), plus les navigations web (CONTRAT.md, 2.14) et `POST /api/recu`. La compilation vérifie que la
// liste et le contrat concordent dans les deux sens : une route ajoutée au contrat sans être ajoutée ici fait échouer
// `tsc` (`ROUTES_ALIGNEES`). Toute adresse qui n'est pas dans la liste s'écrit « (autre) ».

import type { Routes } from '../contrat.ts';
import { MOTIFS } from './controles-textes.ts';

const EVENEMENTS = [
  'demarrage', 'arret', 'migration', 'roles', 'reglages', 'requete', 'planificateur', 'envoi', 'connexion',
  'effacement', 'menage', 'erreur',
  // La coupure en un geste (coupure.ts ; CONTRAT.md, partie 13).
  'coupure',
  // L'alerte au porteur d'un jour sans ménage réussi (alerte.ts ; D-126 point 8).
  'alerte',
] as const;
export type Evenement = (typeof EVENEMENTS)[number];

/** Les routes JSON du contrat, dans l'ordre de `Routes` (jeu/src/contrat.ts). */
const ROUTES_DU_CONTRAT = [
  'GET /api/etat',
  'POST /api/lien', 'POST /api/creer', 'GET /api/accord', 'POST /api/accord', 'GET /api/entree', 'POST /api/entree/repondre',
  'GET /api/entree/bilan',
  'GET /api/compte', 'POST /api/compte/pseudo', 'POST /api/connexion/debut', 'POST /api/connexion/apple',
  'POST /api/connexion/echanger', 'POST /api/compte/email', 'POST /api/compte/code', 'GET /api/rejoindre',
  'POST /api/rejoindre',
  'GET /api/cercles', 'POST /api/cercle', 'POST /api/cercle/voir', 'POST /api/cercle/titres', 'POST /api/cercle/quitter',
  'POST /api/proche', 'POST /api/inviter/voir', 'POST /api/inviter', 'GET /api/miroir', 'POST /api/miroir/parier',
  'GET /api/aujourdhui', 'POST /api/deviner/ouvrir', 'POST /api/deviner/poser', 'POST /api/deviner/pourquoi',
  'POST /api/deviner/passer', 'POST /api/deviner/valider', 'POST /api/repondre/ouvrir', 'POST /api/repondre',
  'GET /api/revelation', 'POST /api/revelation/etape', 'POST /api/fiche', 'POST /api/vu',
  'GET /api/moi', 'GET /api/moi/titres', 'GET /api/moi/historique', 'GET /api/reglages', 'POST /api/message',
  'GET /api/droits', 'POST /api/tout-effacer', 'POST /api/deconnexion',
  'POST /api/reglages/pseudo', 'POST /api/reglages/mesures', 'GET /api/reglages/donnees',
  'POST /api/abonnement', 'POST /api/abonnement/web', 'POST /api/geste', 'POST /api/duree-raison', 'POST /api/compteur',
  'POST /dev/connexion', 'POST /dev/horloge',
] as const;

/** Vrai seulement si la liste ci-dessus et les clés de `Routes` sont exactement les mêmes : sinon `tsc` refuse
 *  l'affectation de `true`, et le contrôle du code échoue. */
type Egales<A, B> = [A] extends [B] ? ([B] extends [A] ? true : false) : false;
export const ROUTES_ALIGNEES: Egales<(typeof ROUTES_DU_CONTRAT)[number], keyof Routes> = true;

/** Les routes, sous forme de modèle : celles du contrat, `POST /api/recu` (l'extension de réception, hors de
 *  `Routes`), les navigations web (CONTRAT.md, 2.14) et les fichiers de ces pages. Toute autre adresse s'écrit
 *  « (autre) ». La porte web (CONTRAT.md, partie 12) ajoute ses deux pages, la page qui tire les clés de son message,
 *  et ses fichiers (« GET (fichier) ») : réglage VOIE_WEB éteint, elles s'écrivent « (autre) », comme toute adresse
 *  inconnue (serveur.ts). La coupure en un geste (CONTRAT.md, partie 13) ajoute sa page et son échange ; un serveur
 *  monté sans elle (des tests) les écrit « (autre) ». */
export const ROUTES = [
  ...ROUTES_DU_CONTRAT,
  'POST /api/recu',
  'GET /', 'GET /confidentialite', 'GET /invitation', 'GET /.well-known/apple-app-site-association',
  'POST /connexion/google/retour', 'GET (fichier)',
  'GET /jouer/', 'GET /jouer/connexion', 'GET /preparer-message',
  'GET /coupure', 'POST /coupure',
  '(autre)',
] as const;
export type Route = (typeof ROUTES)[number];

const DETAILS = [
  'pret', 'reglages incomplets', 'reglages refuses', 'pas de base', 'migrations jouees', 'migration modifiee',
  'roles prets', 'repli', 'horloge arretee', 'creneau', 'abonnement retire', 'service refuse', 'envoi interrompu',
  'compte efface', 'provisoire efface', 'echeances effacees', 'effacement verifie', 'base non vide', 'refus code', 'trop d essais',
  'origine refusee', 'refus fournisseur', 'jeton refuse', 'reussie', 'signal',
  // Étape 1, travail D : le serveur, la connexion Apple, l'envoi vers Apple, le planificateur.
  'horloge en marche', 'soir fini', 'menage deja passe', 'compte porteur', 'compte inconnu', 'connexion expiree',
  'verificateur faux', 'cles apple', 'trop de demandes', 'pas encore construit', 'mise a jour requise',
  // Le mode préparation (preparation.ts) : la seule ligne qu'il écrive au démarrage.
  'mode preparation',
  // Le témoin des clés (src/base/temoin.ts) : rangé au premier démarrage normal ; une clé changée depuis.
  'temoin des cles enregistre', 'cles changees',
  // L'import des textes au démarrage (étape 2, travail 2-1 ; src/serveur/textes.ts) : son issue ; en cas de refus, le
  // champ `erreur` porte le seul numéro du contrôle (« C30 »), jamais un texte ; le champ `motif`, son motif, tiré de la
  // liste fermée des contrôles (controles-textes.ts, `MOTIFS` ; D-166 point 3), jamais une valeur du lot.
  'textes importes', 'textes inchanges', 'textes refuses',
  // Le lot de lancement (D-075) : des jours ouverts restés vides, ou que le gel des soirs vides garde vides, sautés à
  // l'allongement (textes.ts) ; moins de sept jours à servir, dit chaque jour (planificateur.ts) ; un soir sans texte
  // qui s'ouvre (D-198 : le message ne part qu'à qui quelque chose se révèle) ; le nombre d'abonnements, par Apple ou
  // par le web, à qui rien ne se révèle ce soir-là, et à qui rien ne part ; un soir dont le calendrier n'a pas pu se
  // lire, ni dans la journée ni à 18h : rien ne part tant qu'il ne se lit pas.
  'jours sautes', 'jours bientot epuises', 'aucun texte ce soir', 'rien a reveler', 'rien a reveler web', 'soir inconnu',
  // Le compte (étape 2, travail 2-3 ; connexion.ts) : un compte Google d'organisation refusé (P-41).
  'compte organisation',
  // « Tout effacer » (étape 2, travail 2-9 ; revocation.ts) : la révocation chez Apple, faite ou non ; la raison d'un
  // échec va dans `erreur`, tirée d'une liste fermée (`RAISONS_REVOCATION`), jamais une réponse d'Apple.
  'revocation faite', 'revocation echouee',
  // La porte web (D-094 ; CONTRAT.md, partie 12) : allumée au démarrage (`nombre` : 1 si les clés de son message sont
  // lues, 0 sinon), ou impossible (la page de l'application n'a pas la forme attendue) ; un message parti par le web, le
  // soir ou à une arrivée ; un abonnement retiré parce que le service a répondu 404 ou 410 ; la fin des envois du soir.
  'porte web', 'porte web impossible', 'creneau web', 'arrivee web', 'abonnement web retire', 'soir web fini',
  // La coupure en un geste (D-102 ; coupure.ts) : un changement d'état vu par ce serveur ; un lien faux, retiré ou mal
  // formé, sur la ligne de sa demande. Jamais le jeton, ni son empreinte.
  'jeu coupe', 'jeu rouvert', 'lien de coupure refuse',
  // Le ménage (lot 7 ; revue de code du second tour, note 5) : l'effacement des cercles restés vides a échoué ; la passe
  // a gardé tout le reste, et le ménage suivant réessaie. Le type de l'erreur dans `erreur`, jamais un identifiant.
  // Réussi, son nombre dans `nombre` (intégration 3, revue de code de la partie 3, constat 1), jamais un identifiant.
  'cercles vides non effaces', 'cercles vides effaces',
  // L'alerte au porteur (alerte.ts) : partie, avec le nombre d'appareils qui l'ont acceptée ; pas partie, faute d'un
  // seul compte désigné par ALERTE_PORTEUR (`nombre` : 0 ou 2, les comptes trouvés ; le réglage par son nom, jamais sa
  // valeur), faute d'envoyeur sur ce serveur (ni clé d'Apple ni porte web, ou en local), ou faute d'appareil de ce
  // compte qui reçoive les messages du jeu. Comme l'essai (revue de code du douzième tour, remarque 4).
  'alerte envoyee', 'alerte sans compte', 'alerte sans envoyeur', 'alerte sans appareil',
  // Les jours des badges rares (badges.ts ; revue de la table des jours des badges, constat 4) : au démarrage, la garde
  // en place (`nombre` : 1 en ligne, 0 sans garde, en local) ; une fois par jour, la ligne du jour en place, notée par ce
  // serveur (planificateur.ts). Jamais le jour lui-même.
  'garde des badges', 'jour des badges note',
] as const;
export type Detail = (typeof DETAILS)[number];

export type Ligne = {
  evenement: Evenement;
  route?: Route;
  statut?: number;
  duree_ms?: number;
  requete?: string; // numéro tiré au hasard, propre à la requête
  erreur?: string; // type d'erreur, jamais son message (voir typeErreur)
  detail?: Detail;
  nombre?: number;
  manquants?: string[]; // noms de réglages manquants ou refusés (des noms de variables, jamais des valeurs)
  motif?: string; // motif d'un refus d'import des textes, de la liste fermée `MOTIFS`, jamais une valeur du lot
};

export type Journal = { ecrire(l: Ligne): void };

const NOMS_REGLAGES = /^[A-Z][A-Z0-9_]{0,63}$/;
const NUMERO_REQUETE = /^[0-9a-f]{8}$/;
const TYPE_ERREUR = /^[A-Za-z0-9_:.-]{1,60}$/;

/** Nettoie une ligne : tout ce qui n'est pas dans la liste fermée est retiré ou remplacé. */
export function assainir(l: Ligne): Record<string, unknown> {
  const sortie: Record<string, unknown> = {};
  sortie.evenement = (EVENEMENTS as readonly string[]).includes(l.evenement) ? l.evenement : 'erreur';
  if (l.route !== undefined) sortie.route = (ROUTES as readonly string[]).includes(l.route) ? l.route : '(autre)';
  if (Number.isInteger(l.statut)) sortie.statut = l.statut;
  if (typeof l.duree_ms === 'number' && Number.isFinite(l.duree_ms)) sortie.duree_ms = Math.round(l.duree_ms);
  if (l.requete !== undefined && NUMERO_REQUETE.test(l.requete)) sortie.requete = l.requete;
  if (l.erreur !== undefined) sortie.erreur = TYPE_ERREUR.test(l.erreur) ? l.erreur : 'autre';
  if (l.detail !== undefined && (DETAILS as readonly string[]).includes(l.detail)) sortie.detail = l.detail;
  if (Number.isInteger(l.nombre)) sortie.nombre = l.nombre;
  if (Array.isArray(l.manquants)) sortie.manquants = l.manquants.filter((n) => NOMS_REGLAGES.test(n));
  if (l.motif !== undefined) sortie.motif = (MOTIFS as readonly string[]).includes(l.motif) ? l.motif : 'autre';
  return sortie;
}

export function creerJournal(sortie: (texte: string) => void = (t) => process.stdout.write(t)): Journal {
  return {
    ecrire(l: Ligne) {
      sortie(JSON.stringify(assainir(l)) + '\n');
    },
  };
}

/** Le type d'une erreur, sans son message : un code d'erreur PostgreSQL (dont nos codes « EL… »), un code de
 *  bibliothèque, ou une classe connue. **Jamais une donnée dans le `code` d'une erreur** (Juridique,
 *  docs/etape-6/rapports/alerte-porteur-menage-juridique.md, partie 3 ; D-126 point 8 b) : le filtre ci-dessous
 *  laisserait passer un code de forme fixe fait d'une donnée (« MARIE », cinq capitales ; « ELODIE »). La garantie vient
 *  de ce que nos codes sont des constantes : c'est ce mot qui part chez l'équipe un jour sans ménage. Une revue le
 *  vérifie à chaque changement du ménage. */
export function typeErreur(e: unknown): string {
  if (e && typeof e === 'object') {
    const o = e as { code?: unknown; name?: unknown };
    // Codes PostgreSQL (« 23505 », « EL034 ») et codes de oauth4webapi (« OAUTH_RESPONSE_IS_NOT_CONFORM ») : des constantes.
    if (typeof o.code === 'string' && /^([0-9A-Z]{5}|OAUTH_[A-Z_]{1,50}|ERR_[A-Z_]{1,50}|E[A-Z]{2,20})$/.test(o.code)) {
      return o.code;
    }
    const classes = ['TypeError', 'RangeError', 'SyntaxError', 'AbortError', 'TimeoutError', 'Error'];
    if (typeof o.name === 'string' && classes.includes(o.name)) return o.name;
  }
  return 'autre';
}
