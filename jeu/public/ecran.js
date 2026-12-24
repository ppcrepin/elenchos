// @ts-check
// Le choix de l'écran (CONTRAT.md, 2.1 ; DECISIONS-TECHNIQUES 1.3) : une fonction pure, qui se teste sans navigateur
// (tests/interface/ecran.test.ts). Étape 2, travail 2-0 : elle couvre tout le tableau de 2.1, dans son ordre de
// priorité, ligne par ligne :
//
//   1. l'application s'ouvre sur un Mac                              → `appareil` (N2, variante application) ; sur un
//      iPad, le jeu s'ouvre et se joue comme sur l'iPhone, en mode compatibilité (décision de l'équipe du 21 décembre
//      2026, rapport sortie-iphone.md : Apple relit souvent sur iPad, règle 2.4.1)
//   2. le numéro de fabrication est sous `fabricationMinimale`     → `mise_a_jour`
//   3. aucune réponse : pas de réseau, ou le serveur muet          → `hors_ligne` ou `injoignable` si rien n'est encore
//      chargé ; sinon l'écran du dernier état reçu, avec le bandeau du réseau (N18)
//   4. une adresse `…/invitation#lien=…` vient d'arriver           → `lien` (1.2, N16, ou l'issue du lien)
//   5. `accordAJour` faux (une session)                            → `carte` (la carte de consentement)
//   6. `dehors`, sans lien                                         → `accueil` (N1, variante application)
//   7. `entree`                                                    → `entree` (1.2 ou 1.4 du texte suivant)
//   8. `entree_finie`                                              → `fin_entree` (1.7 ou N16, puis 1.8 ou N15)
//   8 bis. `defi_arrete`                                           → `defi_arrete` (« Ce lien ne marche plus », le défi
//      arrêté d'un invité sans compte : D-115, point 18 ; ecrans/defi-arrete.js)
//   9. `nommer_cercle`                                             → `nommer_cercle` (5.1, variante si pas le premier)
//  10. `jeu` et `revelationAOuvrir`                                → `revelation`, à sa reprise
//  10 bis. `finDuTest` (un compte, `jeu` ou `nommer_cercle`)       → `fin_du_test` (« Le test se termine le … » : après
//      la révélation, avant tout le reste ; ajout de 2-9, CONTRAT.md, partie 9, point 11)
//  11. `jeu` et `annonces` non vide                                → `annonce` (1.10 ; 1.11 si `aDeviner`)
//  12. `jeu`                                                       → `jeu`, à l'onglet ouvert, avec le défi en cours
//  13. le script ne démarre pas                                    → la vue de secours (secours.js, pas ici)
//
// Un écran de plus, hors du tableau parce qu'il n'est pas un écran du jeu : `chargement`, le temps de la toute
// première réponse (rien n'est montré : ni « ne répond pas », ni un écran faux).
//
// L'appareil n'est pas une règle du jeu : l'application lit seulement si elle tourne sur un iPad ou un Mac (D-054) ; seul
// le Mac est refusé. Le
// serveur ne lit pas l'appareil (P-07). Les deux adresses que l'application reçoit d'iOS se lisent ici aussi
// (`jetonDuLien`, `codeDuRetourGoogle` ; CONTRAT.md, partie 4) : toute autre adresse est ignorée.
// La porte web (D-094 ; docs/etape-6/android-construction.md, C2) ajoute deux appareils, lus dans le navigateur
// (web/natif-web.js) : `android`, qui joue, et `ordinateur`, refusé comme le Mac (ligne 1, avec les mots de la porte
// web). Un iPhone ou un iPad qui ouvre /jouer/ n'arrive pas ici : la page mène à l'application (app.js). Ces deux
// valeurs n'existent jamais dans l'application.

/** @typedef {import('../src/contrat.ts').Etat} Etat */
/** @typedef {import('../src/contrat.ts').Reponse<Etat>} ReponseEtat */
/** @typedef {import('../src/contrat.ts').ModeEntree} ModeEntree */
/** @typedef {import('../src/contrat.ts').Visage} Visage */
/** @typedef {import('../src/contrat.ts').AnnonceArrivee} AnnonceArrivee */
/** @typedef {import('../src/contrat.ts').DefiEnCours} DefiEnCours */
/** @typedef {import('./onglets.js').Onglet} Onglet */
/** @typedef {'iphone' | 'ipad' | 'mac' | 'android' | 'ordinateur'} Appareil */
/** @typedef {'ok' | 'hors_ligne' | 'injoignable'} Reseau */
/**
 * L'écran à montrer, avec ce qu'il lui faut de l'état.
 * @typedef {{ ecran: 'appareil' }
 *   | { ecran: 'mise_a_jour' }
 *   | { ecran: 'hors_ligne' }
 *   | { ecran: 'injoignable' }
 *   | { ecran: 'chargement' }
 *   | { ecran: 'lien', jeton: string }
 *   | { ecran: 'carte' }
 *   | { ecran: 'accueil' }
 *   | { ecran: 'entree', mode: ModeEntree, invitant: Visage | null, faits: 0 | 1 | 2 }
 *   | { ecran: 'fin_entree', mode: ModeEntree }
 *   | { ecran: 'defi_arrete' }
 *   | { ecran: 'nommer_cercle', premierCercle: boolean }
 *   | { ecran: 'revelation' }
 *   | { ecran: 'fin_du_test', le: string }
 *   | { ecran: 'annonce', annonce: AnnonceArrivee }
 *   | { ecran: 'jeu', onglet: Onglet, defi: DefiEnCours | null }} Choix
 */
/** @typedef {Choix['ecran']} NomEcran */
/**
 * @typedef {{ choix: Choix, bandeau: 'hors_ligne' | 'injoignable' | null }} Affichage
 *   `bandeau` : le réseau manque, mais un état reçu plus tôt reste à l'écran (N18 : « sinon bandeau »).
 */

/**
 * @param {{
 *   appareil: Appareil,
 *   fabrication: number,
 *   fabricationMinimale: number | null,
 *   etat: ReponseEtat | null,
 *   reseau: Reseau,
 *   lien: string | null,
 *   onglet: Onglet,
 * }} entree
 *   `fabricationMinimale` : la plus récente reçue, de n'importe quel échange (null avant le premier) ;
 *   `etat` : la dernière réponse de `GET /api/etat` qui a abouti (gardée après une coupure), null avant la première ;
 *   `reseau` : l'issue du dernier échange (`hors_ligne` : le téléphone sait qu'il n'a pas de réseau ; `injoignable` :
 *   pas de réponse, ou une réponse qui n'est pas l'état) ;
 *   `lien` : le jeton d'un lien d'invitation qui vient d'arriver, pas encore ouvert (`jetonDuLien`) ;
 *   `onglet` : l'onglet que le joueur a ouvert.
 * @returns {Affichage}
 */
export function choisirEcran(entree) {
  /** @param {Choix} choix @returns {Affichage} */
  const seul = (choix) => ({ choix, bandeau: null });
  // 1. L'appareil, avant tout appel : le Mac seulement. L'iPad joue, en mode compatibilité iPhone (D-054 : pas de
  // version iPad dédiée ; une application iPhone doit marcher sur iPad, règle 2.4.1 d'Apple).
  if (entree.appareil === 'mac') return seul({ ecran: 'appareil' });
  // La porte web : un ordinateur, comme le Mac (C2).
  if (entree.appareil === 'ordinateur') return seul({ ecran: 'appareil' });
  // 2. La version minimale.
  if (entree.fabricationMinimale !== null && entree.fabrication < entree.fabricationMinimale) return seul({ ecran: 'mise_a_jour' });
  // 3. Le réseau : rien de chargé, l'écran entier ; sinon le dernier état, sous le bandeau.
  const etat = entree.etat !== null && entree.etat.ok ? entree.etat.donnees : null;
  if (etat === null) {
    if (entree.reseau === 'hors_ligne') return seul({ ecran: 'hors_ligne' });
    if (entree.reseau === 'injoignable' || entree.etat !== null) return seul({ ecran: 'injoignable' });
    return seul({ ecran: 'chargement' });
  }
  const bandeau = entree.reseau === 'ok' ? null : entree.reseau;
  /** @param {Choix} choix @returns {Affichage} */
  const avec = (choix) => ({ choix, bandeau });
  // 4. Un lien d'invitation vient d'arriver.
  if (entree.lien !== null) return avec({ ecran: 'lien', jeton: entree.lien });
  // 5. Une carte de consentement attend l'accord.
  if (etat.session !== 'aucune' && !etat.accordAJour) return avec({ ecran: 'carte' });
  // 6 à 12. Le parcours.
  const p = etat.parcours;
  switch (p.etape) {
    case 'dehors': return avec({ ecran: 'accueil' });
    case 'entree': return avec({ ecran: 'entree', mode: p.mode, invitant: p.invitant, faits: p.faits });
    case 'entree_finie': return avec({ ecran: 'fin_entree', mode: p.mode });
    case 'defi_arrete': return avec({ ecran: 'defi_arrete' });
    case 'nommer_cercle':
      if (etat.finDuTest) return avec({ ecran: 'fin_du_test', le: etat.finDuTest });
      return avec({ ecran: 'nommer_cercle', premierCercle: p.premierCercle });
    case 'jeu': {
      if (etat.revelationAOuvrir) return avec({ ecran: 'revelation' });
      if (etat.finDuTest) return avec({ ecran: 'fin_du_test', le: etat.finDuTest });
      const annonce = etat.annonces[0];
      if (annonce !== undefined) return avec({ ecran: 'annonce', annonce });
      return avec({ ecran: 'jeu', onglet: entree.onglet, defi: etat.defi });
    }
  }
}

/**
 * Le but d'une connexion (CONTRAT.md 2.5) : `creation` à la fin du défi, `connexion` sinon.
 * @param {ReponseEtat | null} etat
 * @returns {'creation' | 'connexion'}
 */
export function butConnexion(etat) {
  return etat !== null && etat.ok && etat.donnees.parcours.etape === 'entree_finie' ? 'creation' : 'connexion';
}

/** Un jeton d'un lien : base64url, 16 à 128 caractères (le serveur en tire 43). */
const JETON = /^[A-Za-z0-9_-]{16,128}$/;

/**
 * Le jeton d’un lien universel, l’adresse du jeu en https suivie de `/invitation#lien={jeton}` (CONTRAT.md, 2.2 et partie 4), ou null pour
 * toute autre adresse. Seul ce qui suit « # » porte le jeton : il n'est jamais envoyé à un serveur par l'adresse.
 * `http://localhost:{port}` est accepté aussi, pour le simulateur et le harnais.
 * @param {string} adresse
 * @returns {string | null}
 */
export function jetonDuLien(adresse) {
  const m = /^(?:https:\/\/[a-z0-9.-]+|http:\/\/localhost:[0-9]{2,5})\/invitation#lien=([^&#]*)$/.exec(adresse);
  const jeton = m?.[1] ?? '';
  return JETON.test(jeton) ? jeton : null;
}

/**
 * Le code de retour de Google, `elenchos://connexion#code={code}` (CONTRAT.md, 2.5 ; travail 2-3), ou null.
 * @param {string} adresse
 * @returns {string | null}
 */
export function codeDuRetourGoogle(adresse) {
  const m = /^elenchos:\/\/connexion#code=([A-Za-z0-9_-]{16,128})$/.exec(adresse);
  return m?.[1] ?? null;
}
