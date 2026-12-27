// Les écrans du lien, de la carte et du défi (travail 2-2 ; public/ecrans/entree.js), dans Chromium, avec un répondeur à
// la place du serveur, le lien arrivé comme iOS le donne (le faux pont : `adresseAuLancement`) :
// - l'invité, aux deux tailles et dans les trois palettes : 1.2, le texte seul, puis « Ton avis ? » et les positions
//   (D-114, points 1 et 6), la carte au premier toucher (1.3), retour à l'avis la position gardée, 1.4, 1.5, 1.6, les
//   deux textes suivants, le bilan (1.7), « Créer mon compte » ; la session provisoire rangée dans le trousseau ; la
//   réponse et le pari envoyés ensemble ;
// - les six conditions de la carte sur le défi en deux écrans (docs/etape-6/rapports/defi-carte-accord-ux.md, point 1 ;
//   qui-duree-droits-forme-juridique.md, 1.4, point 5), une par test, et aucune réponse enregistrée avant l'accord ; la
//   réponse reprise d'un joueur inscrit, sur un écran, mesurée en 375 × 667 ;
// - « Non merci » n'envoie rien ; le créateur (N16), sans pari ; le joueur inscrit, réponses reprises, le jeton à sa
//   seule première réponse, son bilan sans le portrait ;
// - « Qui, durée, droits » ouvre N6 entier, avec ses blancs (`GET /api/droits`), avant toute session (l'invité, le
//   créateur de « Créer mon cercle ») comme avec une session (revue de Cohérence, écart 6 ; Vérificateur, correction 4) ;
//   le serveur en erreur, ou muet : la phrase de N6, ou le message du réseau ; « Fermer » dans chaque état, et, rouverte,
//   la feuille redemande (Vérificateur, delta, corrections 1 à 3) ;
// - une nouvelle carte refusée par un joueur qui a déjà une session : il peut tout effacer sans l'accepter, N14 pour un
//   inscrit, « Effacer mes réponses » pour un joueur provisoire (écart 7), avec la phrase du créateur pour un invité qui
//   n'a pas encore répondu : son lien, pas encore lié, s'ouvrira de nouveau (UX, sortie-ux-mots-delta.md, point 1) ;
// - les issues du lien (N12, N13, 5.14, N15) et « Un défi à la fois » ; un envoi sans réseau (N18), renvoyé une fois tout
//   seul, le choix figé (lecture de Game design, etape2-lectures-gd.md, 2-2 lectures 9 et 15) ;
// - un second lien touché pendant « Rejoindre », ou pendant qu'un premier lien s'ouvre, n'est pas oublié avec lui : il
//   s'ouvre ensuite (revue de code de l'intégration 1, constat 5) ;
// - le joueur inscrit dont le défi est fini sur un autre appareil : un geste refusé mène à Aujourd'hui, sans rouvrir le
//   lien qui a servi ; avant sa première réponse, le lien reste, et rouvert, il dit ce qu'il est devenu (constat 7).
// Chaque écran passe les vérifications communes (rien ne déborde, le geste principal se voit, 44 px, un nom pour chaque
// bouton, aucun « % ») ; rien ne part ailleurs que vers le serveur ; les mots sont ceux de textes/.

import assert from 'node:assert/strict';
import { after, describe, test } from 'node:test';
import type {
  BilanEntree, CarteAccord, Droits, EcranCompte, EcranRejoindre, Etat, LienOuvert, ModeEntree, Reglages, ReponseAffichee, RevelationEntree, TexteARepondre, Visage,
} from '../../src/contrat.ts';
import { composerLaCarte } from '../../src/serveur/accord.ts';
import { ADRESSE, attendreEcran, attendreEcranCharge, enveloppe, erreur, fermerLesNavigateurs, ouvrirPage, verifierEcran, type Demande, type Taille, type Theme } from './harnais.ts';
import { verifierLaFeuilleModale, verifierSansFeuille } from './arbre-ax.ts';

after(fermerLesNavigateurs);

const JETON = 'L'.repeat(43);
const PROVISOIRE = 'P'.repeat(43);
const THOMAS: Visage = { id: 'm-thomas', pseudo: 'Thomas', rond: 'T' };
const texteDe = (n: number): TexteARepondre => ({
  id: `T0${n}`, titre: `Bancs de l’essai numéro ${n}`,
  lignes: ['Une mesure inventée pour l’essai.', 'Elle ne décrit aucun vrai texte.', 'Ses effets seraient évalués au bout de trois ans.'],
  raisons: [1, 2, 3, 4].map((rang) => ({ rang: rang as 1, texte: `Argument numéro ${rang} du texte ${n}.` })),
});
/** La vraie carte, celle que le serveur compose (src/serveur/accord.ts), pour que les mesures du « d'un bloc » portent
 *  sur sa vraie longueur (revue de code du lot A, constat 5). */
const CARTE: CarteAccord = { version: '1', ...composerLaCarte('Prénom Nom') };
const revelationDe = (rang: 1 | 2 | 3, pari: number | null): RevelationEntree => ({
  rang,
  pari: pari === null ? null : { position: pari as 1, verdict: rang === 2 ? 'faux' : 'juste' },
  reponseInvitant: pari === null ? null : { position: 2, raison: { rang: 1, texte: `Argument numéro 1 du texte ${rang}.` } },
  vote: { titre: 'Texte adopté.', ligne: 'Le 9\u00a0octobre 2026, à l’Assemblée nationale. Le Sénat devait encore voter.' },
  auteurTexte: 'Proposé par Alice Exemple, députée, Groupe inventé des Aulnes.',
  taRaison: 'Ta raison, «\u00a0Argument numéro 2\u00a0», était l’argument de Bruno Fictif, député, Groupe inventé des Bouleaux.',
});
const CURSEURS = (['S', 'EM', 'SR'] as const).map((tension) => ({ tension, net: false, centre: 500, largeur: 900 }));
const DROITS: Droits = { responsable: 'Camille Exemple-K9', prenom: 'Camille-K9', contact: 'contact-k9@exemple.invalid' };
const COMPTE = 'C'.repeat(43);
const REGLAGES: Reglages = {
  pseudo: 'Marie', voie: 'apple', cercles: [{ id: 'c-famille', nom: 'Famille' }], message: { actif: true }, mesures: { compter: true }, finDuTest: null,
};
/** L'écran Rejoindre d'un joueur inscrit au bout du défi de Thomas (CONTRAT.md, 2.5 ; ecrans/compte.js). */
const REJOINDRE: EcranRejoindre = { invitant: THOMAS, pseudo: REGLAGES.pseudo, pseudoPris: false, obstacle: null };

/** Un serveur joué par le test : le défi d'un invité, d'un créateur ou d'un joueur inscrit, et ce qu'il a reçu. `session`
 *  et `accordAJour` : un joueur qui a déjà une session, devant une nouvelle carte ; `faits` : les textes auxquels il a
 *  déjà répondu. Le défi d'un compte suit le vrai serveur (`defiDuCompte`, src/serveur/routes/entree.ts) : en cours de sa
 *  première réponse jusqu'à Rejoindre, il est dans l'état (`defi`), et un lien rouvert pendant ce temps répond
 *  `entree_en_cours`. Rejoindre (`GET` et `POST /api/rejoindre`) répond comme le vrai serveur : à un compte qui a fini le
 *  défi, une fois ; ensuite, `etape_incorrecte`, et le lien du défi est celui d'un cercle où il est déjà. `obstacle` : ce
 *  qui l'empêche d'entrer ; trois cercles ou cercle complet, le défi reste en cours. Le défi fini, ici ou sur un autre
 *  appareil (`finirAilleurs`), `GET /api/entree` et `POST /api/entree/repondre` répondent `etape_incorrecte`, comme le vrai
 *  serveur, qui ne connaît plus de défi à ce compte. */
function serveur(o: {
  lien: LienOuvert; mode?: ModeEntree; inscrit?: boolean; reprises?: (ReponseAffichee | null)[]; coupe?: boolean | number;
  session?: Etat['session']; accordAJour?: boolean; faits?: 0 | 1 | 2; obstacle?: EcranRejoindre['obstacle'];
  /** Rejoindre, au bout du défi d'un joueur inscrit : ouvert (par défaut), un obstacle, ou le défi arrêté (l'invitant
   *  parti : plus d'invitation ni de défi). */
  rejoindre?: 'ouvert' | 'trois_cercles' | 'arrete';
  /** Une nouvelle carte publiée pendant le défi, après la lecture de l'état : la réponse suivante est refusée,
   *  « accord requis ». */
  nouvelleCarte?: boolean;
  /** La première réponse refusée, le lien échu pendant le défi. */
  echu?: boolean;
}) {
  const mode = o.mode ?? 'invite';
  const recus: { route: string; corps: unknown; jeton: string | null }[] = [];
  let session: Etat['session'] = o.session ?? (o.inscrit ? 'compte' : 'aucune');
  let accordAJour = o.accordAJour ?? true;
  let faits: number = o.faits ?? 0;
  // `coupe` : le premier envoi de la réponse reste sans réponse ; un nombre, les premiers envois.
  let coupe = o.coupe === true ? 1 : typeof o.coupe === 'number' ? o.coupe : 0;
  let rejoint = false;
  /** Le défi arrêté au bout des trois textes (`rejoindre: 'arrete'`) : plus de défi ni d'invitation. */
  const arrete = () => o.rejoindre === 'arrete' && faits >= 3;
  /** Le défi d'un compte, en cours de sa première réponse jusqu'à Rejoindre. */
  const defiDuCompte = () => session === 'compte' && faits > 0 && !rejoint && !arrete();
  // L'obstacle de Rejoindre : celui de `main` (`obstacle`) ou celui du lot 7 écrans (`rejoindre: 'trois_cercles'`).
  const obstacle = o.obstacle ?? (o.rejoindre === 'trois_cercles' ? 'trois_cercles' : null);
  const etat = (): Etat => ({
    session, accordAJour, revelationAOuvrir: false, annonces: [],
    defi: defiDuCompte() ? { invitant: THOMAS, faits: Math.min(3, faits) as 3 } : null,
    voies: { apple: true, google: false, email: false }, message: { disponible: true },
    parcours: session === 'aucune' ? { etape: 'dehors' } : session === 'compte' ? { etape: 'jeu' }
      : faits < 3 ? { etape: 'entree', mode, invitant: mode === 'invite' ? THOMAS : null, faits: faits as 0 } : { etape: 'entree_finie', mode },
  });
  const bilan = (): BilanEntree => (mode === 'createur' ? { mode, curseurs: CURSEURS, barre: { crans: 3, total: 60 } }
    : { mode, curseurs: CURSEURS, barre: { crans: 3, total: 60 }, autre: THOMAS, forme: 'score', trouves: 2, surprises: 1 });
  const repondre = (d: Demande) => {
    recus.push({ route: d.route, corps: d.corps, jeton: d.jeton });
    switch (d.route) {
      case 'GET /api/etat': return enveloppe(etat());
      // Comme le vrai serveur (routes/entree.ts, migration 0009 ; `cloison_etat_lien`) : une fois le cercle rejoint, le lien
      // rouvert dit « déjà membre » (avant « déjà servi ») ; l'invitant parti, le lien inconnu ; le défi d'un compte en
      // cours, un défi à la fois : on le reprend. Les deux versions réunies à l'intégration 3 (`main` et le lot A, le lot 7
      // écrans).
      case 'POST /api/lien':
        if (rejoint) return enveloppe({ etat: 'deja_membre', cercle: REGLAGES.cercles[0] });
        if (arrete()) return enveloppe({ etat: 'inconnu' });
        if (defiDuCompte()) return enveloppe({ etat: 'entree_en_cours' });
        return enveloppe(o.lien);
      case 'POST /api/creer': return enveloppe({ jeton: JETON });
      case 'GET /api/accord': return enveloppe(CARTE);
      case 'POST /api/accord': {
        accordAJour = true;
        if (session !== 'aucune') return enveloppe({ jeton: null });
        session = 'provisoire';
        return enveloppe({ jeton: PROVISOIRE });
      }
      case 'GET /api/droits': return enveloppe(DROITS);
      case 'GET /api/reglages': return session === 'compte' ? enveloppe(REGLAGES) : erreur('etape_incorrecte', 409);
      case 'POST /api/tout-effacer': {
        if (session === 'aucune') return erreur('non_connecte', 401);
        const voie = session === 'compte' ? REGLAGES.voie : null;
        session = 'aucune';
        return enveloppe({ efface: true, voie, revoque: true });
      }
      // Le défi d'un compte fini (rejoint, ici ou ailleurs) : le vrai serveur ne lui connaît plus de défi.
      case 'GET /api/entree':
        if (session === 'compte' && rejoint) return erreur('etape_incorrecte', 409);
        return enveloppe(faits < 3 ? { etat: 'texte', mode, invitant: mode === 'invite' ? THOMAS : null, rang: faits + 1, texte: texteDe(faits + 1),
          reprise: o.reprises?.[faits] ?? null } : { etat: 'finie' });
      case 'POST /api/entree/repondre': {
        if (coupe > 0) { coupe -= 1; return null; }
        if (session === 'compte' && rejoint) return erreur('etape_incorrecte', 409);
        if (o.echu) return erreur('lien_expire', 410);
        if (o.nouvelleCarte && accordAJour) { accordAJour = false; return erreur('accord_requis', 409); }
        faits += 1;
        const c = d.corps as { pari: number | null };
        return enveloppe(revelationDe(faits as 1, c.pari));
      }
      case 'GET /api/entree/bilan': return enveloppe(bilan());
      // Rejoindre, comme le vrai serveur (routes/compte.ts) : sans session, `GET` dit « non connecté » ; hors d'un compte, le
      // défi pas fini, arrêté, ou déjà rejoint, « mauvaise étape » ; sinon l'écran, puis l'entrée. Sans cette route, l'écran
      // Rejoindre ne durait qu'un aller-retour (« introuvable » : le jeu oublie le défi et relit l'état), et le test qui
      // l'attend échouait une fois sur huit environ (revue de code du septième tour du lot A, remarque 4 ; revue des
      // phases 3 et 4 du lot 7 écrans, remarque 8). La même route était venue par `main` (le défi d'un compte, l'obstacle),
      // par le lot A et par le lot 7 écrans (le défi arrêté) : les trois réunies à l'intégration 3, une seule route.
      case 'GET /api/rejoindre':
        if (session === 'aucune') return erreur('non_connecte', 401);
        return session === 'compte' && faits === 3 && !rejoint && !arrete() ? enveloppe({ ...REJOINDRE, obstacle }) : erreur('etape_incorrecte', 409);
      case 'POST /api/rejoindre': {
        if (session !== 'compte' || faits < 3 || rejoint || arrete()) return erreur('etape_incorrecte', 409);
        if (obstacle === 'trois_cercles' || obstacle === 'cercle_complet') return erreur(obstacle, 409);
        rejoint = true;
        return enveloppe({ cercle: REGLAGES.cercles[0] });
      }
      default: return erreur('introuvable', 404);
    }
  };
  /** Le joueur inscrit finit le défi sur un autre appareil, et rejoint le cercle (revue de l'intégration 1, constat 7). */
  const finirAilleurs = () => { faits = 3; rejoint = true; };
  return { repondre, recus, corpsDe: (route: string) => recus.filter((x) => x.route === route), finirAilleurs };
}

const m = (s: string) => s.toLowerCase();
/** Du texte à l'avis (D-114, point 1) : « Donner mon avis », puis l'écran « Ton avis ? ». */
async function versLAvis(page: import('playwright-core').Page): Promise<void> {
  await page.getByRole('button', { name: 'Donner mon avis' }).click();
  await verifie(page, 'entree_avis');
}
/** Le texte de l'écran, en minuscules (les étiquettes s'affichent en capitales) : les tests le comparent à des mots en
 *  minuscules aussi (`m`). */
/** La garde après une feuille qui monte du bas : 0,6 s pendant lesquelles l'écran ignore les touchers (app.js ;
 *  deux-touchers-choisir-ux.md). Un test qui touche juste après en attend la fin. */
const apresLaFeuille = (page: import('playwright-core').Page) => page.waitForTimeout(650);
const texte = async (page: import('playwright-core').Page) => (await page.locator('#application').innerText()).replace(/\s+/g, ' ').toLowerCase();
const lienRecu = (jeton = JETON) => ({ adresseAuLancement: `${ADRESSE}/invitation#lien=${jeton}` });
/** Le texte de la feuille ouverte, en minuscules, les espaces insécables comme les autres. */
const texteFeuille = async (page: import('playwright-core').Page) =>
  (await page.locator('.feuille').innerText()).replace(/[\u00a0\u202f]/g, ' ').replace(/\s+/g, ' ').toLowerCase();

/** Le « Fermer » secondaire de la feuille, à la fin de son texte ; la bande voilée du haut porte le même nom, hors de la
 *  feuille. */
const fermerLaFeuille = (page: import('playwright-core').Page) => page.locator('.feuille').getByRole('button', { name: 'Fermer', exact: true });
/** N6 d'un seul tenant, le réglage `QDD_EN_PAGES` éteint (allumé depuis l'intégration 3) : la forme d'avant, gardée dans
 *  le code. Les tests de la feuille entière la jouent ; la forme en pages a les siens (droits-pages.test.ts, et plus bas,
 *  « en pages, le serveur en erreur, puis sans réponse »). */
const N6_ENTIER = { fichier: 'ecrans/droits-pages.js', de: 'export const QDD_EN_PAGES = true;', par: 'export const QDD_EN_PAGES = false;' };

/** La feuille « Qui, durée, droits » chargée, telle qu'elle part (en pages : son ouverture et ses onze titres). */
const feuilleN6Chargee = (page: import('playwright-core').Page) => page.locator('.feuille .sommaire-n6').waitFor();

/** « Qui, durée, droits » sur la carte : N6 entier, ses blancs remplis, ses parties sous le titre de la feuille ; plus le
 *  mot de transition d'avant (`droitsAVenir`). La forme d'un seul tenant : les tests qui l'appellent passent `N6_ENTIER`. */
async function verifierN6(page: import('playwright-core').Page): Promise<void> {
  await page.getByRole('button', { name: 'Qui, durée, droits' }).click();
  await page.locator('.feuille h3', { hasText: 'Pourquoi' }).waitFor();
  const n6 = await texteFeuille(page);
  for (const mot of ['Qui, durée, droits', 'Tes réponses révèlent tes opinions politiques.', `publié à titre personnel par ${DROITS.responsable}`,
    DROITS.contact, 'Ce qu’on compte', 'Combien de temps', 'Tes droits', 'cnil.fr', 'Compter mes gestes dans les totaux']) {
    assert.ok(n6.includes(m(mot)), `« ${mot} » dans « ${n6} »`);
  }
  assert.ok(!n6.includes('{'), 'chaque blanc est rempli');
  assert.ok(!n6.includes(m('L’essentiel est sur cette carte')), 'le mot de transition est tombé');
  assert.equal(await page.locator('.feuille h2').count(), 1, 'un seul titre de feuille');
  assert.ok(await page.locator('.feuille h3').count() >= 6, 'les parties de N6, sous lui');
  assert.equal(await fermerLaFeuille(page).count(), 1, '« Fermer », à la fin de la feuille (Vérificateur, delta, correction 2)');
  assert.equal(await page.locator('.feuille-defile > button.btn2:last-child', { hasText: 'Fermer' }).count(), 1, 'en dernier');
  assert.deepEqual(await verifierEcran(page), []);
  // Longue, la feuille couvre 85 % de l'écran : on la ferme par la bande voilée du haut, comme toute feuille.
  await page.locator('.voile').click({ position: { x: 20, y: 20 } });
  await page.locator('.feuille').waitFor({ state: 'detached' });
  await apresLaFeuille(page);
}
const OUVERT: LienOuvert = { etat: 'ouvert', mode: 'invite', invitant: THOMAS, dejaInscrit: false, premierTexte: texteDe(1), reprise: null };

async function verifie(page: import('playwright-core').Page, ecran: string): Promise<void> {
  // L'écran chargé, pas son attente du serveur, qui porte le même nom (harnais.ts, `attendreEcranCharge`).
  await attendreEcranCharge(page, ecran);
  assert.deepEqual(await verifierEcran(page), [], ecran);
}

describe('l’invité : le lien, la carte, les trois textes, le bilan (1.2 à 1.7)', () => {
  for (const taille of ['iphone15', 'iphoneSE'] as Taille[]) {
    for (const theme of ['clair', 'sombre', 'soir'] as Theme[]) {
      test(`${taille}, ${theme}`, async () => {
        const srv = serveur({ lien: OUVERT });
        const o = await ouvrirPage({ taille, theme, pont: lienRecu(), api: srv.repondre });
        try {
          const page = o.page;
          await verifie(page, 'entree_texte');
          let tout = await texte(page);
          for (const mot of ['Défi de Thomas · Texte 1 sur 3', 'Réponds, puis devine ce qu’a dit Thomas.', 'Une vraie proposition',
            'Bancs de l’essai numéro 1', 'Résumé et raisons rédigés avec une IA', 'Donner mon avis']) assert.ok(tout.includes(m(mot)), `${mot} dans « ${tout} »`);
          // Le texte seul : la question et les positions sont sur l'écran suivant (D-114, points 1 et 6).
          assert.ok(!tout.includes(m('Ton avis ?')), tout);
          assert.equal(await page.locator('section.ecran .opt').count(), 0);
          assert.deepEqual(srv.corpsDe('POST /api/lien').map((x) => x.corps), [{ jeton: JETON }]);
          await versLAvis(page);
          // L'avis : « ← Relire le texte », le bandeau seul, le titre en rappel, « Ton avis ? », « Suivant » grisé.
          tout = await texte(page);
          for (const mot of ['← Relire le texte', 'Défi de Thomas · Texte 1 sur 3', 'Bancs de l’essai numéro 1', 'Ton avis ?', 'Très défavorable', 'Très favorable']) {
            assert.ok(tout.includes(m(mot)), `${mot} dans « ${tout} »`);
          }
          assert.ok(!tout.includes(m('Réponds, puis devine')) && !tout.includes(m('Résumé et raisons')), tout);
          assert.equal(await page.getByRole('button', { name: 'Suivant' }).getAttribute('aria-disabled'), 'true');
          // Au premier toucher sur une position, la carte, avant tout enregistrement.
          await page.getByRole('button', { name: 'Favorable', exact: true }).click();
          await verifie(page, 'entree_carte');
          tout = await texte(page);
          for (const mot of ['Avant ta première réponse', 'Elenchos est publié à titre personnel par Prénom Nom.', 'J’ai 15 ans ou plus, j’accepte', 'Non merci',
            'Qui, durée, droits']) assert.ok(tout.includes(m(mot)), mot);
          assert.equal(srv.corpsDe('POST /api/accord').length, 0);
          await page.getByRole('button', { name: 'J’ai 15 ans ou plus, j’accepte' }).click();
          // Retour à l'avis, la position gardée ; la session provisoire est dans le trousseau, et seulement elle.
          await verifie(page, 'entree_avis');
          assert.equal(await page.locator('.opt[aria-pressed="true"]').innerText(), 'Favorable');
          assert.deepEqual(srv.corpsDe('POST /api/accord').map((x) => x.corps), [{ version: '1', empreinte: CARTE.empreinte, quinzeAnsEtPlus: true, jeton: JETON }]);
          assert.equal(await page.evaluate('globalThis.__fauxPont.trousseau()'), PROVISOIRE);
          for (let n = 1; n <= 3; n++) {
            if (n > 1) {
              await verifie(page, 'entree_texte');
              assert.ok((await texte(page)).includes(m(`Défi de Thomas · Texte ${n} sur 3`)));
              await versLAvis(page);
              await page.getByRole('button', { name: 'Neutre', exact: true }).click();
            }
            await page.getByRole('button', { name: 'Suivant' }).click();
            await verifie(page, 'entree_raison');
            assert.ok((await texte(page)).includes(m('Qu’est-ce qui a le plus pesé ?')));
            await page.getByRole('button', { name: `« Argument numéro 2 du texte ${n}. »` }).click();
            await page.getByRole('button', { name: 'Valider' }).click();
            await verifie(page, 'entree_pari');
            tout = await texte(page);
            assert.ok(tout.includes(m('Et Thomas ? Sa réponse ?')));
            assert.ok(!tout.includes(m('Argument numéro 1')), 'jamais la réponse de Thomas avant le pari');
            await page.getByRole('button', { name: 'Défavorable', exact: true }).click();
            await page.getByRole('button', { name: 'Voir sa réponse' }).click();
            await verifie(page, 'entree_revele');
            tout = await texte(page);
            for (const mot of [n === 2 ? 'Ça alors !' : 'Tu connais ton monde.', 'Ton pari : Défavorable.', 'Thomas : Défavorable', 'En vrai',
              'Texte adopté.', 'Proposé par Alice Exemple', 'Ta raison']) assert.ok(tout.includes(m(mot)), `${mot} dans « ${tout} »`);
            await page.getByRole('button', { name: n < 3 ? 'Texte suivant' : 'Continuer' }).click();
          }
          // La réponse et le pari partent ensemble, sans jeton de lien (il est parti avec l'accord), sous la session provisoire.
          const envois = srv.corpsDe('POST /api/entree/repondre');
          assert.deepEqual(envois.map((x) => x.corps), [1, 2, 3].map((n) => ({ texte: `T0${n}`, reponse: { position: n === 1 ? 4 : 3, raison: 2 }, pari: 2, jeton: null })));
          assert.ok(envois.every((x) => x.jeton === PROVISOIRE));
          await verifie(page, 'entree_bilan');
          tout = await texte(page);
          for (const mot of ['2 sur 3', 'Tu as trouvé 2 réponses de Thomas sur 3.', 'Ton portrait commence', 'Chaque réponse les précise. Tu les retrouves dans Moi.',
            'Créer mon compte']) {
            assert.ok(tout.includes(m(mot)), mot);
          }
          assert.equal(await page.locator('.slider').count(), 3);
          // VoiceOver lit chaque curseur avec son état (mots d'UX, premier-jour-ux-voiceover-curseurs.md).
          const lu = (x: string) => x.replace(/[\u00a0\u202f]/g, ' ');
          assert.deepEqual((await page.locator('.slider').evaluateAll((l) => l.map((e) => e.getAttribute('aria-label') ?? ''))).map(lu),
            ['Sécurité ou Liberté', 'Égalité ou Mérite', 'Solidarité collective ou Responsabilité individuelle'].map((x) => `${x} : encore flou, entre les deux`));
          await page.getByRole('button', { name: 'Créer mon compte' }).click();
          await attendreEcran(page, 'compte');
          assert.deepEqual(o.refusees, []);
          assert.deepEqual(o.erreurs, []);
        } finally {
          await o.fermer();
        }
      });
    }
  }

  test('« Non merci » : rien n’est envoyé ; retour au texte ; « Qui, durée, droits » s’ouvre en feuille', async () => {
    const srv = serveur({ lien: OUVERT });
    const o = await ouvrirPage({ remplacer: [N6_ENTIER], taille: 'iphoneSE', pont: lienRecu(), api: srv.repondre });
    try {
      await attendreEcran(o.page, 'entree_texte');
      await versLAvis(o.page);
      await o.page.getByRole('button', { name: 'Très défavorable' }).click();
      await attendreEcran(o.page, 'entree_carte');
      // N6 entier, avant toute session : `GET /api/droits` part sans jeton ; rouverte, la feuille ne le redemande pas.
      await verifierN6(o.page);
      await o.page.getByRole('button', { name: 'Qui, durée, droits' }).click();
      await o.page.locator('.feuille h3', { hasText: 'Pourquoi' }).waitFor();
      await o.page.locator('.voile').click({ position: { x: 20, y: 20 } });
      assert.deepEqual(srv.recus.filter((x) => x.route === 'GET /api/droits').map((x) => x.jeton), [null]);
      await o.page.locator('.feuille').waitFor({ state: 'detached' });
      await apresLaFeuille(o.page);
      await o.page.getByRole('button', { name: 'Non merci' }).click();
      await verifie(o.page, 'entree_refus');
      assert.ok((await texte(o.page)).includes(m('D’accord, rien n’a été gardé. Tu peux revenir par ce lien pendant 7 jours.')));
      await o.page.getByRole('button', { name: 'Retour au texte' }).click();
      await attendreEcranCharge(o.page, 'entree_texte');
      await versLAvis(o.page);
      assert.equal(await o.page.locator('.opt[aria-pressed="true"]').count(), 0);
      assert.equal(srv.corpsDe('POST /api/accord').length, 0, 'rien n’est enregistré');
      assert.equal(await o.page.evaluate('globalThis.__fauxPont.trousseau()'), null);
    } finally {
      await o.fermer();
    }
  });

  // Les deux échecs de `GET /api/droits` (Vérificateur, delta, correction 3) : la feuille garde son « Fermer » dans
  // chaque état, et, rouverte, redemande (correction 1).
  test('« Qui, durée, droits », le serveur en erreur : « Cette page n’est pas encore prête », « Fermer » ; rouverte, la feuille redemande', async () => {
    const srv = serveur({ lien: OUVERT });
    let droits = 0;
    const o = await ouvrirPage({ remplacer: [N6_ENTIER], taille: 'iphoneSE', pont: lienRecu(), api: (d) => {
      if (d.route !== 'GET /api/droits') return srv.repondre(d);
      droits += 1;
      return droits === 1 ? erreur('indisponible', 503) : enveloppe(DROITS);
    } });
    try {
      await attendreEcran(o.page, 'entree_texte');
      await versLAvis(o.page);
      await o.page.getByRole('button', { name: 'Favorable', exact: true }).click();
      await verifie(o.page, 'entree_carte');
      await o.page.getByRole('button', { name: 'Qui, durée, droits' }).click();
      await o.page.locator('.feuille p', { hasText: 'Cette page n’est pas encore prête' }).waitFor();
      assert.ok((await texteFeuille(o.page)).includes(m('Cette page n’est pas encore prête. Réessaie dans un moment.')));
      assert.equal(await o.page.locator('.feuille h3').count(), 0, 'jamais un texte à moitié rempli');
      assert.deepEqual(await verifierEcran(o.page), []);
      assert.equal(await fermerLaFeuille(o.page).count(), 1);
      await fermerLaFeuille(o.page).click();
      await o.page.locator('.feuille').waitFor({ state: 'detached' });
      await apresLaFeuille(o.page);
      assert.equal(droits, 1);
      // Rouverte, elle redemande : le serveur a ses blancs, cette fois.
      await o.page.getByRole('button', { name: 'Qui, durée, droits' }).click();
      await o.page.locator('.feuille h3', { hasText: 'Pourquoi' }).waitFor();
      assert.equal(droits, 2, 'la réouverture redemande');
      assert.ok(!(await texteFeuille(o.page)).includes(m('pas encore prête')));
      await fermerLaFeuille(o.page).click();
      await o.page.locator('.feuille').waitFor({ state: 'detached' });
      await apresLaFeuille(o.page);
      await verifie(o.page, 'entree_carte');
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });

  test('« Qui, durée, droits », sans réponse du serveur : l’attente, puis le message du réseau, « Fermer » dans les deux ; rouverte, la feuille redemande', async () => {
    const srv = serveur({ lien: OUVERT });
    let droits = 0;
    let lacher = () => {};
    const suspens = new Promise<void>((r) => { lacher = r; });
    const o = await ouvrirPage({ remplacer: [N6_ENTIER], taille: 'iphoneSE', pont: lienRecu(), api: async (d) => {
      if (d.route !== 'GET /api/droits') return srv.repondre(d);
      droits += 1;
      if (droits > 1) return enveloppe(DROITS);
      // La première demande attend, puis le serveur ne répond pas (une coupure).
      await suspens;
      return null;
    } });
    try {
      await attendreEcran(o.page, 'entree_texte');
      await versLAvis(o.page);
      await o.page.getByRole('button', { name: 'Favorable', exact: true }).click();
      await verifie(o.page, 'entree_carte');
      await o.page.getByRole('button', { name: 'Qui, durée, droits' }).click();
      // L'attente : « Fermer » y est déjà.
      await o.page.locator('.feuille [aria-busy="true"]').waitFor({ state: 'attached' });
      assert.equal(await fermerLaFeuille(o.page).count(), 1, '« Fermer » pendant l’attente');
      // Feuille ouverte : seuls la feuille et son voile se lisent, le reste de l'écran est inerte (revue de code du
      // quatrième tour du lot A, constat 3) ; partie, plus rien d'inerte.
      assert.deepEqual(await verifierLaFeuilleModale(o.page, { nom: 'Qui, durée, droits', voile: 'Fermer' }), ['Fermer', 'Fermer']);
      lacher();
      await o.page.locator('.feuille .avis-ligne', { hasText: 'Elenchos ne répond pas.' }).waitFor();
      assert.ok((await texteFeuille(o.page)).includes(m('Elenchos ne répond pas. Réessaie dans un moment.')));
      // Dans une feuille, la ligne reste nue : la bande des états du système n'y est pas dessinée, la zone qui défile la
      // rognerait (revue de code du quatrième tour du lot A, constat 1).
      assert.equal(await o.page.locator('.feuille .reseau-sur-place').count(), 0, 'pas de bande dans une feuille');
      assert.equal(await o.page.locator('.feuille [aria-busy="true"]').count(), 0, 'l’attente est finie');
      assert.deepEqual(await verifierEcran(o.page), []);
      assert.equal(await fermerLaFeuille(o.page).count(), 1, '« Fermer » avec le message du réseau');
      await fermerLaFeuille(o.page).click();
      await o.page.locator('.feuille').waitFor({ state: 'detached' });
      await verifierSansFeuille(o.page);
      // Les boutons de la carte, découverts, reprennent sa garde : gris, puis ils répondent (lotA-garde-arrivee-serveur-
      // muet-ux.md, partie 1 : un accord ne part jamais d'un toucher égaré).
      const accepter = o.page.getByRole('button', { name: 'J’ai 15 ans ou plus, j’accepte' });
      assert.deepEqual([await accepter.getAttribute('aria-disabled'), await o.page.getByRole('button', { name: 'Non merci' }).getAttribute('aria-disabled')],
        ['true', 'true'], 'gris à la fermeture');
      for (let i = 0; i < 50 && (await accepter.getAttribute('aria-disabled')) !== null; i += 1) await o.page.waitForTimeout(50);
      assert.equal(await accepter.getAttribute('aria-disabled'), null, 'la garde finie, il répond');
      await apresLaFeuille(o.page);
      assert.equal(droits, 1);
      assert.ok(!(await texte(o.page)).includes(m('Elenchos ne répond pas')), 'le message part avec la feuille');
      // Rouverte, elle redemande, et le serveur répond.
      await o.page.getByRole('button', { name: 'Qui, durée, droits' }).click();
      await o.page.locator('.feuille h3', { hasText: 'Pourquoi' }).waitFor();
      assert.equal(droits, 2, 'la réouverture redemande');
      assert.ok(!(await texteFeuille(o.page)).includes(m('Elenchos ne répond pas')));
      await fermerLaFeuille(o.page).click();
      await o.page.locator('.feuille').waitFor({ state: 'detached' });
      await apresLaFeuille(o.page);
      await verifie(o.page, 'entree_carte');
      // La coupure, et elle seule, est notée par le navigateur.
      assert.deepEqual(o.erreurs.filter((e) => !e.includes('Failed to load resource: net::')), []);
    } finally {
      await o.fermer();
    }
  });

  // Le lien d'un joueur provisoire, que ce téléphone ne suit pas : N13 (UX, defi-arrete-lien-cinq-questions-ux.md,
  // question 2 ; le lien suivi d'un compte : defi-arrete-lien.test.ts).

  test('en pages, tel qu’il part : « Qui, durée, droits », sans réponse du serveur, puis le serveur en erreur ; « Fermer » en haut dans les deux ; rouverte, la feuille redemande et montre l’ouverture, ses onze titres ; fermée depuis une partie, la carte reprend sa garde', async () => {
    const srv = serveur({ lien: OUVERT });
    let droits = 0;
    let lacher = () => {};
    const suspens = new Promise<void>((r) => { lacher = r; });
    const o = await ouvrirPage({ taille: 'iphoneSE', pont: lienRecu(), api: async (d) => {
      if (d.route !== 'GET /api/droits') return srv.repondre(d);
      droits += 1;
      // La première demande attend, puis le serveur ne répond pas (une coupure) ; la deuxième, une erreur.
      if (droits === 1) { await suspens; return null; }
      if (droits === 2) return erreur('indisponible', 503);
      return enveloppe(DROITS);
    } });
    try {
      await attendreEcran(o.page, 'entree_texte');
      await versLAvis(o.page);
      await o.page.getByRole('button', { name: 'Favorable', exact: true }).click();
      await verifie(o.page, 'entree_carte');
      // Sans réponse : l'attente, « Fermer » y est déjà ; puis le message du réseau.
      await o.page.getByRole('button', { name: 'Qui, durée, droits' }).click();
      await o.page.locator('.feuille [aria-busy="true"]').waitFor({ state: 'attached' });
      assert.equal(await fermerLaFeuille(o.page).count(), 1, '« Fermer » pendant l’attente');
      lacher();
      await o.page.locator('.feuille .avis-ligne', { hasText: 'Elenchos ne répond pas.' }).waitFor();
      assert.equal(await o.page.locator('.feuille [aria-busy="true"]').count(), 0, 'l’attente est finie');
      assert.equal(await o.page.locator('.feuille .sommaire-n6').count(), 0);
      assert.deepEqual(await verifierEcran(o.page), []);
      assert.equal(await fermerLaFeuille(o.page).count(), 1, '« Fermer » avec le message du réseau');
      await fermerLaFeuille(o.page).click();
      await o.page.locator('.feuille').waitFor({ state: 'detached' });
      await apresLaFeuille(o.page);
      // Rouverte, elle redemande ; le serveur en erreur : la phrase de N6, jamais une ouverture à moitié remplie.
      await o.page.getByRole('button', { name: 'Qui, durée, droits' }).click();
      await o.page.locator('.feuille p', { hasText: 'Cette page n’est pas encore prête' }).waitFor();
      assert.equal(droits, 2, 'la réouverture redemande');
      assert.ok(!(await texteFeuille(o.page)).includes(m('Elenchos ne répond pas')), 'le message du réseau est parti avec la feuille');
      assert.equal(await o.page.locator('.feuille .sommaire-n6').count(), 0, 'jamais une ouverture à moitié remplie');
      assert.deepEqual(await verifierEcran(o.page), []);
      assert.equal(await fermerLaFeuille(o.page).count(), 1);
      await fermerLaFeuille(o.page).click();
      await o.page.locator('.feuille').waitFor({ state: 'detached' });
      await apresLaFeuille(o.page);
      // Rouverte encore, le serveur répond : l'ouverture et ses onze titres ; « Fermer » ramène à la carte.
      await o.page.getByRole('button', { name: 'Qui, durée, droits' }).click();
      await o.page.locator('.feuille .sommaire-n6').waitFor();
      assert.equal(droits, 3, 'chaque réouverture redemande');
      assert.ok(!(await texteFeuille(o.page)).includes(m('pas encore prête')));
      assert.equal(await o.page.locator('.feuille .sommaire-n6 li > button').count(), 11);
      // Une partie ouverte, puis « Fermer » : la carte, ses boutons repris par sa garde, gris, puis ils répondent
      // (lotA-garde-arrivee-serveur-muet-ux.md, partie 1 : un accord ne part jamais d'un toucher égaré).
      await o.page.locator('.feuille .sommaire-n6').getByRole('button', { name: 'Tes droits', exact: true }).click();
      await o.page.locator('.feuille').getByRole('button', { name: '← Qui, durée, droits' }).waitFor();
      await fermerLaFeuille(o.page).click();
      await o.page.locator('.feuille').waitFor({ state: 'detached' });
      const accepter = o.page.getByRole('button', { name: 'J’ai 15 ans ou plus, j’accepte' });
      assert.deepEqual([await accepter.getAttribute('aria-disabled'), await o.page.getByRole('button', { name: 'Non merci' }).getAttribute('aria-disabled')],
        ['true', 'true'], 'gris à la fermeture');
      for (let i = 0; i < 50 && (await accepter.getAttribute('aria-disabled')) !== null; i += 1) await o.page.waitForTimeout(50);
      assert.equal(await accepter.getAttribute('aria-disabled'), null, 'la garde finie, il répond');
      await apresLaFeuille(o.page);
      await verifie(o.page, 'entree_carte');
    } finally {
      await o.fermer();
    }
  });

  test('le lien échu pendant le premier texte : « Ce lien ne marche plus » (N13)', async () => {
    const srv = serveur({ lien: OUVERT, echu: true });
    const o = await ouvrirPage({ pont: lienRecu(), api: srv.repondre });
    try {
      // Le chemin du défi du lot A, comme les autres tests de ce fichier : « Donner mon avis », l'avis, la carte, puis
      // l'avis de nouveau (intégration 3).
      await attendreEcran(o.page, 'entree_texte');
      await versLAvis(o.page);
      await o.page.getByRole('button', { name: 'Favorable', exact: true }).click();
      await o.page.getByRole('button', { name: 'J’ai 15 ans ou plus, j’accepte' }).click();
      await attendreEcran(o.page, 'entree_avis');
      await o.page.getByRole('button', { name: 'Suivant' }).click();
      await o.page.getByRole('button', { name: '« Argument numéro 1 du texte 1. »' }).click();
      await o.page.getByRole('button', { name: 'Valider' }).click();
      await o.page.getByRole('button', { name: 'Favorable', exact: true }).click();
      await o.page.getByRole('button', { name: 'Voir sa réponse' }).click();
      await verifie(o.page, 'lien_mort');
      assert.ok((await texte(o.page)).includes(m('Ce lien ne marche plus')));
    } finally {
      await o.fermer();
    }
  });

  test('un envoi parti sans réseau : « Pas encore envoyé », le choix figé ; renvoyé une fois, tout seul, au retour du réseau', async () => {
    const srv = serveur({ lien: OUVERT, coupe: true });
    const o = await ouvrirPage({ pont: lienRecu(), api: srv.repondre });
    try {
      await attendreEcran(o.page, 'entree_texte');
      await versLAvis(o.page);
      await o.page.getByRole('button', { name: 'Favorable', exact: true }).click();
      await o.page.getByRole('button', { name: 'J’ai 15 ans ou plus, j’accepte' }).click();
      await attendreEcran(o.page, 'entree_avis');
      await o.page.getByRole('button', { name: 'Suivant' }).click();
      await o.page.getByRole('button', { name: '« Argument numéro 1 du texte 1. »' }).click();
      await o.page.getByRole('button', { name: 'Valider' }).click();
      await o.page.getByRole('button', { name: 'Favorable', exact: true }).click();
      await o.page.getByRole('button', { name: 'Voir sa réponse' }).click();
      await o.page.locator('.avis-ligne', { hasText: 'Pas encore envoyé' }).waitFor();
      assert.deepEqual(await verifierEcran(o.page), []);
      assert.equal(await o.page.locator('.opt[aria-pressed="true"]').innerText(), 'Favorable');
      // Le pari reste et ne peut plus changer ; « Voir sa réponse » attend le renvoi automatique (comme Répondre, N18).
      await o.page.getByRole('button', { name: 'Neutre', exact: true }).click();
      assert.equal(await o.page.locator('.opt[aria-pressed="true"]').innerText(), 'Favorable');
      assert.equal(await o.page.getByRole('button', { name: 'Voir sa réponse' }).getAttribute('aria-disabled'), 'true');
      await o.page.evaluate("window.dispatchEvent(new Event('online'))");
      await attendreEcran(o.page, 'entree_revele');
      const envois = srv.corpsDe('POST /api/entree/repondre').map((x) => x.corps);
      assert.equal(envois.length, 2);
      assert.deepEqual(envois[1], envois[0], 'renvoyé tel quel');
      assert.deepEqual((envois[0] as { pari: number }).pari, 4);
    } finally {
      await o.fermer();
    }
  });

  test('le renvoi échoue aussi : « Pas encore envoyé. Réessaie quand le réseau revient. », et le bouton se touche de nouveau', async () => {
    const srv = serveur({ lien: OUVERT, coupe: 2 });
    const o = await ouvrirPage({ pont: lienRecu(), api: srv.repondre });
    try {
      await attendreEcran(o.page, 'entree_texte');
      await versLAvis(o.page);
      await o.page.getByRole('button', { name: 'Favorable', exact: true }).click();
      await o.page.getByRole('button', { name: 'J’ai 15 ans ou plus, j’accepte' }).click();
      await attendreEcran(o.page, 'entree_avis');
      await o.page.getByRole('button', { name: 'Suivant' }).click();
      await o.page.getByRole('button', { name: '« Argument numéro 1 du texte 1. »' }).click();
      await o.page.getByRole('button', { name: 'Valider' }).click();
      await o.page.getByRole('button', { name: 'Favorable', exact: true }).click();
      await o.page.getByRole('button', { name: 'Voir sa réponse' }).click();
      await o.page.locator('.avis-ligne', { hasText: 'Pas encore envoyé. Garde Elenchos ouvert' }).waitFor();
      assert.equal(await o.page.getByRole('button', { name: 'Voir sa réponse' }).getAttribute('aria-disabled'), 'true');
      await o.page.evaluate("window.dispatchEvent(new Event('online'))");
      await o.page.locator('.avis-ligne', { hasText: 'Pas encore envoyé. Réessaie quand le réseau revient.' }).waitFor();
      assert.deepEqual(await verifierEcran(o.page), []);
      assert.notEqual(await o.page.getByRole('button', { name: 'Voir sa réponse' }).getAttribute('aria-disabled'), 'true');
      assert.ok(!(await texte(o.page)).includes('il réessaie'), 'plus de promesse d’un renvoi');
      await o.page.getByRole('button', { name: 'Voir sa réponse' }).click();
      await attendreEcran(o.page, 'entree_revele');
      const envois = srv.corpsDe('POST /api/entree/repondre').map((x) => x.corps);
      assert.equal(envois.length, 3);
      assert.deepEqual(envois[2], envois[0], 'le choix figé, renvoyé tel quel');
    } finally {
      await o.fermer();
    }
  });
});

/** Le joueur inscrit (règle 15), devant le défi de Thomas : il avait déjà répondu aux trois textes ; `obstacle` : ce que
 *  Rejoindre lui dira au bout. */
const serveurInscrit = (obstacle: EcranRejoindre['obstacle'] = null) => {
  const reprise: ReponseAffichee = { position: 4, raison: { rang: 3, texte: 'Argument numéro 3 du texte 1.' } };
  return serveur({
    lien: { ...OUVERT, dejaInscrit: true, reprise }, inscrit: true, obstacle,
    reprises: [reprise, { position: 1, raison: 'aucune' }, { position: 3, raison: { rang: 1, texte: 'Argument numéro 1 du texte 3.' } }],
  });
};

/** Ses trois textes, du premier à son bilan : sa réponse reprise, puis « Et Thomas ? » (mots-etape2.md, 4 b). */
async function defiInscrit(page: import('playwright-core').Page): Promise<void> {
  for (let n = 1; n <= 3; n++) {
    await verifie(page, 'entree_reprise');
    const tout = await texte(page);
    for (const mot of [`Défi de Thomas · Texte ${n} sur 3`, 'Tu as déjà répondu à ce texte : devine ce qu’a dit Thomas.', 'Ta réponse, déjà donnée',
      'Elle vaut aussi pour ce défi.', 'Résumé et raisons rédigés avec une IA']) assert.ok(tout.includes(m(mot)), `${mot} dans « ${tout} »`);
    if (n === 1) assert.ok(tout.includes(m('Favorable · « Argument numéro 3 du texte 1. »')), tout);
    if (n === 2) assert.ok(tout.includes(m('Très défavorable · aucune des quatre raisons')), tout);
    await page.getByRole('button', { name: 'Suivant' }).click();
    await verifie(page, 'entree_pari');
    await page.getByRole('button', { name: 'Neutre', exact: true }).click();
    await page.getByRole('button', { name: 'Voir sa réponse' }).click();
    await attendreEcran(page, 'entree_revele');
    await page.getByRole('button', { name: n < 3 ? 'Texte suivant' : 'Continuer' }).click();
  }
}

/** « Continuer », au bilan d'un joueur inscrit ou sur un obstacle de Rejoindre. Le bouton attend la fin d'un échange
 *  (`aria-disabled`) : on le touche une fois actif (revue de code de « Moi, réduit », constat 10 : un toucher pendant
 *  l'attente était perdu, une fois sur sept environ). */
const toucherContinuer = (page: import('playwright-core').Page) =>
  page.getByRole('button', { name: 'Continuer' }).and(page.locator(':not([aria-disabled="true"])')).click();

describe('le créateur (N16) et le joueur inscrit (règle 15)', () => {
  test('le créateur : « Pour commencer », sans pari ; son bilan, puis « Créer mon compte »', async () => {
    const srv = serveur({ lien: { ...OUVERT, mode: 'createur', invitant: null }, mode: 'createur' });
    const o = await ouvrirPage({ pont: lienRecu(), api: srv.repondre });
    try {
      await verifie(o.page, 'entree_texte');
      assert.ok((await texte(o.page)).includes(m('Pour commencer · Texte 1 sur 3')));
      assert.ok((await texte(o.page)).includes(m('Réponds à 3 textes. Tes proches devineront ensuite ce que tu as dit.')));
      await versLAvis(o.page);
      // N16 se coupe comme 1.2 : le bandeau seul sur l'avis (defi-carte-accord-ux.md, point 2).
      assert.ok((await texte(o.page)).includes(m('Pour commencer · Texte 1 sur 3')) && !(await texte(o.page)).includes(m('Réponds à 3 textes')));
      await o.page.getByRole('button', { name: 'Neutre', exact: true }).click();
      await o.page.getByRole('button', { name: 'J’ai 15 ans ou plus, j’accepte' }).click();
      for (let n = 1; n <= 3; n++) {
        if (n > 1) {
          await attendreEcran(o.page, 'entree_texte');
          await versLAvis(o.page);
          await o.page.getByRole('button', { name: 'Neutre', exact: true }).click();
        } else await attendreEcran(o.page, 'entree_avis');
        await o.page.getByRole('button', { name: 'Suivant' }).click();
        await o.page.getByRole('button', { name: 'Aucune de ces raisons' }).click();
        await o.page.getByRole('button', { name: 'Valider' }).click();
        await verifie(o.page, 'entree_revele');
        const tout = await texte(o.page);
        assert.ok(!tout.includes(m('Ton pari')) && tout.includes(m('Texte adopté.')), tout);
        await o.page.getByRole('button', { name: n < 3 ? 'Texte suivant' : 'Continuer' }).click();
      }
      assert.ok(srv.corpsDe('POST /api/entree/repondre').every((x) => (x.corps as { pari: unknown }).pari === null));
      assert.deepEqual((srv.corpsDe('POST /api/entree/repondre')[0]?.corps as { reponse: unknown }).reponse, { position: 3, raison: 'aucune' });
      await verifie(o.page, 'entree_bilan');
      assert.ok((await texte(o.page)).includes(m('Tes 3 réponses sont prêtes. Tes proches vont essayer de les deviner.')));
      assert.equal(await o.page.locator('.slider').count(), 3);
    } finally {
      await o.fermer();
    }
  });

  test('« Créer mon cercle », à l’accueil (A1 ; D-075) : le lien tiré par le serveur ouvre le défi du créateur, sans rien garder', async () => {
    const srv = serveur({ lien: { ...OUVERT, mode: 'createur', invitant: null }, mode: 'createur' });
    const o = await ouvrirPage({ remplacer: [N6_ENTIER], taille: 'iphoneSE', api: srv.repondre });
    try {
      await verifie(o.page, 'accueil');
      assert.equal(srv.corpsDe('POST /api/creer').length, 0, 'rien avant le toucher');
      await o.page.getByRole('button', { name: 'Créer mon cercle' }).click();
      await verifie(o.page, 'entree_texte');
      assert.ok((await texte(o.page)).includes(m('Pour commencer · Texte 1 sur 3')));
      assert.deepEqual(srv.corpsDe('POST /api/creer').map((x) => x.jeton), [null], 'une seule demande, sans session');
      assert.deepEqual(srv.corpsDe('POST /api/lien').map((x) => x.corps), [{ jeton: JETON }], 'le lien neuf, ouvert aussitôt');
      await versLAvis(o.page);
      await o.page.getByRole('button', { name: 'Neutre', exact: true }).click();
      await verifie(o.page, 'entree_carte');
      // N6 entier, sans session ni lien reçu : le lien tiré par le serveur n'y change rien.
      await verifierN6(o.page);
      assert.deepEqual(srv.recus.filter((x) => x.route === 'GET /api/droits').map((x) => x.jeton), [null]);
      // « Non merci » : la phrase sans lien (il n'en a jamais vu), puis retour au texte.
      await o.page.getByRole('button', { name: 'Non merci' }).click();
      await verifie(o.page, 'entree_refus');
      assert.ok((await texte(o.page)).includes(m('D’accord, rien n’a été gardé. Tu peux revenir quand tu veux.')));
      await o.page.getByRole('button', { name: 'Retour au texte' }).click();
      await attendreEcranCharge(o.page, 'entree_texte');
      await versLAvis(o.page);
      await o.page.getByRole('button', { name: 'Neutre', exact: true }).click();
      await verifie(o.page, 'entree_carte');
      await o.page.getByRole('button', { name: 'J’ai 15 ans ou plus, j’accepte' }).click();
      await verifie(o.page, 'entree_avis');
      assert.deepEqual(srv.corpsDe('POST /api/accord').map((x) => (x.corps as { jeton: string }).jeton), [JETON]);
      assert.equal(await o.page.evaluate('globalThis.__fauxPont.trousseau()'), PROVISOIRE, 'seule la session provisoire est gardée');
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });

  test('le joueur inscrit : ni carte, sa réponse reprise, le jeton à sa seule première réponse, le bilan sans portrait', async () => {
    const srv = serveurInscrit();
    const o = await ouvrirPage({ pont: { ...lienRecu(), jeton: COMPTE }, api: srv.repondre });
    try {
      await defiInscrit(o.page);
      assert.equal(srv.corpsDe('GET /api/accord').length, 0, 'pas de carte');
      assert.deepEqual(srv.corpsDe('POST /api/entree/repondre').map((x) => x.corps), [
        { texte: 'T01', reponse: null, pari: 3, jeton: JETON }, { texte: 'T02', reponse: null, pari: 3, jeton: null },
        { texte: 'T03', reponse: null, pari: 3, jeton: null }]);
      await verifie(o.page, 'entree_bilan');
      const tout = await texte(o.page);
      assert.ok(tout.includes(m('2 sur 3')) && !tout.includes(m('Ton portrait commence')) && !tout.includes(m('Créer mon compte')), tout);
      await toucherContinuer(o.page);
      // Rejoindre chargé, pas son attente, qui porte le même nom : sans `GET /api/rejoindre`, l'attente ne durait que le
      // temps du refus du serveur, et le test ne la voyait qu'au hasard.
      await verifie(o.page, 'rejoindre');
      const rejoindre = await texte(o.page);
      for (const mot of ['Le cercle de Thomas', 'Tu y joueras sous ton pseudo, Marie.']) assert.ok(rejoindre.includes(m(mot)), `${mot} dans « ${rejoindre} »`);
      assert.equal(srv.corpsDe('GET /api/rejoindre').length, 1);
      // Rejoindre, chargé, reste (lot 7 écrans) : 300 ms après, le même écran et un seul « Rejoindre ».
      await o.page.waitForTimeout(300);
      await attendreEcranCharge(o.page, 'rejoindre');
      assert.equal(await o.page.getByRole('button', { name: 'Rejoindre', exact: true }).count(), 1);
      // « Rejoindre » finit le défi : Aujourd'hui, sans rouvrir le lien (il dirait « Tu es déjà dans ce cercle »).
      await o.page.getByRole('button', { name: 'Rejoindre' }).click();
      await attendreEcran(o.page, 'aujourdhui');
      assert.deepEqual(srv.corpsDe('POST /api/rejoindre').map((x) => x.corps), [{ pseudo: null }]);
      assert.equal(srv.corpsDe('POST /api/lien').length, 1, 'le lien n’est ouvert qu’une fois');
      assert.deepEqual(o.refusees, []);
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });

  test('le joueur inscrit, trois cercles au bout du défi : « Continuer » mène à Aujourd’hui, le défi y reste à finir, le lien n’est pas rouvert', async () => {
    const srv = serveurInscrit('trois_cercles');
    const o = await ouvrirPage({ pont: { ...lienRecu(), jeton: COMPTE }, api: srv.repondre });
    try {
      await defiInscrit(o.page);
      await verifie(o.page, 'entree_bilan');
      await toucherContinuer(o.page);
      await verifie(o.page, 'rejoindre_trois_cercles');
      const tout = await texte(o.page);
      for (const mot of ['Tu as déjà trois cercles', 'C’est le maximum : tu ne peux pas entrer dans le cercle de Thomas. Tu peux le lui dire.']) {
        assert.ok(tout.includes(m(mot)), `${mot} dans « ${tout} »`);
      }
      await toucherContinuer(o.page);
      await attendreEcran(o.page, 'aujourdhui');
      // Le défi reste en cours chez le serveur : sa ligne, à Aujourd'hui (mots d'UX, textes/compte.js).
      const ligne = o.page.getByRole('button', { name: 'Finir le défi de Thomas' });
      await ligne.waitFor();
      assert.equal(m(await ligne.innerText()), m('Défi de Thomas à finir ›'));
      assert.equal(srv.corpsDe('POST /api/rejoindre').length, 0, 'l’obstacle ne tente pas d’entrer');
      assert.equal(srv.corpsDe('POST /api/lien').length, 1, 'le lien n’est ouvert qu’une fois');
      assert.deepEqual(o.refusees, []);
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });

  test('le joueur inscrit : un second lien touché pendant « Rejoindre » n’est pas oublié avec celui du défi ; il s’ouvre une fois le défi fini (revue de l’intégration 1, constat 5)', async () => {
    const srv = serveurInscrit();
    const course = courseDesLiens(srv, 'POST /api/rejoindre');
    const o = await ouvrirPage({ pont: { ...lienRecu(), jeton: COMPTE }, api: course.repondre });
    try {
      await defiInscrit(o.page);
      await verifie(o.page, 'entree_bilan');
      await toucherContinuer(o.page);
      await verifie(o.page, 'rejoindre');
      // « Rejoindre » part et reste en route ; le second lien arrive, et sa première ouverture reste en route aussi.
      await o.page.getByRole('button', { name: 'Rejoindre' }).click();
      await course.attendre(() => course.retenue() !== null, '« Rejoindre » en route');
      await o.page.evaluate(`globalThis.__fauxPont.emettre('App', 'appUrlOpen', { url: '${ADRESSE}/invitation#lien=${AUTRE_LIEN}' })`);
      await course.attendre(() => course.ouverturesDeLAutre() === 1, 'la première ouverture du second lien en route');
      // « Rejoindre » répond : le défi est fini, son lien oublié ; le second reste, et l'écran l'ouvre de nouveau.
      course.lacher();
      await course.attendre(() => course.ouverturesDeLAutre() === 2, 'le second lien rouvert après la fin du défi');
      await verifie(o.page, 'lien_mort');
      assert.ok((await texte(o.page)).includes(m('Demandes-en une nouvelle à Léa.')));
      course.lacherLAutre();
      await new Promise((r) => setTimeout(r, 200));
      await verifie(o.page, 'lien_mort');
      assert.deepEqual(srv.corpsDe('POST /api/rejoindre').map((x) => x.corps), [{ pseudo: null }]);
      assert.deepEqual(srv.corpsDe('POST /api/lien').map((x) => (x.corps as { jeton: string }).jeton), [JETON, AUTRE_LIEN, AUTRE_LIEN],
        'le lien du défi une fois, le second deux fois');
      await toucherContinuer(o.page);
      await attendreEcran(o.page, 'aujourdhui');
      assert.deepEqual(o.refusees, []);
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });
});

describe('le défi d’un joueur inscrit, venu d’un lien : Rejoindre fini, le lien ne se rouvre pas', () => {
  // Les trois textes, réponses reprises, jusqu'au bilan, puis « Continuer ».
  const jusquARejoindre = async (page: import('playwright-core').Page) => {
    for (let n = 1; n <= 3; n++) {
      await verifie(page, 'entree_reprise');
      await page.getByRole('button', { name: 'Suivant' }).click();
      await verifie(page, 'entree_pari');
      await page.getByRole('button', { name: 'Neutre', exact: true }).click();
      await page.getByRole('button', { name: 'Voir sa réponse' }).click();
      await attendreEcran(page, 'entree_revele');
      await page.getByRole('button', { name: n < 3 ? 'Texte suivant' : 'Continuer' }).click();
    }
    await verifie(page, 'entree_bilan');
    await page.getByRole('button', { name: 'Continuer' }).and(page.locator(':not([aria-disabled="true"])')).click();
  };
  const reprise: ReponseAffichee = { position: 4, raison: 'aucune' };
  const cas: [string, 'ouvert' | 'trois_cercles' | 'arrete', (page: import('playwright-core').Page) => Promise<void>][] = [
    // Avant : « Ce lien a déjà servi… Demande à Thomas de t’en envoyer une nouvelle. », à celui qui vient d'entrer.
    ['rejoint', 'ouvert', async (page) => {
      await attendreEcranCharge(page, 'rejoindre');
      await page.getByRole('button', { name: 'Rejoindre', exact: true }).click();
    }],
    // Avant : « Un défi à la fois », pour le défi même qui reste en cours.
    ['un obstacle, « Continuer »', 'trois_cercles', async (page) => {
      await attendreEcranCharge(page, 'rejoindre_trois_cercles');
      await page.getByRole('button', { name: 'Continuer', exact: true }).click();
    }],
    // Avant : « lien illisible », qui renvoie vers l'invitant parti (D-115, point 18). Ici, ce répondeur ne sert pas le
    // relevé des cercles : rien n'est dit. La phrase du défi arrêté, quand les cercles se relèvent :
    // defi-arrete-lien.test.ts.
    ['le défi arrêté', 'arrete', async () => {}],
  ];
  for (const [nom, rejoindre, finir] of cas) {
    test(nom, async () => {
      const srv = serveur({ lien: { ...OUVERT, dejaInscrit: true, reprise }, inscrit: true, reprises: [reprise, reprise, reprise], rejoindre });
      const o = await ouvrirPage({ pont: { ...lienRecu(), jeton: 'C'.repeat(43) }, api: srv.repondre });
      try {
        await jusquARejoindre(o.page);
        await finir(o.page);
        await attendreEcran(o.page, 'aujourdhui');
        await o.page.waitForTimeout(300);
        await attendreEcran(o.page, 'aujourdhui');
        assert.equal(srv.corpsDe('POST /api/lien').length, 1, 'le lien, ouvert une seule fois');
      } finally {
        await o.fermer();
      }
    });
  }
});

// Avant l'intégration 3, la réponse refusée menait à Aujourd'hui sans rouvrir le lien qui avait servi (revue de code de
// l'intégration 1, constat 7), contre l'ancien texte de « déjà membre », « Il n’a pas servi », faux dans ce cas. Le lot 7
// écrans l'a remplacé par un texte vrai partout, et rouvre le lien pour savoir ce que le défi est devenu (UX,
// deja-membre-premier-dessin-ux.md, question 1 ; defi-arrete-lien.test.ts, « déjà membre ») : l'intégration 3 garde ce
// comportement, le plus récent validé (revue de code de la phase 15 du lot 7 écrans).
describe('le joueur inscrit, son défi fini sur un autre appareil (revue de l’intégration 1, constat 7 ; lot 7 écrans, phase 7)', () => {
  type Page = import('playwright-core').Page;
  /** « Texte suivant », une fois actif (il attend la fin de l'échange précédent). */
  const texteSuivant = (page: Page) =>
    page.getByRole('button', { name: 'Texte suivant' }).and(page.locator(':not([aria-disabled="true"])')).click();
  /** Le premier texte est joué ici : le jeton du lien part avec sa réponse. Puis `avant`, ici encore ; puis le défi est
   *  fini sur un autre appareil ; puis `geste`, qui demande le serveur et reçoit `etape_incorrecte`. */
  const cas: [string, (page: Page) => Promise<void>, (page: Page) => Promise<void>][] = [
    ['« Texte suivant », après le premier', async () => {}, texteSuivant],
    ['« Voir sa réponse », au deuxième texte', async (page) => {
      await texteSuivant(page);
      await verifie(page, 'entree_reprise');
      await page.getByRole('button', { name: 'Suivant' }).click();
      await verifie(page, 'entree_pari');
      await page.getByRole('button', { name: 'Neutre', exact: true }).click();
    }, (page) => page.getByRole('button', { name: 'Voir sa réponse' }).click()],
  ];
  for (const [nom, avant, geste] of cas) {
    test(`${nom} : refusé, le lien rouvert une fois dit « Tu es déjà dans Famille », un texte vrai ; « Continuer » mène à Aujourd’hui`, async () => {
      const srv = serveurInscrit();
      const o = await ouvrirPage({ pont: { ...lienRecu(), jeton: COMPTE }, api: srv.repondre });
      try {
        await verifie(o.page, 'entree_reprise');
        await o.page.getByRole('button', { name: 'Suivant' }).click();
        await verifie(o.page, 'entree_pari');
        await o.page.getByRole('button', { name: 'Neutre', exact: true }).click();
        await o.page.getByRole('button', { name: 'Voir sa réponse' }).click();
        await verifie(o.page, 'entree_revele');
        assert.deepEqual(srv.corpsDe('POST /api/entree/repondre').map((x) => (x.corps as { jeton: string | null }).jeton), [JETON], 'le jeton est parti');
        await avant(o.page);
        srv.finirAilleurs();
        await geste(o.page);
        await verifie(o.page, 'lien_deja_membre');
        assert.equal(srv.corpsDe('POST /api/lien').length, 2, 'le lien, rouvert une fois');
        const tout = await texte(o.page);
        assert.ok(tout.includes(m('Tu es déjà dans Famille')) && tout.includes(m('L’ouvrir ne change rien.')) && !tout.includes(m('Il n’a pas servi')), tout);
        await o.page.getByRole('button', { name: 'Continuer' }).click();
        await attendreEcran(o.page, 'aujourdhui');
        assert.equal(srv.corpsDe('POST /api/lien').length, 2, 'le lien ne se rouvre plus');
        assert.deepEqual(o.refusees, []);
        assert.deepEqual(o.erreurs, []);
      } finally {
        await o.fermer();
      }
    });
  }

  // Revue de la seconde partie de l'intégration 3, constat 2 : le défi toujours en cours, un refus qui change l'étape
  // relit l'état et rouvre le lien, et le serveur répond `entree_en_cours` pour le défi même du compte. Avant, l'écran
  // levait alors « Un défi à la fois », alors que le joueur n'avait touché aucun autre lien.
  for (const code of ['etape_incorrecte', 'non_connecte'] as const) {
    test(`le défi toujours en cours, « Texte suivant » refusé une fois (${code}) : le lien rouvert, Aujourd’hui, puis le défi repris au deuxième texte, sans « Un défi à la fois »`, async () => {
      const srv = serveurInscrit();
      let refus = 0;
      const repondre = (d: Demande) => {
        if (d.route === 'GET /api/entree' && srv.corpsDe('POST /api/entree/repondre').length === 1 && refus === 0) {
          refus += 1;
          srv.repondre(d);
          return erreur(code, code === 'non_connecte' ? 401 : 409);
        }
        return srv.repondre(d);
      };
      const o = await ouvrirPage({ pont: { ...lienRecu(), jeton: COMPTE }, api: repondre });
      try {
        await verifie(o.page, 'entree_reprise');
        await o.page.getByRole('button', { name: 'Suivant' }).click();
        await verifie(o.page, 'entree_pari');
        await o.page.getByRole('button', { name: 'Neutre', exact: true }).click();
        await o.page.getByRole('button', { name: 'Voir sa réponse' }).click();
        await verifie(o.page, 'entree_revele');
        await texteSuivant(o.page);
        await attendreQue(() => srv.corpsDe('POST /api/lien').length === 2, 'le lien rouvert');
        // Le lien rouvert dit le défi en cours : il est rendu, et l'état relu mène à Aujourd'hui, où le défi reste à finir
        // (comme avant la fusion, au lot A et au lot 7 écrans). La ligne le rouvre, au deuxième texte.
        await attendreEcran(o.page, 'aujourdhui');
        assert.ok(!(await texte(o.page)).includes(m('Un défi à la fois')));
        await o.page.getByRole('button', { name: 'Finir le défi de Thomas' }).click();
        await o.page.locator('#application', { hasText: 'Texte 2 sur 3' }).waitFor();
        await verifie(o.page, 'entree_reprise');
        await pause(300);
        const tout = await texte(o.page);
        assert.equal(refus, 1);
        assert.ok(tout.includes(m('Défi de Thomas · Texte 2 sur 3')) && !tout.includes(m('Un défi à la fois')), tout);
        assert.equal(srv.corpsDe('POST /api/lien').length, 2, 'le lien, rouvert une fois');
        assert.deepEqual(o.refusees, []);
        assert.deepEqual(o.erreurs, []);
      } finally {
        await o.fermer();
      }
    });
  }

  // Revue des écrans de l'intégration 3, partie 3, remarque b : une relecture qui ne rouvre aucun lien ne garde pas le
  // sien. Le lien de l'invité est rendu à l'accord : l'état relu reprend le défi sans le rouvrir. Retouché ensuite (dans
  // Chrome, depuis un autre onglet où un autre défi a pu commencer), le serveur répond `entree_en_cours` : « Un défi à
  // la fois » se lève, comme sans relecture. Avant, le lien gardé faisait croire à une réouverture par la relecture.
  test('l’invité, « Texte suivant » refusé une fois (etape_incorrecte) : l’état relu reprend le défi sans rouvrir le lien ; retouché ensuite, « Un défi à la fois », comme sans relecture', async () => {
    const srv = serveur({ lien: OUVERT });
    let refus = 0;
    const repondre = (d: Demande) => {
      if (d.route === 'GET /api/entree' && srv.corpsDe('POST /api/entree/repondre').length === 1 && refus === 0) {
        refus += 1;
        srv.repondre(d);
        return erreur('etape_incorrecte', 409);
      }
      // Le lien retouché pendant un défi en cours : le vrai serveur répond « un défi à la fois ».
      if (d.route === 'POST /api/lien' && srv.corpsDe('POST /api/lien').length >= 1) { srv.repondre(d); return enveloppe({ etat: 'entree_en_cours' } satisfies LienOuvert); }
      return srv.repondre(d);
    };
    const o = await ouvrirPage({ pont: lienRecu(), api: repondre });
    try {
      await verifie(o.page, 'entree_texte');
      await versLAvis(o.page);
      await o.page.getByRole('button', { name: 'Favorable', exact: true }).click();
      await verifie(o.page, 'entree_carte');
      await o.page.getByRole('button', { name: 'J’ai 15 ans ou plus, j’accepte' }).click();
      await verifie(o.page, 'entree_avis');
      await o.page.getByRole('button', { name: 'Suivant' }).click();
      await verifie(o.page, 'entree_raison');
      await o.page.getByRole('button', { name: '« Argument numéro 2 du texte 1. »' }).click();
      await o.page.getByRole('button', { name: 'Valider' }).click();
      await verifie(o.page, 'entree_pari');
      await o.page.getByRole('button', { name: 'Défavorable', exact: true }).click();
      await o.page.getByRole('button', { name: 'Voir sa réponse' }).click();
      await verifie(o.page, 'entree_revele');
      await o.page.getByRole('button', { name: 'Texte suivant' }).click();
      // Refusé, l'état relu : le défi repris au deuxième texte, sans rouvrir le lien (rendu à l'accord).
      await o.page.locator('#application', { hasText: 'Texte 2 sur 3' }).waitFor();
      await verifie(o.page, 'entree_texte');
      assert.equal(refus, 1);
      assert.equal(srv.corpsDe('POST /api/lien').length, 1, 'la relecture n’a pas rouvert le lien');
      assert.ok(!(await texte(o.page)).includes(m('Un défi à la fois')));
      // Le même lien, retouché.
      await o.page.evaluate(`globalThis.__fauxPont.emettre('App', 'appUrlOpen', { url: '${ADRESSE}/invitation#lien=${JETON}' })`);
      await attendreQue(() => srv.corpsDe('POST /api/lien').length === 2, 'le lien retouché, ouvert');
      await o.page.locator('#application', { hasText: 'Un défi à la fois' }).waitFor({ timeout: 3000 });
      await verifie(o.page, 'entree_texte');
      const tout = await texte(o.page);
      assert.ok(tout.includes(m('Un défi à la fois : tu reprends celui qui est en cours.')) && tout.includes(m('Texte 2 sur 3')), tout);
      assert.deepEqual(o.refusees, []);
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });

  test('avant sa première réponse, le lien reste : refusé (un troisième cercle rejoint ailleurs), il est rouvert et dit ce qu’il est devenu', async () => {
    const srv = serveurInscrit();
    let ailleurs = false;
    // Entré ailleurs dans un troisième cercle : le vrai serveur refuse la première réponse (`etape_incorrecte`), et le
    // lien rouvert répond `trois_cercles`.
    const repondre = (d: Demande) => {
      if (ailleurs && d.route === 'POST /api/entree/repondre') { srv.repondre(d); return erreur('etape_incorrecte', 409); }
      if (ailleurs && d.route === 'POST /api/lien') { srv.repondre(d); return enveloppe({ etat: 'trois_cercles' } satisfies LienOuvert); }
      return srv.repondre(d);
    };
    const o = await ouvrirPage({ pont: { ...lienRecu(), jeton: COMPTE }, api: repondre });
    try {
      await verifie(o.page, 'entree_reprise');
      await o.page.getByRole('button', { name: 'Suivant' }).click();
      await verifie(o.page, 'entree_pari');
      await o.page.getByRole('button', { name: 'Neutre', exact: true }).click();
      ailleurs = true;
      await o.page.getByRole('button', { name: 'Voir sa réponse' }).click();
      await verifie(o.page, 'lien_trois_cercles');
      assert.deepEqual(srv.corpsDe('POST /api/entree/repondre').map((x) => (x.corps as { jeton: string | null }).jeton), [JETON], 'le jeton n’a pas servi');
      assert.equal(srv.corpsDe('POST /api/lien').length, 2, 'le lien, rouvert une fois');
      assert.deepEqual(o.refusees, []);
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });
});

/** Le second lien des courses (constat 5 de la revue de l'intégration 1) : celui de Léa, échu. */
const AUTRE_LIEN = 'M'.repeat(43);

/** Une course entre deux liens, autour du répondeur `srv` : la demande `route` (sa première fois) reste en route jusqu'à
 *  `lacher()` ; le second lien (`AUTRE_LIEN`) répond « échu », et sa première ouverture reste en route jusqu'à
 *  `lacherLAutre()`. Toutes les demandes sont notées par `srv`. */
function courseDesLiens(srv: ReturnType<typeof serveur>, route: string) {
  let lacher = () => {};
  const retenue = new Promise<void>((r) => { lacher = r; });
  let lacherLAutre = () => {};
  const autreRetenue = new Promise<void>((r) => { lacherLAutre = r; });
  let retenueVue: Demande | null = null;
  let ouverturesDeLAutre = 0;
  const repondre = async (d: Demande) => {
    if (d.route === 'POST /api/lien' && (d.corps as { jeton?: string }).jeton === AUTRE_LIEN) {
      ouverturesDeLAutre += 1;
      const premiere = ouverturesDeLAutre === 1;
      srv.repondre(d); // notée comme les autres ; la réponse est celle d'un lien échu
      if (premiere) await autreRetenue;
      return enveloppe({ etat: 'expire', invitant: 'Léa' } satisfies LienOuvert);
    }
    if (d.route === route && retenueVue === null) {
      retenueVue = d;
      await retenue;
    }
    return srv.repondre(d);
  };
  const attendre = async (vrai: () => boolean, quoi: string) => {
    const debut = Date.now();
    while (!vrai() && Date.now() - debut < 5_000) await new Promise((r) => setTimeout(r, 10));
    assert.ok(vrai(), `${quoi} : ${srv.recus.map((x) => x.route).join(', ')}`);
  };
  return { repondre, lacher, lacherLAutre, attendre, retenue: () => retenueVue, ouverturesDeLAutre: () => ouverturesDeLAutre };
}

describe('un lien touché pendant qu’un autre s’ouvre (revue de l’intégration 1, constat 5)', () => {
  test('un défi en cours : le premier lien répond « un défi à la fois » après l’arrivée du second ; sa réponse ne vaut plus, le second reste ouvert', async () => {
    // Un joueur inscrit au milieu du défi de Thomas : tout lien qu'il ouvre répond `entree_en_cours` (le vrai serveur).
    const srv = serveur({ lien: { ...OUVERT, dejaInscrit: true }, inscrit: true, faits: 1 });
    const course = courseDesLiens(srv, 'POST /api/lien');
    const o = await ouvrirPage({ pont: { ...lienRecu(), jeton: COMPTE }, api: course.repondre });
    try {
      await course.attendre(() => course.retenue() !== null, 'le premier lien en route');
      await o.page.evaluate(`globalThis.__fauxPont.emettre('App', 'appUrlOpen', { url: '${ADRESSE}/invitation#lien=${AUTRE_LIEN}' })`);
      await course.attendre(() => course.ouverturesDeLAutre() === 1, 'le second lien en route');
      course.lacherLAutre();
      await verifie(o.page, 'lien_mort');
      // Le premier lien répond « un défi à la fois » : le second a pris l'écran entre-temps, cette réponse ne vaut plus
      // (revue des corrections de l'intégration 1, constat C). Le second reste ouvert, sans être rouvert.
      course.lacher();
      await new Promise((r) => setTimeout(r, 300));
      await verifie(o.page, 'lien_mort');
      assert.ok((await texte(o.page)).includes(m('Demandes-en une nouvelle à Léa.')));
      assert.equal(course.ouverturesDeLAutre(), 1, 'le second lien, ouvert une fois');
      assert.deepEqual(srv.corpsDe('POST /api/lien').map((x) => (x.corps as { jeton: string }).jeton), [AUTRE_LIEN, JETON]);
      assert.deepEqual(o.refusees, []);
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });
});

describe('l’accord du premier défi et un second lien (revue des corrections de l’intégration 1, remarque 2)', () => {
  test('un second lien touché pendant l’accord n’est pas oublié avec celui du défi : il s’ouvre', async () => {
    // `accepter` (ecrans/entree.js) rend le lien de cet accord, pris avant l'échange : pas celui qui a pris l'écran
    // pendant l'échange (revue de l'intégration 1, constat 5, le même motif).
    const srv = serveur({ lien: OUVERT });
    const course = courseDesLiens(srv, 'POST /api/accord');
    const o = await ouvrirPage({ pont: lienRecu(), api: course.repondre });
    try {
      await verifie(o.page, 'entree_texte');
      await versLAvis(o.page);
      await o.page.getByRole('button', { name: 'Favorable', exact: true }).click();
      await verifie(o.page, 'entree_carte');
      await o.page.getByRole('button', { name: 'J’ai 15 ans ou plus, j’accepte' }).click();
      await course.attendre(() => course.retenue() !== null, 'l’accord en route');
      await o.page.evaluate(`globalThis.__fauxPont.emettre('App', 'appUrlOpen', { url: '${ADRESSE}/invitation#lien=${AUTRE_LIEN}' })`);
      await course.attendre(() => course.ouverturesDeLAutre() === 1, 'le second lien en route');
      // L'accord répond : le lien du défi est rendu, pas le second. L'écran reste celui du second lien, qui s'ouvre ;
      // oublié, il laisserait la place au texte du défi (`GET /api/entree`), et seule son issue reviendrait ensuite.
      course.lacher();
      await new Promise((r) => setTimeout(r, 300));
      assert.equal(await o.page.locator('section.ecran').getAttribute('data-ecran'), 'lien', 'l’écran du second lien, en attente de sa réponse');
      assert.equal(srv.corpsDe('GET /api/entree').length, 0, 'le défi n’est pas relu');
      course.lacherLAutre();
      await verifie(o.page, 'lien_mort');
      assert.ok((await texte(o.page)).includes(m('Demandes-en une nouvelle à Léa.')));
      assert.deepEqual(srv.corpsDe('POST /api/accord').map((x) => (x.corps as { jeton: string }).jeton), [JETON]);
      assert.deepEqual(srv.corpsDe('POST /api/lien').map((x) => (x.corps as { jeton: string }).jeton), [JETON, AUTRE_LIEN]);
      assert.deepEqual(o.refusees, []);
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });
});

describe('un ancien lien qui répond après un plus récent (revue des corrections de l’intégration 1, constat C)', () => {
  test('le premier lien, échu, répond après l’ouverture d’un lien valable : l’écran du lien valable reste', async () => {
    // La sonde de la revue : sans la garde de `ouvrirLeLien`, « Ce lien ne marche plus… Demandes-en une nouvelle à Zoé »
    // remplaçait le premier texte du défi de Thomas.
    const NOUVEAU = 'N'.repeat(43);
    const srv = serveur({ lien: OUVERT });
    let lacher = () => {};
    const retenue = new Promise<void>((r) => { lacher = r; });
    let ancienEnRoute = false;
    const repondre = async (d: Demande) => {
      if (d.route === 'POST /api/lien' && (d.corps as { jeton?: string }).jeton === JETON) {
        ancienEnRoute = true;
        srv.repondre(d); // notée comme les autres ; la réponse est celle d'un lien échu
        await retenue;
        return enveloppe({ etat: 'expire', invitant: 'Zoé' } satisfies LienOuvert);
      }
      return srv.repondre(d);
    };
    const o = await ouvrirPage({ pont: lienRecu(JETON), api: repondre });
    try {
      const debut = Date.now();
      while (!ancienEnRoute && Date.now() - debut < 5_000) await new Promise((r) => setTimeout(r, 10));
      assert.ok(ancienEnRoute, 'l’ancien lien en route');
      await o.page.evaluate(`globalThis.__fauxPont.emettre('App', 'appUrlOpen', { url: '${ADRESSE}/invitation#lien=${NOUVEAU}' })`);
      await verifie(o.page, 'entree_texte');
      const avant = await texte(o.page);
      assert.ok(avant.includes(m(texteDe(1).titre)), avant);
      // L'ancien lien répond : sa réponse ne vaut plus.
      lacher();
      await new Promise((r) => setTimeout(r, 300));
      await verifie(o.page, 'entree_texte');
      const apres = await texte(o.page);
      assert.equal(apres, avant, 'l’écran du lien valable, inchangé');
      assert.ok(!apres.includes('Zoé'), apres);
      assert.deepEqual(srv.corpsDe('POST /api/lien').map((x) => (x.corps as { jeton: string }).jeton), [JETON, NOUVEAU]);
      assert.deepEqual(o.refusees, []);
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });
});

/** Le lien valable des courses du troisième tour (revue du troisième tour de l'intégration 1, constat 2) : celui de Léa,
 *  ouvert, touché pendant un échange du défi de Thomas. */
const LEA: Visage = { id: 'm-lea', pseudo: 'Léa', rond: 'L' };
const LIEN_DE_LEA = 'Q'.repeat(43);
const PROVISOIRE_LEA = 'R'.repeat(43);
type Reponse = ReturnType<ReturnType<typeof serveur>['repondre']>;

/** Une course vers le lien de Léa, autour du répondeur `srv` : la demande `route` (sa première fois) reste en route
 *  jusqu'à `lacher()`, puis répond `retenue(d)`, ou ce que répond `srv` ; le lien de Léa s'ouvre aussitôt sur `ouvert` ;
 *  `ici(d)` répond à sa place à d'autres demandes du test, s'il rend quelque chose. Toutes les demandes sont notées. */
function courseVersLea(srv: ReturnType<typeof serveur>, route: string,
  o: { ouvert: LienOuvert; retenue?: (d: Demande) => Reponse; ici?: (d: Demande) => Reponse | undefined }) {
  let lacher = () => {};
  const attente = new Promise<void>((r) => { lacher = r; });
  let enRoute = false;
  const noter = (d: Demande) => { srv.recus.push({ route: d.route, corps: d.corps, jeton: d.jeton }); };
  const repondre = async (d: Demande) => {
    if (d.route === 'POST /api/lien' && (d.corps as { jeton?: string }).jeton === LIEN_DE_LEA) { noter(d); return enveloppe(o.ouvert); }
    const ici = o.ici?.(d);
    if (ici !== undefined) { noter(d); return ici; }
    if (d.route === route && !enRoute) {
      enRoute = true;
      await attente;
      if (o.retenue) { noter(d); return o.retenue(d); }
    }
    return srv.repondre(d);
  };
  const attendre = async (vrai: () => boolean, quoi: string) => {
    const debut = Date.now();
    while (!vrai() && Date.now() - debut < 5_000) await new Promise((r) => setTimeout(r, 10));
    assert.ok(vrai(), `${quoi} : ${srv.recus.map((x) => x.route).join(', ')}`);
  };
  return { repondre, lacher, attendre, enRoute: () => enRoute };
}

/** Le lien de Léa, touché ; son premier texte, à l'écran `ecran`. Rend le texte de l'écran. */
async function versLeLienDeLea(page: import('playwright-core').Page, ecran: string): Promise<string> {
  await page.evaluate(`globalThis.__fauxPont.emettre('App', 'appUrlOpen', { url: '${ADRESSE}/invitation#lien=${LIEN_DE_LEA}' })`);
  await verifie(page, ecran);
  const tout = await texte(page);
  assert.ok(tout.includes(m('Défi de Léa · Texte 1 sur 3')), tout);
  return tout;
}

describe('une réponse tardive du défi de Thomas, le lien de Léa à l’écran (revue du troisième tour de l’intégration 1, constat 2)', () => {
  const OUVERT_LEA: LienOuvert = { ...OUVERT, invitant: LEA };

  test('l’accord du lien de Thomas répond « lien échu » : l’écran de Léa reste', async () => {
    const srv = serveur({ lien: OUVERT });
    const course = courseVersLea(srv, 'POST /api/accord', { ouvert: OUVERT_LEA, retenue: () => erreur('lien_expire', 410) });
    const o = await ouvrirPage({ pont: lienRecu(), api: course.repondre });
    try {
      await verifie(o.page, 'entree_texte');
      await versLAvis(o.page);
      await o.page.getByRole('button', { name: 'Favorable', exact: true }).click();
      await verifie(o.page, 'entree_carte');
      await o.page.getByRole('button', { name: 'J’ai 15 ans ou plus, j’accepte' }).click();
      await course.attendre(course.enRoute, 'l’accord en route');
      const avant = await versLeLienDeLea(o.page, 'entree_texte');
      course.lacher();
      await new Promise((r) => setTimeout(r, 300));
      await verifie(o.page, 'entree_texte');
      assert.equal(await texte(o.page), avant, 'l’écran de Léa, inchangé : pas de « Ce lien ne marche plus »');
      assert.deepEqual(o.refusees, []);
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });

  test('l’accord du lien de Thomas réussit : sa session n’est pas gardée ; le lien de Léa ouvre sa carte, et son accord fait la session de Léa', async () => {
    const srv = serveur({ lien: OUVERT });
    const course = courseVersLea(srv, 'POST /api/accord', {
      ouvert: OUVERT_LEA,
      // L'accord du lien de Léa, sans session : le vrai serveur fait naître un joueur provisoire, et sa session.
      ici: (d) => (d.route === 'POST /api/accord' && (d.corps as { jeton?: string }).jeton === LIEN_DE_LEA ? enveloppe({ jeton: PROVISOIRE_LEA }) : undefined),
    });
    const o = await ouvrirPage({ pont: lienRecu(), api: course.repondre });
    try {
      await verifie(o.page, 'entree_texte');
      await versLAvis(o.page);
      await o.page.getByRole('button', { name: 'Favorable', exact: true }).click();
      await verifie(o.page, 'entree_carte');
      await o.page.getByRole('button', { name: 'J’ai 15 ans ou plus, j’accepte' }).click();
      await course.attendre(course.enRoute, 'l’accord en route');
      const avant = await versLeLienDeLea(o.page, 'entree_texte');
      course.lacher();
      await new Promise((r) => setTimeout(r, 300));
      await verifie(o.page, 'entree_texte');
      assert.equal(await texte(o.page), avant, 'l’écran de Léa, inchangé');
      assert.equal(await o.page.evaluate('globalThis.__fauxPont.trousseau()'), null, 'la session née de l’accord de Thomas n’est pas rangée');
      // Le lien de Léa : sa carte, au premier toucher sur une position ; son accord part sans session, avec son lien.
      await versLAvis(o.page);
      await o.page.getByRole('button', { name: 'Favorable', exact: true }).click();
      await verifie(o.page, 'entree_carte');
      await o.page.getByRole('button', { name: 'J’ai 15 ans ou plus, j’accepte' }).click();
      await verifie(o.page, 'entree_avis');
      const accords = srv.corpsDe('POST /api/accord');
      assert.deepEqual(accords.map((x) => (x.corps as { jeton: string }).jeton), [JETON, LIEN_DE_LEA]);
      assert.equal(accords[1]?.jeton, null, 'l’accord de Léa part sans la session de Thomas');
      assert.equal(await o.page.evaluate('globalThis.__fauxPont.trousseau()'), PROVISOIRE_LEA);
      assert.deepEqual(o.refusees, []);
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });

  test('le joueur inscrit : sa première réponse au défi de Thomas arrive après l’ouverture du lien de Léa ; la révélation de Thomas ne vient pas sous le nom de Léa', async () => {
    const srv = serveurInscrit();
    const course = courseVersLea(srv, 'POST /api/entree/repondre', { ouvert: { ...OUVERT_LEA, dejaInscrit: true, reprise: null } });
    const o = await ouvrirPage({ pont: { ...lienRecu(), jeton: COMPTE }, api: course.repondre });
    try {
      await verifie(o.page, 'entree_reprise');
      await o.page.getByRole('button', { name: 'Suivant' }).click();
      await verifie(o.page, 'entree_pari');
      await o.page.getByRole('button', { name: 'Neutre', exact: true }).click();
      await o.page.getByRole('button', { name: 'Voir sa réponse' }).click();
      await course.attendre(course.enRoute, 'la première réponse en route');
      const avant = await versLeLienDeLea(o.page, 'entree_texte');
      course.lacher();
      await new Promise((r) => setTimeout(r, 300));
      await verifie(o.page, 'entree_texte');
      const apres = await texte(o.page);
      assert.equal(apres, avant, 'l’écran de Léa, inchangé');
      assert.ok(!apres.includes(m('Argument numéro 1 du texte 1.')), 'pas la réponse de Thomas');
      assert.deepEqual(srv.corpsDe('POST /api/entree/repondre').map((x) => (x.corps as { jeton: string }).jeton), [JETON]);
      assert.deepEqual(o.refusees, []);
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });

  test('un envoi du défi de Thomas resté sans réponse : son renvoi automatique ne part pas pour le défi de Léa, qui garde le sien, 15 secondes après son envoi', async () => {
    // Les deux défis ont le même premier texte, comme deux cercles nés du même lot. L'horloge de la page est simulée : le
    // test l'avance d'un coup jusqu'aux minuteries (revue du quatrième tour de l'intégration 1, remarque 2).
    const srv = serveurInscrit();
    const jetonDe = (d: Demande) => (d.corps as { jeton: string | null }).jeton;
    let leaCoupe = true;
    const course = courseVersLea(srv, 'aucune', {
      ouvert: { ...OUVERT_LEA, dejaInscrit: true, reprise: null },
      // Le défi de Thomas n'a jamais de réponse ; celui de Léa, pas la première fois.
      ici: (d) => {
        if (d.route !== 'POST /api/entree/repondre') return undefined;
        if (jetonDe(d) === JETON) return null;
        if (jetonDe(d) === LIEN_DE_LEA && leaCoupe) { leaCoupe = false; return null; }
        return undefined;
      },
    });
    const envoisDe = (jeton: string) => srv.corpsDe('POST /api/entree/repondre').filter((x) => (x.corps as { jeton: string | null }).jeton === jeton).length;
    const o = await ouvrirPage({ pont: { ...lienRecu(), jeton: COMPTE }, api: course.repondre, horloge: true });
    /** L'heure de la page, à son horloge simulée. */
    const maintenant = async () => (await o.page.evaluate('Date.now()')) as number;
    /** L'horloge de la page avancée jusqu'à `heure`, puis le temps, réel, d'un échange. */
    const avancerJusqua = async (heure: number) => {
      const reste = heure - (await maintenant());
      if (reste > 0) await o.page.clock.runFor(reste);
      await pause(300);
    };
    try {
      await verifie(o.page, 'entree_reprise');
      await o.page.getByRole('button', { name: 'Suivant' }).click();
      await verifie(o.page, 'entree_pari');
      await o.page.getByRole('button', { name: 'Neutre', exact: true }).click();
      await o.page.getByRole('button', { name: 'Voir sa réponse' }).click();
      await o.page.locator('.avis-ligne', { hasText: 'Pas encore envoyé' }).waitFor();
      // La minuterie de Thomas est posée : elle part avant `thomas` + 15 secondes.
      const thomas = await maintenant();
      await versLeLienDeLea(o.page, 'entree_texte');
      // Trois secondes plus tard, la réponse au texte de Léa part, et reste sans réponse.
      await avancerJusqua(thomas + 3_000);
      await versLAvis(o.page);
      await o.page.getByRole('button', { name: 'Favorable', exact: true }).click();
      await o.page.getByRole('button', { name: 'Suivant' }).click();
      await o.page.getByRole('button', { name: '« Argument numéro 1 du texte 1. »' }).click();
      await o.page.getByRole('button', { name: 'Valider' }).click();
      await o.page.getByRole('button', { name: 'Neutre', exact: true }).click();
      const lea = await maintenant();
      await o.page.getByRole('button', { name: 'Voir sa réponse' }).click();
      await o.page.locator('.avis-ligne', { hasText: 'Pas encore envoyé' }).waitFor();
      // La minuterie de Thomas est passée : rien n'est reparti.
      await avancerJusqua(thomas + 15_500);
      assert.ok((await maintenant()) < lea + 15_000, 'mesuré avant la minuterie de Léa');
      assert.equal(envoisDe(LIEN_DE_LEA), 1, 'la réponse de Léa n’est pas renvoyée avant ses 15 secondes');
      assert.equal(envoisDe(JETON), 1, 'ni celle de Thomas');
      // Celle de Léa : renvoyée une fois, à son heure, et sa révélation vient.
      await avancerJusqua(lea + 15_500);
      await attendreEcran(o.page, 'entree_revele');
      assert.equal(envoisDe(LIEN_DE_LEA), 2);
      assert.deepEqual(o.refusees, []);
      // Les deux envois coupés, et rien d'autre.
      assert.deepEqual(o.erreurs, Array(2).fill('console (error) : Failed to load resource: net::ERR_CONNECTION_FAILED'));
    } finally {
      await o.fermer();
    }
  });
});

/** Le jeton de lien porté par le corps d'une demande (`POST /api/lien`, `/api/accord`, `/api/entree/repondre`), ou null. */
const jetonDuCorps = (d: Demande) => (d.corps as { jeton?: string | null } | null)?.jeton ?? null;
type Vanne = { quand: (d: Demande) => boolean; reponse?: (d: Demande) => Reponse };

/** Des demandes retenues (revue du quatrième tour de l'intégration 1) : autour du répondeur `srv`, chaque vanne retient
 *  la première demande qui lui convient jusqu'à `lacher(nom)`, puis répond `reponse(d)`, ou ce que répond `srv`.
 *  L'ouverture du lien de Léa répond `lea(d)`, selon la session qu'elle porte ; une vanne peut aussi la retenir (revue du
 *  cinquième tour). `compter` : les demandes arrivées, retenues ou non, pour une route et un jeton de lien. */
function vannes<N extends string>(srv: ReturnType<typeof serveur>, o: { lea: (d: Demande) => Reponse; vannes: Record<N, Vanne> }) {
  const noms = Object.keys(o.vannes) as N[];
  const etat = {} as Record<N, { enRoute: boolean; lacher: () => void; attente: Promise<void> }>;
  for (const nom of noms) {
    let lacher = () => {};
    const attente = new Promise<void>((r) => { lacher = r; });
    etat[nom] = { enRoute: false, lacher, attente };
  }
  const arrivees: Demande[] = [];
  /** Sans vanne, ou à sa sortie sans réponse à elle : le lien de Léa, ou le faux serveur. */
  const suite = (d: Demande) => {
    if (d.route === 'POST /api/lien' && jetonDuCorps(d) === LIEN_DE_LEA) {
      srv.recus.push({ route: d.route, corps: d.corps, jeton: d.jeton });
      return o.lea(d);
    }
    return srv.repondre(d);
  };
  const repondre = async (d: Demande) => {
    arrivees.push(d);
    for (const nom of noms) {
      const v = o.vannes[nom];
      if (etat[nom].enRoute || !v.quand(d)) continue;
      etat[nom].enRoute = true;
      await etat[nom].attente;
      if (!v.reponse) return suite(d);
      srv.recus.push({ route: d.route, corps: d.corps, jeton: d.jeton });
      return v.reponse(d);
    }
    return suite(d);
  };
  return {
    repondre,
    lacher: (nom: N) => etat[nom].lacher(),
    enRoute: (nom: N) => etat[nom].enRoute,
    compter: (route: string, jeton: string | null) => arrivees.filter((d) => d.route === route && jetonDuCorps(d) === jeton).length,
  };
}

/** Attend que `vrai()` le soit, 5 secondes au plus. */
async function attendreQue(vrai: () => boolean, quoi: string): Promise<void> {
  const debut = Date.now();
  while (!vrai() && Date.now() - debut < 5_000) await new Promise((r) => setTimeout(r, 10));
  assert.ok(vrai(), quoi);
}
const pause = (ms: number) => new Promise((r) => setTimeout(r, ms));
/** Attend que la session d'un accord commence à s'écrire au trousseau (le faux pont note l'appel à son départ). */
async function attendreLEcriture(page: import('playwright-core').Page): Promise<void> {
  const ecrit = async () => ((await page.evaluate('globalThis.__fauxPont.appels')) as string[]).includes('ElenchosNatif.ecrireJeton');
  const debut = Date.now();
  while (!(await ecrit()) && Date.now() - debut < 5_000) await pause(10);
  assert.ok(await ecrit(), 'la session s’écrit au trousseau');
  assert.equal(await page.evaluate('globalThis.__fauxPont.trousseau()'), null, 'pas encore écrite');
}

describe('en pages : la feuille « Qui, durée, droits » de la carte, fermée sur une partie sans son « Fermer », se rouvre sur l’ouverture (revue des écrans de l’intégration 3, partie 3, constat 1)', () => {
  const OUVERT_LEA: LienOuvert = { ...OUVERT, invitant: LEA };
  /** La feuille rouverte : l'ouverture (l'« En bref » et le sommaire), jamais la partie lue avant. On attend l'une ou
   *  l'autre, pour qu'un échec le dise tout de suite. */
  const surLOuverture = async (page: import('playwright-core').Page, quoi: string) => {
    const partieOuverte = page.locator('.feuille').getByRole('button', { name: '← Qui, durée, droits' });
    await page.locator('.feuille .sommaire-n6').or(partieOuverte).first().waitFor();
    assert.equal(await partieOuverte.count(), 0, `${quoi} : pas sur la partie lue avant`);
    assert.equal(await page.locator('.feuille .sommaire-n6').count(), 1, `${quoi} : le sommaire`);
    assert.ok((await page.locator('.feuille .box').innerText()).includes('Tes réponses révèlent tes opinions politiques.'), `${quoi} : l’« En bref »`);
  };
  /** Dans la feuille ouverte : « Tes droits », puis son deuxième écran. */
  const lireTesDroits = async (page: import('playwright-core').Page) => {
    await feuilleN6Chargee(page);
    await page.locator('.feuille .sommaire-n6').getByRole('button', { name: 'Tes droits', exact: true }).click();
    await page.locator('.feuille').getByRole('button', { name: '← Qui, durée, droits' }).waitFor();
    await apresLaFeuille(page);
    await page.locator('.feuille [data-page="suivante"]').click();
    await page.locator('.feuille .small', { hasText: /^2\s+sur\s/ }).waitFor();
  };

  test('un autre lien prend l’écran : la carte de Léa ouvre la feuille sur l’« En bref »', async () => {
    const srv = serveur({ lien: OUVERT });
    const api = (d: Demande) => {
      if (d.route === 'POST /api/lien' && jetonDuCorps(d) === LIEN_DE_LEA) { srv.recus.push({ route: d.route, corps: d.corps, jeton: d.jeton }); return enveloppe(OUVERT_LEA); }
      return srv.repondre(d);
    };
    const o = await ouvrirPage({ taille: 'iphoneSE', pont: lienRecu(), api });
    try {
      await attendreEcran(o.page, 'entree_texte');
      await versLAvis(o.page);
      await o.page.getByRole('button', { name: 'Favorable', exact: true }).click();
      await verifie(o.page, 'entree_carte');
      await o.page.getByRole('button', { name: 'Qui, durée, droits' }).click();
      await lireTesDroits(o.page);
      // Le lien de Léa, touché, la feuille ouverte sur « Tes droits », écran 2 : elle part sans son « Fermer ».
      await versLeLienDeLea(o.page, 'entree_texte');
      assert.equal(await o.page.locator('.feuille').count(), 0, 'la feuille est partie avec le défi de Thomas');
      await apresLaFeuille(o.page);
      await versLAvis(o.page);
      await o.page.getByRole('button', { name: 'Favorable', exact: true }).click();
      await verifie(o.page, 'entree_carte');
      await o.page.getByRole('button', { name: 'Qui, durée, droits' }).click();
      await surLOuverture(o.page, 'la carte de Léa');
      assert.deepEqual(await verifierEcran(o.page), []);
      assert.deepEqual(o.refusees, []);
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });

  test('un accord qui finit, la feuille ouverte sur une partie : la carte suivante (« accord requis ») ouvre la feuille sur l’« En bref »', async () => {
    const srv = serveur({ lien: OUVERT, nouvelleCarte: true });
    const v = vannes(srv, { lea: () => enveloppe(OUVERT_LEA), vannes: { accord: { quand: (d) => d.route === 'POST /api/accord' } } });
    const o = await ouvrirPage({ taille: 'iphoneSE', pont: lienRecu(), api: v.repondre });
    try {
      await attendreEcran(o.page, 'entree_texte');
      await versLAvis(o.page);
      await o.page.getByRole('button', { name: 'Favorable', exact: true }).click();
      await verifie(o.page, 'entree_carte');
      // « J'accepte » sur un réseau lent ; pendant l'envoi, la feuille ouverte sur « Tes droits », écran 2.
      await o.page.getByRole('button', { name: 'J’ai 15 ans ou plus, j’accepte' }).click();
      await attendreQue(() => v.enRoute('accord'), 'l’accord en route');
      await o.page.getByRole('button', { name: 'Qui, durée, droits' }).click();
      await lireTesDroits(o.page);
      // L'accord revient : la feuille part sans son « Fermer », et le défi reprend à « Ton avis ? ».
      v.lacher('accord');
      await attendreEcran(o.page, 'entree_avis');
      assert.equal(await o.page.locator('.feuille').count(), 0, 'la feuille est partie avec l’accord');
      await apresLaFeuille(o.page);
      // La réponse refusée, une nouvelle carte publiée entre-temps : la carte de nouveau.
      await o.page.getByRole('button', { name: 'Suivant' }).click();
      await o.page.getByRole('button', { name: '« Argument numéro 1 du texte 1. »' }).click();
      await o.page.getByRole('button', { name: 'Valider' }).click();
      await o.page.getByRole('button', { name: 'Favorable', exact: true }).click();
      await o.page.getByRole('button', { name: 'Voir sa réponse' }).click();
      await verifie(o.page, 'entree_carte');
      await apresLaFeuille(o.page);
      await o.page.getByRole('button', { name: 'Qui, durée, droits' }).click();
      await surLOuverture(o.page, 'la carte suivante');
      assert.deepEqual(await verifierEcran(o.page), []);
      assert.deepEqual(o.refusees, []);
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });
});

describe('la fin des gestes et la fenêtre du trousseau (revue du quatrième tour de l’intégration 1)', () => {
  const OUVERT_LEA: LienOuvert = { ...OUVERT, invitant: LEA };

  test('l’accord de Thomas revient pendant celui de Léa : les boutons de Léa attendent toujours, et un seul accord part pour son lien', async () => {
    const srv = serveur({ lien: OUVERT });
    const v = vannes(srv, {
      lea: () => enveloppe(OUVERT_LEA),
      vannes: {
        thomas: { quand: (d) => d.route === 'POST /api/accord' && jetonDuCorps(d) === JETON },
        lea: { quand: (d) => d.route === 'POST /api/accord' && jetonDuCorps(d) === LIEN_DE_LEA, reponse: () => enveloppe({ jeton: PROVISOIRE_LEA }) },
      },
    });
    const o = await ouvrirPage({ pont: lienRecu(), api: v.repondre });
    try {
      const accepter = o.page.getByRole('button', { name: 'J’ai 15 ans ou plus, j’accepte' });
      await verifie(o.page, 'entree_texte');
      await versLAvis(o.page);
      await o.page.getByRole('button', { name: 'Favorable', exact: true }).click();
      await verifie(o.page, 'entree_carte');
      await accepter.click();
      await attendreQue(() => v.enRoute('thomas'), 'l’accord de Thomas en route');
      await versLeLienDeLea(o.page, 'entree_texte');
      await versLAvis(o.page);
      await o.page.getByRole('button', { name: 'Favorable', exact: true }).click();
      await verifie(o.page, 'entree_carte');
      await accepter.click();
      await attendreQue(() => v.enRoute('lea'), 'l’accord de Léa en route');
      assert.equal(await accepter.getAttribute('aria-disabled'), 'true', 'l’accord de Léa en route : le bouton attend');
      // L'accord de Thomas revient : la fin de son geste ne rend pas les boutons de Léa.
      v.lacher('thomas');
      await pause(300);
      assert.equal(await accepter.getAttribute('aria-disabled'), 'true', 'le bouton attend toujours l’accord de Léa');
      // Un toucher, comme celui du joueur : Playwright, lui, attendrait que le bouton redevienne actif.
      await accepter.click({ force: true });
      await pause(300);
      assert.equal(v.compter('POST /api/accord', LIEN_DE_LEA), 1, 'un seul accord pour le lien de Léa');
      v.lacher('lea');
      await verifie(o.page, 'entree_avis');
      assert.ok((await texte(o.page)).includes(m('Défi de Léa · Texte 1 sur 3')));
      assert.equal(await o.page.evaluate('globalThis.__fauxPont.trousseau()'), PROVISOIRE_LEA);
      assert.equal(v.compter('POST /api/accord', LIEN_DE_LEA), 1);
      assert.deepEqual(o.refusees, []);
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });

  test('le lien de Léa touché pendant que la session de Thomas s’écrit au trousseau : rien n’est marqué sur son écran ; rouvert avec la session, il dit « un défi à la fois », et le défi de Thomas reprend', async () => {
    const srv = serveur({ lien: OUVERT });
    // Sans session, le lien de Léa s'ouvre ; avec celle du défi de Thomas, le vrai serveur répond « un défi à la fois ».
    // La réouverture est retenue, le temps de voir ce qu'elle montre (revue du cinquième tour, constat 1).
    const v = vannes(srv, {
      lea: (d) => enveloppe(d.jeton === null ? OUVERT_LEA : { etat: 'entree_en_cours' }),
      vannes: { reouverture: { quand: (d) => d.route === 'POST /api/lien' && jetonDuCorps(d) === LIEN_DE_LEA && d.jeton !== null } },
    });
    // L'écriture du trousseau dure 1,5 seconde (la revue l'a jouée ainsi) : sur un iPhone, quelques millisecondes.
    const o = await ouvrirPage({ pont: { ...lienRecu(), ecritureLente: 1_500 }, api: v.repondre });
    try {
      await verifie(o.page, 'entree_texte');
      await versLAvis(o.page);
      await o.page.getByRole('button', { name: 'Favorable', exact: true }).click();
      await verifie(o.page, 'entree_carte');
      await o.page.getByRole('button', { name: 'J’ai 15 ans ou plus, j’accepte' }).click();
      const ecrit = async () => ((await o.page.evaluate('globalThis.__fauxPont.appels')) as string[]).includes('ElenchosNatif.ecrireJeton');
      const debut = Date.now();
      while (!(await ecrit()) && Date.now() - debut < 5_000) await pause(10);
      assert.ok(await ecrit(), 'la session de Thomas s’écrit au trousseau');
      assert.equal(await o.page.evaluate('globalThis.__fauxPont.trousseau()'), null, 'pas encore écrite');
      await o.page.evaluate(`globalThis.__fauxPont.emettre('App', 'appUrlOpen', { url: '${ADRESSE}/invitation#lien=${LIEN_DE_LEA}' })`);
      // Sa première ouverture, sans session, montre son texte ; la réouverture le remplace par l'attente du lien : ses
      // boutons ne valent plus.
      await o.page.locator('#application', { hasText: 'Défi de Léa' }).waitFor();
      await attendreQue(() => v.enRoute('reouverture'), 'le lien de Léa, rouvert avec la session');
      assert.equal(await o.page.locator('section.ecran[data-ecran="lien"] [aria-busy="true"]').count(), 1, 'l’attente du lien');
      assert.ok(!(await texte(o.page)).includes(m('Défi de Léa')));
      v.lacher('reouverture');
      await attendreQue(() => v.compter('POST /api/lien', LIEN_DE_LEA) === 2, 'le lien de Léa, rouvert');
      await o.page.locator('#application', { hasText: 'Un défi à la fois' }).waitFor();
      await verifie(o.page, 'entree_texte');
      const tout = await texte(o.page);
      assert.ok(tout.includes(m('Un défi à la fois : tu reprends celui qui est en cours.')) && tout.includes(m('Défi de Thomas · Texte 1 sur 3')), tout);
      assert.deepEqual(srv.corpsDe('POST /api/lien').filter((x) => jetonDuCorps(x as Demande) === LIEN_DE_LEA).map((x) => x.jeton), [null, PROVISOIRE],
        'sans session, puis avec celle de Thomas');
      assert.equal(await o.page.evaluate('globalThis.__fauxPont.trousseau()'), PROVISOIRE);
      // L'accord de Thomas est fait : sa carte ne revient pas. Ni tout de suite, ni un instant plus tard : aucune
      // demande de la carte ne part, et l'écran reste celui de l'avis après une pause (revue de la première partie de
      // l'intégration 3, remarque 4).
      const cartes = srv.corpsDe('GET /api/accord').length;
      await versLAvis(o.page);
      await o.page.getByRole('button', { name: 'Favorable', exact: true }).click();
      await verifie(o.page, 'entree_avis');
      await pause(800);
      await verifie(o.page, 'entree_avis');
      assert.equal(srv.corpsDe('GET /api/accord').length, cartes, 'aucune demande de la carte');
      assert.equal(await o.page.getByRole('button', { name: 'J’ai 15 ans ou plus, j’accepte' }).count(), 0, 'pas de carte à l’écran');
      assert.deepEqual(srv.corpsDe('POST /api/entree/repondre'), []);
      assert.deepEqual(o.refusees, []);
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });

  test('l’ordre vraisemblable : la première ouverture du lien de Léa, sans session, est encore en route quand la session de Thomas est rangée ; revenue « ouvert » après la réouverture, elle ne vaut plus, et le défi de Thomas reprend', async () => {
    // Sur un iPhone, l'écriture du trousseau dure quelques millisecondes : la première ouverture, partie pendant elle, est
    // encore en route quand elle finit (revue du cinquième tour, constat 4). Elle revient entre le départ de la
    // réouverture et sa réponse.
    const srv = serveur({ lien: OUVERT });
    const v = vannes(srv, {
      lea: (d) => enveloppe(d.jeton === null ? OUVERT_LEA : { etat: 'entree_en_cours' }),
      vannes: {
        premiere: { quand: (d) => d.route === 'POST /api/lien' && jetonDuCorps(d) === LIEN_DE_LEA && d.jeton === null },
        reouverture: { quand: (d) => d.route === 'POST /api/lien' && jetonDuCorps(d) === LIEN_DE_LEA && d.jeton !== null },
      },
    });
    const o = await ouvrirPage({ pont: { ...lienRecu(), ecritureLente: 1_500 }, api: v.repondre });
    try {
      await verifie(o.page, 'entree_texte');
      await versLAvis(o.page);
      await o.page.getByRole('button', { name: 'Favorable', exact: true }).click();
      await verifie(o.page, 'entree_carte');
      await o.page.getByRole('button', { name: 'J’ai 15 ans ou plus, j’accepte' }).click();
      await attendreLEcriture(o.page);
      await o.page.evaluate(`globalThis.__fauxPont.emettre('App', 'appUrlOpen', { url: '${ADRESSE}/invitation#lien=${LIEN_DE_LEA}' })`);
      await attendreQue(() => v.enRoute('premiere'), 'la première ouverture, sans session, en route');
      await attendreQue(() => v.enRoute('reouverture'), 'la réouverture, avec la session, en route');
      v.lacher('premiere');
      await pause(300);
      assert.equal(await o.page.locator('section.ecran[data-ecran="lien"] [aria-busy="true"]').count(), 1, 'l’attente du lien reste');
      assert.ok(!(await texte(o.page)).includes(m('Défi de Léa')), 'la première ouverture ne vaut plus');
      v.lacher('reouverture');
      await o.page.locator('#application', { hasText: 'Un défi à la fois' }).waitFor();
      await verifie(o.page, 'entree_texte');
      const tout = await texte(o.page);
      assert.ok(tout.includes(m('Un défi à la fois : tu reprends celui qui est en cours.')) && tout.includes(m('Défi de Thomas · Texte 1 sur 3')), tout);
      assert.deepEqual(srv.corpsDe('POST /api/lien').filter((x) => jetonDuCorps(x as Demande) === LIEN_DE_LEA).map((x) => x.jeton), [null, PROVISOIRE],
        'les réponses, dans leur ordre : la première ouverture, sans session, puis la réouverture, avec celle de Thomas');
      assert.equal(await o.page.evaluate('globalThis.__fauxPont.trousseau()'), PROVISOIRE);
      assert.deepEqual(o.refusees, []);
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });
});

/** Un invité, sans session : l'accord au premier texte du défi de Thomas, puis ses réponses jusqu'à la révélation du texte
 *  `dernier`. */
async function jusquALaRevelation(page: import('playwright-core').Page, dernier: 1 | 2 | 3): Promise<void> {
  await verifie(page, 'entree_texte');
  await versLAvis(page);
  await page.getByRole('button', { name: 'Favorable', exact: true }).click();
  await verifie(page, 'entree_carte');
  await page.getByRole('button', { name: 'J’ai 15 ans ou plus, j’accepte' }).click();
  for (let n = 1; n <= dernier; n++) {
    await page.locator('#application', { hasText: `Texte ${n} sur 3` }).waitFor();
    if (n > 1) {
      await verifie(page, 'entree_texte');
      await versLAvis(page);
      await page.getByRole('button', { name: 'Neutre', exact: true }).click();
    } else await verifie(page, 'entree_avis');
    await page.getByRole('button', { name: 'Suivant' }).click();
    await page.getByRole('button', { name: `« Argument numéro 2 du texte ${n}. »` }).click();
    await page.getByRole('button', { name: 'Valider' }).click();
    await page.getByRole('button', { name: 'Défavorable', exact: true }).click();
    await page.getByRole('button', { name: 'Voir sa réponse' }).click();
    await verifie(page, 'entree_revele');
    if (n < dernier) await page.getByRole('button', { name: 'Texte suivant' }).click();
  }
}

/** Ce que la console dit d'un échange coupé (un répondeur qui rend null), une fois par échange. */
const COUPE = 'console (error) : Failed to load resource: net::ERR_CONNECTION_FAILED';
const INJOIGNABLE = 'Elenchos ne répond pas. Réessaie dans un moment.';

describe('les gardes des chargements et de l’ouverture du lien (revue du quatrième tour de l’intégration 1, constat 3)', () => {
  // Chaque fois, l'échange du défi de Thomas revient en échec réseau après un autre défi : sans garde, son avis
  // « Elenchos ne répond pas » viendrait sur un écran qui marche.
  const OUVERT_LEA: LienOuvert = { ...OUVERT, invitant: LEA };
  const emettreLeLien = (page: import('playwright-core').Page, jeton: string) =>
    page.evaluate(`globalThis.__fauxPont.emettre('App', 'appUrlOpen', { url: '${ADRESSE}/invitation#lien=${jeton}' })`);

  test('`chargerLaCarte` : la carte de Thomas revient en échec, le lien de Léa à l’écran ; pas d’avis chez Léa, et sa carte s’ouvre', async () => {
    const srv = serveur({ lien: OUVERT });
    const v = vannes(srv, { lea: () => enveloppe(OUVERT_LEA), vannes: { carte: { quand: (d) => d.route === 'GET /api/accord', reponse: () => null } } });
    const o = await ouvrirPage({ pont: lienRecu(), api: v.repondre });
    try {
      await verifie(o.page, 'entree_texte');
      await versLAvis(o.page);
      await o.page.getByRole('button', { name: 'Favorable', exact: true }).click();
      await attendreQue(() => v.enRoute('carte'), 'la carte de Thomas en route');
      await versLeLienDeLea(o.page, 'entree_texte');
      v.lacher('carte');
      await pause(300);
      const tout = await texte(o.page);
      assert.ok(tout.includes(m('Défi de Léa · Texte 1 sur 3')) && !tout.includes(m(INJOIGNABLE)), tout);
      await versLAvis(o.page);
      await o.page.getByRole('button', { name: 'Favorable', exact: true }).click();
      await verifie(o.page, 'entree_carte');
      assert.equal(v.compter('GET /api/accord', null), 2);
      assert.deepEqual(o.refusees, []);
      assert.deepEqual(o.erreurs, [COUPE]);
    } finally {
      await o.fermer();
    }
  });

  test('`chargerLeTexte` : le texte suivant de Thomas revient en échec après « un défi à la fois » ; le texte 2, sans avis', async () => {
    const srv = serveur({ lien: OUVERT });
    const v = vannes(srv, {
      lea: (d) => enveloppe(d.jeton === null ? OUVERT_LEA : { etat: 'entree_en_cours' }),
      vannes: { texte: { quand: (d) => d.route === 'GET /api/entree', reponse: () => null } },
    });
    const o = await ouvrirPage({ pont: lienRecu(), api: v.repondre });
    try {
      await jusquALaRevelation(o.page, 1);
      await o.page.getByRole('button', { name: 'Texte suivant' }).click();
      await attendreQue(() => v.enRoute('texte'), 'le texte suivant en route');
      await emettreLeLien(o.page, LIEN_DE_LEA);
      await o.page.locator('#application', { hasText: 'Texte 2 sur 3' }).waitFor();
      await verifie(o.page, 'entree_texte');
      v.lacher('texte');
      await pause(300);
      const tout = await texte(o.page);
      assert.ok(tout.includes(m('Un défi à la fois : tu reprends celui qui est en cours.')) && tout.includes(m('Défi de Thomas · Texte 2 sur 3')), tout);
      assert.ok(!tout.includes(m(INJOIGNABLE)), tout);
      assert.equal(v.compter('GET /api/entree', null), 2);
      assert.deepEqual(o.refusees, []);
      assert.deepEqual(o.erreurs, [COUPE]);
    } finally {
      await o.fermer();
    }
  });

  test('`chargerLeBilan` : le bilan de Thomas revient en échec après « un défi à la fois » ; le bilan, sans avis', async () => {
    const srv = serveur({ lien: OUVERT });
    const v = vannes(srv, {
      lea: (d) => enveloppe(d.jeton === null ? OUVERT_LEA : { etat: 'entree_en_cours' }),
      vannes: { bilan: { quand: (d) => d.route === 'GET /api/entree/bilan', reponse: () => null } },
    });
    const o = await ouvrirPage({ pont: lienRecu(), api: v.repondre });
    try {
      await jusquALaRevelation(o.page, 3);
      await o.page.getByRole('button', { name: 'Continuer' }).click();
      await attendreQue(() => v.enRoute('bilan'), 'le bilan en route');
      await emettreLeLien(o.page, LIEN_DE_LEA);
      await verifie(o.page, 'entree_bilan');
      v.lacher('bilan');
      await pause(300);
      const tout = await texte(o.page);
      assert.ok(tout.includes(m('Tu as trouvé 2 réponses de Thomas sur 3.')) && !tout.includes(m(INJOIGNABLE)), tout);
      assert.equal(v.compter('GET /api/entree/bilan', null), 2);
      assert.deepEqual(o.refusees, []);
      assert.deepEqual(o.erreurs, [COUPE]);
    } finally {
      await o.fermer();
    }
  });

  test('`ouvrirLeLien` : le lien de Thomas, puis celui de Léa, puis celui de Thomas de nouveau ; sa première ouverture, revenue en échec après la dernière, ne remplace pas son texte', async () => {
    const srv = serveur({ lien: OUVERT });
    const v = vannes(srv, {
      lea: () => enveloppe(OUVERT_LEA),
      vannes: { premiere: { quand: (d) => d.route === 'POST /api/lien' && jetonDuCorps(d) === JETON, reponse: () => null } },
    });
    const o = await ouvrirPage({ pont: lienRecu(), api: v.repondre });
    try {
      await attendreQue(() => v.enRoute('premiere'), 'la première ouverture en route');
      await versLeLienDeLea(o.page, 'entree_texte');
      await emettreLeLien(o.page, JETON);
      await o.page.locator('#application', { hasText: 'Défi de Thomas' }).waitFor();
      await verifie(o.page, 'entree_texte');
      v.lacher('premiere');
      await pause(300);
      const tout = await texte(o.page);
      assert.ok(tout.includes(m('Défi de Thomas · Texte 1 sur 3')) && !tout.includes(m(INJOIGNABLE)), tout);
      assert.deepEqual(await verifierEcran(o.page), []);
      assert.equal(v.compter('POST /api/lien', JETON), 2);
      assert.deepEqual(o.refusees, []);
      assert.deepEqual(o.erreurs, [COUPE]);
    } finally {
      await o.fermer();
    }
  });
});

describe('la fin d’un geste du défi oublié ne redessine pas l’écran du défi suivant (revue du cinquième tour de l’intégration 1, constat 1)', () => {
  // Redessiné, l'écran est remplacé en entier (app.js, `rendre`) : une feuille ouverte remonte en haut, et l'élément qui
  // avait la main la perd, un champ en cours de frappe compris.
  const OUVERT_LEA: LienOuvert = { ...OUVERT, invitant: LEA };
  const emettreLeLien = (page: import('playwright-core').Page, jeton: string) =>
    page.evaluate(`globalThis.__fauxPont.emettre('App', 'appUrlOpen', { url: '${ADRESSE}/invitation#lien=${jeton}' })`);
  const aLaMain = (l: import('playwright-core').Locator) => l.evaluate((e) => e === e.ownerDocument.activeElement);

  test('sonde J : le bilan de Thomas revient en échec, le joueur sur l’écran du compte, en train d’écrire son pseudo ; le champ garde la main et la frappe, et l’état n’est pas relu', async () => {
    const srv = serveur({ lien: OUVERT });
    const v = vannes(srv, {
      lea: (d) => enveloppe(d.jeton === null ? OUVERT_LEA : { etat: 'entree_en_cours' }),
      vannes: { bilan: { quand: (d) => d.route === 'GET /api/entree/bilan', reponse: () => null } },
    });
    // L'écran du compte d'un invité, après son bilan (CONTRAT.md, 2.5) : le faux serveur de ce fichier ne le sert pas.
    const ecranDuCompte: EcranCompte = {
      but: 'creation', pour: 'invite', invitant: THOMAS, pseudo: null, voies: { apple: true, google: false, email: false }, cercleComplet: false,
    };
    const o = await ouvrirPage({ pont: lienRecu(), api: (d) => (d.route === 'GET /api/compte' ? enveloppe(ecranDuCompte) : v.repondre(d)) });
    try {
      await jusquALaRevelation(o.page, 3);
      await o.page.getByRole('button', { name: 'Continuer' }).click();
      await attendreQue(() => v.enRoute('bilan'), 'le bilan de Thomas en route');
      // Le lien de Léa, avec la session : « un défi à la fois », puis le bilan, relu.
      await emettreLeLien(o.page, LIEN_DE_LEA);
      await verifie(o.page, 'entree_bilan');
      await o.page.getByRole('button', { name: 'Créer mon compte' }).click();
      await verifie(o.page, 'compte');
      const champ = o.page.getByRole('textbox', { name: 'Ton pseudo' });
      await champ.click();
      await o.page.keyboard.type('Ma');
      const etats = srv.corpsDe('GET /api/etat').length;
      v.lacher('bilan');
      await pause(300);
      await o.page.keyboard.type('rie');
      assert.ok(await aLaMain(champ), 'le champ a toujours la main');
      assert.equal(await champ.inputValue(), 'Marie', 'aucune lettre perdue');
      assert.equal(srv.corpsDe('GET /api/etat').length, etats, 'l’état n’est pas relu');
      assert.ok(!(await texte(o.page)).includes(m(INJOIGNABLE)));
      assert.deepEqual(o.refusees, []);
      assert.deepEqual(o.erreurs, [COUPE]);
    } finally {
      await o.fermer();
    }
  });

  test('sonde I : l’accord de Thomas revient, la feuille « Qui, durée, droits » de Léa ouverte et défilée ; elle garde son défilement, et « Fermer » la main', async () => {
    const srv = serveur({ lien: OUVERT });
    const v = vannes(srv, {
      lea: () => enveloppe(OUVERT_LEA),
      vannes: { thomas: { quand: (d) => d.route === 'POST /api/accord' && jetonDuCorps(d) === JETON } },
    });
    const o = await ouvrirPage({ remplacer: [N6_ENTIER], pont: lienRecu(), api: v.repondre });
    try {
      await verifie(o.page, 'entree_texte');
      await versLAvis(o.page);
      await o.page.getByRole('button', { name: 'Favorable', exact: true }).click();
      await verifie(o.page, 'entree_carte');
      await o.page.getByRole('button', { name: 'J’ai 15 ans ou plus, j’accepte' }).click();
      await attendreQue(() => v.enRoute('thomas'), 'l’accord de Thomas en route');
      await versLeLienDeLea(o.page, 'entree_texte');
      await versLAvis(o.page);
      await o.page.getByRole('button', { name: 'Favorable', exact: true }).click();
      await verifie(o.page, 'entree_carte');
      await o.page.getByRole('button', { name: 'Qui, durée, droits' }).click();
      await o.page.locator('.feuille h3', { hasText: 'Pourquoi' }).waitFor();
      // « Fermer » est à la fin de la feuille : lui donner la main la fait défiler jusqu'à lui.
      const fermer = fermerLaFeuille(o.page);
      await fermer.focus();
      const defile = o.page.locator('.feuille-defile');
      const haut = await defile.evaluate((e) => e.scrollTop);
      assert.ok(haut > 0, 'la feuille a défilé');
      v.lacher('thomas');
      await pause(300);
      assert.equal(await defile.evaluate((e) => e.scrollTop), haut, 'la feuille n’est pas remontée');
      assert.ok(await aLaMain(fermer), '« Fermer » a toujours la main');
      // La session de cet accord n'est pas rangée (troisième tour, constat 2).
      assert.equal(await o.page.evaluate('globalThis.__fauxPont.trousseau()'), null);
      assert.deepEqual(o.refusees, []);
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });

  test('rouvert avec la session, le lien de Léa s’ouvre comme pour un nouveau venu (Thomas est parti entre-temps) : son texte se dessine', async () => {
    // Le vrai serveur : un joueur provisoire dont le lien a disparu (son invitant est parti) relève un autre lien comme
    // un nouveau venu, carte comprise (src/serveur/routes/entree.ts, `POST /api/lien`).
    const srv = serveur({ lien: OUVERT });
    const v = vannes(srv, { lea: () => enveloppe(OUVERT_LEA), vannes: {} });
    const o = await ouvrirPage({ pont: { ...lienRecu(), ecritureLente: 1_500 }, api: v.repondre });
    try {
      await verifie(o.page, 'entree_texte');
      await versLAvis(o.page);
      await o.page.getByRole('button', { name: 'Favorable', exact: true }).click();
      await verifie(o.page, 'entree_carte');
      await o.page.getByRole('button', { name: 'J’ai 15 ans ou plus, j’accepte' }).click();
      await attendreLEcriture(o.page);
      await emettreLeLien(o.page, LIEN_DE_LEA);
      await attendreQue(() => v.compter('POST /api/lien', LIEN_DE_LEA) === 2, 'le lien de Léa, rouvert');
      await verifie(o.page, 'entree_texte');
      const tout = await texte(o.page);
      assert.ok(tout.includes(m('Défi de Léa · Texte 1 sur 3')) && !tout.includes(m('Un défi à la fois')), tout);
      assert.deepEqual(srv.corpsDe('POST /api/lien').filter((x) => jetonDuCorps(x as Demande) === LIEN_DE_LEA).map((x) => x.jeton), [null, PROVISOIRE]);
      assert.equal(await o.page.evaluate('globalThis.__fauxPont.trousseau()'), PROVISOIRE);
      assert.deepEqual(o.refusees, []);
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });

  test('« Effacer mes réponses » d’un joueur provisoire : un lien touché pendant l’effacement ; l’écran de fin se dessine quand même, « C’est effacé. »', async () => {
    // La réserve de la revue : cet écran de fin comptait sur le dessin de la fin du geste.
    const srv = serveur({ lien: OUVERT, session: 'provisoire', accordAJour: false, faits: 1 });
    const v = vannes(srv, {
      lea: (d) => enveloppe(d.jeton === null ? OUVERT_LEA : { etat: 'entree_en_cours' }),
      vannes: { effacer: { quand: (d) => d.route === 'POST /api/tout-effacer' } },
    });
    const o = await ouvrirPage({ pont: { jeton: PROVISOIRE }, api: v.repondre });
    try {
      await verifie(o.page, 'entree_carte');
      await o.page.getByRole('button', { name: 'Non merci' }).click();
      await verifie(o.page, 'entree_refus');
      await o.page.getByRole('button', { name: 'Effacer mes réponses' }).click();
      await verifie(o.page, 'entree_effacer');
      await o.page.getByRole('button', { name: 'Effacer', exact: true }).click();
      await attendreQue(() => v.enRoute('effacer'), 'l’effacement en route');
      // Le lien de Léa, avec la session encore là : « un défi à la fois », et la carte du défi en cours revient.
      await emettreLeLien(o.page, LIEN_DE_LEA);
      await attendreQue(() => v.compter('POST /api/lien', LIEN_DE_LEA) === 1, 'le lien de Léa, ouvert');
      await verifie(o.page, 'entree_carte');
      v.lacher('effacer');
      await verifie(o.page, 'entree_efface');
      const tout = await texte(o.page);
      assert.ok(tout.includes(m('C’est effacé.')), tout);
      assert.deepEqual(srv.corpsDe('POST /api/tout-effacer').map((x) => x.jeton), [PROVISOIRE]);
      assert.equal(await o.page.evaluate('globalThis.__fauxPont.trousseau()'), null, 'le jeton est parti du trousseau');
      await o.page.getByRole('button', { name: 'Fermer' }).click();
      await verifie(o.page, 'accueil');
      assert.deepEqual(o.refusees, []);
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });
});

describe('la feuille « Qui, durée, droits » du défi oublié (revue du cinquième tour de l’intégration 1, constat 2)', () => {
  const OUVERT_LEA: LienOuvert = { ...OUVERT, invitant: LEA };

  test('sonde K : la feuille de Thomas revient en échec, celle de Léa ouverte et en attente ; elle attend toujours, sans « Elenchos ne répond pas », puis montre N6', async () => {
    const srv = serveur({ lien: OUVERT });
    const v = vannes(srv, {
      lea: () => enveloppe(OUVERT_LEA),
      vannes: {
        thomas: { quand: (d) => d.route === 'GET /api/droits', reponse: () => null },
        lea: { quand: (d) => d.route === 'GET /api/droits' },
      },
    });
    const o = await ouvrirPage({ remplacer: [N6_ENTIER], pont: lienRecu(), api: v.repondre });
    try {
      const enAttente = o.page.locator('.feuille [aria-busy="true"]');
      await verifie(o.page, 'entree_texte');
      await versLAvis(o.page);
      await o.page.getByRole('button', { name: 'Favorable', exact: true }).click();
      await verifie(o.page, 'entree_carte');
      await o.page.getByRole('button', { name: 'Qui, durée, droits' }).click();
      await attendreQue(() => v.enRoute('thomas'), 'la feuille de Thomas en route');
      await versLeLienDeLea(o.page, 'entree_texte');
      // La feuille de Thomas est partie avec son écran : la garde qui suit une feuille (app.js, lot A) arrêterait le
      // toucher suivant (intégration 3).
      await apresLaFeuille(o.page);
      await versLAvis(o.page);
      await o.page.getByRole('button', { name: 'Favorable', exact: true }).click();
      await verifie(o.page, 'entree_carte');
      await o.page.getByRole('button', { name: 'Qui, durée, droits' }).click();
      await attendreQue(() => v.enRoute('lea'), 'la feuille de Léa en route');
      v.lacher('thomas');
      await pause(300);
      assert.equal(await enAttente.count(), 1, 'la feuille de Léa attend toujours');
      assert.ok(!(await texteFeuille(o.page)).includes(m(INJOIGNABLE)), await texteFeuille(o.page));
      v.lacher('lea');
      await o.page.locator('.feuille h3', { hasText: 'Pourquoi' }).waitFor();
      const n6 = await texteFeuille(o.page);
      assert.ok(n6.includes(m(DROITS.contact)) && !n6.includes(m(INJOIGNABLE)), n6);
      assert.equal(v.compter('GET /api/droits', null), 2);
      assert.deepEqual(o.refusees, []);
      assert.deepEqual(o.erreurs, [COUPE]);
    } finally {
      await o.fermer();
    }
  });

  test('sonde N : la feuille de Thomas revient réussie, celle de Léa chargée et défilée ; elle garde son défilement, et « Fermer » la main (revue du sixième tour, constat 4)', async () => {
    const srv = serveur({ lien: OUVERT });
    const v = vannes(srv, { lea: () => enveloppe(OUVERT_LEA), vannes: { thomas: { quand: (d) => d.route === 'GET /api/droits' } } });
    const o = await ouvrirPage({ remplacer: [N6_ENTIER], pont: lienRecu(), api: v.repondre });
    try {
      await verifie(o.page, 'entree_texte');
      await versLAvis(o.page);
      await o.page.getByRole('button', { name: 'Favorable', exact: true }).click();
      await verifie(o.page, 'entree_carte');
      await o.page.getByRole('button', { name: 'Qui, durée, droits' }).click();
      await attendreQue(() => v.enRoute('thomas'), 'la feuille de Thomas en route');
      await versLeLienDeLea(o.page, 'entree_texte');
      // La feuille de Thomas est partie avec son écran : la garde qui suit une feuille (app.js, lot A) arrêterait le
      // toucher suivant (intégration 3).
      await apresLaFeuille(o.page);
      await versLAvis(o.page);
      await o.page.getByRole('button', { name: 'Favorable', exact: true }).click();
      await verifie(o.page, 'entree_carte');
      await o.page.getByRole('button', { name: 'Qui, durée, droits' }).click();
      await o.page.locator('.feuille h3', { hasText: 'Pourquoi' }).waitFor();
      // « Fermer » est à la fin de la feuille : lui donner la main la fait défiler jusqu'à lui.
      const fermer = fermerLaFeuille(o.page);
      await fermer.focus();
      const defile = o.page.locator('.feuille-defile');
      const haut = await defile.evaluate((e) => e.scrollTop);
      assert.ok(haut > 0, 'la feuille a défilé');
      v.lacher('thomas');
      await attendreQue(() => srv.corpsDe('GET /api/droits').length === 2, 'la feuille de Thomas revenue');
      await pause(300);
      assert.equal(await defile.evaluate((e) => e.scrollTop), haut, 'la feuille n’est pas remontée');
      assert.ok(await fermer.evaluate((e) => e === e.ownerDocument.activeElement), '« Fermer » a toujours la main');
      assert.deepEqual(o.refusees, []);
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });
});

describe('la garde de l’avis, quand un geste échoue (revue du cinquième tour de l’intégration 1, constat 3)', () => {
  const OUVERT_LEA: LienOuvert = { ...OUVERT, invitant: LEA };
  const NEUTRE = 'Ça n’a pas marché';
  const emettreLeLien = (page: import('playwright-core').Page, jeton: string) =>
    page.evaluate(`globalThis.__fauxPont.emettre('App', 'appUrlOpen', { url: '${ADRESSE}/invitation#lien=${jeton}' })`);

  test('témoin : l’écriture du trousseau échoue, sans autre lien ; « Ça n’a pas marché » sur la carte de Thomas', async () => {
    const srv = serveur({ lien: OUVERT });
    const o = await ouvrirPage({ pont: { ...lienRecu(), ecritureRefusee: true }, api: srv.repondre });
    try {
      await verifie(o.page, 'entree_texte');
      await versLAvis(o.page);
      await o.page.getByRole('button', { name: 'Favorable', exact: true }).click();
      await verifie(o.page, 'entree_carte');
      await o.page.getByRole('button', { name: 'J’ai 15 ans ou plus, j’accepte' }).click();
      await o.page.locator('#application', { hasText: NEUTRE }).waitFor();
      await verifie(o.page, 'entree_carte');
      assert.equal(await o.page.evaluate('globalThis.__fauxPont.trousseau()'), null);
      assert.deepEqual(o.refusees, []);
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });

  test('l’écriture du trousseau échoue après le lien de Léa, touché pendant qu’elle se faisait : rien chez Léa, ni « Ça n’a pas marché »', async () => {
    const srv = serveur({ lien: OUVERT });
    // L'ouverture du lien de Léa, sans session, reste en route jusqu'après l'échec de l'écriture.
    const v = vannes(srv, {
      lea: () => enveloppe(OUVERT_LEA),
      vannes: { lea: { quand: (d) => d.route === 'POST /api/lien' && jetonDuCorps(d) === LIEN_DE_LEA } },
    });
    const o = await ouvrirPage({ pont: { ...lienRecu(), ecritureLente: 1_500, ecritureRefusee: true }, api: v.repondre });
    try {
      await verifie(o.page, 'entree_texte');
      await versLAvis(o.page);
      await o.page.getByRole('button', { name: 'Favorable', exact: true }).click();
      await verifie(o.page, 'entree_carte');
      await o.page.getByRole('button', { name: 'J’ai 15 ans ou plus, j’accepte' }).click();
      await attendreLEcriture(o.page);
      const debut = Date.now();
      await emettreLeLien(o.page, LIEN_DE_LEA);
      await attendreQue(() => v.enRoute('lea'), 'le lien de Léa en route');
      // L'écriture échoue 1,5 seconde après son départ : 300 millisecondes de plus, et le lien de Léa répond.
      await pause(Math.max(0, 1_800 - (Date.now() - debut)));
      v.lacher('lea');
      await verifie(o.page, 'entree_texte');
      const tout = await texte(o.page);
      assert.ok(tout.includes(m('Défi de Léa · Texte 1 sur 3')) && !tout.includes(m(NEUTRE)), tout);
      assert.equal(await o.page.evaluate('globalThis.__fauxPont.trousseau()'), null);
      assert.equal(v.compter('POST /api/lien', LIEN_DE_LEA), 1, 'aucune session rangée : le lien n’est pas rouvert');
      assert.deepEqual(o.refusees, []);
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });
});

/** Le titre de l'écran (`section.ecran h1, h2`, comme `focaliserTitre`) a-t-il la main ? */
const titreALaMain = (page: import('playwright-core').Page) =>
  page.evaluate("document.activeElement !== null && document.activeElement === document.querySelector('section.ecran h1, section.ecran h2')");

describe('la main au titre après une relecture de l’état, et à l’ouverture d’un lien (revues du sixième et du septième tour de l’intégration 1)', () => {
  test('sonde S : après la révélation du texte 1, le texte suivant est refusé une fois ; l’état relu, le texte 2 arrive, et son titre a la main', async () => {
    const srv = serveur({ lien: OUVERT });
    // Un refus qui dit que l'étape a changé, une fois, quand le test le demande : `relire` relit l'état.
    let refuser = false;
    const api = (d: Demande) => {
      if (d.route === 'GET /api/entree' && refuser) {
        refuser = false;
        srv.recus.push({ route: d.route, corps: d.corps, jeton: d.jeton });
        return erreur('etape_incorrecte', 409);
      }
      return srv.repondre(d);
    };
    const o = await ouvrirPage({ pont: lienRecu(), api });
    try {
      await jusquALaRevelation(o.page, 1);
      const etats = srv.corpsDe('GET /api/etat').length;
      refuser = true;
      await o.page.getByRole('button', { name: 'Texte suivant' }).click();
      await o.page.locator('#application', { hasText: 'Texte 2 sur 3' }).waitFor();
      await verifie(o.page, 'entree_texte');
      await pause(300);
      assert.equal(refuser, false, 'le refus a servi');
      assert.equal(srv.corpsDe('GET /api/etat').length, etats + 1, 'l’état est relu une fois');
      assert.equal(srv.corpsDe('GET /api/entree').length, 2, 'le texte suivant, refusé, puis relu');
      assert.ok(await titreALaMain(o.page), 'le titre du texte 2 a la main');
      assert.deepEqual(o.refusees, []);
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });

  test('sonde G : l’état de la relecture en route, le lien de Léa ouvert, sa carte et sa feuille ouvertes ; l’état revient ; la main ne va pas au titre de la carte, derrière la feuille (revue du septième tour, constat 3)', async () => {
    const srv = serveur({ lien: OUVERT });
    const OUVERT_LEA: LienOuvert = { ...OUVERT, invitant: LEA };
    let refuser = false;
    let retenir = false;
    const v = vannes(srv, { lea: () => enveloppe(OUVERT_LEA), vannes: { etat: { quand: (d) => retenir && d.route === 'GET /api/etat' } } });
    const api = (d: Demande) => {
      if (d.route === 'GET /api/entree' && refuser) {
        refuser = false;
        srv.recus.push({ route: d.route, corps: d.corps, jeton: d.jeton });
        return erreur('etape_incorrecte', 409);
      }
      return v.repondre(d);
    };
    const o = await ouvrirPage({ pont: lienRecu(), api });
    try {
      await jusquALaRevelation(o.page, 1);
      refuser = true;
      retenir = true;
      await o.page.getByRole('button', { name: 'Texte suivant' }).click();
      await attendreQue(() => v.enRoute('etat'), 'l’état de la relecture en route');
      await versLeLienDeLea(o.page, 'entree_texte');
      await versLAvis(o.page);
      await o.page.getByRole('button', { name: 'Favorable', exact: true }).click();
      await verifie(o.page, 'entree_carte');
      await o.page.getByRole('button', { name: 'Qui, durée, droits' }).click();
      await feuilleN6Chargee(o.page);
      await fermerLaFeuille(o.page).focus();
      const etats = srv.corpsDe('GET /api/etat').length;
      v.lacher('etat');
      await attendreQue(() => srv.corpsDe('GET /api/etat').length > etats, 'l’état de la relecture revenu');
      await pause(300);
      assert.equal(await o.page.locator('.feuille').count(), 1, 'la feuille reste ouverte');
      assert.equal(await titreALaMain(o.page), false, 'le titre de la carte, derrière la feuille, n’a pas la main');
      assert.deepEqual(o.refusees, []);
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });

  test('sonde L : à froid, par un lien, le premier texte arrive ; son titre a la main (revue du septième tour, remarque 2)', async () => {
    const srv = serveur({ lien: OUVERT });
    const o = await ouvrirPage({ pont: lienRecu(), api: srv.repondre });
    try {
      await verifie(o.page, 'entree_texte');
      await pause(300);
      assert.ok(await titreALaMain(o.page), 'le titre du premier texte a la main');
      assert.deepEqual(o.refusees, []);
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });
});

describe('« Effacer mes réponses » et un lien touché pendant l’envoi (revues du sixième et du septième tour de l’intégration 1)', () => {
  const OUVERT_LEA: LienOuvert = { ...OUVERT, invitant: LEA };
  const emettreLeLien = (page: import('playwright-core').Page, jeton: string) =>
    page.evaluate(`globalThis.__fauxPont.emettre('App', 'appUrlOpen', { url: '${ADRESSE}/invitation#lien=${jeton}' })`);
  const INCERTAIN = 'C’est effacé, ou ça le sera.';
  /** Le joueur provisoire, devant une nouvelle carte : « Non merci », puis « Effacer mes réponses », puis « Effacer ». */
  async function effacer(page: import('playwright-core').Page): Promise<void> {
    await verifie(page, 'entree_carte');
    await page.getByRole('button', { name: 'Non merci' }).click();
    await verifie(page, 'entree_refus');
    await page.getByRole('button', { name: 'Effacer mes réponses' }).click();
    await verifie(page, 'entree_effacer');
    await page.getByRole('button', { name: 'Effacer', exact: true }).click();
  }
  /** L'écran de fin qui se montre, l'un des trois, attendu : son nom. */
  async function ecranDeFin(page: import('playwright-core').Page): Promise<string | null> {
    const fin = page.locator(['entree_efface', 'entree_efface_incertain', 'entree_rien_efface'].map((x) => `section.ecran[data-ecran="${x}"]`).join(', '));
    await fin.waitFor();
    return fin.getAttribute('data-ecran');
  }

  test('sonde P : un premier envoi efface mais reste sans réponse ; au second, le lien de Léa touché pendant l’échange ; refusé faute de session, « C’est effacé, ou ça le sera. » (constat 4)', async () => {
    const srv = serveur({ lien: OUVERT, session: 'provisoire', accordAJour: false, faits: 1 });
    const v = vannes(srv, {
      // La session est déjà effacée au serveur : il prend son jeton pour un inconnu, et ouvre le lien comme pour un
      // nouveau venu (src/serveur/serveur.ts, `lireSession`).
      lea: () => enveloppe(OUVERT_LEA),
      vannes: {
        // Le premier envoi efface tout au serveur, puis sa réponse se perd ; il n'est pas retenu (lâché d'avance).
        premier: { quand: (d) => d.route === 'POST /api/tout-effacer', reponse: (d) => { srv.repondre(d); return null; } },
        // Le second reste en route le temps du lien de Léa ; le serveur, sans la session, le refuse (`non_connecte`).
        second: { quand: (d) => d.route === 'POST /api/tout-effacer' },
      },
    });
    const o = await ouvrirPage({ pont: { jeton: PROVISOIRE }, api: v.repondre });
    try {
      v.lacher('premier');
      await effacer(o.page);
      await o.page.locator('#application', { hasText: INJOIGNABLE }).waitFor();
      await verifie(o.page, 'entree_effacer');
      await o.page.getByRole('button', { name: 'Effacer', exact: true }).click();
      await attendreQue(() => v.enRoute('second'), 'le second envoi en route');
      await emettreLeLien(o.page, LIEN_DE_LEA);
      await verifie(o.page, 'entree_texte');
      assert.ok((await texte(o.page)).includes(m('Défi de Léa · Texte 1 sur 3')));
      v.lacher('second');
      await verifie(o.page, 'entree_efface_incertain');
      const tout = await texte(o.page);
      assert.ok(tout.includes(m(INCERTAIN)), tout);
      assert.equal(v.compter('POST /api/tout-effacer', null), 2);
      assert.equal(await o.page.evaluate('globalThis.__fauxPont.trousseau()'), null);
      assert.deepEqual(o.refusees, []);
      assert.deepEqual(o.erreurs, [COUPE]);
    } finally {
      await o.fermer();
    }
  });

  test('sonde R : l’effacement réussit, l’ouverture du lien de Léa encore en route ; « C’est effacé. » se montre, et reste à son retour ; « Fermer » rouvre le lien, sans session', async () => {
    const srv = serveur({ lien: OUVERT, session: 'provisoire', accordAJour: false, faits: 1 });
    const v = vannes(srv, {
      lea: (d) => enveloppe(d.jeton === null ? OUVERT_LEA : { etat: 'entree_en_cours' }),
      vannes: {
        effacement: { quand: (d) => d.route === 'POST /api/tout-effacer' },
        // L'ouverture partie avec la session, avant que l'effacement ne revienne.
        lien: { quand: (d) => d.route === 'POST /api/lien' && jetonDuCorps(d) === LIEN_DE_LEA && d.jeton !== null },
      },
    });
    const o = await ouvrirPage({ pont: { jeton: PROVISOIRE }, api: v.repondre });
    try {
      await effacer(o.page);
      await attendreQue(() => v.enRoute('effacement'), 'l’effacement en route');
      await emettreLeLien(o.page, LIEN_DE_LEA);
      await attendreQue(() => v.enRoute('lien'), 'l’ouverture du lien de Léa en route');
      v.lacher('effacement');
      await verifie(o.page, 'entree_efface');
      assert.ok((await texte(o.page)).includes(m('C’est effacé.')));
      // L'ouverture revient (« un défi à la fois », la session était encore là) : l'écran de fin reste.
      v.lacher('lien');
      await attendreQue(() => v.compter('POST /api/lien', LIEN_DE_LEA) === 1 && srv.corpsDe('POST /api/lien').length === 1, 'l’ouverture revenue');
      await pause(300);
      await verifie(o.page, 'entree_efface');
      assert.ok((await texte(o.page)).includes(m('C’est effacé.')), 'l’écran de fin reste');
      assert.equal(await o.page.evaluate('globalThis.__fauxPont.trousseau()'), null, 'le jeton est parti du trousseau');
      // « Fermer » relit l'état : le lien de Léa, touché pendant l'effacement, s'ouvre, cette fois sans session.
      await o.page.getByRole('button', { name: 'Fermer' }).click();
      await attendreQue(() => v.compter('POST /api/lien', LIEN_DE_LEA) === 2, 'le lien de Léa, rouvert');
      await verifie(o.page, 'entree_texte');
      assert.ok((await texte(o.page)).includes(m('Défi de Léa · Texte 1 sur 3')));
      assert.deepEqual(srv.corpsDe('POST /api/lien').map((x) => x.jeton), [PROVISOIRE, null]);
      assert.deepEqual(o.refusees, []);
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });

  test('sonde Q : le lien de Léa touché pendant le premier envoi, qui efface mais reste sans réponse ; le second, refusé faute de session, dit « C’est effacé, ou ça le sera. »', async () => {
    const srv = serveur({ lien: OUVERT, session: 'provisoire', accordAJour: false, faits: 1 });
    const v = vannes(srv, {
      // Avec la session encore là, « un défi à la fois » : la carte du défi en cours revient.
      lea: (d) => enveloppe(d.jeton === null ? OUVERT_LEA : { etat: 'entree_en_cours' }),
      // Le premier envoi efface tout au serveur, puis sa réponse se perd.
      vannes: { premier: { quand: (d) => d.route === 'POST /api/tout-effacer', reponse: (d) => { srv.repondre(d); return null; } } },
    });
    const o = await ouvrirPage({ pont: { jeton: PROVISOIRE }, api: v.repondre });
    try {
      await effacer(o.page);
      await attendreQue(() => v.enRoute('premier'), 'le premier envoi en route');
      await emettreLeLien(o.page, LIEN_DE_LEA);
      await attendreQue(() => v.compter('POST /api/lien', LIEN_DE_LEA) === 1, 'le lien de Léa, ouvert');
      await verifie(o.page, 'entree_carte');
      v.lacher('premier');
      await pause(300);
      // Un dessin sans changement d'étape (`aller` efface l'avis) : la feuille de la carte, ouverte puis fermée.
      await o.page.getByRole('button', { name: 'Qui, durée, droits' }).click();
      await feuilleN6Chargee(o.page);
      assert.ok(!(await texte(o.page)).includes(m(INJOIGNABLE)), 'l’échec de l’envoi ne laisse pas d’avis sur la carte');
      await fermerLaFeuille(o.page).click();
      await o.page.locator('.feuille').waitFor({ state: 'detached' });
      // Aucun état relu entre les deux envois : le second part avec la même session, que le serveur ne connaît plus.
      await effacer(o.page);
      await verifie(o.page, 'entree_efface_incertain');
      const tout = await texte(o.page);
      assert.ok(tout.includes(m(INCERTAIN)), tout);
      assert.equal(v.compter('POST /api/tout-effacer', null), 2);
      assert.equal(await o.page.evaluate('globalThis.__fauxPont.trousseau()'), null);
      assert.deepEqual(o.refusees, []);
      assert.deepEqual(o.erreurs, [COUPE]);
    } finally {
      await o.fermer();
    }
  });

  test('sonde M : un envoi perdu qui efface, puis une nouvelle session par le lien de Léa ; elle disparaît, la carte revient ; refusé faute de session, « Rien n’a été effacé. » : la marque s’est oubliée avec la nouvelle session (revue du septième tour, constat 3)', async () => {
    const srv = serveur({ lien: OUVERT, session: 'provisoire', accordAJour: false, faits: 1 });
    const v = vannes(srv, {
      lea: () => enveloppe(OUVERT_LEA),
      // Le premier envoi efface tout au serveur, puis sa réponse se perd ; il n'est pas retenu (lâché d'avance).
      vannes: { premier: { quand: (d) => d.route === 'POST /api/tout-effacer', reponse: (d) => { srv.repondre(d); return null; } } },
    });
    // La session de Léa disparaît au serveur : sa réponse demande la carte, l'effacement est refusé faute de session.
    let disparue = false;
    let effacements = 0;
    const api = (d: Demande) => {
      if (d.route === 'POST /api/tout-effacer') effacements += 1;
      if (disparue && d.route === 'POST /api/entree/repondre') return erreur('accord_requis', 409);
      if (disparue && d.route === 'POST /api/tout-effacer') return erreur('non_connecte', 401);
      return v.repondre(d);
    };
    const o = await ouvrirPage({ pont: { jeton: PROVISOIRE }, api });
    try {
      v.lacher('premier');
      await effacer(o.page);
      await o.page.locator('#application', { hasText: INJOIGNABLE }).waitFor();
      // Le lien de Léa, sans session au serveur : un nouveau venu ; son accord range une nouvelle session.
      await versLeLienDeLea(o.page, 'entree_texte');
      await versLAvis(o.page);
      await o.page.getByRole('button', { name: 'Favorable', exact: true }).click();
      await verifie(o.page, 'entree_carte');
      await o.page.getByRole('button', { name: 'J’ai 15 ans ou plus, j’accepte' }).click();
      await attendreQue(() => srv.corpsDe('POST /api/accord').length === 1, 'l’accord parti');
      await verifie(o.page, 'entree_avis');
      await o.page.getByRole('button', { name: 'Neutre', exact: true }).click();
      await o.page.getByRole('button', { name: 'Suivant' }).click();
      await o.page.getByRole('button', { name: '« Argument numéro 2 du texte 1. »' }).click();
      await o.page.getByRole('button', { name: 'Valider' }).click();
      await o.page.getByRole('button', { name: 'Défavorable', exact: true }).click();
      disparue = true;
      await o.page.getByRole('button', { name: 'Voir sa réponse' }).click();
      await effacer(o.page);
      assert.equal(await ecranDeFin(o.page), 'entree_rien_efface');
      await verifie(o.page, 'entree_rien_efface');
      const tout = await texte(o.page);
      assert.ok(tout.includes(m('Rien n’a été effacé.')), tout);
      assert.ok(!tout.includes(m(INCERTAIN)), tout);
      assert.equal(effacements, 2);
      assert.equal(await o.page.evaluate('globalThis.__fauxPont.trousseau()'), null);
      assert.deepEqual(o.refusees, []);
      assert.deepEqual(o.erreurs, [COUPE]);
    } finally {
      await o.fermer();
    }
  });

  test('sonde D : deux envois en route à la fois ; le premier efface, sa réponse tarde ; le second, parti du défi de Léa, est refusé faute de session : « C’est effacé, ou ça le sera. », qui reste quand le premier se perd (revue du septième tour, constat 4)', async () => {
    const srv = serveur({ lien: OUVERT, session: 'provisoire', accordAJour: false, faits: 1 });
    let lacher = () => {};
    const retenue = new Promise<void>((r) => { lacher = r; });
    let envois = 0;
    const api = async (d: Demande) => {
      if (d.route === 'POST /api/tout-effacer') {
        envois += 1;
        // Le premier efface au serveur, puis sa réponse tarde, et se perd ; le second, sans la session, est refusé.
        if (envois === 1) { srv.repondre(d); await retenue; return null; }
        return srv.repondre(d);
      }
      // La session est déjà effacée au serveur : le lien de Léa s'ouvre comme pour un nouveau venu.
      if (d.route === 'POST /api/lien' && jetonDuCorps(d) === LIEN_DE_LEA) return enveloppe(OUVERT_LEA);
      return srv.repondre(d);
    };
    const o = await ouvrirPage({ pont: { jeton: PROVISOIRE }, api });
    try {
      await effacer(o.page);
      await attendreQue(() => envois === 1, 'le premier envoi en route');
      await versLeLienDeLea(o.page, 'entree_texte');
      await versLAvis(o.page);
      await o.page.getByRole('button', { name: 'Favorable', exact: true }).click();
      await effacer(o.page);
      await attendreQue(() => envois === 2, 'le second envoi parti');
      assert.equal(await ecranDeFin(o.page), 'entree_efface_incertain');
      await verifie(o.page, 'entree_efface_incertain');
      assert.ok((await texte(o.page)).includes(m(INCERTAIN)));
      lacher();
      await pause(300);
      await verifie(o.page, 'entree_efface_incertain');
      const tout = await texte(o.page);
      assert.ok(tout.includes(m(INCERTAIN)), tout);
      assert.ok(!tout.includes(m(INJOIGNABLE)), 'le premier, perdu, ne laisse pas d’avis');
      assert.equal(await o.page.evaluate('globalThis.__fauxPont.trousseau()'), null);
      assert.deepEqual(o.refusees, []);
      assert.deepEqual(o.erreurs, [COUPE]);
    } finally {
      await o.fermer();
    }
  });
});

describe('le texte suivant ou le bilan refusé : l’état relu au plus une fois, puis l’avis et « Réessayer » (revue du septième tour de l’intégration 1, constat 1)', () => {
  const TROP = 'Trop de demandes. Réessaie dans un quart d’heure.';
  /** Un serveur qui refuse le texte suivant (`GET /api/entree`), et peut-être l'état, tant que le test le demande. Chaque
   *  demande refusée est comptée avec les autres (`srv.recus`). */
  function refusant(texte: { code: 'trop_de_demandes' | 'erreur_interne' | 'etape_incorrecte'; statut: number; route?: string },
    etat: { code: 'trop_de_demandes' | 'erreur_interne'; statut: number } | null) {
    const srv = serveur({ lien: OUVERT });
    const o = { refuser: false };
    const api = (d: Demande) => {
      const refus = d.route === (texte.route ?? 'GET /api/entree') ? texte : d.route === 'GET /api/etat' ? etat : null;
      if (o.refuser && refus !== null) {
        srv.recus.push({ route: d.route, corps: d.corps, jeton: d.jeton });
        return erreur(refus.code, refus.statut);
      }
      return srv.repondre(d);
    };
    return { srv, api, o };
  }

  test('sonde B : après la révélation du texte 1, le texte suivant refusé à chaque fois (trop de demandes) ; demandé une fois, l’état pas relu ; l’avis et « Réessayer » ; réessayé, le texte 2, son titre a la main', async () => {
    const { srv, api, o: r } = refusant({ code: 'trop_de_demandes', statut: 429 }, null);
    const o = await ouvrirPage({ pont: lienRecu(), api });
    try {
      await jusquALaRevelation(o.page, 1);
      const etats = srv.corpsDe('GET /api/etat').length;
      const textes = srv.corpsDe('GET /api/entree').length;
      r.refuser = true;
      await o.page.getByRole('button', { name: 'Texte suivant' }).click();
      await attendreQue(() => srv.corpsDe('GET /api/entree').length > textes, 'le texte suivant, demandé');
      // Avant la correction : environ 90 paires de demandes par seconde, sans fin.
      await pause(1000);
      assert.equal(srv.corpsDe('GET /api/entree').length - textes, 1, 'le texte suivant, demandé une fois');
      assert.equal(srv.corpsDe('GET /api/etat').length - etats, 0, 'l’état n’est pas relu');
      await o.page.getByRole('button', { name: 'Réessayer' }).waitFor();
      await verifie(o.page, 'entree_texte');
      assert.ok((await texte(o.page)).includes(m(TROP)));
      r.refuser = false;
      await o.page.getByRole('button', { name: 'Réessayer' }).click();
      await o.page.locator('#application', { hasText: 'Texte 2 sur 3' }).waitFor();
      await verifie(o.page, 'entree_texte');
      await pause(300);
      assert.ok(!(await texte(o.page)).includes(m(TROP)), 'l’avis est parti');
      assert.ok(await titreALaMain(o.page), 'le titre du texte 2 a la main');
      assert.equal(srv.corpsDe('GET /api/entree').length - textes, 2);
      assert.equal(srv.corpsDe('GET /api/etat').length - etats, 0);
      assert.deepEqual(o.refusees, []);
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });

  // Le texte et l'état refusés ensemble, comme les sondes B2 et B3 ; puis un refus qui dit que l'étape a changé, l'état
  // refusé ou non, que la relecture redemande, refusé encore : elle ne repart pas.
  for (const [nom, t, e, textes, etats, phrase] of [
    ['B2', { code: 'trop_de_demandes', statut: 429 }, { code: 'trop_de_demandes', statut: 429 }, 1, 0, TROP],
    ['B3', { code: 'erreur_interne', statut: 500 }, { code: 'erreur_interne', statut: 500 }, 1, 0, 'Ça n’a pas marché'],
    ['B4', { code: 'etape_incorrecte', statut: 409 }, { code: 'erreur_interne', statut: 500 }, 2, 1, 'Ça n’a pas marché'],
    ['B5', { code: 'etape_incorrecte', statut: 409 }, null, 2, 1, 'Ça n’a pas marché'],
  ] as const) {
    test(`sonde ${nom} : le texte suivant refusé à chaque fois (${t.code}), l’état ${e === null ? 'servi' : `refusé aussi (${e.code})`} ; ${textes} demande${textes > 1 ? 's' : ''} du texte, ${etats} de l’état, puis « Réessayer »`, async () => {
      const { srv, api, o: r } = refusant(t, e);
      const o = await ouvrirPage({ pont: lienRecu(), api });
      try {
        await jusquALaRevelation(o.page, 1);
        const avant = { etats: srv.corpsDe('GET /api/etat').length, textes: srv.corpsDe('GET /api/entree').length };
        r.refuser = true;
        await o.page.getByRole('button', { name: 'Texte suivant' }).click();
        await attendreQue(() => srv.corpsDe('GET /api/entree').length > avant.textes, 'le texte suivant, demandé');
        await pause(1000);
        assert.equal(srv.corpsDe('GET /api/entree').length - avant.textes, textes, 'les demandes du texte');
        assert.equal(srv.corpsDe('GET /api/etat').length - avant.etats, etats, 'les demandes de l’état');
        await o.page.getByRole('button', { name: 'Réessayer' }).waitFor();
        await verifie(o.page, 'entree_texte');
        assert.ok((await texte(o.page)).includes(m(phrase)));
        r.refuser = false;
        await o.page.getByRole('button', { name: 'Réessayer' }).click();
        await o.page.locator('#application', { hasText: 'Texte 2 sur 3' }).waitFor();
        await verifie(o.page, 'entree_texte');
        assert.deepEqual(o.refusees, []);
        assert.deepEqual(o.erreurs, []);
      } finally {
        await o.fermer();
      }
    });
  }

  test('le bilan refusé à chaque fois (erreur du serveur), après la révélation du texte 3 ; demandé une fois, l’état relu une fois comme d’habitude ; l’avis et « Réessayer » ; réessayé, le bilan', async () => {
    const { srv, api, o: r } = refusant({ code: 'erreur_interne', statut: 500, route: 'GET /api/entree/bilan' }, null);
    const o = await ouvrirPage({ pont: lienRecu(), api });
    try {
      await jusquALaRevelation(o.page, 3);
      const etats = srv.corpsDe('GET /api/etat').length;
      r.refuser = true;
      await o.page.getByRole('button', { name: 'Continuer' }).click();
      await attendreQue(() => srv.corpsDe('GET /api/entree/bilan').length > 0, 'le bilan, demandé');
      await pause(1000);
      assert.equal(srv.corpsDe('GET /api/entree/bilan').length, 1, 'le bilan, demandé une fois');
      // L'état relu après le texte 3, pour un joueur sans compte (`apresRevele`) ; pas une fois de plus.
      assert.equal(srv.corpsDe('GET /api/etat').length - etats, 1);
      await o.page.getByRole('button', { name: 'Réessayer' }).waitFor();
      await verifie(o.page, 'entree_bilan');
      assert.ok((await texte(o.page)).includes(m('Ça n’a pas marché')));
      r.refuser = false;
      await o.page.getByRole('button', { name: 'Réessayer' }).click();
      await o.page.locator('#application', { hasText: 'Tu as trouvé 2 réponses de Thomas sur 3.' }).waitFor();
      await verifie(o.page, 'entree_bilan');
      await pause(300);
      assert.ok(await titreALaMain(o.page), 'le titre du bilan a la main');
      assert.equal(srv.corpsDe('GET /api/entree/bilan').length, 2);
      assert.deepEqual(o.refusees, []);
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });
});

describe('l’écran du compte et Rejoindre sans réponse valable du serveur : une demande, puis « Réessayer » (revue du huitième tour de l’intégration 1, constat 1)', () => {
  // L'écran du compte d'un invité, après son bilan (CONTRAT.md, 2.5) : le faux serveur de ce fichier ne le sert pas.
  const ECRAN_DU_COMPTE: EcranCompte = {
    but: 'creation', pour: 'invite', invitant: THOMAS, pseudo: null, voies: { apple: true, google: false, email: false }, cercleComplet: false,
  };
  // Muet (une coupure), ou une page 503 qui n'est pas une enveloppe du contrat : `client.js` traite les deux comme un
  // serveur injoignable.
  const SANS_REPONSE = [
    ['muet', null, [COUPE]],
    ['répondu par une page 503 qui n’est pas une enveloppe', { statut: 503, corps: { message: 'Service Unavailable' } }, []],
  ] as const;

  for (const [nom, sans, console1] of SANS_REPONSE) {
    test(`l’écran du compte, après le bilan, son chargement ${nom} : demandé une fois, « Elenchos ne répond pas » et « Réessayer » ; réessayé, le serveur revenu, l’écran du compte`, async () => {
      const srv = serveur({ lien: OUVERT });
      let demandes = 0;
      let coupe = true;
      const api = (d: Demande) => {
        if (d.route !== 'GET /api/compte') return srv.repondre(d);
        demandes += 1;
        return coupe ? sans : enveloppe(ECRAN_DU_COMPTE);
      };
      const o = await ouvrirPage({ pont: lienRecu(), api });
      try {
        await jusquALaRevelation(o.page, 3);
        await o.page.getByRole('button', { name: 'Continuer' }).click();
        await verifie(o.page, 'entree_bilan');
        await o.page.getByRole('button', { name: 'Créer mon compte' }).click();
        await attendreQue(() => demandes > 0, 'l’écran du compte, demandé');
        // Avant la correction : 571 demandes en 2 secondes (muet), 439 (la page 503), sans fin.
        await pause(1000);
        assert.equal(demandes, 1, 'l’écran du compte, demandé une fois');
        await o.page.getByRole('button', { name: 'Réessayer' }).waitFor();
        await verifie(o.page, 'compte');
        assert.ok((await texte(o.page)).includes(m(INJOIGNABLE)));
        coupe = false;
        await o.page.getByRole('button', { name: 'Réessayer' }).click();
        await o.page.getByRole('button', { name: 'Continuer avec Apple' }).waitFor();
        await verifie(o.page, 'compte');
        await pause(300);
        assert.equal(demandes, 2);
        assert.ok(!(await texte(o.page)).includes(m(INJOIGNABLE)), 'la phrase du réseau est partie');
        assert.deepEqual(o.refusees, []);
        assert.deepEqual(o.erreurs, console1);
      } finally {
        await o.fermer();
      }
    });

    test(`Rejoindre, après le bilan d’un joueur inscrit, son chargement ${nom} : demandé une fois, « Elenchos ne répond pas » et « Réessayer » ; réessayé, le serveur revenu, Rejoindre`, async () => {
      const srv = serveurInscrit();
      let demandes = 0;
      let coupe = true;
      const api = (d: Demande) => {
        if (d.route !== 'GET /api/rejoindre') return srv.repondre(d);
        demandes += 1;
        return coupe ? sans : srv.repondre(d);
      };
      const o = await ouvrirPage({ pont: { ...lienRecu(), jeton: COMPTE }, api });
      try {
        await defiInscrit(o.page);
        await verifie(o.page, 'entree_bilan');
        await toucherContinuer(o.page);
        await attendreQue(() => demandes > 0, 'Rejoindre, demandé');
        // Avant la correction : 543 demandes en 2 secondes (muet), sans fin.
        await pause(1000);
        assert.equal(demandes, 1, 'Rejoindre, demandé une fois');
        await o.page.getByRole('button', { name: 'Réessayer' }).waitFor();
        await verifie(o.page, 'rejoindre');
        assert.ok((await texte(o.page)).includes(m(INJOIGNABLE)));
        coupe = false;
        await o.page.getByRole('button', { name: 'Réessayer' }).click();
        await o.page.getByRole('button', { name: 'Rejoindre', exact: true }).waitFor();
        await verifie(o.page, 'rejoindre');
        await pause(300);
        assert.equal(demandes, 2);
        const tout = await texte(o.page);
        assert.ok(tout.includes(m('Le cercle de Thomas')), tout);
        assert.ok(!tout.includes(m(INJOIGNABLE)), 'la phrase du réseau est partie');
        assert.deepEqual(o.refusees, []);
        assert.deepEqual(o.erreurs, console1);
      } finally {
        await o.fermer();
      }
    });
  }
});

describe('trois gardes du huitième tour, testées : la fin d’une relecture, et un état relu qui redemande ce qui a été refusé (revue du huitième tour de l’intégration 1, remarque 1)', () => {
  /** Un texte, de son écran à sa révélation : la position, la raison, le pari. @param {number} n son rang */
  async function repondreAuTexte(page: import('playwright-core').Page, n: number): Promise<void> {
    await verifie(page, 'entree_texte');
    await versLAvis(page);
    await page.getByRole('button', { name: 'Neutre', exact: true }).click();
    await page.getByRole('button', { name: 'Suivant' }).click();
    await page.getByRole('button', { name: `« Argument numéro 2 du texte ${n}. »` }).click();
    await page.getByRole('button', { name: 'Valider' }).click();
    await page.getByRole('button', { name: 'Défavorable', exact: true }).click();
    await page.getByRole('button', { name: 'Voir sa réponse' }).click();
    await verifie(page, 'entree_revele');
  }
  const NEUTRE = 'Ça n’a pas marché';

  test('la relecture finie, son compte redescend : au texte suivant d’après, un second refus « l’étape a changé » relit l’état de nouveau, et le texte 3 arrive', async () => {
    const srv = serveur({ lien: OUVERT });
    // Un refus qui dit que l'étape a changé, une fois à chaque fois que le test le demande.
    let refuser = false;
    const api = (d: Demande) => {
      if (d.route === 'GET /api/entree' && refuser) {
        refuser = false;
        srv.recus.push({ route: d.route, corps: d.corps, jeton: d.jeton });
        return erreur('etape_incorrecte', 409);
      }
      return srv.repondre(d);
    };
    const o = await ouvrirPage({ pont: lienRecu(), api });
    try {
      await jusquALaRevelation(o.page, 1);
      for (const n of [2, 3]) {
        const etats = srv.corpsDe('GET /api/etat').length;
        refuser = true;
        await o.page.getByRole('button', { name: 'Texte suivant' }).click();
        // Le texte suivant, ou « Réessayer » si la relecture n'est pas repartie.
        await o.page.locator('#application', { hasText: `Texte ${n} sur 3` }).or(o.page.getByRole('button', { name: 'Réessayer' })).waitFor();
        await pause(300);
        assert.equal(await o.page.getByRole('button', { name: 'Réessayer' }).count(), 0, `texte ${n} : pas de « Réessayer »`);
        assert.equal(srv.corpsDe('GET /api/etat').length - etats, 1, `texte ${n} : l’état relu une fois`);
        assert.equal(srv.corpsDe('GET /api/entree').length, 2 * (n - 1), `texte ${n} : refusé, puis relu`);
        if (n === 2) await repondreAuTexte(o.page, 2);
      }
      await verifie(o.page, 'entree_texte');
      assert.ok(await titreALaMain(o.page), 'le titre du texte 3 a la main');
      assert.deepEqual(o.refusees, []);
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });

  test('le texte suivant refusé pendant la relecture : « Réessayer » ; un état relu plus tard (le réseau revenu) redemande le texte, oublié par la relecture, et il passe : le texte 2, sans l’avis ni « Réessayer »', async () => {
    const srv = serveur({ lien: OUVERT });
    let refuser = false;
    const api = (d: Demande) => {
      if (d.route === 'GET /api/entree' && refuser) {
        srv.recus.push({ route: d.route, corps: d.corps, jeton: d.jeton });
        return erreur('etape_incorrecte', 409);
      }
      return srv.repondre(d);
    };
    const o = await ouvrirPage({ pont: lienRecu(), api });
    try {
      await jusquALaRevelation(o.page, 1);
      const etats = srv.corpsDe('GET /api/etat').length;
      refuser = true;
      await o.page.getByRole('button', { name: 'Texte suivant' }).click();
      await o.page.getByRole('button', { name: 'Réessayer' }).waitFor();
      await verifie(o.page, 'entree_texte');
      assert.ok((await texte(o.page)).includes(m(NEUTRE)));
      assert.equal(srv.corpsDe('GET /api/entree').length, 2);
      assert.equal(srv.corpsDe('GET /api/etat').length - etats, 1);
      // Le serveur revenu, sans toucher « Réessayer » : le retour du réseau relit l'état (app.js, `actualiser`).
      refuser = false;
      await o.page.evaluate("window.dispatchEvent(new Event('online'))");
      await o.page.locator('#application', { hasText: 'Texte 2 sur 3' }).waitFor();
      await verifie(o.page, 'entree_texte');
      await pause(300);
      const tout = await texte(o.page);
      assert.ok(!tout.includes(m(NEUTRE)), 'l’avis du refus est parti');
      assert.equal(await o.page.getByRole('button', { name: 'Réessayer' }).count(), 0, '« Réessayer » est parti');
      assert.equal(srv.corpsDe('GET /api/entree').length, 3, 'le texte, redemandé une fois');
      assert.equal(srv.corpsDe('GET /api/etat').length - etats, 2);
      assert.deepEqual(o.refusees, []);
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });

  test('le bilan refusé (erreur du serveur) : « Réessayer » ; un état relu plus tard (le réseau revenu) redemande le bilan sur l’écran de fin, et il passe : le bilan, sans l’avis ni « Réessayer »', async () => {
    const srv = serveur({ lien: OUVERT });
    let refuser = false;
    const api = (d: Demande) => {
      if (d.route === 'GET /api/entree/bilan' && refuser) {
        srv.recus.push({ route: d.route, corps: d.corps, jeton: d.jeton });
        return erreur('erreur_interne', 500);
      }
      return srv.repondre(d);
    };
    const o = await ouvrirPage({ pont: lienRecu(), api });
    try {
      await jusquALaRevelation(o.page, 3);
      refuser = true;
      await o.page.getByRole('button', { name: 'Continuer' }).click();
      await o.page.getByRole('button', { name: 'Réessayer' }).and(o.page.locator(':not([aria-disabled="true"])')).waitFor();
      await verifie(o.page, 'entree_bilan');
      assert.ok((await texte(o.page)).includes(m(NEUTRE)));
      assert.equal(srv.corpsDe('GET /api/entree/bilan').length, 1);
      refuser = false;
      await o.page.evaluate("window.dispatchEvent(new Event('online'))");
      await o.page.locator('#application', { hasText: 'Tu as trouvé 2 réponses de Thomas sur 3.' }).waitFor();
      await verifie(o.page, 'entree_bilan');
      await pause(300);
      const tout = await texte(o.page);
      assert.ok(!tout.includes(m(NEUTRE)), 'l’avis du refus est parti');
      assert.equal(await o.page.getByRole('button', { name: 'Réessayer' }).count(), 0, '« Réessayer » est parti');
      assert.equal(srv.corpsDe('GET /api/entree/bilan').length, 2, 'le bilan, redemandé une fois');
      assert.deepEqual(o.refusees, []);
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });
});

describe('la carte sur le défi en deux écrans : les six conditions (defi-carte-accord-ux.md, point 1 ; D-114, point 6)', () => {
  /** Les routes reçues, sans `GET /api/etat`. */
  const routes = (srv: ReturnType<typeof serveur>) => srv.recus.map((x) => x.route).filter((r) => r !== 'GET /api/etat');
  /** La carte ouverte, chargée, puis la fin de sa garde (« J'accepte » se touche). */
  const carteOuverte = async (page: import('playwright-core').Page) => {
    await verifie(page, 'entree_carte');
    await page.getByRole('button', { name: 'J’ai 15 ans ou plus, j’accepte' }).and(page.locator(':not([aria-disabled="true"])')).waitFor();
  };

  test('1. au clavier, la position choisie ouvre la carte ; « Suivant » ne mène jamais à la raison sans elle', async () => {
    const srv = serveur({ lien: OUVERT });
    const o = await ouvrirPage({ porte: 'web', api: srv.repondre, web: { ouvrir: `/jouer/#lien=${JETON}` } });
    try {
      await verifie(o.page, 'entree_texte');
      await versLAvis(o.page);
      // Sans position, « Suivant » est grisé et ne fait rien, même touché.
      await o.page.getByRole('button', { name: 'Suivant' }).click({ force: true });
      await o.page.waitForTimeout(200);
      assert.equal(await o.page.locator('section.ecran').getAttribute('data-ecran'), 'entree_avis');
      // Le choix au clavier, dans Chrome : la carte s'ouvre comme au toucher.
      await o.page.getByRole('button', { name: 'Neutre', exact: true }).focus();
      await o.page.keyboard.press('Space');
      await verifie(o.page, 'entree_carte');
      assert.ok(!routes(srv).includes('POST /api/accord') && !routes(srv).includes('POST /api/entree/repondre'));
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });

  test('2. après « J’accepte » : l’avis, la position visible et modifiable, jamais la raison', async () => {
    const srv = serveur({ lien: OUVERT });
    const o = await ouvrirPage({ taille: 'iphoneSE', pont: lienRecu(), api: srv.repondre });
    try {
      await verifie(o.page, 'entree_texte');
      await versLAvis(o.page);
      await o.page.getByRole('button', { name: 'Défavorable', exact: true }).click();
      await carteOuverte(o.page);
      await o.page.getByRole('button', { name: 'J’ai 15 ans ou plus, j’accepte' }).click();
      await verifie(o.page, 'entree_avis');
      assert.equal(await o.page.locator('.opt[aria-pressed="true"]').innerText(), 'Défavorable');
      assert.ok((await texte(o.page)).includes(m('Ton avis ?')));
      await o.page.getByRole('button', { name: 'Très favorable' }).click();
      assert.equal(await o.page.locator('.opt[aria-pressed="true"]').innerText(), 'Très favorable');
      assert.equal(await o.page.locator('section.ecran').getAttribute('data-ecran'), 'entree_avis');
      assert.equal(srv.corpsDe('GET /api/accord').length, 1, 'la carte ne revient pas');
      await o.page.getByRole('button', { name: 'Suivant' }).click();
      await verifie(o.page, 'entree_raison');
      assert.ok((await texte(o.page)).includes(m('Ton avis : Très favorable')));
      // « Changer ma position » (1.4) mène à l'avis, la position gardée.
      await o.page.getByRole('button', { name: '← Changer ma position' }).click();
      await verifie(o.page, 'entree_avis');
      assert.equal(await o.page.locator('.opt[aria-pressed="true"]').innerText(), 'Très favorable');
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });

  test('3. « Retour au texte » efface la position et mène au texte, depuis la carte comme depuis le refus', async () => {
    const srv = serveur({ lien: OUVERT });
    const o = await ouvrirPage({ taille: 'iphoneSE', pont: lienRecu(), api: srv.repondre });
    try {
      await verifie(o.page, 'entree_texte');
      await versLAvis(o.page);
      await o.page.getByRole('button', { name: 'Favorable', exact: true }).click();
      await carteOuverte(o.page);
      await o.page.getByRole('button', { name: '← Retour au texte' }).click();
      await verifie(o.page, 'entree_texte');
      await versLAvis(o.page);
      assert.equal(await o.page.locator('.opt[aria-pressed="true"]').count(), 0, 'depuis la carte');
      await o.page.getByRole('button', { name: 'Neutre', exact: true }).click();
      await carteOuverte(o.page);
      await o.page.getByRole('button', { name: 'Non merci' }).click();
      await verifie(o.page, 'entree_refus');
      await o.page.getByRole('button', { name: 'Retour au texte' }).click();
      await verifie(o.page, 'entree_texte');
      await versLAvis(o.page);
      assert.equal(await o.page.locator('.opt[aria-pressed="true"]').count(), 0, 'depuis le refus');
      assert.ok(!routes(srv).includes('POST /api/accord'));
    } finally {
      await o.fermer();
    }
  });

  test('4. rien ne part avant l’accord : ni brouillon, ni « écran ouvert », rien dans le stockage ; la position n’est qu’en mémoire', async () => {
    const srv = serveur({ lien: OUVERT });
    const o = await ouvrirPage({ porte: 'web', api: srv.repondre, web: { ouvrir: `/jouer/#lien=${JETON}` } });
    try {
      await verifie(o.page, 'entree_texte');
      await versLAvis(o.page);
      await o.page.getByRole('button', { name: '← Relire le texte' }).click();
      await verifie(o.page, 'entree_texte');
      await versLAvis(o.page);
      await o.page.getByRole('button', { name: 'Très favorable' }).click();
      await carteOuverte(o.page);
      await o.page.getByRole('button', { name: 'Qui, durée, droits' }).click();
      await feuilleN6Chargee(o.page);
      await o.page.getByRole('button', { name: 'Fermer' }).last().click();
      await o.page.locator('.feuille').waitFor({ state: 'detached' });
      await apresLaFeuille(o.page);
      await o.page.getByRole('button', { name: 'Non merci' }).click();
      await verifie(o.page, 'entree_refus');
      assert.deepEqual([...new Set(routes(srv))].sort(), ['GET /api/accord', 'GET /api/droits', 'POST /api/lien']);
      assert.deepEqual(srv.corpsDe('POST /api/lien').map((x) => x.corps), [{ jeton: JETON }]);
      assert.deepEqual(await o.page.evaluate('[localStorage.length, sessionStorage.length]'), [0, 0], 'rien dans le stockage de la page');
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });

  test('aucune réponse enregistrée avant l’accord ; l’accord ne porte aucune position', async () => {
    const srv = serveur({ lien: OUVERT });
    const o = await ouvrirPage({ taille: 'iphoneSE', pont: lienRecu(), api: srv.repondre });
    try {
      await verifie(o.page, 'entree_texte');
      await versLAvis(o.page);
      for (const nom of ['Défavorable', 'Favorable']) {
        await o.page.getByRole('button', { name: nom, exact: true }).click();
        await carteOuverte(o.page);
        if (nom === 'Défavorable') { await o.page.getByRole('button', { name: '← Retour au texte' }).click(); await verifie(o.page, 'entree_texte'); await versLAvis(o.page); }
      }
      assert.equal(srv.corpsDe('POST /api/entree/repondre').length, 0);
      assert.equal(srv.corpsDe('POST /api/accord').length, 0);
      assert.equal(await o.page.evaluate('globalThis.__fauxPont.trousseau()'), null);
      await o.page.getByRole('button', { name: 'J’ai 15 ans ou plus, j’accepte' }).click();
      await verifie(o.page, 'entree_avis');
      assert.deepEqual(srv.corpsDe('POST /api/accord').map((x) => Object.keys(x.corps as object).sort()), [['empreinte', 'jeton', 'quinzeAnsEtPlus', 'version']]);
      assert.equal(srv.corpsDe('POST /api/entree/repondre').length, 0, 'la réponse ne part qu’avec le pari');
    } finally {
      await o.fermer();
    }
  });

  test('5. après l’accord, « ← Relire le texte » puis « Donner mon avis » rendent la position, et la carte ne revient pas', async () => {
    const srv = serveur({ lien: OUVERT });
    const o = await ouvrirPage({ taille: 'iphoneSE', pont: lienRecu(), api: srv.repondre });
    try {
      await verifie(o.page, 'entree_texte');
      await versLAvis(o.page);
      await o.page.getByRole('button', { name: 'Favorable', exact: true }).click();
      await carteOuverte(o.page);
      await o.page.getByRole('button', { name: 'J’ai 15 ans ou plus, j’accepte' }).click();
      await verifie(o.page, 'entree_avis');
      await o.page.getByRole('button', { name: '← Relire le texte' }).click();
      await verifie(o.page, 'entree_texte');
      // VoiceOver : sur le texte, son titre a la main ; sur l'avis, la question.
      const focus = "document.activeElement?.textContent?.replace(/\\s+/g, ' ') ?? null";
      await o.page.waitForTimeout(100);
      assert.equal(await o.page.evaluate(focus), 'Bancs de l’essai numéro 1');
      await versLAvis(o.page);
      await o.page.waitForTimeout(100);
      assert.equal(await o.page.evaluate(focus), 'Ton avis ?');
      assert.equal(await o.page.locator('.opt[aria-pressed="true"]').innerText(), 'Favorable');
      await o.page.getByRole('button', { name: 'Neutre', exact: true }).click();
      await o.page.waitForTimeout(200);
      assert.equal(await o.page.locator('section.ecran').getAttribute('data-ecran'), 'entree_avis');
      assert.equal(await o.page.locator('.opt[aria-pressed="true"]').innerText(), 'Neutre');
      assert.equal(srv.corpsDe('GET /api/accord').length, 1, 'la carte ne revient pas');
    } finally {
      await o.fermer();
    }
  });

  test('6. la carte ne prend aucun toucher commencé avant elle : deux touchers rapides sur la dernière position, puis sur « J’accepte »', async () => {
    const srv = serveur({ lien: OUVERT });
    const o = await ouvrirPage({ taille: 'iphoneSE', pont: lienRecu(), api: srv.repondre });
    try {
      await verifie(o.page, 'entree_texte');
      await versLAvis(o.page);
      const b = await o.page.getByRole('button', { name: 'Très favorable' }).boundingBox();
      assert.ok(b);
      // Deux touchers rapides au même endroit : le second tombe sur la carte.
      await o.page.mouse.click(b.x + b.width / 2, b.y + b.height / 2, { clickCount: 2 });
      await o.page.locator('section.ecran[data-ecran="entree_carte"] h1').waitFor();
      // Aussitôt, un toucher sur « J'accepte », puis sur « Non merci » et « Retour au texte » : rien.
      for (const nom of ['J’ai 15 ans ou plus, j’accepte', 'Non merci', '← Retour au texte']) {
        const c = await o.page.getByRole('button', { name: nom }).boundingBox();
        assert.ok(c);
        await o.page.mouse.click(c.x + c.width / 2, c.y + c.height / 2);
      }
      assert.equal(await o.page.locator('section.ecran').getAttribute('data-ecran'), 'entree_carte');
      assert.equal(srv.corpsDe('POST /api/accord').length, 0);
      // La garde passée, la carte se touche.
      await carteOuverte(o.page);
      await o.page.getByRole('button', { name: 'J’ai 15 ans ou plus, j’accepte' }).click();
      await verifie(o.page, 'entree_avis');
      assert.equal(srv.corpsDe('POST /api/accord').length, 1);
      assert.equal(await o.page.locator('.opt[aria-pressed="true"]').innerText(), 'Très favorable');
    } finally {
      await o.fermer();
    }
  });
});

describe('la carte : la main à son titre une fois chargée, et la garde sur une carte changée en plein défi (revue de code du lot A, constats 3 et 7)', () => {
  /** L'élément qui a la main : sa balise et son texte. */
  const main = async (page: import('playwright-core').Page) => page.evaluate(`(() => {
    const e = document.activeElement; return { balise: e.tagName, texte: (e.textContent || '').replace(/\\s+/g, ' ').trim() };
  })()`) as Promise<{ balise: string; texte: string }>;
  const titreDeLaCarte = CARTE.titre.replace(/\s+/g, ' ').trim();

  test('ouverte depuis l’avis, la carte prend la main à son titre une fois chargée, même lente', async () => {
    const srv = serveur({ lien: OUVERT });
    const api = async (d: Demande) => {
      if (d.route === 'GET /api/accord') await new Promise((r) => setTimeout(r, 400));
      return srv.repondre(d);
    };
    const o = await ouvrirPage({ porte: 'web', api, web: { ouvrir: `/jouer/#lien=${JETON}` } });
    try {
      await verifie(o.page, 'entree_texte');
      await versLAvis(o.page);
      await o.page.getByRole('button', { name: 'Neutre', exact: true }).focus();
      await o.page.keyboard.press('Space');
      await o.page.locator('section.ecran[data-ecran="entree_carte"] h1').waitFor();
      await o.page.waitForTimeout(150);
      assert.deepEqual(await main(o.page), { balise: 'H1', texte: titreDeLaCarte });
      // Une seconde plus tard, toujours là (le redessin de la fin de la garde ne la perd pas).
      await o.page.waitForTimeout(1000);
      assert.deepEqual(await main(o.page), { balise: 'H1', texte: titreDeLaCarte });
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });

  test('une carte changée en plein défi : « Voir sa réponse » touché deux fois ne mène pas à « Non merci » ; la main au titre', async () => {
    const srv = serveur({ lien: OUVERT });
    let requis = 1;
    // La carte, lente : la main doit l'attendre.
    const api = async (d: Demande) => {
      if (d.route === 'POST /api/entree/repondre' && requis > 0) { requis -= 1; srv.recus.push({ route: d.route, corps: d.corps, jeton: d.jeton }); return erreur('accord_requis', 403); }
      if (d.route === 'GET /api/accord') await new Promise((r) => setTimeout(r, 400));
      return srv.repondre(d);
    };
    const o = await ouvrirPage({ taille: 'iphoneSE', pont: lienRecu(), api });
    try {
      await verifie(o.page, 'entree_texte');
      await versLAvis(o.page);
      await o.page.getByRole('button', { name: 'Très favorable' }).click();
      await verifie(o.page, 'entree_carte');
      await o.page.getByRole('button', { name: 'J’ai 15 ans ou plus, j’accepte' }).and(o.page.locator(':not([aria-disabled="true"])')).waitFor();
      await o.page.getByRole('button', { name: 'J’ai 15 ans ou plus, j’accepte' }).click();
      await verifie(o.page, 'entree_avis');
      await o.page.getByRole('button', { name: 'Suivant' }).click();
      await verifie(o.page, 'entree_raison');
      await o.page.locator('section.ecran .opt').nth(1).click();
      await o.page.getByRole('button', { name: 'Valider' }).click();
      await verifie(o.page, 'entree_pari');
      await o.page.locator('section.ecran .opt').nth(1).click();
      const b = await o.page.getByRole('button', { name: 'Voir sa réponse' }).boundingBox();
      assert.ok(b);
      await o.page.mouse.click(b.x + b.width / 2, b.y + b.height / 2);
      await o.page.locator('section.ecran[data-ecran="entree_carte"] h1').waitFor();
      // La main au titre, une image après le dessin (un toucher sur un bouton la lui prendrait : vérifiée avant).
      await o.page.waitForTimeout(100);
      assert.deepEqual(await main(o.page), { balise: 'H1', texte: titreDeLaCarte });
      // Dans la garde, le même endroit (« Non merci »), puis chaque bouton de la carte : rien.
      await o.page.mouse.click(b.x + b.width / 2, b.y + b.height / 2);
      for (const nom of ['J’ai 15 ans ou plus, j’accepte', 'Non merci']) {
        const c = await o.page.getByRole('button', { name: nom }).boundingBox();
        assert.ok(c);
        await o.page.mouse.click(c.x + c.width / 2, c.y + c.height / 2);
      }
      assert.equal(await o.page.locator('section.ecran').getAttribute('data-ecran'), 'entree_carte');
      assert.equal(srv.corpsDe('POST /api/accord').length, 1, 'aucun accord de plus');
      // La garde passée, la carte se touche.
      await o.page.getByRole('button', { name: 'J’ai 15 ans ou plus, j’accepte' }).and(o.page.locator(':not([aria-disabled="true"])')).waitFor();
      await o.page.getByRole('button', { name: 'J’ai 15 ans ou plus, j’accepte' }).click();
      await verifie(o.page, 'entree_avis');
      assert.equal(srv.corpsDe('POST /api/accord').length, 2);
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });
});

describe('le défi tient d’un bloc en 375 × 667, et la réponse reprise sur un écran (D-112 ; defi-carte-accord-ux.md, point 2)', () => {
  const R110 = (n: number) => `Raison numéro ${n} : une phrase longue qui remplit tout le format permis, cent dix signes au plus, pas un de plus.`.slice(0, 110);
  const L90 = (n: number) => `Ligne ${n} du résumé, aussi longue que le format le permet : quatre-vingt-dix signes au plus.`.slice(0, 90);
  const LONG: TexteARepondre = { id: 'T01', titre: 'Un titre aussi long que le format le permet, soixante signes', lignes: [L90(1), L90(2), L90(3)],
    raisons: [1, 2, 3, 4].map((r) => ({ rang: r as 1, texte: R110(r) })) };
  const JB: Visage = { id: 'm-jb', pseudo: 'Jean-Baptiste', rond: 'JB' };
  const pli = async (page: import('playwright-core').Page) => page.evaluate(`(() => {
    const c = document.querySelector('section.ecran > .corps');
    const fin = Math.min(window.innerHeight, c.getBoundingClientRect().top + c.clientHeight);
    const caches = [...document.querySelectorAll('section.ecran button')].filter((b) => {
      const r = b.getBoundingClientRect();
      return r.height > 0 && r.bottom > fin + 0.5 && c.contains(b);
    }).map((b) => (b.getAttribute('aria-label') || b.innerText).trim());
    return { deborde: c.scrollHeight - c.clientHeight, caches };
  })()`) as Promise<{ deborde: number; caches: string[] }>;
  /** Le bouton principal au même endroit (repondre-deviner-construits-ux-da.md, point 2) : le dernier du bas, à 8 px
   *  des onglets, ou, sans onglets, de la zone sûre du bas. */
  const boutonEnBas = async (page: import('playwright-core').Page) => page.evaluate(`(() => {
    const bas = document.querySelector('section.ecran > .bas'); const b = bas.lastElementChild; const t = document.querySelector('.tabbar');
    const fin = t ? t.getBoundingClientRect().top : innerHeight - parseFloat(getComputedStyle(bas).paddingBottom) + 8;
    return { dernier: b.matches('.btn1[data-geste-principal]'), ecart: Math.round(fin - b.getBoundingClientRect().bottom) };
  })()`) as Promise<{ dernier: boolean; ecart: number }>;
  /** Le texte du jour en carte (repondre-deviner-construits-ux-da.md, point 3) : son cadre ; ses marges, égales ; les
   *  lignes que ses 20 px de marge intérieure ajoutent, enfant par enfant. */
  const carteDuTexte = async (page: import('playwright-core').Page) => page.evaluate(`(() => {
    const b = document.querySelector('section.ecran .texte-du-jour'); const cs = getComputedStyle(b);
    const cadre = cs.borderTopStyle === 'double' && cs.backgroundColor !== 'rgba(0, 0, 0, 0)';
    // Au milieu : deux marges égales qui prennent toute la place libre (mesurée sans elles).
    const c = b.closest('.corps'); const fin = () => c.getBoundingClientRect().top + c.clientHeight - parseFloat(getComputedStyle(c).paddingBottom);
    const mt = parseFloat(cs.marginTop); const mb = parseFloat(cs.marginBottom);
    b.style.marginBlock = '0px'; const libre = Math.max(0, fin() - Math.max(...[...c.children].map((e) => e.getBoundingClientRect().bottom))); b.style.marginBlock = '';
    const centre = Math.abs(mt - mb) <= 1 && Math.abs(mt + mb - libre) <= 2;
    const hauteurs = () => [...b.children].map((e) => Math.round(e.getBoundingClientRect().height));
    const avec = hauteurs(); b.style.paddingInline = '0px'; const sans = hauteurs(); b.style.paddingInline = '';
    return { cadre, centre, lignesAjoutees: avec.flatMap((h, i) => (h > sans[i] + 1 ? [b.children[i].className || b.children[i].tagName] : [])) };
  })()`) as Promise<{ cadre: boolean; centre: boolean; lignesAjoutees: string[] }>;
  const ouvrirSE = async (srv: ReturnType<typeof serveur>, pont: Parameters<typeof ouvrirPage>[0]['pont'], theme: Theme) => {
    const o = await ouvrirPage({ taille: 'iphoneSE', theme, ecran: { width: 375, height: 667 }, pont, api: srv.repondre });
    const cdp = await o.contexte.newCDPSession(o.page);
    await cdp.send('Emulation.setSafeAreaInsetsOverride' as never, { insets: { top: 20, bottom: 0 } } as never);
    return o;
  };
  for (const theme of ['clair', 'sombre'] as Theme[]) {
    test(`${theme} : le texte le plus long, l’invité et le créateur ; le texte, l’avis, la carte, la raison (1.4), rien sous le pli`, async () => {
      for (const lien of [{ ...OUVERT, invitant: JB, premierTexte: LONG }, { ...OUVERT, mode: 'createur' as const, invitant: null, premierTexte: LONG }]) {
        const srv = serveur({ lien, mode: lien.mode });
        const o = await ouvrirSE(srv, lienRecu(), theme);
        try {
          await verifie(o.page, 'entree_texte');
          assert.deepEqual(await pli(o.page), { deborde: 0, caches: [] }, `${lien.mode}, texte`);
          assert.deepEqual(await boutonEnBas(o.page), { dernier: true, ecart: 8 }, `${lien.mode}, texte`);
          // Sous 700 px de haut, le texte n'a pas de cadre (le repli du point 3) ; il reste au milieu de la place libre.
          assert.deepEqual(await carteDuTexte(o.page), { cadre: false, centre: true, lignesAjoutees: [] }, `${lien.mode}, texte`);
          await versLAvis(o.page);
          assert.deepEqual(await pli(o.page), { deborde: 0, caches: [] }, `${lien.mode}, avis`);
          assert.deepEqual(await boutonEnBas(o.page), { dernier: true, ecart: 8 }, `${lien.mode}, avis`);
          await o.page.getByRole('button', { name: 'Très favorable' }).click();
          await verifie(o.page, 'entree_carte');
          assert.deepEqual(await pli(o.page), { deborde: 0, caches: [] }, `${lien.mode}, carte`);
          // 1.4, avec quatre raisons de 110 signes : les règles de la raison de Répondre (lot A, « 1.4 : oui »).
          await o.page.getByRole('button', { name: 'J’ai 15 ans ou plus, j’accepte' }).click();
          await verifie(o.page, 'entree_avis');
          await o.page.getByRole('button', { name: 'Suivant' }).click();
          await verifie(o.page, 'entree_raison');
          assert.deepEqual(await pli(o.page), { deborde: 0, caches: [] }, `${lien.mode}, raison`);
          assert.deepEqual(await boutonEnBas(o.page), { dernier: true, ecart: 8 }, `${lien.mode}, raison`);
          if (lien.mode === 'invite') {
            await o.page.locator('section.ecran .opt').nth(1).click();
            await o.page.getByRole('button', { name: 'Valider' }).click();
            await verifie(o.page, 'entree_pari');
            assert.deepEqual(await pli(o.page), { deborde: 0, caches: [] }, 'pari');
            assert.deepEqual(await boutonEnBas(o.page), { dernier: true, ecart: 8 }, 'pari');
          }
        } finally {
          await o.fermer();
        }
      }
    });

    test(`${theme} : en 360 × 780, le texte le plus long en carte, au milieu de la place libre, sans une ligne de plus`, async () => {
      const lien = { ...OUVERT, invitant: JB, premierTexte: LONG };
      const srv = serveur({ lien, mode: lien.mode });
      const o = await ouvrirPage({ taille: 'iphoneSE', theme, ecran: { width: 360, height: 780 }, pont: lienRecu(), api: srv.repondre });
      try {
        await verifie(o.page, 'entree_texte');
        assert.deepEqual(await pli(o.page), { deborde: 0, caches: [] });
        assert.deepEqual(await carteDuTexte(o.page), { cadre: true, centre: true, lignesAjoutees: [] });
        assert.deepEqual(await verifierEcran(o.page), []);
      } finally {
        await o.fermer();
      }
    });

    // Le titre en rappel sur l'avis du défi, comme sur « Ton avis ? » (revue de code du lot A, constat 9) : deux lignes au
    // plus, puis « … » ; un titre de 60 signes en entier. Mesuré le 24 décembre 2026, l'espace libre de l'écran avec le
    // titre de 60 signes aux lettres larges : 175 px en 375 × 667 (une ligne), 128 en 360 × 640 (deux lignes, 20 de plus).
    for (const [ecran, libreMin] of [[{ width: 375, height: 667 }, 175], [{ width: 360, height: 640 }, 128]] as const) {
      test(`${theme} : en ${ecran.width} × ${ecran.height}, le titre en rappel sur l’avis du défi, deux lignes au plus, 60 signes en entier`, async (t) => {
        const LARGE = 'Rémunération et statut des accompagnants d’élèves handicapés';
        for (const [titre, entier] of [[LONG.titre, true], [LARGE, true], [`${LARGE}, ${LARGE}, ${LARGE}`, false]] as const) {
          const lien = { ...OUVERT, invitant: JB, premierTexte: { ...LONG, titre } };
          const srv = serveur({ lien, mode: lien.mode });
          const o = await ouvrirPage({ taille: 'iphoneSE', theme, ecran, pont: lienRecu(), api: srv.repondre });
          try {
            await verifie(o.page, 'entree_texte');
            await versLAvis(o.page);
            await o.page.evaluate('document.fonts.ready.then(() => undefined)');
            const m = await o.page.evaluate(`(() => {
              const p = document.querySelector('section.ecran .corps .titre-rappel'); const bas = p.getBoundingClientRect().bottom;
              const r = document.createRange(); r.selectNodeContents(p);
              const lignes = new Set([...r.getClientRects()].filter((x) => x.width > 0 && x.top < bas - 1).map((x) => Math.round(x.top))).size;
              const c = document.querySelector('section.ecran > .corps');
              const fin = Math.min(innerHeight, c.getBoundingClientRect().top + c.clientHeight);
              const libre = Math.round(fin - parseFloat(getComputedStyle(c).paddingBottom) - Math.max(...[...c.children].map((e) => e.getBoundingClientRect().bottom)));
              return { lignes, entier: p.scrollHeight <= p.clientHeight + 1, texte: p.textContent, libre };
            })()`) as { lignes: number; entier: boolean; texte: string; libre: number };
            t.diagnostic(`${titre.length} signes : ${m.lignes} ligne(s), ${m.entier ? 'en entier' : 'coupé'}, ${m.libre} px libres`);
            assert.ok(m.lignes <= 2, `${m.lignes} lignes`);
            assert.equal(m.entier, entier, titre);
            assert.equal(m.texte, titre, 'le texte entier dans la page');
            if (titre.length === 60) assert.ok(m.libre >= libreMin, `${m.libre} px libres (mesuré ${libreMin})`);
            assert.deepEqual(await pli(o.page), { deborde: 0, caches: [] });
            assert.deepEqual(await verifierEcran(o.page), []);
          } finally {
            await o.fermer();
          }
        }
      });
    }

    // La vraie carte d'accord (revue de code du lot A, constat 5) : mesurée le 24 décembre 2026 à 69 px vraiment libres
    // en 375 × 667 (zone sûre du haut de 20 px) et 51 px en 360 × 640 ; le test le prouve à la plus petite taille aussi.
    test(`${theme} : en 360 × 640, la vraie carte d’accord, rien sous le pli, le bouton en bas`, async () => {
      const lien = { ...OUVERT, invitant: JB, premierTexte: LONG };
      const srv = serveur({ lien, mode: lien.mode });
      const o = await ouvrirPage({ taille: 'iphoneSE', theme, ecran: { width: 360, height: 640 }, pont: lienRecu(), api: srv.repondre });
      try {
        await verifie(o.page, 'entree_texte');
        await versLAvis(o.page);
        await o.page.getByRole('button', { name: 'Très favorable' }).click();
        await verifie(o.page, 'entree_carte');
        assert.ok((await texte(o.page)).includes(m(CARTE.paragraphes[1] ?? '').replace(/\s+/g, ' ')), 'la vraie carte');
        assert.deepEqual(await pli(o.page), { deborde: 0, caches: [] });
        assert.deepEqual(await verifierEcran(o.page), []);
      } finally {
        await o.fermer();
      }
    });

    test(`${theme} : la réponse reprise, avec le texte et la raison les plus longs, tient sur un écran, sans « Donner mon avis »`, async () => {
      const reprise: ReponseAffichee = { position: 1, raison: { rang: 3, texte: R110(3) } };
      const srv = serveur({ lien: { ...OUVERT, invitant: JB, premierTexte: LONG, dejaInscrit: true, reprise }, inscrit: true });
      const o = await ouvrirSE(srv, { ...lienRecu(), jeton: 'C'.repeat(43) }, theme);
      try {
        await verifie(o.page, 'entree_reprise');
        assert.deepEqual(await pli(o.page), { deborde: 0, caches: [] });
        assert.deepEqual(await boutonEnBas(o.page), { dernier: true, ecart: 8 });
        const tout = await texte(o.page);
        for (const mot of [LONG.titre, 'Ta réponse, déjà donnée', 'Elle vaut aussi pour ce défi.', `Très défavorable · « ${R110(3)} »`]) {
          assert.ok(tout.includes(m(mot).replace(/\s+/g, ' ')), `${mot} dans « ${tout} »`);
        }
        assert.equal(await o.page.getByRole('button', { name: 'Donner mon avis' }).count(), 0);
        assert.equal(await o.page.getByRole('button', { name: 'Suivant' }).count(), 1);
      } finally {
        await o.fermer();
      }
    });
  }
});

describe('les issues du lien (N12, N13, N15) et « Un défi à la fois »', () => {
  const cas: [string, LienOuvert, string, string[], boolean][] = [
    ['échu, avec l’invitant', { etat: 'expire', invitant: 'Thomas' }, 'lien_mort',
      ['Ce lien ne marche plus', 'Une invitation ne sert qu’une fois, pendant 7 jours. Demandes-en une nouvelle à Thomas.', 'Tu as déjà un compte ?'], true],
    ['déjà servi, avec l’invitant (5.14)', { etat: 'deja_servi', invitant: 'Thomas' }, 'lien_servi',
      ['Ce lien a déjà servi', 'Chaque invitation ne sert qu’une fois. Demande à Thomas de t’en envoyer une nouvelle.',
        'Tu as déjà un compte ? Connecte-toi pour retrouver ton cercle.'], true],
    ['déjà servi, un lien de créateur', { etat: 'deja_servi', invitant: null }, 'lien_mort',
      ['Ce lien ne sert qu’une fois, pendant 7 jours. Demandes-en un nouveau à la personne qui te l’a envoyé.'], true],
    ['illisible', { etat: 'inconnu' }, 'lien_illisible', ['Ce lien ne marche pas', 'Il est peut-être incomplet, ou trop ancien.'], true],
    ['complet', { etat: 'complet', invitant: 'Thomas' }, 'lien_complet',
      ['Ce cercle est complet', 'Un cercle compte dix membres au plus : tu ne peux pas y entrer.', 'Tu peux le dire à Thomas.'], false],
    ['déjà membre', { etat: 'deja_membre', cercle: { id: 'c-famille', nom: 'Famille' } }, 'lien_deja_membre',
      ['Tu es déjà dans Famille', 'Ce lien mène à un cercle où tu joues déjà. L’ouvrir ne change rien.'], false],
    ['trois cercles', { etat: 'trois_cercles' }, 'lien_trois_cercles',
      ['Tu as déjà trois cercles', 'C’est le maximum : tu ne peux pas entrer dans celui-ci. Ce lien n’a pas servi.', 'Tu peux le dire à qui t’a envoyé ce lien.'], false],
  ];
  for (const [nom, lien, ecran, mots, connexion] of cas) {
    test(nom, async () => {
      const srv = serveur({ lien });
      const o = await ouvrirPage({ taille: 'iphoneSE', pont: lienRecu(), api: srv.repondre });
      try {
        await verifie(o.page, ecran);
        const tout = await texte(o.page);
        for (const mot of mots) assert.ok(tout.includes(m(mot)), `${mot} dans « ${tout} »`);
        assert.ok(!tout.includes(m('quitte d’abord')), 'pas de « Quitter » avant l’étape 3');
        // « Ce lien a déjà servi » seulement quand c'est vrai (5.14) ; un lien échu, ou de créateur, dit N13.
        if (ecran === 'lien_mort') assert.ok(!tout.includes(m('déjà servi')), tout);
        if (connexion) assert.equal(await o.page.getByRole('button', { name: 'Me connecter' }).isVisible(), true);
        else {
          await o.page.getByRole('button', { name: 'Continuer' }).click();
          await attendreEcran(o.page, 'accueil');
        }
        assert.deepEqual(o.erreurs, []);
      } finally {
        await o.fermer();
      }
    });
  }

  test('un défi déjà en cours : il reprend, avec le bandeau, une fois', async () => {
    const srv = serveur({ lien: { etat: 'entree_en_cours' } });
    // Un joueur provisoire, à son deuxième texte.
    const o = await ouvrirPage({ pont: { ...lienRecu(), jeton: PROVISOIRE }, api: (d) => {
      if (d.route === 'GET /api/etat') {
        return enveloppe({ session: 'provisoire', accordAJour: true, revelationAOuvrir: false, annonces: [], defi: null,
          voies: { apple: true, google: false, email: false }, message: { disponible: true },
          parcours: { etape: 'entree', mode: 'invite', invitant: THOMAS, faits: 1 } } satisfies Etat);
      }
      if (d.route === 'GET /api/entree') return enveloppe({ etat: 'texte', mode: 'invite', invitant: THOMAS, rang: 2, texte: texteDe(2), reprise: null });
      return srv.repondre(d);
    } });
    try {
      await verifie(o.page, 'entree_texte');
      const tout = await texte(o.page);
      assert.ok(tout.includes(m('Un défi à la fois : tu reprends celui qui est en cours.')) && tout.includes(m('Texte 2 sur 3')), tout);
      await versLAvis(o.page);
      assert.ok(!(await texte(o.page)).includes(m('Un défi à la fois')), 'une fois');
      await o.page.getByRole('button', { name: 'Neutre', exact: true }).click();
      assert.equal(await o.page.locator('.opt[aria-pressed="true"]').innerText(), 'Neutre', 'pas de carte : l’accord est déjà donné');
    } finally {
      await o.fermer();
    }
  });

  // UX, deja-membre-premier-dessin-ux.md, question 1 : l'écran mesuré à 360 × 640, le nom du cercle le plus long.
  test('déjà membre, à 360 × 640, un nom de cercle de 60 caractères : tout tient, sans défiler (D-112)', async () => {
    const nom = 'Les cousins de la grande maison du bord de mer, à Concarneau';
    assert.equal(nom.length, 60);
    const srv = serveur({ lien: { etat: 'deja_membre', cercle: { id: 'c-long', nom } } });
    const o = await ouvrirPage({ ecran: { width: 360, height: 640 }, pont: lienRecu(), api: srv.repondre });
    try {
      await verifie(o.page, 'lien_deja_membre');
      const tout = await texte(o.page);
      assert.ok(tout.includes(m(`Tu es déjà dans ${nom}`)) && tout.includes(m('L’ouvrir ne change rien.')), tout);
      const { contenu, visible, bouton, hauteur } = await o.page.evaluate(`document.fonts.ready.then(() => {
        const c = document.querySelector('section.ecran > .corps');
        const visible = c.clientHeight;
        c.style.flex = 'none';
        const contenu = c.getBoundingClientRect().height;
        c.style.flex = '';
        const b = document.querySelector('[data-geste-principal]').getBoundingClientRect();
        return { contenu, visible, bouton: b.bottom, hauteur: window.innerHeight };
      })`) as { contenu: number; visible: number; bouton: number; hauteur: number };
      console.log(`MESURE déjà membre 360 × 640 : contenu ${Math.round(contenu)} px, visible ${visible} px, budget ${visible - 24} px, bouton en bas à ${Math.round(bouton)} / ${hauteur}`);
      assert.ok(contenu <= visible - 24 + 1, `${Math.round(contenu)} px de contenu pour ${visible} px visibles`);
      assert.ok(bouton <= hauteur, 'le bouton se voit en entier');
    } finally {
      await o.fermer();
    }
  });
});

describe('une nouvelle carte publiée pendant le défi d’un compte : la réponse refusée, « accord requis » (revue de la phase 5, constat 3)', () => {
  test('la carte s’affiche, et sa marque part, quoique l’état lu avant dise l’accord à jour ; « Retour » depuis le refus la renvoie', async () => {
    const reprise: ReponseAffichee = { position: 4, raison: 'aucune' };
    const srv = serveur({ lien: { ...OUVERT, dejaInscrit: true, reprise }, inscrit: true, nouvelleCarte: true });
    const o = await ouvrirPage({ pont: { ...lienRecu(), jeton: COMPTE }, api: srv.repondre });
    try {
      await verifie(o.page, 'entree_reprise');
      await o.page.getByRole('button', { name: 'Suivant' }).click();
      await verifie(o.page, 'entree_pari');
      await o.page.getByRole('button', { name: 'Neutre', exact: true }).click();
      await o.page.getByRole('button', { name: 'Voir sa réponse' }).click();
      await verifie(o.page, 'entree_carte');
      const marques = async (n: number) => {
        const fin = Date.now() + 3000;
        while (srv.corpsDe('POST /api/vu').length < n && Date.now() < fin) await new Promise((r) => setTimeout(r, 20));
        await new Promise((r) => setTimeout(r, 200));
        return srv.corpsDe('POST /api/vu').map((x) => [x.jeton, x.corps]);
      };
      assert.deepEqual(await marques(1), [[COMPTE, { objet: 'carte', cercle: null }]], 'la marque, la carte montrée');
      await o.page.getByRole('button', { name: 'Non merci' }).click();
      await verifie(o.page, 'entree_refus');
      assert.equal(srv.corpsDe('POST /api/vu').length, 1, 'le refus n’envoie rien');
      await o.page.getByRole('button', { name: 'Retour' }).click();
      await verifie(o.page, 'entree_carte');
      assert.deepEqual(await marques(2), Array(2).fill([COMPTE, { objet: 'carte', cercle: null }]), 'la carte de nouveau : la marque repart');
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });
});

describe('une nouvelle carte, refusée par un joueur qui a déjà une session (revue de Cohérence, écart 7)', () => {
  test('inscrit : « Non merci », puis « Tout effacer » mène à N14, sans accepter ; « Annuler » ramène au refus ; « Fermer », à l’accueil', async () => {
    const srv = serveur({ lien: OUVERT, session: 'compte', accordAJour: false });
    const o = await ouvrirPage({ remplacer: [N6_ENTIER], taille: 'iphoneSE', pont: { jeton: COMPTE, autorisation: { issue: 'code', codeAutorisation: 'code-k9' } }, api: srv.repondre });
    try {
      await verifie(o.page, 'entree_carte');
      // N6 entier aussi avec une session.
      await verifierN6(o.page);
      assert.deepEqual(srv.recus.filter((x) => x.route === 'GET /api/droits').map((x) => x.jeton), [COMPTE]);
      await o.page.getByRole('button', { name: 'Non merci' }).click();
      await verifie(o.page, 'entree_refus');
      assert.ok((await texte(o.page)).includes(m('D’accord. Sans ton accord, tu ne peux pas répondre aux textes.')));
      assert.equal(await o.page.getByRole('button', { name: 'Effacer mes réponses' }).count(), 0);
      await o.page.getByRole('button', { name: 'Tout effacer' }).click();
      await verifie(o.page, 'effacer');
      let tout = await texte(o.page);
      for (const mot of ['Tout effacer ?', 'Ton compte, tes réponses et tes devinettes sont effacés du jeu', 'Apple va te demander de confirmer']) {
        assert.ok(tout.includes(m(mot)), `${mot} dans « ${tout} »`);
      }
      await o.page.getByRole('button', { name: 'Annuler' }).click();
      await verifie(o.page, 'entree_refus');
      await o.page.getByRole('button', { name: 'Tout effacer' }).click();
      await verifie(o.page, 'effacer');
      await o.page.getByRole('button', { name: 'Tout effacer' }).click();
      await verifie(o.page, 'efface');
      tout = await texte(o.page);
      for (const mot of ['C’est effacé.', 'Elenchos est aussi retiré de ton compte Apple.']) assert.ok(tout.includes(m(mot)), mot);
      assert.deepEqual(srv.corpsDe('POST /api/tout-effacer').map((x) => [x.jeton, x.corps]),
        [[COMPTE, { confirmation: 'tout-effacer', apple: { codeAutorisation: 'code-k9' } }]]);
      assert.equal(await o.page.evaluate('globalThis.__fauxPont.trousseau()'), null, 'le jeton est parti du trousseau');
      assert.equal(srv.corpsDe('POST /api/accord').length, 0, 'la carte n’a jamais été acceptée');
      await o.page.getByRole('button', { name: 'Fermer' }).click();
      await verifie(o.page, 'accueil');
      assert.deepEqual(o.refusees, []);
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });

  // La phrase vraie à ce moment du défi : « Ce lien ne servira plus. » une fois le lien lié, à la première réponse ;
  // avant, le lien s'ouvre de nouveau après l'effacement, et l'invité lit la phrase du créateur (UX,
  // sortie-ux-mots-delta.md, point 1 ; CONTRAT.md, 2.3).
  const casDEffacement: [ModeEntree, 0 | 1, string][] = [
    ['invite', 1, 'Tes réponses et tes paris sont effacés tout de suite. Ce lien ne servira plus.'],
    ['invite', 0, 'Tes réponses sont effacées tout de suite.'],
    ['createur', 0, 'Tes réponses sont effacées tout de suite.'],
  ];
  for (const [mode, faitsAvant, phrase] of casDEffacement) {
    test(`provisoire (${mode}, ${faitsAvant === 0 ? 'avant' : 'après'} sa première réponse) : « Non merci », puis « Effacer mes réponses », avec la phrase vraie à ce moment`, async () => {
      const srv = serveur({ lien: OUVERT, mode, session: 'provisoire', accordAJour: false, faits: faitsAvant });
      const o = await ouvrirPage({ pont: { jeton: PROVISOIRE }, api: srv.repondre });
      try {
        await verifie(o.page, 'entree_carte');
        await o.page.getByRole('button', { name: 'Non merci' }).click();
        await verifie(o.page, 'entree_refus');
        assert.equal(await o.page.getByRole('button', { name: 'Tout effacer' }).count(), 0);
        await o.page.getByRole('button', { name: 'Effacer mes réponses' }).click();
        await verifie(o.page, 'entree_effacer');
        let tout = await texte(o.page);
        assert.ok(tout.includes(m('Effacer tes réponses ?')) && tout.includes(m(phrase)), tout);
        assert.ok(!tout.includes(m('aux trois textes')), tout);
        if (faitsAvant === 0) assert.ok(!tout.includes(m('Ce lien ne servira plus')), 'le lien, pas encore lié, s’ouvrira de nouveau');
        await o.page.getByRole('button', { name: 'Annuler' }).click();
        await verifie(o.page, 'entree_refus');
        await o.page.getByRole('button', { name: 'Effacer mes réponses' }).click();
        await o.page.getByRole('button', { name: 'Effacer', exact: true }).click();
        await verifie(o.page, 'entree_efface');
        tout = await texte(o.page);
        assert.ok(tout.includes(m('C’est effacé.')) && tout.includes(m('Tu peux aussi supprimer l’application de ton iPhone.')), tout);
        assert.deepEqual(srv.corpsDe('POST /api/tout-effacer').map((x) => [x.jeton, x.corps]), [[PROVISOIRE, { confirmation: 'tout-effacer', apple: null }]]);
        assert.equal(await o.page.evaluate('globalThis.__fauxPont.trousseau()'), null);
        assert.equal(srv.corpsDe('POST /api/accord').length, 0);
        await o.page.getByRole('button', { name: 'Fermer' }).click();
        await verifie(o.page, 'accueil');
        assert.deepEqual(o.erreurs, []);
      } finally {
        await o.fermer();
      }
    });
  }
});

describe('la panne dans la bande, sur le premier écran du défi et sur « Ton avis ? » (revue de code du cinquième tour du lot A, remarque 9)', () => {
  // Elle y paraît quand le texte à l'écran a été répondu ailleurs (l'état dit un texte de plus) et que le suivant ne vient
  // pas : le texte reste, et la panne prend sa bande, comme sur les autres écrans du défi (lotA-bande-details-da.md,
  // « défi compris »). Une panne du premier chargement, elle, s'en va quand le texte vient.
  const MUET = 'Elenchos ne répond pas. Réessaie dans un moment.';
  const lire = (page: import('playwright-core').Page) => page.evaluate(`(() => {
    const s = document.querySelector('section.ecran'); const b = s.querySelectorAll('.avis-ligne.reseau-sur-place');
    return { ecran: s.getAttribute('data-ecran'), bande: [...b].map((x) => x.textContent), statut: [...b].map((x) => x.getAttribute('role')) };
  })()`) as Promise<{ ecran: string; bande: string[]; statut: (string | null)[] }>;
  const ouvrir = async (o: { faits: () => number; muet: () => boolean }) => ouvrirPage({ taille: 'iphoneSE', pont: { jeton: PROVISOIRE }, api: (d: Demande) => {
    if (d.route === 'GET /api/etat') {
      return enveloppe({ session: 'provisoire', accordAJour: true, revelationAOuvrir: false, annonces: [], defi: null,
        voies: { apple: true, google: false, email: false }, message: { disponible: true },
        parcours: { etape: 'entree', mode: 'invite', invitant: THOMAS, faits: o.faits() as 1 } } satisfies Etat);
    }
    if (d.route === 'GET /api/entree') return o.muet() ? null : enveloppe({ etat: 'texte', mode: 'invite', invitant: THOMAS, rang: o.faits() + 1, texte: texteDe(o.faits() + 1), reprise: null });
    return erreur('introuvable', 404);
  } });
  for (const ou of ['entree_texte', 'entree_avis'] as const) {
    test(`${ou === 'entree_texte' ? 'le premier écran' : '« Ton avis ? »'} : le texte répondu ailleurs, le suivant qui ne vient pas ; la panne dans la bande, le texte reste`, async () => {
      let faits = 1;
      let muet = false;
      const o = await ouvrir({ faits: () => faits, muet: () => muet });
      try {
        await verifie(o.page, 'entree_texte');
        if (ou === 'entree_avis') await versLAvis(o.page);
        assert.deepEqual(await lire(o.page), { ecran: ou, bande: [], statut: [] });
        faits = 2;
        muet = true;
        await o.page.evaluate("window.dispatchEvent(new Event('online'))");
        await o.page.locator('.avis-ligne.reseau-sur-place', { hasText: MUET }).waitFor({ timeout: 3000 });
        assert.deepEqual(await lire(o.page), { ecran: ou, bande: [MUET], statut: ['status'] });
        if (ou === 'entree_texte') assert.equal(await o.page.locator('section.ecran h1').innerText(), 'Bancs de l’essai numéro 2');
        assert.deepEqual(await verifierEcran(o.page), []);
      } finally {
        await o.fermer();
      }
    });
  }
  test('une panne au premier chargement du défi, puis le texte venu au retour du réseau : la bande s’en va', async () => {
    let muet = true;
    const o = await ouvrir({ faits: () => 1, muet: () => muet });
    try {
      await o.page.locator('section.ecran[data-ecran="entree_texte"] .avis-ligne', { hasText: MUET }).waitFor({ timeout: 5000 });
      muet = false;
      await o.page.evaluate("window.dispatchEvent(new Event('online'))");
      await verifie(o.page, 'entree_texte');
      await o.page.waitForTimeout(300);
      assert.equal(await o.page.locator('section.ecran h1').innerText(), 'Bancs de l’essai numéro 2');
      assert.deepEqual(await lire(o.page), { ecran: 'entree_texte', bande: [], statut: [] });
      assert.equal(await o.page.locator('section.ecran', { hasText: MUET }).count(), 0);
    } finally {
      await o.fermer();
    }
  });
});
