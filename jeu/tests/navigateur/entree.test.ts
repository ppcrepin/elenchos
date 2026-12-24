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
//   seul, le choix figé (lecture de Game design, etape2-lectures-gd.md, 2-2 lectures 9 et 15).
// Chaque écran passe les vérifications communes (rien ne déborde, le geste principal se voit, 44 px, un nom pour chaque
// bouton, aucun « % ») ; rien ne part ailleurs que vers le serveur ; les mots sont ceux de textes/.

import assert from 'node:assert/strict';
import { after, describe, test } from 'node:test';
import type {
  BilanEntree, CarteAccord, Droits, EcranRejoindre, Etat, LienOuvert, ModeEntree, Reglages, ReponseAffichee, RevelationEntree, TexteARepondre,
  Visage,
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
  vote: { titre: 'Texte adopté.', ligne: 'Le 9\u00a0octobre 2026. Le Sénat devait encore voter.' },
  auteurTexte: 'Proposé par Alice Exemple, députée, Groupe inventé des Aulnes.',
  taRaison: 'Ta raison, «\u00a0Argument numéro 2\u00a0», était l’argument de Bruno Fictif, député, Groupe inventé des Bouleaux.',
});
const CURSEURS = (['S', 'EM', 'SR'] as const).map((tension) => ({ tension, net: false, centre: 500, largeur: 900 }));
const DROITS: Droits = { responsable: 'Camille Exemple-K9', prenom: 'Camille-K9', contact: 'contact-k9@exemple.invalid' };
const COMPTE = 'C'.repeat(43);
const REGLAGES: Reglages = {
  pseudo: 'Marie', voie: 'apple', cercles: [{ id: 'c-famille', nom: 'Famille' }], message: { actif: true }, mesures: { compter: true }, finDuTest: null,
};

/** Un serveur joué par le test : le défi d'un invité, d'un créateur ou d'un joueur inscrit, et ce qu'il a reçu. `session`
 *  et `accordAJour` : un joueur qui a déjà une session, devant une nouvelle carte ; `faits` : les textes auxquels il a
 *  déjà répondu. */
function serveur(o: {
  lien: LienOuvert; mode?: ModeEntree; inscrit?: boolean; reprises?: (ReponseAffichee | null)[]; coupe?: boolean | number;
  session?: Etat['session']; accordAJour?: boolean; faits?: 0 | 1 | 2;
}) {
  const mode = o.mode ?? 'invite';
  const recus: { route: string; corps: unknown; jeton: string | null }[] = [];
  let session: Etat['session'] = o.session ?? (o.inscrit ? 'compte' : 'aucune');
  let accordAJour = o.accordAJour ?? true;
  let faits: number = o.faits ?? 0;
  // `coupe` : le premier envoi de la réponse reste sans réponse ; un nombre, les premiers envois.
  let coupe = o.coupe === true ? 1 : typeof o.coupe === 'number' ? o.coupe : 0;
  const etat = (): Etat => ({
    session, accordAJour, revelationAOuvrir: false, annonces: [], defi: null,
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
      case 'POST /api/lien': return enveloppe(o.lien);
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
      case 'GET /api/entree':
        return enveloppe(faits < 3 ? { etat: 'texte', mode, invitant: mode === 'invite' ? THOMAS : null, rang: faits + 1, texte: texteDe(faits + 1),
          reprise: o.reprises?.[faits] ?? null } : { etat: 'finie' });
      case 'POST /api/entree/repondre': {
        if (coupe > 0) { coupe -= 1; return null; }
        faits += 1;
        const c = d.corps as { pari: number | null };
        return enveloppe(revelationDe(faits as 1, c.pari));
      }
      case 'GET /api/entree/bilan': return enveloppe(bilan());
      // Rejoindre, comme le vrai serveur (routes/compte.ts) : sans session, « non connecté » ; hors d'un compte, ou le
      // défi pas fini, « mauvaise étape » ; sinon l'écran. Sans cette route, l'écran Rejoindre ne durait qu'un aller-retour
      // (« introuvable » : le jeu oublie le défi et relit l'état), et le test qui l'attend échouait une fois sur huit
      // environ (revue de code du septième tour du lot A, remarque 4).
      case 'GET /api/rejoindre': {
        if (session === 'aucune') return erreur('non_connecte', 401);
        if (session !== 'compte' || faits < 3) return erreur('etape_incorrecte', 409);
        const ecran: EcranRejoindre = { invitant: THOMAS, pseudo: REGLAGES.pseudo, pseudoPris: false, obstacle: null };
        return enveloppe(ecran);
      }
      default: return erreur('introuvable', 404);
    }
  };
  return { repondre, recus, corpsDe: (route: string) => recus.filter((x) => x.route === route) };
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

/** « Qui, durée, droits » sur la carte : N6 entier, ses blancs remplis, ses parties sous le titre de la feuille ; plus le
 *  mot de transition d'avant (`droitsAVenir`). */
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
          for (const mot of ['Défi de Thomas · Texte 1 sur 3', 'Réponds, puis devine ce qu’a dit Thomas.', 'Un vrai texte de l’Assemblée nationale',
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
            for (const mot of [n === 2 ? 'Ça alors !' : 'Tu connais ton monde.', 'Ton pari : Défavorable.', 'Thomas : Défavorable', 'L’Assemblée',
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
    const o = await ouvrirPage({ taille: 'iphoneSE', pont: lienRecu(), api: srv.repondre });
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
    const o = await ouvrirPage({ taille: 'iphoneSE', pont: lienRecu(), api: (d) => {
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
    const o = await ouvrirPage({ taille: 'iphoneSE', pont: lienRecu(), api: async (d) => {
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
    const o = await ouvrirPage({ taille: 'iphoneSE', api: srv.repondre });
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
    const reprise: ReponseAffichee = { position: 4, raison: { rang: 3, texte: 'Argument numéro 3 du texte 1.' } };
    const srv = serveur({
      lien: { ...OUVERT, dejaInscrit: true, reprise }, inscrit: true,
      reprises: [reprise, { position: 1, raison: 'aucune' }, { position: 3, raison: { rang: 1, texte: 'Argument numéro 1 du texte 3.' } }],
    });
    const o = await ouvrirPage({ pont: { ...lienRecu(), jeton: 'C'.repeat(43) }, api: srv.repondre });
    try {
      for (let n = 1; n <= 3; n++) {
        await verifie(o.page, 'entree_reprise');
        const tout = await texte(o.page);
        for (const mot of [`Défi de Thomas · Texte ${n} sur 3`, 'Tu as déjà répondu à ce texte : devine ce qu’a dit Thomas.', 'Ta réponse, déjà donnée',
          'Elle vaut aussi pour ce défi.', 'Résumé et raisons rédigés avec une IA']) assert.ok(tout.includes(m(mot)), `${mot} dans « ${tout} »`);
        if (n === 1) assert.ok(tout.includes(m('Favorable · « Argument numéro 3 du texte 1. »')), tout);
        if (n === 2) assert.ok(tout.includes(m('Très défavorable · aucune des quatre raisons')), tout);
        await o.page.getByRole('button', { name: 'Suivant' }).click();
        await verifie(o.page, 'entree_pari');
        await o.page.getByRole('button', { name: 'Neutre', exact: true }).click();
        await o.page.getByRole('button', { name: 'Voir sa réponse' }).click();
        await attendreEcran(o.page, 'entree_revele');
        await o.page.getByRole('button', { name: n < 3 ? 'Texte suivant' : 'Continuer' }).click();
      }
      assert.equal(srv.corpsDe('GET /api/accord').length, 0, 'pas de carte');
      assert.deepEqual(srv.corpsDe('POST /api/entree/repondre').map((x) => x.corps), [
        { texte: 'T01', reponse: null, pari: 3, jeton: JETON }, { texte: 'T02', reponse: null, pari: 3, jeton: null },
        { texte: 'T03', reponse: null, pari: 3, jeton: null }]);
      await verifie(o.page, 'entree_bilan');
      const tout = await texte(o.page);
      assert.ok(tout.includes(m('2 sur 3')) && !tout.includes(m('Ton portrait commence')) && !tout.includes(m('Créer mon compte')), tout);
      // Le bouton attend la fin d'un échange (`aria-disabled`) : on le touche une fois actif (revue de code de « Moi,
      // réduit », constat 10 : un toucher pendant l'attente était perdu, une fois sur sept environ).
      await o.page.getByRole('button', { name: 'Continuer' }).and(o.page.locator(':not([aria-disabled="true"])')).click();
      // Rejoindre, chargé (et non son attente, qui porte déjà son nom), lu une fois au serveur.
      await attendreEcranCharge(o.page, 'rejoindre');
      assert.equal(srv.corpsDe('GET /api/rejoindre').length, 1);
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
      await o.page.locator('.feuille h3').first().waitFor();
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
      ['Tu es déjà dans Famille', 'Ce lien mène à un cercle où tu joues déjà. Il n’a pas servi.'], false],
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
});

describe('une nouvelle carte, refusée par un joueur qui a déjà une session (revue de Cohérence, écart 7)', () => {
  test('inscrit : « Non merci », puis « Tout effacer » mène à N14, sans accepter ; « Annuler » ramène au refus ; « Fermer », à l’accueil', async () => {
    const srv = serveur({ lien: OUVERT, session: 'compte', accordAJour: false });
    const o = await ouvrirPage({ taille: 'iphoneSE', pont: { jeton: COMPTE, autorisation: { issue: 'code', codeAutorisation: 'code-k9' } }, api: srv.repondre });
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
