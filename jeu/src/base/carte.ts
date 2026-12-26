// La carte des données de la base du jeu (P-04 ; docs/etape-6/donnees.md, partie 4) : chaque table, chaque colonne,
// son usage et sa forme. Une colonne absente de cette carte n'a pas le droit d'exister : un test compare la base
// réelle à la carte, colonne par colonne (tests/socle/carte.test.ts).
//
// Usages (D-042, point 2 ; D-052, point 2) : 1 faire tourner le jeu ; 2 la part de « aucune » ; 3 les mesures sur les
// gestes ; 4 la sécurité ; 5 régler les seuils du jeu. « public » : données de l'Assemblée ; « technique » : sans
// aucune donnée de joueur (la tâche du jour, le témoin des clés, la mémoire des migrations).
//
// Formes : ce qu'une colonne peut contenir. Aucune ne peut porter un nom, une adresse e-mail ou une adresse internet :
// les seules colonnes de texte libre sont le pseudo et le nom du cercle, et la base y refuse « @ », « / », « : » et
// les adresses IP ; les autres textes sont des empreintes hexadécimales, des valeurs d'une liste fermée ou des
// numéros de texte, tous contraints par la base.
//
// Ce qui reste lisible en clair dans une copie de la base et dit quelque chose des réponses (dérivés acceptés pour le
// test par Juridique, relecture du 16 octobre 2026, à reporter dans docs/etape-6/donnees.md, partie 4). Ce sont
// probablement des données de l'art. 9, couvertes par le même accord que les réponses ; aucune ne dit un camp à elle
// seule. Les réponses et le « pourquoi » des cartes sont chiffrés (P-02) ; restent en clair :
// - carte.verdict avec carte.visage_membre_id : « juste » dit que le devineur a reconnu l'auteur ; « jumeau » dit que
//   le membre désigné a donné exactement la même réponse que l'auteur (D-024), ce que la révélation montre au devineur.
//   Au départ du membre désigné après 18h, « jumeau » devient « juste » (D-067 ; migration 0002) ;
// - carte.qui_et_pourquoi (usage 1, forme « booleen », durée de sa carte : comme les réponses) : la carte « qui et
//   pourquoi » n'est servie que si la raison de l'auteur n'est pas « aucune » ; une manche sans cette carte dit que
//   toutes les raisons servies étaient « aucune » ;
// - titre, sorte « pas_de_cote » : la réponse de son titulaire à ce texte allait contre son curseur, donc son côté
//   (fuite voulue par le §4 : le badge est annoncé au cercle ; regles.md, section 9). Effacé au départ de son
//   titulaire (D-066, point 1) ; premier candidat au chiffrement à la version publique ;
// - temperament : une part des réponses d'un joueur sur deux mois (règle 13 : L'Original, souvent seul de son côté ;
//   Le Pont, souvent neutre sur les textes qui divisent ; Le Mesuré, souvent neutre ; Le Tranché, souvent « Très … ») ;
// - portrait_dimanche.nettes : les tensions que la phrase de la semaine a déjà annoncées au joueur (« tu choisis le
//   plus souvent… », règle 18, D-122), encore nettes à la lecture qui les écrit, sans leur sens (une ligne par joueur ;
//   le nom de la colonne date d'avant D-122) ; portrait_dimanche.nettes_avant : celles d'entre elles annoncées avant le
//   dimanche de la ligne, même durée que la ligne ;
// - compte_semaine, compte_texte_cercle : des comptes de cartes justes, fausses ou passées, sans aucune position.
// - miroir.trouves (migration 0006) : combien des trois réponses d'entrée de l'invité le créateur a trouvées, par leur
//   côté, comme le score du défi ; il part avec ce score (déclencheur miroir_apres_score).
// L'avis du cercle n'est pas gardé : il se calcule à la lecture (CONTRAT.md, partie 3).
//
// Les durées ci-dessous sont celles de « Qui, durée, droits », version publique (docs/etape-6/sortie/juridique.md, 2.1,
// « Combien de temps » ; D-075 met fin au test et à la borne de D-061, point 2). Toute donnée de joueur vit au plus
// tant que son compte existe : « Tout effacer » l'efface tout de suite ; 12 mois sans ouverture effacent le compte
// comme « Tout effacer » (D-045, point 1 : pas encore déclenché, à construire avant décembre 2027, juridique.md, 2.3,
// point 3) ; si Elenchos s'arrête, tout est effacé, annoncé dans le jeu au moins un mois avant. « Valable N minutes »
// est une validité : la ligne part à la passe du ménage qui suit (P-31 ; src/base/menage.ts).

import type pg from 'pg';

export type Usage = 1 | 2 | 3 | 4 | 5 | 'public' | 'technique';
export type Forme =
  | 'identifiant' // uuid tiré au hasard
  | 'reference' // uuid d'une autre ligne
  | 'empreinte' // 64 chiffres hexadécimaux (HMAC ou SHA-256)
  | 'jeton_appareil' // hexadécimal : l'adresse technique d'Apple pour le message de 18h
  | 'jeton_web' // le chemin de l'adresse du service de Chrome pour le message de 18h (« /fcm/send/… », jamais l'hôte)
  | 'aleatoire' // base64url ou identifiant opaque tiré par le serveur ou l'application (nonce, défi, étape)
  | 'liste' // une valeur d'une liste fermée
  | 'texte_id' // « T01 »
  | 'date' | 'instant' | 'entier' | 'booleen'
  | 'chiffre' // chiffré par le programme (P-02) : une réponse, 31 octets ; le « pourquoi » d'une carte, 30 octets ;
  //             avec la raison écrite (src/base/brouillons), une phrase, 351 octets, et une ligne de la trace, 69 octets
  | 'pseudo' | 'intitule' | 'rond' // texte court, saisi par le joueur, contraint
  | 'contenu_public' // jsonb, contenu de l'Assemblée
  | 'nom_migration'; // « 0001-tables.sql »

export type Table = { usage: Usage; duree: string; colonnes: Record<string, Forme> };

export const CARTE: Record<string, Table> = {
  texte: {
    usage: 'public', duree: 'Tant que le texte est gardé',
    colonnes: { id: 'texte_id', role: 'liste', tension: 'liste', sens: 'entier', contenu: 'contenu_public',
      empreinte: 'empreinte', erratum: 'contenu_public', retire_des_portraits_le: 'date' },
  },
  calendrier: { usage: 'public', duree: 'Tant que le texte est gardé', colonnes: { jour: 'date', texte_id: 'texte_id' } },
  // Les versions remplacées d'un texte ouvert (la migration des versions ; règle 20) : la ligne de `texte` telle
  // qu'elle était avant une correction, et le jour de jeu de cette correction. Un calcul daté lit la version de son
  // jour (badges.ts, `texteAu`).
  texte_version: {
    usage: 'public', duree: 'Tant que le texte est gardé',
    colonnes: { texte_id: 'texte_id', remplacee_le: 'date', tension: 'liste', sens: 'entier', contenu: 'contenu_public',
      empreinte: 'empreinte', erratum: 'contenu_public' },
  },
  carte_accord: {
    usage: 'public', duree: 'Tant qu’un accord s’y rapporte',
    colonnes: { version: 'entier', empreinte: 'empreinte', nouvel_accord: 'booleen' },
  },
  joueur: {
    usage: 1, duree: 'Tant que le compte existe ; 12 mois sans ouverture : effacé comme par « Tout effacer » (D-045, point 1 ; pas encore déclenché, juridique.md, 2.3, point 3) ; joueur provisoire : 7 jours au plus',
    colonnes: { id: 'identifiant', etat: 'liste', pseudo: 'pseudo', pseudo_comparaison: 'pseudo', cree_le: 'instant' },
  },
  identite: {
    usage: 1, duree: 'Tant que le compte existe',
    colonnes: { voie: 'liste', empreinte: 'empreinte', joueur_id: 'reference' },
  },
  session: {
    usage: 4, duree: 'Jusqu’à la déconnexion de l’appareil ou l’échéance : 30 jours après la dernière ouverture, jamais au-delà du compte ; joueur provisoire : 7 jours au plus',
    colonnes: { id: 'identifiant', empreinte: 'empreinte', joueur_id: 'reference', expire_le: 'instant' },
  },
  connexion_en_cours: {
    usage: 4, duree: 'Valable 10 minutes ; effacée à son usage, sinon à la passe suivante du ménage',
    colonnes: { id: 'identifiant', voie: 'liste', but: 'liste', nonce: 'aleatoire', etat_google: 'aleatoire',
      verificateur_google: 'aleatoire', defi: 'aleatoire', joueur_id: 'reference', expire_le: 'instant',
      // La porte web (migration 0012) : « web » pour une connexion par Google commencée dans un navigateur, vide sinon.
      porte: 'liste' },
  },
  // Le code de retour de Google (migration 0008, travail 2-3) : l'empreinte de l'identité Google et le but, ou un refus ;
  // `joueur_id` est le joueur provisoire qui a commencé la connexion (le compte n'est créé ou retrouvé qu'à l'échange).
  code_retour: {
    usage: 4, duree: 'Valable une minute ; effacé à son usage, sinon à la passe suivante du ménage',
    colonnes: { empreinte: 'empreinte', defi: 'aleatoire', joueur_id: 'reference', refus: 'liste', expire_le: 'instant',
      identite: 'empreinte', but: 'liste' },
  },
  code_email: {
    usage: 4, duree: 'Valable 15 minutes, une fois, 5 essais ; ligne gardée 24 heures au plus pour limiter les demandes par adresse, puis effacée par le ménage',
    colonnes: { id: 'identifiant', empreinte_adresse: 'empreinte', empreinte_code: 'empreinte', cree_le: 'instant',
      expire_le: 'instant', essais: 'entier' },
  },
  consentement: {
    usage: 1, duree: 'Tant que le compte existe',
    colonnes: { id: 'identifiant', joueur_id: 'reference', version: 'entier', donne_le: 'instant', quinze_ans_et_plus: 'booleen' },
  },
  cercle: {
    usage: 1, duree: 'Tant qu’il a un membre',
    colonnes: { id: 'identifiant', intitule: 'intitule', entree_1: 'texte_id', entree_2: 'texte_id', entree_3: 'texte_id' },
  },
  membre: {
    usage: 1, duree: 'Jusqu’au départ du cercle ou à l’effacement',
    colonnes: { id: 'identifiant', cercle_id: 'reference', joueur_id: 'reference', rond: 'rond', createur: 'booleen',
      arrive_le: 'instant' },
  },
  invitation: {
    usage: 1, duree: 'Lien jamais servi : valable 7 jours, effacé au ménage qui suit ; il part plus tôt si l’invitant quitte le cercle ou efface tout. Servi : tant que l’invitant est dans le cercle, sans plus désigner personne après le départ ou l’effacement de l’invité ; ne fait lire l’invité que pendant les 7 jours qui suivent sa liaison. Lien de créateur : valable 7 jours, servi ou non. Lien de relecture (migration 0009) : jamais lié, sert plusieurs fois, effacé à son échéance (30 jours). Score du défi : jusqu’à la lecture de l’annonce par l’invitant, sinon jusqu’au premier passage du ménage qui suit les 7 jours après la liaison (passé ces 7 jours, l’annonce ne se montre plus), effacé avec l’invité ou à son départ',
    colonnes: { id: 'identifiant', sorte: 'liste', empreinte_jeton: 'empreinte', cercle_id: 'reference',
      invitant_membre_id: 'reference', accord_invitant_version: 'entier', accord_invitant_le: 'instant',
      expire_le: 'instant', lie_le: 'instant', invite_joueur_id: 'reference', score_entree: 'entier' },
  },
  miroir: {
    usage: 1, duree: 'Aussi longtemps que le score du défi du lien qu’il suit, et effacé avec lui : à la lecture de l’annonce par le créateur, sinon au premier passage du ménage qui suit les 7 jours après la liaison ; aussi au départ ou à l’effacement de l’invité (migration 0006) ; ou au départ du créateur. Passé ces 7 jours, il ne se montre plus au créateur ; entre ces 7 jours et ce passage, seul le fichier « Emporter mes données » du créateur le donne encore',
    colonnes: { invitation_id: 'reference', cercle_id: 'reference', devineur_membre_id: 'reference', faits: 'entier',
      trouves: 'entier' },
  },
  // Le défi en cours (migration 0007, travail 2-2) : le lien d'un joueur provisoire entre son accord et sa première
  // réponse ; pour un compte qui relève le défi d'un autre cercle (règle 15), combien de textes il a déjà devinés.
  defi_en_cours: {
    usage: 1, duree: 'Joueur provisoire : jusqu’à sa première réponse (le lien est alors lié à lui), sinon effacé avec lui, à l’échéance de ses 7 jours. Compte : jusqu’à Rejoindre ; 7 jours après la liaison du lien, il ne se lit plus, et part au premier passage du ménage qui suit ; entre ces 7 jours et ce passage, seul le fichier « Emporter mes données » du joueur le donne encore ; effacé aussi avec le joueur, ou avec le lien',
    colonnes: { joueur_id: 'reference', empreinte_jeton: 'empreinte', faits: 'entier' },
  },
  // Le cercle de démonstration du relecteur d'Apple (migration 0009, travail 2-10 ; P-19 a) : la marque du cercle, et
  // l'heure de sa naissance ; la marque de chacun de ses quatre joueurs inventés, et son rang (le personnage dont il tient
  // ses réponses inventées). Pas des données personnelles : les joueurs marqués n'existent pas.
  demonstration_cercle: {
    usage: 1, duree: 'Tant que le cercle a une vraie personne (son relecteur, membre ou joueur provisoire) : effacée avec le cercle au départ de la dernière (Tout effacer, Effacer mes réponses, joueur provisoire effacé à 7 jours, outil du porteur) ; le compte du relecteur part au plus 30 jours après la naissance',
    colonnes: { cercle_id: 'reference', nait_le: 'instant' },
  },
  demonstration_joueur: {
    usage: 1, duree: 'Comme son cercle de démonstration : effacée avec le joueur inventé, que le rangement efface avec le cercle',
    colonnes: { joueur_id: 'reference', cercle_id: 'reference', rang: 'entier' },
  },
  // La marque du relecteur (migration 0022 ; P-19 a) : le joueur provisoire qui a fait naître un cercle de démonstration
  // par le lien de relecture, devenu compte ou non, et la naissance de son premier cercle. Elle seule le retrouve après
  // « Quitter », qui range ce cercle. Une vraie personne (le relecteur d'Apple), mais aucune donnée sur lui : un
  // identifiant tiré au hasard et une heure.
  demonstration_relecteur: {
    usage: 1, duree: 'Tant que le compte du relecteur existe, et effacée avec lui : par l’outil du porteur à la fin de la relecture, au plus 30 jours après la naissance de son premier cercle (le module du matin), par Tout effacer, ou avec le joueur provisoire effacé à 7 jours',
    colonnes: { joueur_id: 'reference', nait_le: 'instant' },
  },
  reponse: {
    usage: 1, duree: 'Tant que le compte existe ; au départ d’un cercle, elles quittent ce cercle',
    colonnes: { joueur_id: 'reference', texte_id: 'texte_id', moment: 'liste', chiffre: 'chiffre', en_retard: 'booleen',
      consentement_id: 'reference' },
  },
  manche: {
    usage: 1, duree: 'Comme les réponses (cercle_regarde : un verrou ; le geste se compte au moment où il a lieu ; validee : un booléen, sans heure)',
    colonnes: { id: 'identifiant', cercle_id: 'reference', devineur_membre_id: 'reference', jour: 'date',
      texte_id: 'texte_id', validee: 'booleen', cercle_regarde: 'booleen' },
  },
  carte: {
    usage: 1, duree: 'Comme les réponses ; une carte part avec son auteur, le visage d’un partant se vide',
    colonnes: { id: 'identifiant', manche_id: 'reference', cercle_id: 'reference', ordre: 'entier',
      auteur_membre_id: 'reference', qui_et_pourquoi: 'booleen', visage_membre_id: 'reference', pourquoi: 'chiffre',
      passee: 'booleen', videe_par_depart: 'booleen', verdict: 'liste' },
  },
  journee_cercle: {
    usage: 1, duree: 'Tant que le cercle existe',
    colonnes: { cercle_id: 'reference', jour: 'date', eveille: 'booleen', titres_calcules: 'booleen' },
  },
  compte_semaine: {
    usage: 1, duree: 'La semaine en cours et la précédente (ménage) ; partent au départ du cercle',
    colonnes: { cercle_id: 'reference', membre_id: 'reference', semaine: 'date', points: 'entier',
      raisons_trouvees: 'entier', tentatives_subies: 'entier', erreurs_subies: 'entier', jours_avec_cartes: 'entier',
      erreurs_faites: 'entier', passes_faites: 'entier', textes_repondus: 'entier' },
  },
  compte_texte_cercle: {
    usage: 1, duree: 'Jusqu’au lundi 18h qui suit sa semaine, comptée au jour où le texte se devine : la surprise de la semaine est alors figée dans les titres (ménage) ; restent au départ d’un auteur',
    colonnes: { cercle_id: 'reference', texte_id: 'texte_id', attributions: 'entier', fausses: 'entier' },
  },
  titre: {
    usage: 1, duree: 'Tant que le cercle existe ; sous « un ancien membre » après un départ (D-045), sauf Le Pas de Côté, effacé au départ de son titulaire (D-066, point 1)',
    colonnes: { id: 'identifiant', cercle_id: 'reference', sorte: 'liste', jour: 'date', membre_id: 'reference',
      texte_id: 'texte_id' },
  },
  temperament: {
    usage: 1, duree: 'Tant qu’il est tenu ; Le Mesuré et Le Tranché, tant que la personne a au moins un cercle (« Quitter » les efface au départ du dernier)',
    colonnes: { id: 'identifiant', sorte: 'liste', joueur_id: 'reference', cercle_id: 'reference',
      membre_id: 'reference', depuis: 'date' },
  },
  portrait_dimanche: {
    usage: 1, duree: 'Une ligne par joueur, réécrite à chaque révélation du dimanche qu’il ouvre. nettes : les tensions que sa phrase de la semaine lui a déjà annoncées, encore nettes à cette lecture ; une tension qui ne l’est plus en sort à la réécriture suivante. nettes_avant : celles d’entre elles annoncées avant le dimanche de la ligne, qui ne servent que jusqu’au lundi 18h. Effacée avec le joueur',
    colonnes: { joueur_id: 'reference', jour: 'date', nettes: 'entier', nettes_avant: 'entier' },
  },
  vu: {
    usage: 1, duree: 'Sans heure. Révélation : jusqu’au 18h suivant (ménage). Objets d’un cercle : jusqu’au départ de ce cercle. Barre pleine, l’écran d’arrêt « Elenchos s’arrête le … » (objet fin_du_test, migration 0010) : tant que le compte existe. La marque d’avoir quitté au moins un cercle, sans dire lequel ni quand (objet cercle_quitte, posé par le serveur au départ du dernier cercle, migration de « Quitter ») : jusqu’à ce qu’il soit de nouveau dans un cercle (migration des départs), ou avec le compte. La nouvelle carte d’accord montrée à un compte et pas acceptée (objet carte, sans jour ni cercle, migration des départs) : jusqu’à l’accord, dans sa transaction, ou avec le compte ; tant qu’elle est là et que l’accord n’est pas à jour, le message de 18h ne part pas vers lui',
    colonnes: { joueur_id: 'reference', objet: 'liste', jour: 'date', cercle_id: 'reference' },
  },
  repondre_ouvert: {
    usage: 1, duree: 'Jusqu’à 18h10 le jour où le texte se ferme (règle 6 ; ménage). Après la réponse (durée de la raison comptée) ou un refus après 18h, l’heure devient celle de la fermeture du texte : le verrou qui compte l’une ou l’autre une fois (2-6)',
    colonnes: { joueur_id: 'reference', texte_id: 'texte_id', ouvert_le: 'instant' },
  },
  reprise_revelation: {
    usage: 1, duree: 'Du 18h au 18h suivant (ménage)',
    colonnes: { joueur_id: 'reference', jour: 'date', etape: 'aleatoire' },
  },
  abonnement: {
    usage: 1, duree: 'Jusqu’au retrait, à la déconnexion de l’appareil, à l’effacement, ou au refus d’Apple',
    colonnes: { id: 'identifiant', joueur_id: 'reference', session_id: 'reference', jeton: 'jeton_appareil' },
  },
  message_coupe: {
    usage: 1, duree: 'Jusqu’à ce que le joueur le rallume, ou à l’effacement',
    colonnes: { joueur_id: 'reference' },
  },
  mesures_refusees: {
    usage: 1, duree: 'Tant que le compte existe, ou jusqu’à ce que le joueur retire son refus (art. 21 ; D-066, point 3)',
    colonnes: { joueur_id: 'reference' },
  },
  envoi: {
    usage: 1, duree: 'Usages 1 (un envoi par soir) et 3 (message reçu). 7 jours (ménage), puis seulement des totaux par jour, comptés à l’envoi et à la réception (D-066, point 4)',
    colonnes: { id: 'identifiant', abonnement_id: 'reference', sorte: 'liste', jour: 'date', envoye_a: 'instant',
      reponse_code: 'entier', recu_a: 'instant' },
  },
  // La porte web (migration 0012 ; D-094) : l'abonnement d'un navigateur au message de 18h, et ses envois. Le service
  // est toujours celui de Chrome (`https://fcm.googleapis.com`) : seul le chemin est gardé. Les deux clés chiffrent le
  // message pour ce seul navigateur (P-06) : la clé publique qu'il a tirée, et son secret.
  abonnement_web: {
    usage: 1, duree: 'Jusqu’au retrait, à la déconnexion de l’appareil, à l’effacement, ou au refus du service du navigateur',
    colonnes: { id: 'identifiant', joueur_id: 'reference', session_id: 'reference', jeton_web: 'jeton_web', cle_publique: 'aleatoire',
      cle_auth: 'aleatoire' },
  },
  envoi_web: {
    usage: 1, duree: 'Usages 1 (un envoi par soir) et 3 (message reçu). 7 jours (ménage), puis seulement des totaux par jour, comptés à l’envoi et à la réception (D-066, point 4)',
    colonnes: { id: 'identifiant', abonnement_web_id: 'reference', sorte: 'liste', jour: 'date', envoye_a: 'instant',
      reponse_code: 'entier', recu_a: 'instant' },
  },
  compte_aucune: {
    usage: 2, duree: 'Pas encore écrit, tant que les joueurs sont peu nombreux (D-066, point 2 ; D-075) ; anonyme ; sa durée sera écrite dans « Qui, durée, droits » avant son premier calcul (juridique.md, 2.1)',
    colonnes: { texte_id: 'texte_id', reponses: 'entier', aucune: 'entier' },
  },
  compteur: { usage: 3, duree: 'Sans limite : anonyme (des totaux par jour, sans personne)', colonnes: { sorte: 'liste', jour: 'date', nombre: 'entier' } },
  histogramme_raison: {
    usage: 3, duree: 'Sans limite : anonyme (P-40)',
    colonnes: { semaine: 'date', tranche: 'entier', nombre: 'entier' },
  },
  total_mesure: {
    usage: 3, duree: 'Sans limite : anonyme ; trois comptes de mi-bêta (usage 5, tirés des réponses) : pas encore écrits, tant que les joueurs sont peu nombreux (D-066, point 2 ; D-075), leur durée sera écrite dans « Qui, durée, droits » avant leur premier calcul (juridique.md, 2.1)',
    colonnes: { periode: 'date', sorte: 'liste', numerateur: 'entier', denominateur: 'entier', joueurs: 'entier' },
  },
  apport_mesure: {
    usage: 3, duree: 'Jusqu’à la fin de sa période (ménage) : le verrou qui fait compter des joueurs distincts (D-066, point 4)',
    colonnes: { joueur_id: 'reference', periode: 'date', sorte: 'liste' },
  },
  effacement: {
    usage: 4, duree: 'Plus longue rotation des sauvegardes, plus 5 jours (P-32) ; joueurs provisoires effacés par le ménage compris ; lu avant toute restauration',
    colonnes: { joueur_id: 'identifiant', efface_le: 'date' },
  },
  depart: {
    usage: 4, duree: 'Plus longue rotation des sauvegardes, plus 5 jours (P-32, élargi aux départs) : 35 jours après le départ (ménage) ; effacé avec le joueur par « Tout effacer » ; lu avant toute restauration (migration des départs, lot 7) ; ses lignes à lui, dans son fichier « Emporter mes données », sans le numéro ni le nom du cercle, ni le numéro de la place',
    colonnes: { membre_id: 'identifiant', joueur_id: 'identifiant', cercle_id: 'identifiant', parti_le: 'date' },
  },
  tache_du_jour: {
    usage: 'technique', duree: '7 jours (ménage) : le verrou « une fois par jour » du ménage (migration 0004) ; et, un jour sans ménage réussi, la marque posée avant l’alerte au porteur, pour qu’elle ne parte qu’une fois ce jour-là (src/serveur/alerte.ts). L’alerte va au seul compte que désigne le réglage ALERTE_PORTEUR, posé par le porteur chez l’hébergeur, jamais en base ni dans le dépôt, jamais transmis à l’équipe ; il contient l’instant de création du compte du porteur',
    colonnes: { tache: 'liste', jour: 'date' },
  },
  temoin_cle: {
    usage: 'technique', duree: 'Tant que la base existe : il part avec elle. Une empreinte à sens unique de CLE_REPONSES et une de CLE_IDENTITES, qui ne permettent pas de retrouver les clés (migration 0005 ; src/base/temoin.ts)',
    colonnes: { cle: 'liste', empreinte: 'empreinte' },
  },
  coupure: {
    usage: 'technique', duree: 'Tant que la base existe : une seule ligne, posée par la migration 0013. L’instant de la coupure en un geste (vide : le jeu est ouvert) et l’empreinte SHA-256 du jeton du lien qui coupe, sans aucune donnée de joueur (src/serveur/coupure.ts)',
    colonnes: { ligne: 'booleen', coupe_depuis: 'instant', empreinte_lien: 'empreinte' },
  },
  jour_des_badges: {
    usage: 'technique', duree: 'Tant que la base existe : une ligne par jour de jeu, la date seule, écrite après 18h par un serveur qui sert la révélation de ce jour-là et calcule les badges rares (Le Pas de Côté, Le Sans-Faute) ; aucune donnée de joueur (src/serveur/badges.ts, en tête)',
    colonnes: { jour: 'date' },
  },
  migration: {
    usage: 'technique', duree: 'Tant que la base existe',
    colonnes: { numero: 'entier', nom: 'nom_migration', empreinte: 'empreinte', jouee_le: 'instant' },
  },
};

/** Les vues que lit le module des mesures (P-23) : des totaux, au-dessus des seuils. */
export const VUES = ['mesure_aucune', 'mesure_compteurs', 'mesure_histogramme', 'mesure_totaux'];

/** Les tables sans aucune donnée de joueur. */
export const TABLES_SANS_JOUEUR = ['texte', 'calendrier', 'texte_version', 'carte_accord', 'compte_aucune', 'compteur',
  'histogramme_raison', 'total_mesure', 'tache_du_jour', 'temoin_cle', 'coupure', 'jour_des_badges', 'migration'];

/** Les colonnes réelles d'un schéma : { table: [colonnes] }, vues comprises. */
export async function colonnesReelles(client: pg.Pool | pg.ClientBase, schema: string): Promise<Record<string, string[]>> {
  const r = await client.query<{ table_name: string; column_name: string }>(
    `SELECT c.table_name, c.column_name FROM information_schema.columns c
       JOIN information_schema.tables t ON t.table_schema = c.table_schema AND t.table_name = c.table_name
      WHERE c.table_schema = $1 AND t.table_type = 'BASE TABLE' ORDER BY c.table_name, c.ordinal_position`, [schema]);
  const sortie: Record<string, string[]> = {};
  for (const l of r.rows) (sortie[l.table_name] ??= []).push(l.column_name);
  return sortie;
}
