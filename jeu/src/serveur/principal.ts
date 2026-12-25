// Le point d'entrée du serveur (Procfile : « web: node src/serveur/principal.ts » ; Scalingo installe le dossier jeu/,
// PROJECT_DIR=jeu). Étape 1, travail D (16 octobre 2026). Origine : test-18h/src/principal.ts (12 octobre 2026), adapté.
// Un seul processus : les échanges avec l'application, le message de 18h et le ménage quotidien. Pendant une mise en
// ligne, Scalingo fait tourner l'ancien et le nouveau conteneur ensemble un court moment : les verrous en base
// empêchent le double envoi et le double ménage (planificateur.ts).
//
// Au démarrage :
// 1. les réglages (config.ts) : un réglage dangereux présent chez Scalingo, ou un réglage indispensable absent, et le
//    serveur ne démarre pas ; les autres manques sont signalés par leur NOM et coupent seulement leur fonction ;
// 2. la base : les migrations, puis les rôles des modules (src/base/installation.ts) ;
// 3. le témoin des clés (src/base/temoin.ts) : au premier démarrage normal, il range une empreinte à sens unique de
//    CLE_REPONSES et de CLE_IDENTITES ; ensuite, si l'une ne correspond plus, le serveur ne démarre pas, et le journal
//    dit seulement « cles changees » avec le NOM de la clé (des clés remplacées par erreur ne rendent jamais les
//    réponses illisibles en silence) ;
// 4. une connexion par module (jeu, comptes, envoi, ménage), chacune sous son rôle ;
// 5. l'état de la coupure en un geste (coupure.ts ; CONTRAT.md, partie 13), lu une fois avant d'écouter : s'il ne se lit
//    pas, le serveur ne démarre pas (il ne rouvre jamais un jeu coupé) ; un jeu coupé le dit au journal (« jeu coupe ») ;
// 6. le serveur, puis la relecture de la coupure toutes les 10 secondes et, si le jeu est ouvert, le planificateur. En
//    local, aucun message ne part vers Apple (DECISIONS-TECHNIQUES 1.13).
// Aucune erreur imprévue n'écrit son message, qui pourrait contenir une donnée : seulement son type (P-07).
//
// Le mode préparation (16 octobre 2026 ; CONTRAT.md, 2.17) : si les trois clés manquent toutes et que rien d'autre
// n'empêche de démarrer (`config.preparation`), les étapes 2 à 6 sont sautées. Seul le petit serveur de
// preparation.ts tourne : sans base, sans planificateur ni ménage, il ne sert que la page `/preparer`. Le journal dit
// seulement « mode preparation », sans la liste des réglages manquants.
//
// La porte web (D-094, 22 décembre 2026 ; CONTRAT.md, partie 12) : seulement si VOIE_WEB vaut « oui ». Le démarrage le
// dit d'une ligne, « porte web », dont `nombre` vaut 1 si les deux clés du message (VAPID) sont lues, 0 sinon (la porte
// marche alors sans message, et la page `/preparer-message` les tire). Une page de l'application qui n'a pas la forme
// attendue écrit « porte web impossible » : le jeu démarre quand même, comme réglage éteint. En local, rien ne part par le
// web, comme rien ne part vers Apple. Réglage éteint, rien de cela : pas même une ligne au journal.
//
// L'alerte au porteur d'un jour sans ménage réussi (D-126 point 8 ; alerte.ts) : branchée au planificateur, vers les
// mêmes envoyeurs que le message de 18h. Sans ALERTE_PORTEUR, une ligne « reglages incomplets » le nomme au démarrage,
// jamais sa valeur, et aucune alerte ne part.

import { creerPoolModule, enTransaction } from '../base/connexion.ts';
import { installerBase, RepliSansCloison } from '../base/installation.ts';
import { MigrationModifiee } from '../base/migrations.ts';
import { ClesChangees, verifierTemoinDesCles } from '../base/temoin.ts';
import { creerAlerte } from './alerte.ts';
import { creerEnvoyeurApns } from './apns.ts';
import { creerCeQuiAttend } from './attente.ts';
import { creerNoteDuJourDesBadges, demarrerLaGarde, fermerLaGarde, type GardeDesBadges } from './badges.ts';
import { composerLaCarte, enregistrerLaCarte, responsableDeLaCarte } from './accord.ts';
import { creerVerificateurApple } from './apple.ts';
import { creerCoupure } from './coupure.ts';
import { creerEnvoyeurWeb } from './message-web.ts';
import { creerPorteWeb, PorteWebImpossible, type PorteWeb } from './porte-web.ts';
import { lireConfig, type Config } from './config.ts';
import { horlogeAcceleree, horlogeSautable, horlogeSysteme } from './horloge.ts';
import { creerJournal, typeErreur } from './journal.ts';
import { matinDeLaDemonstration } from './demonstration.ts';
import { blancsDeN6Manquants, creerPages, lireReglagesPages } from './pages.ts';
import { creerPlanificateur } from './planificateur.ts';
import { creerServeurPreparation } from './preparation.ts';
import { creerRoutes } from './routes.ts';
import { figerLesTitresEnAttente, tirageDuServeur } from './routes/revelation.ts';
import { creerServeur } from './serveur.ts';
import { importerAuDemarrage, JOURS_D_AVANCE, joursAServir, lireReglagesTextes, texteSOuvreLe } from './textes.ts';

const journal = creerJournal();

process.on('uncaughtException', (e) => {
  journal.ecrire({ evenement: 'erreur', erreur: typeErreur(e) });
  process.exit(1);
});
process.on('unhandledRejection', (e) => {
  journal.ecrire({ evenement: 'erreur', erreur: typeErreur(e) });
  process.exit(1);
});

const config = lireConfig(process.env);
if (config.refuses.length > 0) {
  journal.ecrire({ evenement: 'demarrage', detail: 'reglages refuses', manquants: config.refuses });
  process.exit(1);
}
// Les réglages des textes (étape 2, travail 2-1 ; textes.ts) : FICHIER_TEXTES n'existe qu'en local, comme les réglages
// de développement ; présent chez l'hébergeur ou sur GitHub, le serveur ne démarre pas.
const reglagesTextes = lireReglagesTextes(process.env, { enLigne: config.enLigne });
if (reglagesTextes.refuses.length > 0) {
  journal.ecrire({ evenement: 'demarrage', detail: 'reglages refuses', manquants: [...reglagesTextes.refuses] });
  process.exit(1);
}
if (config.preparation) demarrerPreparation(config);
else await demarrerLeJeu(config);

/** Le mode préparation : la page `/preparer` seulement (preparation.ts). */
function demarrerPreparation(config: Config): void {
  const serveur = creerServeurPreparation(config);
  serveur.listen(config.port, () => journal.ecrire({ evenement: 'demarrage', detail: 'mode preparation' }));
  // Scalingo envoie SIGTERM, puis attend 30 secondes.
  process.on('SIGTERM', () => {
    journal.ecrire({ evenement: 'arret', detail: 'signal' });
    serveur.close(() => process.exit(0));
    serveur.closeAllConnections();
    setTimeout(() => process.exit(0), 20_000).unref();
  });
}

/** Le jeu : la base, les modules, le serveur, le planificateur. */
async function demarrerLeJeu(config: Config): Promise<void> {
  if (!config.peutDemarrer || !config.urlBase || !config.cleReponses || !config.cleIdentites) {
    journal.ecrire({ evenement: 'demarrage', detail: config.urlBase ? 'reglages incomplets' : 'pas de base', manquants: config.manquants });
    process.exit(1);
  }
  const urlBase = config.urlBase;
  const cleReponses = config.cleReponses;
  if (config.manquants.length > 0) journal.ecrire({ evenement: 'reglages', detail: 'reglages incomplets', manquants: config.manquants });
  // Le compte du porteur (étape 1) : on dit seulement que le réglage est présent, jamais sa valeur.
  if (config.comptePorteur) journal.ecrire({ evenement: 'reglages', detail: 'compte porteur', manquants: ['COMPTE_PORTEUR'] });
  // Les noms de la carte et de N6 (revue de code, seconde passe, F3) : sans RESPONSABLE, la carte n'est pas servie ;
  // en ligne, sans l'un des trois blancs, `/confidentialite` répond 503 et `GET /api/droits` « indisponible ». Une
  // ligne, dite avant la base, nomme chaque réglage qui manque (un réglage illisible est aussi nommé par la ligne
  // d'au-dessus) ; jamais une valeur.
  const blancsDeLaCarte = [...new Set([...(responsableDeLaCarte(config) === null ? ['RESPONSABLE'] : []), ...blancsDeN6Manquants(config)])];
  if (blancsDeLaCarte.length > 0) journal.ecrire({ evenement: 'reglages', detail: 'reglages incomplets', manquants: blancsDeLaCarte });
  // L'alerte au porteur : son réglage absent, il est nommé ici ; illisible, il l'est par la ligne des manques.
  if (config.alertePorteur === null && !config.manquants.includes('ALERTE_PORTEUR')) {
    journal.ecrire({ evenement: 'reglages', detail: 'reglages incomplets', manquants: ['ALERTE_PORTEUR'] });
  }

  try {
    await installerBase(urlBase, config.modeRoles, {}, journal);
  } catch (e) {
    if (e instanceof MigrationModifiee) journal.ecrire({ evenement: 'migration', detail: 'migration modifiee' });
    else if (e instanceof RepliSansCloison) journal.ecrire({ evenement: 'roles', detail: 'repli', erreur: 'repli_sans_cloison' });
    else journal.ecrire({ evenement: 'erreur', erreur: typeErreur(e) });
    process.exit(1);
  }

  // Le témoin des clés : rangé la première fois, comparé ensuite. Une clé changée arrête tout, avant toute connexion
  // des modules : aucune réponse n'est lue ni écrite avec une clé qui ne les ouvre pas.
  try {
    const issue = await verifierTemoinDesCles(urlBase, { CLE_REPONSES: config.cleReponses, CLE_IDENTITES: config.cleIdentites });
    if (issue === 'enregistre') journal.ecrire({ evenement: 'demarrage', detail: 'temoin des cles enregistre' });
  } catch (e) {
    if (e instanceof ClesChangees) journal.ecrire({ evenement: 'demarrage', detail: 'cles changees', manquants: e.cles });
    else journal.ecrire({ evenement: 'erreur', erreur: typeErreur(e) });
    process.exit(1);
  }

  // Peu de connexions : la plus petite base de Scalingo en accepte peu (à vérifier à l'ouverture), et le jeu a au plus
  // une trentaine de joueurs pendant le test.
  const pools = {
    jeu: creerPoolModule(urlBase, 'jeu', config.modeRoles, { max: 4 }),
    comptes: creerPoolModule(urlBase, 'comptes', config.modeRoles, { max: 2 }),
    envoi: creerPoolModule(urlBase, 'envoi', config.modeRoles, { max: 2 }),
    menage: creerPoolModule(urlBase, 'menage', config.modeRoles, { max: 1 }),
  };

  // L'horloge : celle du système en ligne ; accélérée en local seulement (ses réglages sont refusés en ligne).
  // En local, elle saute aussi sur demande (`POST /dev/horloge`, dev.ts) ; en ligne, jamais.
  const accelere = !config.protege && (config.local.horlogeVitesse !== null || config.local.horlogeDepart !== null);
  const vitesse = accelere ? (config.local.horlogeVitesse ?? 1) : 1;
  const horlogeDeBase = accelere ? horlogeAcceleree(config.local.horlogeDepart, vitesse) : horlogeSysteme;
  const horlogeReglable = config.protege ? undefined : horlogeSautable(horlogeDeBase);
  const horloge = horlogeReglable ?? horlogeDeBase;
  // La garde des badges rares (badges.ts, en tête) : l'instant où ce serveur démarre, une fois ses migrations jouées,
  // repris à l'écoute du port (`demarrerLaGarde`, plus bas). En ligne seulement : en local, l'horloge peut être
  // accélérée ou sauter ; aucune garde (null), comme dans les tests.
  const gardeDesBadges: GardeDesBadges = config.enLigne ? { demarrage: horloge.maintenant() } : null;

  // Les textes du jeu (étape 2, travail 2-1 ; textes.ts) : importés au nom du propriétaire, à l'heure de l'horloge du
  // serveur. Un lot refusé laisse la base telle qu'elle était : le jeu tourne avec le lot précédent, et le journal ne
  // dit que le numéro du contrôle.
  if (reglagesTextes.manquants.length > 0) journal.ecrire({ evenement: 'reglages', detail: 'reglages incomplets', manquants: [...reglagesTextes.manquants] });
  try {
    await importerAuDemarrage({ urlBase, modeRoles: config.modeRoles, reglages: reglagesTextes, enLigne: config.enLigne, horloge, journal });
  } catch (e) {
    journal.ecrire({ evenement: 'erreur', erreur: typeErreur(e) });
    process.exit(1);
  }

  // La carte de consentement (étape 2, travail 2-2 ; accord.ts) : rangée au nom du propriétaire, avec le nom du
  // responsable (RESPONSABLE). Sans lui, en ligne, elle n'est pas servie ; le journal l'a dit plus haut, par le nom du
  // réglage.
  const responsable = responsableDeLaCarte(config);
  if (responsable !== null) {
    const proprietaire = creerPoolModule(urlBase, 'proprietaire', config.modeRoles, { max: 1 });
    try {
      await enregistrerLaCarte(proprietaire, composerLaCarte(responsable));
    } catch (e) {
      journal.ecrire({ evenement: 'erreur', erreur: typeErreur(e) });
      process.exit(1);
    } finally {
      await proprietaire.end();
    }
  }

  // Les pages web (travail 2-10 ; pages.ts) : LIEN_APP_STORE n'existe qu'une fois l'application publiée ; son absence est
  // seulement signalée par son nom.
  const reglagesPages = lireReglagesPages(process.env);
  if (reglagesPages.manquants.length > 0) journal.ecrire({ evenement: 'reglages', detail: 'reglages incomplets', manquants: [...reglagesPages.manquants] });

  // La porte web : sa page, ses fichiers, et la page d'invitation avec sa marque et ses mots (C10), faits une fois, avant
  // tout ce qui dépend du réglage. Si l'un d'eux échoue (une page qui n'a pas la forme attendue, un fichier du navigateur
  // qui manque, un mot de la porte web qui manque), le jeu démarre comme réglage éteint : ni page, ni route, ni message,
  // ni marque sur la page d'invitation (qui mènerait sinon à une page absente). L'application de l'iPhone n'en dépend
  // jamais (D-094, point 2).
  let porteWeb: PorteWeb | null = null;
  let pagesDeLaPorte: Awaited<ReturnType<typeof creerPages>> | null = null;
  if (config.voieWeb) {
    try {
      porteWeb = creerPorteWeb({ config });
      pagesDeLaPorte = await creerPages({ config, lienAppStore: reglagesPages.lienAppStore, porteWeb: true });
      journal.ecrire({ evenement: 'demarrage', detail: 'porte web', nombre: config.vapid ? 1 : 0 });
    } catch (e) {
      journal.ecrire({ evenement: 'demarrage', detail: 'porte web impossible', erreur: e instanceof PorteWebImpossible ? 'page' : typeErreur(e) });
      porteWeb = null;
      pagesDeLaPorte = null;
      config = { ...config, voieWeb: false, vapid: null };
    }
  }

  const verificateur = config.apple ? creerVerificateurApple({ audience: config.apple.idApplication, horloge }) : null;
  const envoyeur = config.apns && config.enLigne ? creerEnvoyeurApns({ ...config.apns, horloge }) : null;
  // La porte web : son envoyeur, seulement en ligne, avec les deux clés VAPID.
  const envoyeurWeb = config.voieWeb && config.vapid && config.enLigne
    ? creerEnvoyeurWeb({ vapid: config.vapid, adressePublique: config.adressePublique, horloge })
    : null;
  // Les titres du dimanche figés avant le lundi 18h, même si personne n'ouvre le jeu (travail 2-7), avec la clé des
  // réponses (les tempéraments, lot 1) ; et Le Pas de Côté de la veille (lot 3).
  const titresEnAttente = (maintenant: Date) => figerLesTitresEnAttente({
    pools: { jeu: pools.jeu, menage: pools.menage }, hasard: tirageDuServeur(config.secretSession), journal, maintenant, cle: cleReponses,
    garde: gardeDesBadges,
  });
  // Le jour des badges : noté après 18h, une fois par jour, si ce serveur tournait depuis 17h45 au plus tard (badges.ts).
  const jourDesBadges = gardeDesBadges === null ? undefined : creerNoteDuJourDesBadges({ pool: pools.menage, garde: gardeDesBadges });
  // Ce qui attend chaque joueur à 18h, lu dans ce que les gestes ont noté (travail 2-8 ; attente.ts).
  let tirage: ReturnType<typeof tirageDuServeur> | null = null;
  const ceQuiAttend = creerCeQuiAttend({ pool: pools.jeu, hasard: () => (tirage ??= tirageDuServeur(config.secretSession)), garde: gardeDesBadges });
  // Le cercle de démonstration du relecteur d'Apple, chaque matin (travail 2-10 ; demonstration.ts).
  const demonstration = (maintenant: Date) => matinDeLaDemonstration({ pools: { jeu: pools.jeu, menage: pools.menage }, cle: cleReponses, maintenant });
  // Le lot de lancement (D-075 ; textes.ts) : pas de message un soir sans texte ; moins de sept jours à servir, dit
  // chaque jour au journal.
  const texteCeSoir = (jour: string) => enTransaction(pools.jeu, {}, (c) => texteSOuvreLe(c, jour), { lectureSeule: true });
  const joursRestants = (maintenant: Date) => enTransaction(pools.jeu, {}, (c) => joursAServir(c, maintenant), { lectureSeule: true });
  // L'alerte au porteur d'un jour sans ménage réussi, vers les mêmes envoyeurs, hors des filtres du soir (alerte.ts).
  const alerte = creerAlerte({
    pools: { envoi: pools.envoi, menage: pools.menage }, creeLe: config.alertePorteur, envoyeur, journal,
    ...(config.voieWeb && envoyeurWeb ? { web: { envoyeur: envoyeurWeb, adressePublique: config.adressePublique } } : {}),
  });
  const planificateur = creerPlanificateur({
    pools, envoyeur, horloge, journal, vitesse, titresEnAttente, ceQuiAttend, demonstration,
    texteCeSoir, joursAServir: joursRestants, seuilJours: JOURS_D_AVANCE, alerte: alerte.verifier,
    ...(jourDesBadges ? { jourDesBadges } : {}),
    // La file web, seulement porte allumée (la condition de `envoyeurWeb`, redite ici : revue de la fusion, constat 3).
    ...(config.voieWeb && envoyeurWeb ? { web: { envoyeur: envoyeurWeb, adressePublique: config.adressePublique } } : {}),
  });
  // La coupure en un geste : sous le module des comptes, déjà ouvert. Coupé, le planificateur s'arrête ; rouvert, il
  // repart. L'état est lu avant d'écouter : sans lui, pas de démarrage, plutôt qu'un jeu rouvert par erreur.
  const coupure = creerCoupure({ pool: pools.comptes, journal, horloge, planificateur });
  try {
    await coupure.lire();
  } catch (e) {
    journal.ecrire({ evenement: 'erreur', erreur: typeErreur(e) });
    process.exit(1);
  }
  // `estCoupe` : le message d'arrivée revoit la coupure avant chaque appareil (revue de code de l'intégration 1, constat 4).
  const { table, recu, retourGoogle } = creerRoutes({
    pools, config, verificateur, journal, envoyeur, ...(envoyeurWeb ? { envoyeurWeb } : {}), ...(horlogeReglable ? { horlogeReglable } : {}),
    estCoupe: () => coupure.estCoupe(), gardeDesBadges,
  });
  // Les pages web : celles de la porte, faites plus haut, ou celles d'avant, réglage éteint.
  const pages = pagesDeLaPorte ?? await creerPages({ config, lienAppStore: reglagesPages.lienAppStore });
  const serveur = creerServeur({ config, pools, horloge, vitesse, journal, table, recu, retourGoogle, pages, coupure, ...(porteWeb ? { porteWeb } : {}) });

  serveur.listen(config.port, () => {
    // La garde des badges rares d'abord : son heure de démarrage est celle de l'écoute (badges.ts, `demarrerLaGarde` ;
    // revue de la table des jours des badges, remarque d) ; puis le journal dit si elle est en place (constat 4) : sans
    // elle, en ligne, les badges d'avant la mise en ligne sortiraient sans bruit.
    demarrerLaGarde(gardeDesBadges, horloge.maintenant());
    journal.ecrire({ evenement: 'demarrage', detail: 'garde des badges', nombre: gardeDesBadges === null ? 0 : 1 });
    journal.ecrire({ evenement: 'demarrage', detail: 'pret' });
    // La relecture de la coupure, et le planificateur si le jeu est ouvert.
    coupure.demarrer();
  });

  // Scalingo envoie SIGTERM, puis attend 30 secondes.
  process.on('SIGTERM', () => {
    // La garde des badges rares d'abord (badges.ts, `fermerLaGarde` ; revue de la table des jours des badges, constat 2) :
    // une autre version reçoit déjà les joueurs ; ce serveur n'écrit plus la ligne du jour, ni un badge qu'elle ne
    // permet pas, même pour une demande déjà ouverte.
    fermerLaGarde(gardeDesBadges);
    journal.ecrire({ evenement: 'arret', detail: 'signal' });
    coupure.arreter();
    planificateur.arreter();
    serveur.close(() => {
      void Promise.all(Object.values(pools).map((p) => p.end())).finally(() => process.exit(0));
    });
    setTimeout(() => process.exit(0), 20_000).unref();
  });
}
