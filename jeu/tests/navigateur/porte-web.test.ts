// La porte web (D-094 ; docs/etape-6/android-construction.md, C1 à C11), dans Chromium, réglage `porte: 'web'` du
// harnais : un proche qui joue dans Chrome, sans application, à l'adresse du jeu suivie de /jouer/. Avec un répondeur à
// la place de l'API ; la page, ses fichiers et la page d'invitation sont servis par les modules du vrai serveur
// (harnais.ts, « La porte web »). Le même chemin contre le vrai serveur, API comprise : porte-web-serveur.test.ts. Ce
// qui est prouvé ici, surtout pour les états que le vrai serveur ne donne pas sur commande :
// - une partie complète, du lien à la révélation, aux deux tailles d'Android (Pixel 7, 360 px) : la page d'invitation
//   qui mène au jeu (C10), le jeton retiré de l'adresse ; la carte, les trois textes, le bilan ; le compte par Google, la
//   page entière partie chez Google et revenue (C6), le vérificateur gardé le temps du passage puis effacé ; le texte du
//   jour ; l'accord de Chrome et l'abonnement (C7) ; le message livré au service worker, affiché, signalé à
//   `POST /api/recu` (C8) ; le toucher qui ramène l'onglet et ouvre la révélation ; l'icône proposée à sa fin, une fois ;
//   chaque échange avec `Elenchos-Porte: web` et `Elenchos-Fabrication` (C3) ; à la fin, seul le jeton (et la marque de
//   l'icône) dans le stockage du navigateur ;
// - un ordinateur : N2, « se joue sur un téléphone » ; un iPhone : la page qui mène à l'application (C2) ;
// - « Créer mon cercle » n'est pas offert (C11), ni sur l'accueil, ni après un compte inconnu ; Apple non plus (C5) ;
// - les retours de Google sans code, ou sans garde ; la mise à jour qui dit « recharge la page » (C3) ;
// - la fenêtre d'accord de Chrome muette (« Rien ne s'est affiché ? »), refusée (le chemin de Chrome) ;
// - le chemin pour changer d'avis selon la fenêtre (UX, message-18h-depuis-l-icone-ux.md, points 1, 2 et 4 ; relu par
//   le Vérificateur) : dans un onglet, les phrases de l'onglet, mot pour mot, même une fois l'icône posée ; dans la
//   fenêtre de l'icône (`display-mode: standalone`, simulé par le harnais), celles de l'icône, aux trois endroits (le
//   bloc, les Réglages, la ligne des 5 secondes, qui part à la réponse), ⓘ nommé « Infos sur l’appli », et chaque écran
//   tenu d'un bloc en 360 × 640 ; l'explication sans « Chaque soir à 18h » ; une réponse « à demander » (le bandeau de Chrome ignoré) rend
//   le bouton, et rien ne s'ouvre sans un nouveau toucher ;
// - le garde-fou du message de 18h (un abonnement hors de chez Google ; UX, porte-web-garde-fou-ux.md, partie 1) : la
//   phrase dans le bloc, tout de suite, sans bouton, et dans les Réglages ; l'abonnement retiré, rien d'envoyé ; une
//   marque refusée par le stockage ; aucun abonnement aux ouvertures suivantes ; un essai à la version suivante ; le jeu
//   entier (Deviner, Répondre, la révélation, les Réglages, « Me déconnecter », qui retire la marque) ;
// - la déconnexion : le jeton et l'abonnement du navigateur partent (C7) ; une session disparue sans geste emporte
//   aussi l'abonnement du navigateur, et le même chemin ne fait rien de natif dans l'application iPhone (revue de code
//   de l'intégration du 24 décembre 2026, constat 3) ; l'écran d'abord, le retrait ensuite ; deux pages du même
//   navigateur (l'icône et un onglet) : celle qui est restée sur la session perdue ne touche ni au jeton rangé par
//   l'autre, ni à son abonnement, même après un 401 sur un de ses gestes (revue de ces corrections, constats A et B,
//   et le jeton rangé) ;
// - « Me déconnecter » vaut pour tout le navigateur (D-109) : depuis n'importe quelle page, même une page qui a perdu
//   son jeton, le jeton rangé part, quel qu'il soit, puis l'abonnement du navigateur et la marque ; le faux serveur
//   ferme la session du jeton envoyé et répond `ok` même sans session, comme le vrai. Les autres pages suivent à leur
//   retour au premier plan : l'accueil, leur session fermée au serveur, jamais le jeu, même sans réseau ; une erreur de
//   lecture du stockage, ou le jeton d'une autre session rangé, ne déconnecte pas. Après une reconnexion, l'abonnement
//   repart au serveur sans geste du joueur. Sur l'iPhone, le même geste efface le trousseau, sans rien lire (règle 0) ;
// - les mots de la porte web, et jamais ceux de l'iPhone (« iPhone », « App Store », « Apple ») sur ces écrans ;
// - le harnais refuse `remplacer`, `ecran` et `echelle` avec `porte: 'web'`, au lieu de les ignorer (revue de code de
//   l'intégration du 24 décembre 2026, constat 4).
// Chaque écran passe les vérifications communes (rien ne déborde, le geste principal se voit, 44 px, un nom pour chaque
// bouton, aucun « % ») ; rien ne part ailleurs que vers l'adresse du jeu (la page de Google est jouée).
// Le réglage éteint (VOIE_WEB absent : /invitation montre N2 sur Android) est prouvé par pages-web.test.ts, contre le
// vrai serveur, inchangé ; et l'application iPhone par tous les autres tests, inchangés.
// `ELENCHOS_CAPTURES=<dossier>` : les captures de la porte web, à 360 px, y sont écrites.

import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { join } from 'node:path';
import { after, describe, test } from 'node:test';
import type { Page, Route } from 'playwright-core';
import {
  MESSAGES_18H, type Aujourdhui, type BilanEntree, type CarteAccord, type EcranCompte, type EtapeEnAttendant, type EtapeRepondre, type Etat,
  type LienOuvert, type Reglages, type Revelation, type RevelationEntree, type TexteARepondre, type Visage,
} from '../../src/contrat.ts';
import { messageWeb } from '../../src/serveur/message-web.ts';
import {
  attendreEcran, attendreEcranCharge, enveloppe, erreur, fermerLesNavigateurs, livrerMessage, notificationsAffichees, ouvrirPage,
  proposerInstallation, repondreALAccord, toucherLaNotification, verifierEcran, type Demande, type ReglagesWeb, type Taille,
} from './harnais.ts';

after(fermerLesNavigateurs);

const JETON = 'L'.repeat(43);
const PROVISOIRE = 'P'.repeat(43);
const COMPTE = 'C'.repeat(43);
const CODE = 'g'.repeat(43);
/** La clé publique d'envoi du serveur (C5) : 65 octets, en base64url (une clé inventée pour l'essai). */
const CLE_WEB = Buffer.from(Uint8Array.from({ length: 65 }, (_x, i) => (i === 0 ? 4 : i))).toString('base64url');
const ENVOI = '0f0e0d0c-0b0a-4908-8706-050403020100';
const THOMAS: Visage = { id: 'm-thomas', pseudo: 'Thomas', rond: 'T' };
const HUGO: Visage = { id: 'm-hugo', pseudo: 'Hugo', rond: 'H' };
const FAMILLE = { id: 'c-famille', nom: 'Famille' };
const VOIES_WEB = { apple: false, google: true, email: false };
const VOIES_IPHONE = { apple: true, google: true, email: false };

const texteDe = (n: number): TexteARepondre => ({
  id: `T0${n}`, titre: `Bancs de l’essai numéro ${n}`,
  lignes: ['Une mesure inventée pour l’essai.', 'Elle ne décrit aucun vrai texte.', 'Ses effets seraient évalués au bout de trois ans.'],
  raisons: [1, 2, 3, 4].map((rang) => ({ rang: rang as 1, texte: `Argument numéro ${rang} du texte ${n}.` })),
});
const CARTE: CarteAccord = {
  version: '1', empreinte: 'e'.repeat(64), titre: 'Avant ta première réponse',
  paragraphes: ['Tes réponses révèlent tes opinions politiques.', 'Seul ton cercle les voit.', 'Elenchos est publié à titre personnel par Hélène Dupré-Lœuvre.'],
};
const OUVERT: LienOuvert = { etat: 'ouvert', mode: 'invite', invitant: THOMAS, dejaInscrit: false, premierTexte: texteDe(1), reprise: null };
const revelationDe = (rang: 1 | 2 | 3): RevelationEntree => ({
  rang, pari: { position: 2, verdict: rang === 2 ? 'faux' : 'juste' }, reponseInvitant: { position: 2, raison: { rang: 1, texte: `Argument numéro 1 du texte ${rang}.` } },
  vote: { titre: 'Texte adopté.', ligne: 'Le 9\u00a0octobre 2026, à l’Assemblée nationale. Le Sénat devait encore voter.' },
  auteurTexte: 'Proposé par Alice Exemple, députée, Groupe inventé des Aulnes.',
  taRaison: 'Ta raison, «\u00a0Argument numéro 2\u00a0», était l’argument de Bruno Fictif, député, Groupe inventé des Bouleaux.',
});
const CURSEURS = (['S', 'EM', 'SR'] as const).map((tension) => ({ tension, net: false, centre: 500, largeur: 900 }));
const BILAN: BilanEntree = { mode: 'invite', curseurs: CURSEURS, barre: { crans: 3, total: 60 }, autre: THOMAS, forme: 'score', trouves: 2, surprises: 1 };
const TEXTE_DU_JOUR: EtapeRepondre['texte'] = {
  id: 'T05', titre: 'Caméras intelligentes dans les gares',
  lignes: ['Les caméras des gares pourraient repérer seules un bagage abandonné.', 'Un agent vérifierait chaque alerte.', 'L’essai durerait deux ans.'],
  raisons: [1, 2, 3, 4].map((rang) => ({ rang: rang as 1, texte: `La raison numéro ${rang} du jour.` })),
};
/** Le lendemain : une manche de Deviner, sur le texte de la veille (une carte), avant le texte du jour. */
const MANCHE: Aujourdhui = {
  jour: 'vendredi', repere: { deviner: 'en_cours', repondre: 'a_venir', cercles: [] }, bandeau: null, arrivee: null, revoirRevelation: null,
  etape: {
    type: 'deviner', ouverte: true, cercle: FAMILLE, rang: 1, total: 1,
    texteHier: { id: 'T05', titre: 'Caméras intelligentes dans les gares', lignes: ['Les caméras des gares pourraient repérer seules un bagage abandonné.', 'Un agent vérifierait chaque alerte.', 'L’essai durerait deux ans.'] },
    cartes: [{ id: 'k1', position: 4, raison: { rang: 2, texte: 'La raison numéro 2 du jour.' }, pose: null, pourquoi: null, passee: false }],
    proposes: [THOMAS, HUGO], raisonsHier: null,
  },
};
const aRepondre = (): Aujourdhui => ({
  jour: 'jeudi', repere: { deviner: 'fait', repondre: 'en_cours', cercles: [] }, bandeau: null, arrivee: null, revoirRevelation: null,
  etape: { type: 'repondre', rienADeviner: null, texte: TEXTE_DU_JOUR },
});
const enAttendant = (o: Partial<EtapeEnAttendant> = {}): Aujourdhui => ({
  jour: 'jeudi', repere: { deviner: 'fait', repondre: 'fait', cercles: [] }, bandeau: null, arrivee: null, revoirRevelation: null,
  etape: { type: 'en_attendant', phraseDuJour: 'Aujourd’hui, tu as fait passer la sécurité avant la liberté.', compteARebours: 'revelation', dejaJoue: [], ...o },
});
const REVELATION: Revelation = {
  texte: { id: 'T04', titre: 'Cantine gratuite en primaire' },
  etapes: [
    { id: 'a-1', type: 'attribution', cercle: FAMILLE, rang: 1, total: 1, points: { aujourdhui: 1, semaine: 1 },
      carte: { position: 4, raison: { rang: 1, texte: 'Aucun enfant ne devrait sauter le déjeuner.' }, pari: { visage: HUGO, pourquoi: null }, auteur: HUGO, verdict: 'juste', saRaison: null } },
    { id: 'vote', type: 'vote', vote: { titre: 'Texte rejeté.', ligne: 'Le 9\u00a0octobre 2024, à l’Assemblée nationale. Le Sénat devait encore voter.' },
      avis: [{ cercle: FAMILLE, avis: { ligne: 'Ton cercle, lui, l’aurait adopté.', comptes: [0, 1, 0, 3, 1], milieu: [4] } }] },
  ],
  reprise: null, jour: '2026-12-15',
};
const REGLAGES: Reglages = {
  pseudo: 'Hélène', voie: 'google', cercles: [FAMILLE], message: { actif: true }, mesures: { compter: true }, finDuTest: null,
};

/**
 * L'API jouée par le test, porte web : un invité, du lien à la révélation. Elle rend ce que C5 à C7 disent (`voies.apple`
 * faux, `message.cleWeb`, `POST /api/abonnement/web`), tels que le contrat les type. `depart` : sans session (le lien),
 * ou un compte déjà connecté. `iphone` : ce que reçoit l'application à la place (Apple, le message sans `cleWeb`,
 * `POST /api/abonnement`), pour un test qui joue le même chemin sur la porte web, puis sur l'iPhone.
 */
function serveur(o: { depart?: 'lien' | 'compte' | 'provisoire'; fin?: () => ReturnType<typeof enveloppe>; fabricationMinimale?: number; cleWeb?: string | null; iphone?: boolean } = {}) {
  const recus: Demande[] = [];
  let session: Etat['session'] = o.depart === 'compte' ? 'compte' : o.depart === 'provisoire' ? 'provisoire' : 'aucune';
  let faits = 0;
  let aujourdhui = o.depart === 'compte' ? enAttendant() : aRepondre();
  let revelationAOuvrir = false;
  const cleWeb = o.cleWeb === undefined ? CLE_WEB : o.cleWeb;
  const env = <T>(d: T) => enveloppe(d, { fabricationMinimale: o.fabricationMinimale ?? 0 });
  const etat = () => ({
    session, accordAJour: true, revelationAOuvrir, annonces: [], defi: null, voies: o.iphone ? VOIES_IPHONE : VOIES_WEB,
    // C5 : la clé publique d'envoi ; jamais dans l'application.
    message: o.iphone ? { disponible: true } : cleWeb === null ? { disponible: false } : { disponible: true, cleWeb },
    parcours: session === 'aucune' ? { etape: 'dehors' } : session === 'compte' ? { etape: 'jeu' }
      : faits < 3 ? { etape: 'entree', mode: 'invite', invitant: THOMAS, faits } : { etape: 'entree_finie', mode: 'invite' },
  });
  const compte = (): EcranCompte => (session === 'aucune'
    ? { but: 'connexion', pour: null, invitant: null, pseudo: null, voies: VOIES_WEB, cercleComplet: false }
    : { but: 'creation', pour: 'invite', invitant: THOMAS, pseudo: 'Hélène', voies: VOIES_WEB, cercleComplet: false });
  const repondre = (d: Demande) => {
    recus.push(d);
    switch (d.route) {
      case 'GET /api/etat': return env(etat());
      case 'POST /api/compteur': return env({ note: true });
      case 'POST /api/lien': return env(OUVERT);
      case 'GET /api/accord': return env(CARTE);
      case 'POST /api/accord': session = 'provisoire'; return env({ jeton: PROVISOIRE });
      case 'GET /api/entree': return env(faits < 3 ? { etat: 'texte', mode: 'invite', invitant: THOMAS, rang: faits + 1, texte: texteDe(faits + 1), reprise: null } : { etat: 'finie' });
      case 'POST /api/entree/repondre': faits += 1; return env(revelationDe(faits as 1));
      case 'GET /api/entree/bilan': return env(BILAN);
      case 'GET /api/compte': return env(compte());
      case 'POST /api/compte/pseudo': return env({ accepte: true });
      case 'POST /api/connexion/debut':
        return env({ voie: 'google', adresse: 'https://accounts.google.com/o/oauth2/v2/auth?client_id=x&scope=openid', schemaRetour: 'elenchos' });
      case 'POST /api/connexion/echanger': {
        const r = o.fin ? o.fin() : env({ etat: 'connecte', jeton: COMPTE });
        if ((r.corps as { donnees: { etat: string } }).donnees.etat === 'connecte') session = 'compte';
        return r;
      }
      case 'GET /api/rejoindre': return erreur('etape_incorrecte', 409);
      case 'GET /api/aujourdhui': return env(aujourdhui);
      case 'POST /api/repondre/ouvrir': case 'POST /api/duree-raison': case 'POST /api/geste': return env({ note: true });
      case 'POST /api/repondre': aujourdhui = enAttendant(); return env({ aujourdhui, enRetard: null });
      case 'POST /api/deviner/poser': {
        const c = d.corps as { carte: string; visage: string | null };
        const e = aujourdhui.etape as Extract<Aujourdhui['etape'], { type: 'deviner'; ouverte: true }>;
        aujourdhui = { ...aujourdhui, etape: { ...e, cartes: e.cartes.map((k) => (k.id === c.carte ? { ...k, pose: c.visage } : k)) } };
        return env(aujourdhui);
      }
      case 'POST /api/deviner/valider': aujourdhui = aRepondre(); return env(aujourdhui);
      // C7 : la route de l'abonnement du navigateur ; celle de l'application (2.13).
      case 'POST /api/abonnement/web': case 'POST /api/abonnement': return env({ abonne: true });
      case 'POST /api/recu': return { statut: 204, corps: null };
      case 'GET /api/revelation': return env(REVELATION);
      case 'POST /api/vu': revelationAOuvrir = false; return env({ note: true });
      case 'POST /api/revelation/etape': return env({ note: true });
      case 'GET /api/reglages': return env(REGLAGES);
      case 'POST /api/deconnexion': session = 'aucune'; return env({ deconnecte: true });
      case 'POST /api/tout-effacer': session = 'aucune'; return env({ efface: true, voie: 'google', revoque: false });
      default: return erreur('introuvable', 404);
    }
  };
  return {
    repondre, recus,
    corpsDe: (route: string) => recus.filter((x) => x.route === route).map((x) => x.corps),
    ouvrirLaRevelation: () => { revelationAOuvrir = true; },
    /** Le jour suivant : Deviner, puis Répondre. */
    lendemain: () => { aujourdhui = MANCHE; },
    /** La session disparaît sans geste de la page : échue, ou effacée depuis un autre appareil. */
    expirer: () => { session = 'aucune'; },
    /** La session revient, sous le même jeton (un essai seulement : le plus court chemin vers un abonnement demandé
     *  pendant un retrait). */
    retablir: () => { session = 'compte'; },
    /** La même session change de sorte, sous le même jeton : un invité devient compte, puis redevient provisoire si
     *  l'entrée dans le cercle est refusée (src/serveur/connexion.ts, `creerCompteDeLInvite`, `defaire`). */
    basculer: (s: Etat['session']) => { session = s; },
  };
}

const m = (s: string) => s.toLowerCase().replace(/[\u00a0\u202f]/g, ' ').replace(/\s+/g, ' ');
const texte = async (page: Page) => m(await page.locator('#application').innerText());
const contient = (tout: string, mots: string[]) => { for (const x of mots) assert.ok(tout.includes(m(x)), `« ${x} » dans « ${tout} »`); };
/** Aucun mot de l'application iPhone sur un écran de la porte web. */
const sansMotsDeLIphone = (tout: string, ecran: string) => {
  for (const x of ['iphone', 'ipad', 'app store', 'apple', 'android']) assert.ok(!tout.includes(x), `« ${x} » sur ${ecran} : « ${tout} »`);
};

async function verifie(page: Page, ecran: string): Promise<void> {
  await attendreEcranCharge(page, ecran);
  assert.deepEqual(await verifierEcran(page), [], ecran);
  sansMotsDeLIphone(await texte(page), ecran);
}

async function attendre(condition: () => Promise<boolean> | boolean, delaiMs = 8000): Promise<void> {
  const fin = Date.now() + delaiMs;
  while (!(await condition())) {
    if (Date.now() > fin) throw new Error('condition jamais remplie');
    await new Promise((r) => setTimeout(r, 50));
  }
}

/** Le stockage du navigateur pour l'adresse du jeu. */
const stockage = (page: Page) => page.evaluate(`({ local: Object.keys(localStorage).sort(), jeton: localStorage.getItem('elenchos.jeton'),
  session: Object.keys(sessionStorage) })`) as Promise<{ local: string[]; jeton: string | null; session: string[] }>;

/** Une capture, si `ELENCHOS_CAPTURES` le demande. */
async function capture(page: Page, taille: Taille, nom: string): Promise<void> {
  const dossier = process.env.ELENCHOS_CAPTURES;
  if (dossier && taille === 'android360') await page.screenshot({ path: join(dossier, `porte-web-360-${nom}.png`) });
}

/** Chaque échange avec l'API porte la porte web et la fabrication de la page, depuis la même adresse (C3, C4). */
function verifierLesEntetes(recus: Demande[], fabrication = '0'): void {
  for (const d of recus) {
    if (d.route === 'POST /api/compteur' || d.route === 'POST /api/recu') continue; // la page d'invitation, le service worker
    assert.equal(d.entetes?.['elenchos-porte'], 'web', d.route);
    assert.equal(d.entetes?.['elenchos-fabrication'], fabrication, d.route);
    // La génération des écrans de la page (C3) : une page d'avant ne l'envoie pas (routes/entree.ts, routes/revelation.ts).
    assert.equal(d.entetes?.['elenchos-ecrans'], '1', d.route);
    assert.equal(d.entetes?.['sec-fetch-site'], 'same-origin', d.route);
  }
}

// ---------------------------------------------------------------------------------------------------------------

describe('une partie complète dans Chrome, du lien à la révélation', () => {
  for (const taille of ['pixel7', 'android360'] as Taille[]) {
    test(`${taille} : le lien, le défi, le compte par Google, le texte du jour, le message de 18h, la révélation, l’icône`, async () => {
      const srv = serveur();
      const o = await ouvrirPage({ porte: 'web', taille, api: srv.repondre, web: { ouvrir: `/invitation#lien=${JETON}` } });
      try {
        const page = o.page;
        // C10 : la page d'invitation mène au jeu, le jeton après « # », puis retiré de l'adresse ; la visite comptée.
        await verifie(page, 'entree_texte');
        assert.equal(page.url(), `${o.adresse}/jouer/`);
        assert.deepEqual(srv.corpsDe('POST /api/compteur'), [{ sorte: 'android' }]);
        assert.deepEqual(srv.corpsDe('POST /api/lien'), [{ jeton: JETON }]);
        assert.ok(o.demandes.every((x) => !x.includes(JETON)), 'le jeton n’est jamais dans une adresse');
        contient(await texte(page), ['Défi de Thomas · Texte 1 sur 3', 'Bancs de l’essai numéro 1', 'Donner mon avis']);
        await capture(page, taille, '1-texte');

        // L'avis (le texte, puis les positions : D-114, points 1 et 6), la carte, puis les trois textes et le bilan.
        await page.getByRole('button', { name: 'Donner mon avis' }).click();
        await verifie(page, 'entree_avis');
        contient(await texte(page), ['Ton avis ?']);
        await page.getByRole('button', { name: 'Favorable', exact: true }).click();
        await verifie(page, 'entree_carte');
        await page.getByRole('button', { name: 'J’ai 15 ans ou plus, j’accepte' }).click();
        for (let n = 1; n <= 3; n++) {
          if (n > 1) {
            await verifie(page, 'entree_texte');
            await page.getByRole('button', { name: 'Donner mon avis' }).click();
            await verifie(page, 'entree_avis');
            await page.getByRole('button', { name: 'Neutre', exact: true }).click();
          } else await verifie(page, 'entree_avis');
          await page.getByRole('button', { name: 'Suivant' }).click();
          await verifie(page, 'entree_raison');
          await page.getByRole('button', { name: `« Argument numéro 2 du texte ${n}. »` }).click();
          await page.getByRole('button', { name: 'Valider' }).click();
          await verifie(page, 'entree_pari');
          await page.getByRole('button', { name: 'Défavorable', exact: true }).click();
          await page.getByRole('button', { name: 'Voir sa réponse' }).click();
          await verifie(page, 'entree_revele');
          await page.getByRole('button', { name: n < 3 ? 'Texte suivant' : 'Continuer' }).click();
        }
        await verifie(page, 'entree_bilan');
        assert.equal((await stockage(page)).jeton, PROVISOIRE, 'la session provisoire, dans le stockage de l’adresse du jeu');
        await page.getByRole('button', { name: 'Créer mon compte' }).click();

        // 1.8 sur la porte web : Google seul, en bouton principal ; pas d'Apple (C5).
        await verifie(page, 'compte');
        let tout = await texte(page);
        contient(tout, ['Pour que Thomas sache que c’était toi', 'Ton pseudo', 'Continuer avec Google']);
        assert.equal(await page.locator('.btn1', { hasText: 'Continuer avec Google' }).count(), 1, 'Google, bouton principal');
        await capture(page, taille, '2-compte');
        await page.getByLabel('Ton pseudo').fill('Hélène');
        await page.getByRole('button', { name: 'Continuer avec Google' }).click();

        // C6 : la page part chez Google (jouée), revient à /jouer/connexion#code=…, redémarre, échange le code.
        await attendreEcran(page, 'repondre');
        assert.equal(o.google.length, 1);
        assert.ok(o.google[0]?.startsWith('https://accounts.google.com/o/oauth2/v2/auth?'), o.google[0]);
        assert.equal(page.url(), `${o.adresse}/jouer/`, 'le code est retiré de l’adresse');
        const debut = srv.corpsDe('POST /api/connexion/debut')[0] as { voie: string; but: string; defi: string };
        assert.deepEqual([debut.voie, debut.but], ['google', 'creation']);
        const echange = srv.corpsDe('POST /api/connexion/echanger') as { code: string; verificateur: string }[];
        assert.equal(echange.length, 1);
        assert.equal(echange[0]?.code, CODE);
        // Le vérificateur gardé le temps du passage est bien celui du défi envoyé (S256).
        assert.equal(createHash('sha256').update(echange[0]?.verificateur ?? '').digest('base64url'), debut.defi);
        let s = await stockage(page);
        assert.deepEqual([s.local, s.jeton, s.session], [['elenchos.jeton'], COMPTE, []], 'seul le jeton du compte reste ; la garde de Google est effacée');

        // Le texte du jour, puis l'attente de 18h et le bloc du message, avec les mots de la porte web.
        await verifie(page, 'repondre');
        await page.getByRole('button', { name: 'Donner mon avis' }).click();
        await attendreEcran(page, 'avis');
        await page.getByRole('button', { name: 'Favorable', exact: true }).click();
        await page.getByRole('button', { name: 'Suivant' }).click();
        await attendreEcran(page, 'raison');
        await page.getByRole('button', { name: '« La raison numéro 2 du jour. »' }).click();
        await page.getByRole('button', { name: 'Valider' }).click();
        await verifie(page, 'en_attendant');
        tout = await texte(page);
        // Le bloc, dans la carte du soir depuis le 24 décembre 2026 (lot A) : le bouton, puis la phrase courte.
        contient(tout, ['Recevoir le message de 18h', 'Pas de relance. Ton téléphone va te demander ton accord.']);
        assert.ok(!tout.includes(m('Chaque soir à 18h, un message')), 'l’explication sans « Chaque soir à 18h » (UX, message-18h-depuis-l-icone-ux.md, point 2)');
        await capture(page, taille, '3-message');
        await page.getByRole('button', { name: 'Recevoir le message de 18h' }).click();
        await attendre(async () => (await texte(page)).includes(m('C’est fait. À 18h.')));
        // C7 : l'abonnement de Chrome, avec la clé du serveur, envoyé à `POST /api/abonnement/web`.
        const ab = srv.corpsDe('POST /api/abonnement/web') as { adresse: string; cles: { p256dh: string; auth: string } }[];
        assert.equal(ab.length, 1);
        assert.match(ab[0]?.adresse ?? '', /^https:\/\/fcm\.googleapis\.com\/fcm\/send\/[A-Za-z0-9_-]+$/);
        assert.deepEqual(Object.keys(ab[0]?.cles ?? {}).sort(), ['auth', 'p256dh']);
        assert.deepEqual(Object.keys(ab[0] ?? {}).sort(), ['adresse', 'cles']);
        assert.deepEqual(srv.corpsDe('POST /api/abonnement'), [], 'jamais la route d’Apple');

        // C8 : à 18h, le message livré au service worker : affiché, et signalé au serveur.
        // Le contenu tel que le serveur le fait (`messageWeb`, C8) : `navigate` est l'adresse entière.
        await livrerMessage(o, messageWeb(MESSAGES_18H[1], ENVOI, o.adresse));
        await attendre(async () => srv.corpsDe('POST /api/recu').length === 1);
        assert.deepEqual(srv.corpsDe('POST /api/recu'), [{ envoi: ENVOI }]);
        const recu = srv.recus.find((x) => x.route === 'POST /api/recu');
        assert.equal(recu?.entetes?.['sec-fetch-site'], 'same-origin');
        assert.equal(recu?.jeton, null, 'sans session');
        assert.deepEqual(await notificationsAffichees(o), [{ titre: 'Elenchos', texte: MESSAGES_18H[1], donnees: { ouvrir: '/jouer/' } }]);

        // Le toucher : l'onglet est prévenu, relit l'état, et la révélation s'ouvre.
        srv.ouvrirLaRevelation();
        await toucherLaNotification(o);
        await attendreEcran(page, 'revelation_attribution');
        // Chrome a gardé sa proposition d'installer l'icône (le jeu la retient).
        await proposerInstallation(page);
        await page.locator('.rond-recto').click();
        await attendre(async () => (await page.locator('.rond.retourne').count()) === 1);
        assert.deepEqual(await verifierEcran(page), []);
        await page.getByRole('button', { name: 'Suivant' }).click();
        await attendreEcran(page, 'revelation_vote');
        await page.getByRole('button', { name: 'Suivant' }).click();

        // La fin : l'icône proposée, une fois ; « Jouer » reste le geste principal.
        await verifie(page, 'revelation_fin');
        tout = await texte(page);
        contient(tout, ['Et maintenant, la question d’aujourd’hui.', 'Pour revenir demain en un toucher, ajoute Elenchos à ton écran d’accueil.', 'Ajouter', 'Jouer']);
        assert.equal(await page.locator('[data-geste-principal]').innerText(), 'Jouer');
        await capture(page, taille, '4-icone');
        await page.getByRole('button', { name: 'Ajouter', exact: true }).click();
        await attendre(async () => (await page.evaluate('globalThis.__porteWeb.installations')) === 1);
        assert.ok(!(await texte(page)).includes(m('ajoute Elenchos')), 'la proposition s’efface');
        await page.getByRole('button', { name: 'Jouer' }).click();
        await attendreEcran(page, 'en_attendant');

        // À la fin : le jeton du compte et la marque de l'icône ; rien dans la session du navigateur.
        s = await stockage(page);
        assert.deepEqual([s.local, s.session], [['elenchos.icone', 'elenchos.jeton'], []]);
        verifierLesEntetes(srv.recus);
        assert.deepEqual(o.refusees, []);
        assert.deepEqual(o.erreurs, []);
      } finally {
        await o.fermer();
      }
    });
  }

  test('l’icône n’est proposée qu’une fois : la révélation suivante ne la montre plus', async () => {
    const srv = serveur({ depart: 'compte' });
    const o = await ouvrirPage({ porte: 'web', api: srv.repondre, web: { jeton: COMPTE, notifications: 'accordees' } });
    try {
      const page = o.page;
      await attendreEcran(page, 'en_attendant');
      await page.evaluate("localStorage.setItem('elenchos.icone', 'proposee')");
      await proposerInstallation(page);
      srv.ouvrirLaRevelation();
      await page.evaluate("document.dispatchEvent(new Event('visibilitychange'))");
      await attendreEcran(page, 'revelation_attribution');
      await page.getByRole('button', { name: 'Suivant' }).click();
      await page.getByRole('button', { name: 'Suivant' }).click();
      await attendreEcran(page, 'revelation_vote');
      await page.getByRole('button', { name: 'Suivant' }).click();
      await verifie(page, 'revelation_fin');
      assert.ok(!(await texte(page)).includes(m('ajoute Elenchos')));
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });
});

describe('les autres appareils dans un navigateur (C2)', () => {
  test('un ordinateur : N2, « se joue sur un téléphone », sans aucun échange', async () => {
    const srv = serveur();
    const o = await ouvrirPage({ porte: 'web', taille: 'ordinateur', api: srv.repondre, web: { ouvrir: `/jouer/#lien=${JETON}` } });
    try {
      await verifie(o.page, 'appareil');
      const tout = await texte(o.page);
      contient(tout, ['Elenchos se joue sur un téléphone', 'Ouvre ce lien sur le tien.']);
      assert.deepEqual(srv.recus, []);
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });

  // Revue de la fusion, constat 7, et UX (docs/etape-6/rapports/porte-web-hors-chrome-ux.md) : sur Android, hors de
  // Chrome, N2 dit d'ouvrir la page dans Chrome, sans aucun échange (la page d'invitation compte la visite), le lien gardé dans
  // l'adresse. Deux variantes : la fenêtre intégrée d'une messagerie (deux paragraphes : le menu, puis le secours) ; un
  // autre navigateur. Les agents sont ceux que ces navigateurs envoient (formes relevées, versions récentes).
  const MOTS_MESSAGERIE = ['Ouvre cette page dans Chrome',
    'Ici, le jeu ne marche pas en entier. Touche les trois points ⋮ en haut à droite, puis « Ouvrir dans Chrome ». Ton invitation n’est pas perdue.',
    'Pas ce choix ? Dans le même menu, touche « Copier le lien », puis colle-le dans la barre de recherche de Chrome.'];
  const MOTS_NAVIGATEUR = ['Ouvre cette page dans Chrome',
    'Ici, le jeu ne marche pas en entier. Copie l’adresse de cette page, puis colle-la dans la barre de recherche de Chrome. Ton invitation n’est pas perdue.'];
  const MESSAGERIE = 'Mozilla/5.0 (Linux; Android 14; Pixel 7 Build/UQ1A.240205.004; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/131.0.6778.135 Mobile Safari/537.36 [FB_IAB/FB4A;FBAV/490.0.0.38.109;]';
  const FIREFOX = 'Mozilla/5.0 (Android 14; Mobile; rv:133.0) Gecko/133.0 Firefox/133.0';
  const AUTRES_NAVIGATEURS: readonly [string, string][] = [
    ['Samsung Internet', 'Mozilla/5.0 (Linux; Android 14; SAMSUNG SM-S921B) AppleWebKit/537.36 (KHTML, like Gecko) SamsungBrowser/27.0 Chrome/125.0.0.0 Mobile Safari/537.36'],
    ['Edge', 'Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36 EdgA/131.0.2903.87'],
    ['Opera', 'Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36 OPR/86.0.4363.80499'],
    ['Opera Mini', 'Opera/9.80 (Android; Opera Mini/88.0.2254/191.379; U; fr) Presto/2.12.423 Version/12.16'],
    ['Yandex', 'Mozilla/5.0 (Linux; arm_64; Android 14; SM-A546B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.6723.152 YaBrowser/24.12.1.95.00 SA/3 Mobile Safari/537.36'],
    ['le navigateur de Xiaomi', 'Mozilla/5.0 (Linux; U; Android 13; fr-fr; 2201117TY Build/TKQ1.221114.001) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/112.0.5615.136 Mobile Safari/537.36 XiaoMi/MiuiBrowser/14.4.0-g'],
    ['le navigateur de Huawei', 'Mozilla/5.0 (Linux; Android 10; HarmonyOS; ELS-NX9; HMSCore 6.13.0.302) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/114.0.5735.196 HuaweiBrowser/15.0.4.312 Mobile Safari/537.36'],
    ['UC Browser', 'Mozilla/5.0 (Linux; U; Android 13; fr-FR; SM-A135F Build/TP1A.220624.014) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/100.0.4896.58 UCBrowser/13.6.0.1315 Mobile Safari/537.36'],
    ['DuckDuckGo', 'Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/131.0.0.0 Mobile DuckDuckGo/5 Safari/537.36'],
    ['Silk (Amazon)', 'Mozilla/5.0 (Linux; Android 9; KFTRWI) AppleWebKit/537.36 (KHTML, like Gecko) Silk/131.3.1 like Chrome/131.0.6778.200 Safari/537.36'],
    ['le navigateur d’Oppo', 'Mozilla/5.0 (Linux; U; Android 13; fr-fr; CPH2343 Build/TP1A.220905.001) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/115.0.5790.168 Mobile Safari/537.36 HeyTapBrowser/45.11.4.1'],
    ['le navigateur de Vivo', 'Mozilla/5.0 (Linux; Android 13; V2207) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/87.0.4280.141 Mobile Safari/537.36 VivoBrowser/14.5.0.4'],
    ['QQ Browser', 'Mozilla/5.0 (Linux; U; Android 13; zh-cn; PGT-AN10 Build/TP1A.220905.001) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/109.0.5414.86 MQQBrowser/14.9 Mobile Safari/537.36'],
  ];

  /** N2 hors de Chrome : l'écran, ses mots, rien de « se joue sur un téléphone », le lien gardé, aucun échange. */
  const horsDeChrome = async (agent: string, ouvrir: string, mots: readonly string[]) => {
    const srv = serveur();
    const o = await ouvrirPage({ porte: 'web', api: srv.repondre, web: { ouvrir, agent } });
    try {
      await verifie(o.page, 'appareil');
      const tout = await texte(o.page);
      contient(tout, [...mots]);
      assert.ok(!tout.includes(m('Elenchos se joue sur un téléphone')), tout);
      // Deux paragraphes pour la messagerie, un pour un autre navigateur : rien d'autre à l'écran.
      assert.equal(await o.page.locator('section.ecran p').count(), mots.length - 1, agent);
      // L'adresse garde le lien : « Ouvrir dans Chrome » l'emporte.
      assert.match(o.page.url(), new RegExp(`/jouer/#lien=${JETON}$`));
      assert.deepEqual(srv.recus.filter((r) => r.route !== 'POST /api/compteur'), [], `${agent} ${ouvrir}`);
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  };

  for (const [nom, agent, mots] of [
    ['la fenêtre intégrée d’une messagerie : le menu, puis le secours', MESSAGERIE, MOTS_MESSAGERIE],
    ['Firefox : un autre navigateur', FIREFOX, MOTS_NAVIGATEUR],
  ] as const) {
    test(`Android, ${nom} : N2, « Ouvre cette page dans Chrome », sans aucun échange ; depuis la page d’invitation aussi, le lien gardé`, async () => {
      for (const ouvrir of [`/jouer/#lien=${JETON}`, `/invitation#lien=${JETON}`]) await horsDeChrome(agent, ouvrir, mots);
    });
  }

  test('Android, chacun des autres navigateurs reconnus : N2, la variante d’un autre navigateur', async () => {
    for (const [, agent] of AUTRES_NAVIGATEURS) await horsDeChrome(agent, `/jouer/#lien=${JETON}`, MOTS_NAVIGATEUR);
  });

  // Chrome passe, sous chacune de ses formes : l'agent réduit (Chrome 110 et après, « Android 10; K »), l'agent complet
  // d'un Samsung (« SM- », sans « SamsungBrowser/ »), et celui du Pixel 7 de Playwright. L'onglet de Chrome qu'ouvre
  // Google Messages par-dessus l'application (« Custom Tabs ») est Chrome lui-même : il envoie le même agent.
  test('Android, Chrome, l’onglet de Chrome par-dessus Google Messages compris : le jeu, pas N2', async () => {
    for (const agent of [
      'Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36',
      'Mozilla/5.0 (Linux; Android 14; SM-S921B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.6778.135 Mobile Safari/537.36',
      undefined,
    ]) {
      const srv = serveur();
      const o = await ouvrirPage({ porte: 'web', api: srv.repondre, web: { ouvrir: `/jouer/#lien=${JETON}`, ...(agent ? { agent } : {}) } });
      try {
        await verifie(o.page, 'entree_texte');
        assert.equal(o.page.url(), `${o.adresse}/jouer/`, 'le lien lu, puis retiré de l’adresse');
        assert.deepEqual(srv.corpsDe('POST /api/lien'), [{ jeton: JETON }], agent);
        assert.deepEqual(o.erreurs, []);
      } finally {
        await o.fermer();
      }
    }
  });

  test('un ordinateur, à la page d’invitation : N2 de l’ordinateur, rien ne mène au jeu', async () => {
    const srv = serveur();
    const o = await ouvrirPage({ porte: 'web', taille: 'ordinateur', api: srv.repondre, web: { ouvrir: `/invitation#lien=${JETON}` } });
    try {
      await o.page.locator('#ailleurs').waitFor();
      assert.equal(new URL(o.page.url()).pathname, '/invitation');
      const tout = m(await o.page.locator('body').innerText());
      contient(tout, ['Elenchos se joue sur un téléphone.', 'Ouvre ce lien sur le tien.']);
      await attendre(() => srv.corpsDe('POST /api/compteur').length === 1);
      assert.deepEqual(srv.corpsDe('POST /api/compteur'), [{ sorte: 'ordinateur' }]);
    } finally {
      await o.fermer();
    }
  });

  test('un iPhone qui ouvre /jouer/ : la page d’invitation, qui mène à l’application, le lien gardé après « # »', async () => {
    const srv = serveur();
    const o = await ouvrirPage({ porte: 'web', taille: 'iphone15', api: srv.repondre, web: { ouvrir: `/jouer/#lien=${JETON}` } });
    try {
      await o.page.waitForURL(`${o.adresse}/invitation#lien=${JETON}`);
      await o.page.locator('#sur-iphone').waitFor();
      assert.ok(srv.recus.every((x) => x.route === 'POST /api/compteur'), 'aucun échange du jeu');
    } finally {
      await o.fermer();
    }
  });

  test('Android, un lien illisible : la page d’invitation mène à /jouer/, sans rien ; l’accueil sans « Créer mon cercle »', async () => {
    const srv = serveur();
    const o = await ouvrirPage({ porte: 'web', taille: 'android360', api: srv.repondre, web: { ouvrir: '/invitation#lien=court' } });
    try {
      await verifie(o.page, 'accueil');
      assert.equal(o.page.url(), `${o.adresse}/jouer/`);
      assert.deepEqual(srv.corpsDe('POST /api/lien'), []);
    } finally {
      await o.fermer();
    }
  });
});

describe('l’accès et la connexion (C5, C6, C11)', () => {
  test('l’accueil sans session : pas de « Créer mon cercle » ; « J’ai déjà un compte », Google seul ; aucun compte lié : l’avis sans « Créer mon cercle »', async () => {
    const srv = serveur({ fin: () => enveloppe({ etat: 'compte_inconnu' }) });
    const o = await ouvrirPage({ porte: 'web', taille: 'android360', api: srv.repondre });
    try {
      const page = o.page;
      await verifie(page, 'accueil');
      let tout = await texte(page);
      contient(tout, ['Tu as reçu une invitation ? Touche son lien dans ton message.', 'J’ai déjà un compte']);
      assert.ok(!tout.includes(m('Créer mon cercle')) && !tout.includes(m('Tu réponds d’abord à 3 textes')));
      await capture(page, 'android360', '5-accueil');
      await page.getByRole('button', { name: 'J’ai déjà un compte' }).click();
      await verifie(page, 'connexion');
      assert.equal(await page.locator('.btn1', { hasText: 'Continuer avec Google' }).count(), 1);
      await page.getByRole('button', { name: 'Continuer avec Google' }).click();
      // Revenue de chez Google, la page rouvre « Retrouver ton compte », et dit qu'aucun compte n'est lié.
      await attendre(async () => (await texte(page)).includes(m('Aucun compte Elenchos n’est lié à ce compte Google.')));
      await verifie(page, 'connexion');
      tout = await texte(page);
      contient(tout, ['Retrouver ton compte', 'Sinon, pour commencer, touche le lien d’invitation qu’un proche t’a envoyé.']);
      assert.ok(!tout.includes(m('Créer mon cercle')), tout);
      assert.equal(await page.getByRole('button', { name: 'Créer mon cercle' }).count(), 0);
      const debut = srv.corpsDe('POST /api/connexion/debut')[0] as { but: string };
      assert.equal(debut.but, 'connexion');
      assert.deepEqual(srv.corpsDe('POST /api/creer'), []);
      assert.deepEqual((await stockage(page)).session, []);
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });

  test('Google ne rend pas de code : l’avis neutre ; un code sans garde (plus de 10 minutes) : « a pris trop de temps » ; rien n’est échangé', async () => {
    const srv = serveur();
    const sans = await ouvrirPage({ porte: 'web', api: srv.repondre, web: { google: { code: null } } });
    try {
      await sans.page.getByRole('button', { name: 'J’ai déjà un compte' }).click();
      await sans.page.getByRole('button', { name: 'Continuer avec Google' }).click();
      await attendre(async () => (await texte(sans.page)).includes(m('Ça n’a pas marché')));
      await verifie(sans.page, 'connexion');
      assert.equal(sans.page.url(), `${sans.adresse}/jouer/`);
    } finally {
      await sans.fermer();
    }
    const perdue = await ouvrirPage({ porte: 'web', api: srv.repondre, web: { ouvrir: `/jouer/connexion#code=${CODE}` } });
    try {
      await attendre(async () => (await texte(perdue.page)).includes(m('La connexion à ton compte a pris trop de temps. Il suffit de recommencer.')));
      await verifie(perdue.page, 'connexion');
      assert.equal(perdue.page.url(), `${perdue.adresse}/jouer/`);
    } finally {
      await perdue.fermer();
    }
    assert.deepEqual(srv.corpsDe('POST /api/connexion/echanger'), []);
  });

  test('une nouvelle version (C3) : « recharge la page », et le bouton la recharge', async () => {
    const srv = serveur({ depart: 'compte', fabricationMinimale: 3 });
    const o = await ouvrirPage({ porte: 'web', api: srv.repondre, web: { jeton: COMPTE, fabrication: 2 } });
    try {
      await verifie(o.page, 'mise_a_jour');
      const tout = await texte(o.page);
      contient(tout, ['Une nouvelle version t’attend', 'Pour continuer, recharge la page. Tu ne perds rien de ce que tu as joué.']);
      const avant = srv.recus.filter((x) => x.route === 'GET /api/etat').length;
      await o.page.getByRole('button', { name: 'Recharger la page' }).click();
      await attendre(() => srv.recus.filter((x) => x.route === 'GET /api/etat').length > avant);
      verifierLesEntetes(srv.recus, '2');
    } finally {
      await o.fermer();
    }
  });
});

describe('le message de 18h dans Chrome (C7)', () => {
  const versLeBloc = async (notifications: ReglagesWeb['notifications']) => {
    const srv = serveur({ depart: 'compte' });
    const o = await ouvrirPage({ porte: 'web', taille: 'android360', api: srv.repondre, web: { jeton: COMPTE, notifications } });
    await verifie(o.page, 'en_attendant');
    await o.page.getByRole('button', { name: 'Recevoir le message de 18h' }).click();
    return { srv, o };
  };

  // Le garde-fou (UX, porte-web-garde-fou-ux.md, partie 1 ; D-099, point 2, modifié) : un navigateur qui se dit Chrome
  // mais dont l'abonnement n'est pas chez Google (ici, l'adresse que donnerait le service de Mozilla).
  const HORS_DE_GOOGLE = {
    adresse: 'https://updates.push.services.mozilla.com/wpush/v2/gAAAAABnAbCdEfGhIjKlMnOpQrStUvWxYz',
    cles: { p256dh: Buffer.alloc(65, 4).toString('base64url'), auth: Buffer.alloc(16, 7).toString('base64url') },
  };
  /** La phrase d'UX, mot pour mot (`WEB.message.impossible`), dans Aujourd'hui ; dans les Réglages, sa forme courte, en
   *  petit (`WEB.reglages.messageImpossible` ; UX, reglages-qui-tiennent-ux.md, point 1). */
  const IMPOSSIBLE = 'Ici, le message de 18h ne peut pas arriver : il ne marche que dans Chrome. Tu peux jouer quand même : ouvre Elenchos après 18h pour la révélation.';
  const IMPOSSIBLE_REGLAGES = 'Ici, le message de 18h ne peut pas arriver : il ne marche que dans Chrome.';
  const versionDe = (page: Page) => page.evaluate(`document.querySelector('meta[name="elenchos-version-web"]').content`) as Promise<string>;
  const marque = (page: Page) => page.evaluate("localStorage.getItem('elenchos.message-impossible')") as Promise<string | null>;
  const compte = (page: Page, quoi: 'abonnements' | 'desabonnements' | 'demandes') => page.evaluate(`globalThis.__porteWeb.${quoi}`) as Promise<number>;
  /** Le bloc du message de 18h, dans la carte du soir (lot A, 24 décembre 2026 : sans titre ni cadre). */
  const leBloc = (page: Page) => page.locator('.soiree .soiree-message');
  const interrupteurDuMessage = (page: Page) => page.getByRole('switch', { name: 'Recevoir le message de 18h' });
  const versLesReglages = async (page: Page) => {
    await page.getByRole('button', { name: 'Moi' }).click();
    await attendreEcran(page, 'moi');
    await page.getByRole('button', { name: /^Réglages/ }).click();
    await verifie(page, 'reglages');
  };
  /** Les Réglages, la phrase à la place de l'interrupteur. */
  const reglagesSansMessage = async (page: Page) => {
    await versLesReglages(page);
    // Sans l'intitulé « Message de 18h » (D-115, point 3) : la phrase courte seule, en petit, sur une ligne au moins.
    const tout = await texte(page);
    contient(tout, [IMPOSSIBLE_REGLAGES]);
    assert.ok(!tout.includes(m('Tu peux jouer quand même')), 'la forme courte, sans la fin d’Aujourd’hui');
    assert.equal(await page.locator('section.ecran .corps > .rangees > .small', { hasText: 'ne peut pas arriver' }).count(), 1, 'en petit, une rangée');
    assert.equal(await interrupteurDuMessage(page).count(), 0, 'pas d’interrupteur');
  };

  // La phrase d'accord de Chrome, celle de D-116 (point 2 g) : « te » reste. En 360 × 640, deux lignes, et l'attente ne
  // défile pas ; le repli sans « te » (derniers-defilements-ux.md, partie 2) ne valait que si l'écran débordait.
  test('360 × 640 : sous le bouton, « Pas de relance. Ton téléphone va te demander ton accord. » ; l’attente ne défile pas', async () => {
    const srv = serveur({ depart: 'compte' });
    const o = await ouvrirPage({ porte: 'web', taille: 'android360', api: srv.repondre, web: { jeton: COMPTE, notifications: 'a_demander' } });
    try {
      await o.page.setViewportSize({ width: 360, height: 640 });
      await verifie(o.page, 'en_attendant');
      await o.page.evaluate('document.fonts.ready.then(() => undefined)');
      await o.page.waitForTimeout(100);
      const l = await o.page.evaluate(`(() => { const p = document.getElementById('message-explication'); const r = document.createRange(); r.selectNodeContents(p);
        const lignes = new Set([...r.getClientRects()].filter((x) => x.width > 0).map((x) => Math.round(x.top))).size;
        const c = document.querySelector('section.ecran > .corps');
        return { texte: p.textContent, lignes, deborde: c.scrollHeight - c.clientHeight }; })()`) as { texte: string; lignes: number; deborde: number };
      assert.deepEqual(l, { texte: 'Pas de relance. Ton téléphone va te demander ton accord.', lignes: 2, deborde: 0 });
      assert.deepEqual(await verifierEcran(o.page), []);
    } finally {
      await o.fermer();
    }
  });

  test('le garde-fou, au toucher : la phrase dans le bloc, tout de suite, sans bouton ; l’abonnement retiré, rien d’envoyé ; aux ouvertures suivantes, plus de bloc', async () => {
    const srv = serveur({ depart: 'compte' });
    // Le retrait de l'abonnement ne répond jamais : la phrase ne l'attend pas.
    const o = await ouvrirPage({ porte: 'web', taille: 'android360', api: srv.repondre, web: { jeton: COMPTE, abonnement: HORS_DE_GOOGLE, desabonnementMuet: true } });
    try {
      const page = o.page;
      await verifie(page, 'en_attendant');
      await page.getByRole('button', { name: 'Recevoir le message de 18h' }).click();
      await attendre(async () => (await texte(page)).includes(m(IMPOSSIBLE)), 3000);
      // La phrase à la place de l'explication, sans bouton ni avis.
      assert.equal(m(await leBloc(page).innerText()).trim(), m(IMPOSSIBLE));
      assert.equal(await leBloc(page).getByRole('button').count(), 0, 'sans bouton');
      assert.ok(!(await texte(page)).includes(m('Ça n’a pas marché')));
      assert.deepEqual(await verifierEcran(page), []);
      assert.equal(await compte(page, 'abonnements'), 1);
      assert.equal(await compte(page, 'desabonnements'), 1, 'l’abonnement est retiré');
      assert.deepEqual(srv.corpsDe('POST /api/abonnement/web'), [], 'rien n’est envoyé au serveur');
      assert.equal(await marque(page), await versionDe(page), 'la marque : la version de la page, et rien d’autre');
      assert.equal((await stockage(page)).jeton, COMPTE, 'la session reste');
      await reglagesSansMessage(page);

      // L'ouverture suivante : Chrome redemanderait l'accord, mais le bloc ne revient pas ; rien n'est demandé ni envoyé.
      const avant = srv.recus.length;
      await page.reload();
      await verifie(page, 'en_attendant');
      // Le bloc, dans la carte du soir sans titre depuis le lot A : compté lui-même, et non plus par le titre « Le message
      // de 18h », parti avec lui (intégration 3).
      assert.equal(await page.locator('section.soiree').count(), 1, 'la carte du soir');
      assert.equal(await page.locator('.soiree .soiree-message').count(), 0, 'pas de bloc au compte à rebours');
      await reglagesSansMessage(page);
      const apres = srv.recus.slice(avant).map((x) => x.route);
      assert.ok(apres.includes('GET /api/etat') && apres.includes('GET /api/reglages'), apres.join(', '));
      assert.ok(!apres.some((r) => r.includes('abonnement')), apres.join(', '));
      assert.equal(await compte(page, 'abonnements'), 0);
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });

  test('le garde-fou, quand le stockage refuse la marque : la même phrase, pas « Ça n’a pas marché » ; rien d’envoyé', async () => {
    const srv = serveur({ depart: 'compte' });
    const o = await ouvrirPage({ porte: 'web', taille: 'android360', api: srv.repondre, web: { jeton: COMPTE, abonnement: HORS_DE_GOOGLE } });
    try {
      const page = o.page;
      await verifie(page, 'en_attendant');
      // Le stockage refuse la marque (plein, ou un réglage du navigateur).
      await page.evaluate(`(() => {
        const ecrire = Storage.prototype.setItem;
        Storage.prototype.setItem = function (cle, valeur) {
          if (cle === 'elenchos.message-impossible') throw new DOMException('plein', 'QuotaExceededError');
          return ecrire.call(this, cle, valeur);
        };
      })()`);
      await page.getByRole('button', { name: 'Recevoir le message de 18h' }).click();
      await attendre(async () => (await texte(page)).includes(m(IMPOSSIBLE)));
      assert.equal(m(await leBloc(page).innerText()).trim(), m(IMPOSSIBLE));
      assert.ok(!(await texte(page)).includes(m('Ça n’a pas marché')));
      assert.equal(await marque(page), null, 'aucune marque');
      assert.equal(await compte(page, 'desabonnements'), 1);
      assert.deepEqual(srv.corpsDe('POST /api/abonnement/web'), []);
      // Le temps de la page, les Réglages le disent aussi.
      await reglagesSansMessage(page);
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });

  test('le garde-fou à l’ouverture, l’accord déjà donné : pas de bloc, la phrase dans les Réglages ; ensuite, aucun abonnement dans cette version ; à la version suivante, un essai, un seul ; « Tout effacer » retire la marque', async () => {
    const srv = serveur({ depart: 'compte' });
    const o = await ouvrirPage({ porte: 'web', taille: 'android360', api: srv.repondre, web: { jeton: COMPTE, notifications: 'accordees', abonnement: HORS_DE_GOOGLE } });
    try {
      const page = o.page;
      await verifie(page, 'en_attendant');
      await attendre(async () => (await compte(page, 'desabonnements')) === 1);
      assert.equal(await compte(page, 'abonnements'), 1);
      assert.equal(await marque(page), await versionDe(page));
      // Le bloc, dans la carte du soir sans titre depuis le lot A : compté lui-même, et non plus par le titre « Le message
      // de 18h », parti avec lui (intégration 3).
      assert.equal(await page.locator('section.soiree').count(), 1, 'la carte du soir');
      assert.equal(await page.locator('.soiree .soiree-message').count(), 0, 'pas de bloc au compte à rebours');
      await reglagesSansMessage(page);

      /** Une ouverture de plus, dans la même version : rien n'est demandé au service d'envoi, rien n'est envoyé. */
      const rouvrirSansRien = async () => {
        const avant = srv.recus.length;
        await page.reload();
        await verifie(page, 'en_attendant');
        await reglagesSansMessage(page);
        await page.waitForTimeout(500);
        assert.deepEqual([await compte(page, 'abonnements'), await compte(page, 'desabonnements')], [0, 0]);
        const apres = srv.recus.slice(avant).map((x) => x.route);
        assert.ok(apres.includes('GET /api/etat'), apres.join(', '));
        assert.ok(!apres.some((r) => r.includes('abonnement')), apres.join(', '));
      };
      await rouvrirSansRien();
      await rouvrirSansRien();

      // La version suivante (une mise en ligne qui change un fichier) : la marque porte une autre version. Le jeu
      // réessaie une fois, seul, à l'ouverture ; toujours hors de chez Google, la marque prend la nouvelle version.
      await page.evaluate("localStorage.setItem('elenchos.message-impossible', 'une-version-passee')");
      await page.reload();
      await verifie(page, 'en_attendant');
      await attendre(async () => (await compte(page, 'desabonnements')) === 1);
      assert.equal(await compte(page, 'abonnements'), 1);
      assert.equal(await marque(page), await versionDe(page));
      await rouvrirSansRien();
      assert.deepEqual(srv.corpsDe('POST /api/abonnement/web'), []);

      // « Tout effacer » : le jeton et la marque partent.
      await page.getByRole('button', { name: 'Tout effacer' }).click();
      await verifie(page, 'effacer');
      await page.getByRole('button', { name: 'Tout effacer' }).click();
      await verifie(page, 'efface');
      assert.deepEqual(srv.corpsDe('POST /api/tout-effacer'), [{ confirmation: 'tout-effacer', apple: null }]);
      const s = await stockage(page);
      assert.deepEqual([s.local, s.session], [[], []], 'ni jeton, ni marque');
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });

  test('à la version suivante, l’abonnement chez Google : il part au serveur, l’interrupteur revient, la marque s’en va', async () => {
    const srv = serveur({ depart: 'compte' });
    const o = await ouvrirPage({
      porte: 'web', taille: 'android360', api: srv.repondre,
      web: { jeton: COMPTE, notifications: 'accordees', stockage: { 'elenchos.message-impossible': 'une-version-passee' } },
    });
    try {
      const page = o.page;
      await verifie(page, 'en_attendant');
      await attendre(() => srv.corpsDe('POST /api/abonnement/web').length === 1);
      const ab = srv.corpsDe('POST /api/abonnement/web') as { adresse: string }[];
      assert.match(ab[0]?.adresse ?? '', /^https:\/\/fcm\.googleapis\.com\/fcm\/send\/[A-Za-z0-9_-]+$/);
      assert.equal(await marque(page), null, 'la marque s’en va');
      await versLesReglages(page);
      assert.equal(await interrupteurDuMessage(page).getAttribute('aria-checked'), 'true');
      assert.ok(!(await texte(page)).includes(m(IMPOSSIBLE)));
      assert.deepEqual((await stockage(page)).local, ['elenchos.jeton']);
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });

  test('après le garde-fou, le jeu reste entier : la révélation, Deviner, Répondre, les Réglages ; « Me déconnecter » retire la marque', async () => {
    const srv = serveur({ depart: 'compte' });
    const o = await ouvrirPage({ porte: 'web', taille: 'android360', api: srv.repondre, web: { jeton: COMPTE, notifications: 'accordees', abonnement: HORS_DE_GOOGLE } });
    try {
      const page = o.page;
      await verifie(page, 'en_attendant');
      await attendre(async () => (await marque(page)) !== null);
      // 18h : la révélation s'ouvre au retour dans l'onglet.
      srv.ouvrirLaRevelation();
      await page.evaluate("document.dispatchEvent(new Event('visibilitychange'))");
      await verifie(page, 'revelation_attribution');
      await page.getByRole('button', { name: 'Suivant' }).click();
      await page.getByRole('button', { name: 'Suivant' }).click();
      await verifie(page, 'revelation_vote');
      await page.getByRole('button', { name: 'Suivant' }).click();
      await verifie(page, 'revelation_fin');
      await page.getByRole('button', { name: 'Jouer' }).click();
      await attendreEcran(page, 'en_attendant');

      // Le lendemain : Deviner, puis Répondre ; le compte à rebours, sans bloc du message (pas de relance).
      srv.lendemain();
      await page.evaluate("document.dispatchEvent(new Event('visibilitychange'))");
      await verifie(page, 'deviner');
      await page.locator('.guess[data-carte="k1"]').getByRole('button', { name: 'Hugo' }).click();
      await attendre(() => srv.corpsDe('POST /api/deviner/poser').length === 1);
      await page.getByRole('button', { name: 'Valider' }).click();
      await verifie(page, 'repondre');
      await page.getByRole('button', { name: 'Donner mon avis' }).click();
      await attendreEcran(page, 'avis');
      await page.getByRole('button', { name: 'Favorable', exact: true }).click();
      await page.getByRole('button', { name: 'Suivant' }).click();
      await attendreEcran(page, 'raison');
      await page.getByRole('button', { name: '« La raison numéro 2 du jour. »' }).click();
      await page.getByRole('button', { name: 'Valider' }).click();
      await verifie(page, 'en_attendant');
      // Le bloc, dans la carte du soir sans titre depuis le lot A : compté lui-même, et non plus par le titre « Le message
      // de 18h », parti avec lui (intégration 3).
      assert.equal(await page.locator('section.soiree').count(), 1, 'la carte du soir');
      assert.equal(await page.locator('.soiree .soiree-message').count(), 0, 'pas de bloc au compte à rebours');
      assert.deepEqual(srv.corpsDe('POST /api/deviner/valider').length, 1);
      assert.deepEqual(srv.corpsDe('POST /api/repondre').length, 1);

      // Les Réglages, puis « Me déconnecter » : le jeton et la marque partent.
      await reglagesSansMessage(page);
      await page.getByRole('button', { name: 'Me déconnecter' }).click();
      await verifie(page, 'reglages_deconnexion');
      await page.getByRole('button', { name: 'Me déconnecter' }).click();
      await attendreEcran(page, 'accueil');
      const s = await stockage(page);
      assert.deepEqual([s.local, s.session], [[], []], 'ni jeton, ni marque');
      assert.deepEqual(srv.corpsDe('POST /api/abonnement/web'), []);
      assert.deepEqual(o.refusees, []);
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });

  test('la fenêtre de Chrome refusée : le chemin pour changer d’avis, dans Chrome ; rien n’est abonné', async () => {
    const { srv, o } = await versLeBloc('refusees');
    try {
      await attendre(async () => (await texte(o.page)).includes(m('Pas de message, c’est noté.')));
      contient(await texte(o.page), ['Pour changer d’avis : dans Chrome, touche l’icône à gauche de l’adresse, puis Notifications.']);
      assert.deepEqual(await verifierEcran(o.page), []);
      assert.deepEqual(srv.corpsDe('POST /api/abonnement/web'), []);
    } finally {
      await o.fermer();
    }
  });

  test('la fenêtre de Chrome réduite à une icône : au bout de 5 secondes, « Rien ne s’est affiché ? » ; l’écran ne se fige pas', async () => {
    const { o } = await versLeBloc('muettes');
    try {
      await attendre(async () => (await texte(o.page)).includes(m('Rien ne s’est affiché ? Touche l’icône à gauche de l’adresse, puis Notifications.')), 9000);
      assert.deepEqual(await verifierEcran(o.page), []);
      // L'écran ne se fige pas : les onglets répondent.
      await o.page.getByRole('button', { name: 'Moi' }).click();
      await attendreEcran(o.page, 'moi');
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });

  // Le chemin pour changer d'avis, selon la fenêtre (UX, message-18h-depuis-l-icone-ux.md ; Vérificateur,
  // message-18h-depuis-l-icone-verificateur.md). Les phrases, mot pour mot : un changement de mot se décide, il ne passe
  // pas en douce.
  // `reglagesRefuse` : le refus dans les Réglages, en phrase courte, propre aux Réglages (lot 7 écrans ; UX,
  // reglages-qui-tiennent-ux.md, point 2, et reglages-derniers-pixels-ux.md, point 1 ; textes-web.js, `reglages`). Avant
  // l'intégration 3, les Réglages reprenaient la phrase du bloc (`refuse`).
  const ONGLET = {
    refuse: 'Pas de message, c’est noté. Ouvre Elenchos après 18h pour la révélation. Pour changer d’avis : dans Chrome, touche l’icône à gauche de l’adresse, puis Notifications.',
    rienAffiche: 'Rien ne s’est affiché ? Touche l’icône à gauche de l’adresse, puis Notifications.',
    reglagesRefuse: 'Pas de message de 18h. Pour changer d’avis : dans Chrome, touche l’icône à gauche de l’adresse, puis Notifications.',
  };
  const ICONE = {
    refuse: 'Pas de message, c’est noté. Ouvre Elenchos après 18h pour la révélation. Pour changer d’avis : garde le doigt sur l’icône Elenchos, touche ⓘ, puis Notifications.',
    rienAffiche: 'Rien ne s’est affiché ? Garde le doigt sur l’icône Elenchos, touche ⓘ, puis Notifications.',
    reglagesRefuse: 'Pas de message de 18h. Pour changer d’avis : garde le doigt sur l’icône Elenchos, touche ⓘ, puis Notifications.',
  };
  const EXPLICATION = 'Pas de relance. Ton téléphone va te demander ton accord.';
  /** Les phrases d'un bloc (le bloc du message, ou la partie « Message de 18h » des Réglages), telles qu'elles se lisent
   *  à l'écran, les espaces insécables ramenées à de simples espaces, majuscules comprises. Le bloc est dans la carte du
   *  soir depuis le lot A, sans titre ni cadre (`leBloc`) : ses phrases sont ses `p` et la ligne sous le bouton, `.small`,
   *  dans l'ordre de la page (intégration 3 ; avant, la boîte titrée « Le message de 18h » et ses seuls `p`). */
  const phrases = (page: Page, ou: 'bloc' | 'reglages') => page.evaluate(`(() => {
    const n = (s) => s.replace(/[\\u00a0\\u202f]/g, ' ').replace(/\\s+/g, ' ').trim();
    const zone = ${JSON.stringify(ou)} === 'bloc'
      ? document.querySelector('.soiree .soiree-message')
      : document.querySelector('section.ecran');
    // Dans les Réglages, les phrases du message sont en petit depuis le lot 7 écrans : la phrase à la place de
    // l'interrupteur (.rangee-phrase), la deuxième ligne de sa rangée (intégration 3).
    const lignes = 'p, .small';
    return zone ? Array.from(zone.querySelectorAll(lignes)).map((p) => n(p.innerText)).filter((x) => x !== '') : [];
  })()`) as Promise<string[]>;
  /** Le texte du bloc du message, tel quel, ses espaces insécables gardées. */
  const brut = (page: Page) => page.evaluate(`document.querySelector('.soiree .soiree-message')?.textContent ?? ''`) as Promise<string>;
  /** ⓘ nommé pour la lecture d'écran, autant de fois que la phrase l'écrit, et rien d'autre sous ce nom. */
  const infosNommees = async (page: Page, combien: number) => {
    assert.equal(await page.getByRole('img', { name: 'Infos sur l’appli', exact: true }).count(), combien, 'ⓘ, « Infos sur l’appli »');
    const balises = await page.locator('section.ecran span[role="img"]').evaluateAll((l) => l.map((e) => e.outerHTML));
    assert.deepEqual(balises, Array(combien).fill('<span role="img" aria-label="Infos sur l’appli">ⓘ</span>'));
  };
  /** D-112 : l'écran tient d'un bloc en 360 × 640, sans défiler, ni la page, ni une zone de l'écran ; la fenêtre remise
   *  ensuite. Rend les défauts, la hauteur occupée par l'écran (pour le rapport), et, pour une phrase donnée, le nombre de
   *  ses lignes et si elle se lit en entier sans défiler. */
  const tientEn360 = async (page: Page, phrase: string | null = null): Promise<{ defauts: string[]; hauteur: number; lignes: number; visible: boolean }> => {
    const avant = page.viewportSize();
    await page.setViewportSize({ width: 360, height: 640 });
    try {
      await page.evaluate('new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(() => r(undefined))))');
      return await page.evaluate(`(() => {
        const d = [];
        const s = document.scrollingElement;
        if (s && s.scrollHeight > s.clientHeight + 1) d.push('la page défile : ' + s.scrollHeight + ' / ' + s.clientHeight);
        for (const e of document.querySelectorAll('section.ecran, section.ecran *')) {
          const y = getComputedStyle(e).overflowY;
          if ((y === 'auto' || y === 'scroll') && e.scrollHeight > e.clientHeight + 1) d.push(e.className + ' défile : ' + e.scrollHeight + ' / ' + e.clientHeight);
        }
        const b = document.querySelector('section.ecran')?.getBoundingClientRect();
        if (b && (b.bottom > innerHeight + 1 || b.top < -1)) d.push('l’écran sort de la fenêtre : ' + Math.round(b.bottom) + ' / ' + innerHeight);
        const tout = Array.from(document.querySelectorAll('section.ecran *')).reduce((m, e) => Math.max(m, e.getBoundingClientRect().bottom), 0);
        const n = (x) => x.replace(/[\\u00a0\\u202f]/g, ' ').replace(/\\s+/g, ' ').trim();
        const cherchee = ${JSON.stringify(phrase)};
        // Un p, ou la ligne sous le bouton du message, .small (la carte du soir, depuis le lot A ; intégration 3).
        const p = cherchee === null ? null : Array.from(document.querySelectorAll('section.ecran p, section.ecran .small')).find((e) => n(e.innerText) === cherchee);
        let lignes = 0;
        let visible = false;
        if (p) {
          const r = p.getBoundingClientRect();
          lignes = Math.round(r.height / parseFloat(getComputedStyle(p).lineHeight));
          const corps = p.closest('.corps')?.getBoundingClientRect();
          visible = r.top >= 0 && r.bottom <= Math.min(innerHeight, corps ? corps.bottom : innerHeight) + 0.5;
        }
        return { defauts: d, hauteur: Math.round(tout), lignes, visible };
      })()`) as { defauts: string[]; hauteur: number; lignes: number; visible: boolean };
    } finally {
      if (avant !== null) await page.setViewportSize(avant);
    }
  };
  /** Les mesures en 360 × 640, écrites pour le rapport si `ELENCHOS_MESURES` le demande. La phrase se lit en entier sans
   *  défiler. Au compte à rebours, rien ne défile. Les Réglages du navigateur, eux, défilent déjà au repos en 360 × 640,
   *  sans aucune phrase du message (880 px pour 576 sous le titre, mesuré le 24 décembre 2026) : ce n'est pas l'objet de
   *  ces phrases, et la partie « Message de 18h » est en haut ; là, seule la phrase compte. */
  const mesurer = async (page: Page, nom: string, phrase: string, ecran: 'attente' | 'reglages') => {
    const r = await tientEn360(page, phrase);
    if (process.env.ELENCHOS_MESURES) {
      console.log(`MESURE ${nom} : ${r.hauteur} px sur 640 ; la phrase sur ${r.lignes} ligne(s), ${r.visible ? 'visible' : 'CACHÉE'}${r.defauts.length > 0 ? ' ; ' + r.defauts.join(' ; ') : ''}`);
    }
    assert.ok(r.visible, `${nom} : « ${phrase} » se lit sans défiler, en 360 × 640`);
    if (ecran === 'attente') assert.deepEqual(r.defauts, [], `${nom}, 360 × 640`);
  };
  /** Le bloc touché, la fenêtre d'accord retenue : au bout de 5 secondes, la ligne qui dit où toucher ; puis le refus. Les
   *  phrases du bloc, et celles des Réglages ensuite ; puis `ensuite`, s'il est donné, sur les Réglages. */
  const ligneDesCinqSecondesPuisRefus = async (web: ReglagesWeb, attendues: typeof ONGLET, mesures: boolean,
    ensuite?: (o: Awaited<ReturnType<typeof ouvrirPage>>, srv: ReturnType<typeof serveur>) => Promise<void>) => {
    const srv = serveur({ depart: 'compte' });
    const o = await ouvrirPage({ porte: 'web', taille: 'android360', api: srv.repondre, web: { jeton: COMPTE, notifications: 'retenues', ...web } });
    try {
      const page = o.page;
      await verifie(page, 'en_attendant');
      assert.deepEqual(await phrases(page, 'bloc'), [EXPLICATION], 'l’explication sans « Chaque soir à 18h », seule');
      if (mesures) await mesurer(page, 'attente, avant le toucher (l’explication)', EXPLICATION, 'attente');
      await page.getByRole('button', { name: 'Recevoir le message de 18h' }).click();
      await attendre(async () => (await phrases(page, 'bloc')).includes(attendues.rienAffiche), 9000);
      assert.deepEqual(await phrases(page, 'bloc'), [EXPLICATION, attendues.rienAffiche], 'la ligne des 5 secondes');
      await infosNommees(page, attendues.rienAffiche.includes('ⓘ') ? 1 : 0);
      // Le « ? » ne passe pas seul à la ligne : une fine insécable avant lui (revue des corrections, remarque 7).
      assert.ok((await brut(page)).includes('affiché\u202f? '), 'une fine insécable avant « ? »');
      assert.deepEqual(await verifierEcran(page), []);
      if (mesures) { await mesurer(page, 'attente, la ligne des 5 secondes', attendues.rienAffiche, 'attente'); await capture(page, 'android360', 'icone-rien-affiche'); }
      // La réponse arrive : la ligne posée part (app.js la compare à la phrase vraiment posée), le refus prend sa place.
      await repondreALAccord(page, 'denied');
      await attendre(async () => (await phrases(page, 'bloc')).includes(attendues.refuse));
      assert.deepEqual(await phrases(page, 'bloc'), [attendues.refuse], 'le refus, et la ligne des 5 secondes partie');
      await infosNommees(page, attendues.refuse.includes('ⓘ') ? 1 : 0);
      assert.deepEqual(await verifierEcran(page), []);
      if (mesures) { await mesurer(page, 'attente, le refus', attendues.refuse, 'attente'); await capture(page, 'android360', 'icone-refus'); }
      // Les Réglages : la phrase à la place de l'interrupteur, en phrase courte (lot 7 écrans).
      await versLesReglages(page);
      assert.ok((await phrases(page, 'reglages')).includes(attendues.reglagesRefuse), (await phrases(page, 'reglages')).join(' | '));
      assert.equal(await interrupteurDuMessage(page).count(), 0, 'pas d’interrupteur');
      await infosNommees(page, attendues.reglagesRefuse.includes('ⓘ') ? 1 : 0);
      if (mesures) { await mesurer(page, 'Réglages, le refus', attendues.reglagesRefuse, 'reglages'); await capture(page, 'android360', 'icone-reglages-refus'); }
      if (ensuite) await ensuite(o, srv);
      assert.deepEqual(srv.corpsDe('POST /api/abonnement/web'), []);
      assert.deepEqual(o.refusees, []);
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  };

  test('dans un onglet : les phrases de l’onglet, mot pour mot, aux trois endroits ; la ligne des 5 secondes part à la réponse', async () => {
    await ligneDesCinqSecondesPuisRefus({}, ONGLET, true);
  });

  test('dans un onglet, l’icône déjà posée : toujours les phrases de l’onglet, qui a sa barre d’adresse', async () => {
    // `icone.installee()` est vraie ici : ce n'est pas elle qui choisit (recherche, chrome-depuis-l-icone-notifications.md, 1.5).
    await ligneDesCinqSecondesPuisRefus({ stockage: { 'elenchos.icone': 'installee' } }, ONGLET, false);
  });

  test('dans la fenêtre de l’icône : les phrases de l’icône aux trois endroits, ⓘ nommé ; chaque écran tient en 360 × 640', async () => {
    await ligneDesCinqSecondesPuisRefus({ depuisLIcone: true }, ICONE, true);
  });

  test('dans la fenêtre de l’icône, depuis les Réglages : la ligne des 5 secondes sous l’interrupteur, en 360 × 640 ; « default » l’efface', async () => {
    const srv = serveur({ depart: 'compte' });
    const o = await ouvrirPage({ porte: 'web', taille: 'android360', api: srv.repondre, web: { jeton: COMPTE, notifications: 'retenues', depuisLIcone: true } });
    try {
      const page = o.page;
      await verifie(page, 'en_attendant');
      await versLesReglages(page);
      await interrupteurDuMessage(page).click();
      await attendre(async () => (await phrases(page, 'reglages')).includes(ICONE.rienAffiche), 9000);
      await infosNommees(page, 1);
      assert.ok((await page.locator('section.ecran').textContent() ?? '').includes('affiché\u202f? '), 'une fine insécable avant « ? »');
      assert.deepEqual(await verifierEcran(page), []);
      await mesurer(page, 'Réglages, la ligne des 5 secondes', ICONE.rienAffiche, 'reglages');
      await capture(page, 'android360', 'icone-reglages-rien-affiche');
      await repondreALAccord(page, 'default');
      await attendre(async () => !(await phrases(page, 'reglages')).includes(ICONE.rienAffiche));
      assert.equal(await interrupteurDuMessage(page).getAttribute('aria-checked'), 'false', 'rien n’est décidé : l’interrupteur reste éteint');
      await infosNommees(page, 0);
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });

  /** Les gestes que n'a pas le pont en ligne avant l'intégration 1 (`git show 38fffe7:jeu/web/natif-web.js`, comparé geste
   *  par geste le 24 décembre 2026 : les exports et ceux de l'icône sont les mêmes ; ceux de `PORTE_WEB` qu'il a n'ont
   *  changé que dans leurs commentaires). */
  const ABSENTS_DE_38FFFE7 = ['depuisLIcone', 'surJetonRetire', 'navigateurDeconnecte'];

  test('le chevauchement d’une mise en ligne : les écrans d’après avec le pont en ligne avant (`38fffe7`), sans ses trois gestes ; l’attente se dessine, les phrases de l’onglet aux trois endroits, le retour au premier plan relit l’état', async () => {
    // Revue des corrections de l'intégration 1, constat A ; revue du troisième tour, constat 1 : sans les gardes de
    // `phrasesDuMessage` et d'app.js, la page levait, au démarrage ou au dessin de l'attente. Dans la fenêtre de l'icône,
    // le pont d'avant ne sait pas la reconnaître : le jeu retombe sur les phrases de l'onglet, fausses là, mais l'écran
    // vit ; un rechargement après la mise en ligne répare.
    await ligneDesCinqSecondesPuisRefus({ depuisLIcone: true, sansLesGestes: ABSENTS_DE_38FFFE7 }, ONGLET, false, async (o, srv) => {
      // Au retour au premier plan, sans `navigateurDeconnecte` : l'état est relu, comme avant.
      const avant = srv.recus.filter((x) => x.route === 'GET /api/etat').length;
      await o.page.evaluate("document.dispatchEvent(new Event('visibilitychange'))");
      await attendre(() => srv.recus.filter((x) => x.route === 'GET /api/etat').length > avant);
      await attendreEcranCharge(o.page, 'reglages');
    });
  });

  test('une réponse « à demander » (le bandeau de Chrome ignoré) : le bloc revient à l’explication et au bouton ; rien ne s’ouvre sans un nouveau toucher', async () => {
    const srv = serveur({ depart: 'compte' });
    const o = await ouvrirPage({ porte: 'web', taille: 'android360', api: srv.repondre, web: { jeton: COMPTE, notifications: 'retenues' } });
    try {
      const page = o.page;
      await verifie(page, 'en_attendant');
      await page.getByRole('button', { name: 'Recevoir le message de 18h' }).click();
      await repondreALAccord(page, 'default');
      await leBloc(page).getByRole('button', { name: 'Recevoir le message de 18h' }).waitFor();
      assert.deepEqual(await phrases(page, 'bloc'), [EXPLICATION], 'l’état d’avant le toucher, sans mot nouveau');
      assert.deepEqual(await verifierEcran(page), []);
      await new Promise((r) => setTimeout(r, 300));
      assert.equal(await compte(page, 'demandes'), 1, 'aucune demande sans toucher');
      // Un nouveau toucher : une nouvelle demande, et cette fois l'accord.
      await leBloc(page).getByRole('button', { name: 'Recevoir le message de 18h' }).click();
      await repondreALAccord(page, 'granted');
      await attendre(async () => (await texte(page)).includes(m('C’est fait. À 18h.')));
      assert.equal(await compte(page, 'demandes'), 2);
      await attendre(() => srv.corpsDe('POST /api/abonnement/web').length === 1);
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });

  test('sans clé d’envoi chez le serveur (C5) : le jeu marche, sans bloc du message', async () => {
    const srv = serveur({ depart: 'compte', cleWeb: null });
    const o = await ouvrirPage({ porte: 'web', api: srv.repondre, web: { jeton: COMPTE } });
    try {
      await verifie(o.page, 'en_attendant');
      // Le bloc, dans la carte du soir sans titre depuis le lot A : compté lui-même, et non plus par le titre « Le message
      // de 18h », parti avec lui (intégration 3).
      assert.equal(await o.page.locator('section.soiree').count(), 1, 'la carte du soir');
      assert.equal(await o.page.locator('.soiree .soiree-message').count(), 0, 'pas de bloc du message');
    } finally {
      await o.fermer();
    }
  });

  test('déjà accordé : l’abonnement renvoyé à l’ouverture ; « Me déconnecter » : les mots du téléphone, puis le jeton et l’abonnement partent', async () => {
    const srv = serveur({ depart: 'compte' });
    const o = await ouvrirPage({ porte: 'web', taille: 'android360', api: srv.repondre, web: { jeton: COMPTE, notifications: 'accordees' } });
    try {
      const page = o.page;
      await attendreEcran(page, 'en_attendant');
      await attendre(() => srv.corpsDe('POST /api/abonnement/web').length === 1);
      await page.getByRole('button', { name: 'Moi' }).click();
      await attendreEcran(page, 'moi');
      await page.getByRole('button', { name: /^Réglages/ }).click();
      await verifie(page, 'reglages');
      contient(await texte(page), ['Connexion', 'Google', 'Recevoir le message de 18h']);
      await page.getByRole('button', { name: 'Me déconnecter' }).click();
      await verifie(page, 'reglages_deconnexion');
      contient(await texte(page), ['Sur ce téléphone, le jeu et le message de 18h s’arrêtent jusqu’à ta prochaine connexion. Rien n’est effacé.']);
      await page.getByRole('button', { name: 'Me déconnecter' }).click();
      await attendreEcran(page, 'accueil');
      const s = await stockage(page);
      assert.deepEqual([s.local, s.session], [[], []]);
      assert.equal(await page.evaluate('globalThis.__porteWeb.desabonnements'), 1);
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });
});

describe('une session disparue sans geste (revue de code de l’intégration du 24 décembre 2026, constat 3)', () => {
  // La session échue, ou effacée depuis un autre appareil : le serveur a retiré l'abonnement avec elle (C7). La page
  // retire alors le sien, comme à « Me déconnecter » (`oublierJeton`), après avoir rangé le nouvel état et dessiné
  // l'écran, sans le faire attendre ; un abonnement demandé entre-temps attend la fin du retrait. Rien ne part si le
  // stockage du navigateur range le jeton d'une autre session : un autre onglet, ou l'icône installée, qui partagent
  // l'abonnement (revue des corrections, constats A et B). Le même chemin, dans l'application iPhone, ne fait rien de
  // plus qu'avant (règle 0).
  /** L'état relu sans geste : le retour du réseau, que app.js écoute sur les deux portes. */
  const relire = (page: Page) => page.evaluate("window.dispatchEvent(new Event('online'))");
  const retraits = (page: Page) => page.evaluate('globalThis.__porteWeb.desabonnements') as Promise<number>;
  const AUTRE = 'N'.repeat(43);
  const range = (page: Page) => page.evaluate("localStorage.getItem('elenchos.jeton')") as Promise<string | null>;
  const ANCIEN = COMPTE;
  const NOUVEAU = 'D'.repeat(43);

  /**
   * Deux pages du même navigateur, à la même adresse : elles partagent le stockage et le service worker, comme la
   * fenêtre de l'icône installée et un onglet de Chrome. L'onglet s'ouvre sur la session d'avant, et s'abonne ; `avant`
   * y agit tant qu'elle vit. Puis elle disparaît : Léa se connecte dans « l'icône » par Google, et s'y abonne. Le faux
   * abonnement du harnais est propre à chaque page (le vrai est celui du navigateur) : on compte donc les retraits
   * demandés par chaque page. Sans session, toute route du compte répond `non_connecte` (401) ; `refus` les nomme. Comme
   * le vrai serveur (routes/reglages.ts, `fermerSession` ; serveur-http.test.ts), `POST /api/deconnexion` ferme la
   * session du jeton envoyé, s'il y en a une, et répond `ok` même sans session : seconde revue des constats du 24,
   * constat 1 ; D-109. `ancienneVivante` : la session de l'onglet ne disparaît pas. L'icône s'ouvre alors à l'accueil,
   * comme si elle avait été ouverte avant que l'onglet se connecte (le stockage vidé le temps de l'ouvrir) : deux
   * connexions séparées, deux sessions vivantes, le jeton de l'icône rangé. Par défaut, ni l'une ni l'autre n'entend
   * l'événement `storage` : ces tests prouvent le retour au premier plan, le seul chemin d'une page qui ne l'a pas
   * entendu (une page rendue par « précédent », par exemple, gardée sans script par le cache de Chrome). `visibles` :
   * les deux pages, visibles ensemble, l'entendent (revue de code de D-109, constat 5).
   */
  const deuxPages = async (avant?: (onglet: Page) => Promise<void>, o: { ancienneVivante?: boolean; visibles?: boolean } = {}) => {
    const valables = new Set<string>([ANCIEN]);
    const recus: Demande[] = [];
    const refus: string[] = [];
    /** Le serveur injoignable : plus rien ne revient (la connexion coupée). */
    let coupe = false;
    /** Le retard d'une réponse, faite à l'arrivée de la demande et rendue plus tard (une lecture de l'état en vol). */
    let retard: ((d: Demande) => number) | null = null;
    const LIBRES = ['GET /api/etat', 'GET /api/compte', 'POST /api/connexion/debut', 'POST /api/connexion/echanger', 'POST /api/compteur',
      'POST /api/deconnexion'];
    const repondre = (d: Demande) => {
      const r = calculer(d);
      const ms = retard?.(d) ?? 0;
      return ms > 0 && r !== null ? new Promise<NonNullable<typeof r>>((rendre) => setTimeout(() => rendre(r), ms)) : r;
    };
    const calculer = (d: Demande) => {
      recus.push(d);
      if (coupe) return null;
      const session = d.jeton !== null && valables.has(d.jeton) ? 'compte' : 'aucune';
      if (session === 'aucune' && !LIBRES.includes(d.route)) {
        refus.push(d.route);
        return erreur('non_connecte', 401);
      }
      switch (d.route) {
        case 'GET /api/etat':
          return enveloppe({ session, accordAJour: true, revelationAOuvrir: false, annonces: [], defi: null, voies: VOIES_WEB,
            message: { disponible: true, cleWeb: CLE_WEB }, parcours: session === 'compte' ? { etape: 'jeu' } : { etape: 'dehors' } });
        case 'GET /api/aujourdhui': return enveloppe(enAttendant());
        case 'GET /api/reglages': return enveloppe(REGLAGES);
        case 'GET /api/compte': return enveloppe({ but: 'connexion', pour: null, invitant: null, pseudo: null, voies: VOIES_WEB, cercleComplet: false });
        case 'POST /api/connexion/debut':
          return enveloppe({ voie: 'google', adresse: 'https://accounts.google.com/o/oauth2/v2/auth?client_id=x&scope=openid', schemaRetour: 'elenchos' });
        case 'POST /api/connexion/echanger': valables.add(NOUVEAU); return enveloppe({ etat: 'connecte', jeton: NOUVEAU });
        case 'POST /api/abonnement/web': return enveloppe({ abonne: true });
        case 'POST /api/compteur': return enveloppe({ note: true });
        case 'POST /api/deconnexion': if (d.jeton !== null) valables.delete(d.jeton); return enveloppe({ deconnecte: true });
        default: return erreur('introuvable', 404);
      }
    };
    const abonnes = () => recus.filter((d) => d.route === 'POST /api/abonnement/web').map((d) => d.jeton);
    const onglet = await ouvrirPage({ porte: 'web', api: repondre, web: { jeton: ANCIEN, notifications: 'accordees', sourdeAuStockage: !o.visibles } });
    const erreursIcone: string[] = [];
    try {
      await attendreEcran(onglet.page, 'en_attendant');
      await attendre(() => abonnes().length === 1);
      if (avant) await avant(onglet.page);
      if (o.ancienneVivante) await onglet.page.evaluate("localStorage.removeItem('elenchos.jeton')");
      else valables.delete(ANCIEN);
      const icone = await onglet.contexte.newPage();
      icone.on('pageerror', (e) => erreursIcone.push(e.message));
      await icone.goto(`${onglet.adresse}/jouer/`, { waitUntil: 'load' });
      await attendreEcran(icone, 'accueil');
      await icone.getByRole('button', { name: 'J’ai déjà un compte' }).click();
      await icone.getByRole('button', { name: 'Continuer avec Google' }).click();
      await attendreEcran(icone, 'en_attendant');
      await attendre(() => abonnes().length === 2);
      assert.deepEqual(abonnes(), [ANCIEN, NOUVEAU]);
      assert.equal(await range(icone), NOUVEAU);
      assert.equal(await retraits(onglet.page), 0, 'aucun retrait avant que l’onglet agisse');
      assert.equal(valables.has(ANCIEN), o.ancienneVivante === true);
      return {
        onglet, icone, erreursIcone, abonnes, refus, recus, valables,
        couper: (oui: boolean) => { coupe = oui; },
        retarder: (f: ((d: Demande) => number) | null) => { retard = f; },
      };
    } catch (e) {
      await onglet.fermer();
      throw e;
    }
  };

  test('porte web : après une session disparue, plus aucune demande ne porte le jeton mort ; pas de fermeture de plus au retour (seconde revue de code de D-109, constat E)', async () => {
    const srv = serveur({ depart: 'compte' });
    const o = await ouvrirPage({ porte: 'web', api: srv.repondre, web: { jeton: COMPTE, notifications: 'accordees' } });
    try {
      const page = o.page;
      await attendreEcran(page, 'en_attendant');
      await attendre(() => srv.corpsDe('POST /api/abonnement/web').length === 1);
      srv.expirer();
      await relire(page);
      await attendreEcran(page, 'accueil');
      await attendre(async () => (await retraits(page)) === 1);
      const n = srv.recus.length;
      // Le retour au premier plan, le réseau qui revient, puis un toucher : chacun fait partir des demandes.
      await page.evaluate("document.dispatchEvent(new Event('visibilitychange'))");
      await relire(page);
      await page.getByRole('button', { name: 'J’ai déjà un compte' }).click();
      await page.getByRole('button', { name: 'Continuer avec Google' }).waitFor();
      await page.waitForTimeout(600);
      const apres = srv.recus.slice(n);
      assert.ok(apres.filter((x) => x.route === 'GET /api/etat').length >= 2, `des demandes sont parties : ${apres.map((x) => x.route).join(', ')}`);
      assert.deepEqual(apres.filter((x) => x.jeton !== null).map((x) => x.route), [], 'aucune ne porte le jeton mort');
      assert.ok(!apres.some((x) => x.route === 'POST /api/deconnexion'), 'la page ne « suit » rien à son retour : elle n’a plus de jeton');
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });

  test('porte web : la même session passe de provisoire à compte, puis revient (un compte d’invité refusé) ; elle vit : le jeton rangé reste, la page le garde', async () => {
    const srv = serveur({ depart: 'provisoire' });
    const o = await ouvrirPage({ porte: 'web', api: srv.repondre, web: { jeton: PROVISOIRE, notifications: 'accordees' } });
    try {
      const page = o.page;
      await attendreEcran(page, 'entree_texte');
      const lectures = () => srv.recus.filter((x) => x.route === 'GET /api/etat');
      for (const sorte of ['compte', 'provisoire'] as const) {
        const avant = lectures().length;
        srv.basculer(sorte);
        await relire(page);
        await attendre(() => lectures().length > avant);
        await page.waitForTimeout(600);
      }
      assert.equal(await range(page), PROVISOIRE, 'le jeton rangé reste : la session n’est pas morte');
      const avant = lectures().length;
      await relire(page);
      await attendre(() => lectures().length > avant);
      assert.equal(lectures().at(-1)?.jeton, PROVISOIRE, 'la page le garde, et l’envoie');
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });

  test('porte web : l’abonnement de ce navigateur part ; rien n’est renvoyé au serveur', async () => {
    const srv = serveur({ depart: 'compte' });
    const o = await ouvrirPage({ porte: 'web', api: srv.repondre, web: { jeton: COMPTE, notifications: 'accordees' } });
    try {
      const page = o.page;
      await attendreEcran(page, 'en_attendant');
      await attendre(() => srv.corpsDe('POST /api/abonnement/web').length === 1);
      assert.deepEqual(await page.evaluate('[globalThis.__porteWeb.abonnements, globalThis.__porteWeb.desabonnements]'), [1, 0]);
      srv.expirer();
      await relire(page);
      await attendreEcran(page, 'accueil');
      await attendre(async () => (await retraits(page)) === 1);
      assert.equal(await page.evaluate("navigator.serviceWorker.getRegistration('/jouer/').then((r) => r.pushManager.getSubscription())"), null);
      assert.equal(await range(page), null, 'le jeton rangé, le sien, part aussi (la règle du 401 ; revue de code de D-109, constat 1)');
      assert.equal(srv.corpsDe('POST /api/abonnement/web').length, 1, 'rien n’est renvoyé au serveur');
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });

  test('le retrait ne fait pas attendre l’écran : un service qui ne répond pas, l’accueil vient tout de suite (B)', async () => {
    const srv = serveur({ depart: 'compte' });
    const o = await ouvrirPage({ porte: 'web', api: srv.repondre, web: { jeton: COMPTE, notifications: 'accordees', desabonnementMuet: true } });
    try {
      const page = o.page;
      await attendreEcran(page, 'en_attendant');
      await attendre(() => srv.corpsDe('POST /api/abonnement/web').length === 1);
      srv.expirer();
      const t0 = Date.now();
      await relire(page);
      await attendreEcran(page, 'accueil');
      const duree = Date.now() - t0;
      assert.ok(duree < 2500, `l’accueil au bout de ${duree} ms`);
      await attendre(async () => (await retraits(page)) === 1);
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });

  test('un abonnement demandé pendant le retrait attend sa fin (B)', async () => {
    const srv = serveur({ depart: 'compte' });
    const o = await ouvrirPage({ porte: 'web', api: srv.repondre, web: { jeton: COMPTE, notifications: 'accordees', desabonnementMuet: true } });
    try {
      const page = o.page;
      await attendreEcran(page, 'en_attendant');
      await attendre(() => srv.corpsDe('POST /api/abonnement/web').length === 1);
      srv.expirer();
      const t0 = Date.now();
      await relire(page);
      await attendreEcran(page, 'accueil');
      await attendre(async () => (await retraits(page)) === 1);
      // Le retrait attend un service muet (5 secondes au plus). La session revient : son abonnement part après lui.
      srv.retablir();
      await relire(page);
      await attendreEcran(page, 'en_attendant');
      await attendre(() => srv.corpsDe('POST /api/abonnement/web').length === 2, 10_000);
      const duree = Date.now() - t0;
      assert.ok(duree >= 4500, `l’abonnement est parti au bout de ${duree} ms, avant la fin du retrait`);
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });

  for (const [cas, range, attendus] of [
    ['un autre jeton rangé (un autre onglet, l’icône) : rien n’est retiré', AUTRE, 0],
    ['aucun jeton rangé (l’autre onglet s’est déconnecté) : le retrait se fait', null, 1],
  ] as const) {
    test(`le stockage relu avant le retrait (A) : ${cas}`, async () => {
      const srv = serveur({ depart: 'compte' });
      const o = await ouvrirPage({ porte: 'web', api: srv.repondre, web: { jeton: COMPTE, notifications: 'accordees' } });
      try {
        const page = o.page;
        await attendreEcran(page, 'en_attendant');
        await attendre(() => srv.corpsDe('POST /api/abonnement/web').length === 1);
        await page.evaluate(range === null ? "localStorage.removeItem('elenchos.jeton')" : `localStorage.setItem('elenchos.jeton', '${range}')`);
        srv.expirer();
        await relire(page);
        await attendreEcran(page, 'accueil');
        if (attendus === 1) await attendre(async () => (await retraits(page)) === 1);
        else await page.waitForTimeout(500);
        assert.equal(await retraits(page), attendus);
        assert.equal(await page.evaluate("localStorage.getItem('elenchos.jeton')"), range, 'le jeton rangé n’est pas touché');
        assert.deepEqual(o.erreurs, []);
      } finally {
        await o.fermer();
      }
    });
  }

  test('l’icône installée et un onglet de Chrome (A) : l’onglet, resté sur l’ancienne session, ne retire pas l’abonnement de la nouvelle', async () => {
    const d = await deuxPages();
    try {
      // L'onglet relit l'état : son ancienne session n'existe plus.
      await relire(d.onglet.page);
      await attendreEcran(d.onglet.page, 'accueil');
      await d.onglet.page.waitForTimeout(500);
      assert.equal(await retraits(d.onglet.page), 0, 'l’onglet ne retire pas l’abonnement de l’icône');
      assert.equal(await range(d.onglet.page), NOUVEAU);
      assert.deepEqual(d.abonnes(), [ANCIEN, NOUVEAU], 'rien d’autre n’est envoyé');
      assert.deepEqual([d.onglet.erreurs, d.erreursIcone], [[], []]);
    } finally {
      await d.onglet.fermer();
    }
  });

  describe('« Me déconnecter » vaut pour tout le navigateur ; les autres pages suivent à leur retour, ou tout de suite si elles sont visibles (D-109)', () => {
    // Le geste du joueur, touché et confirmé, déconnecte tout le navigateur, depuis n'importe quelle page : le jeton
    // rangé part, quel qu'il soit, puis l'abonnement du navigateur et la marque du garde-fou. Il ne passe plus par les
    // gardes des onglets, qui ne valent que sans geste (le refus `non_connecte`, la session disparue : plus haut, et plus
    // bas). Une autre page qui revient au premier plan et trouve le stockage sans jeton fait ce que ferait sa prochaine
    // ouverture à froid : elle ferme sa session au serveur et montre l'accueil. Une erreur de lecture du stockage ne
    // déconnecte jamais une page.
    /** Le retour au premier plan, comme quand le joueur revient à cette page. */
    const auPremierPlan = (page: Page) => page.evaluate("document.dispatchEvent(new Event('visibilitychange'))");
    /** La page lit le stockage vide. Chromium le rend à une autre page un court instant après l'effacement (seconde revue de
     *  code de D-109, constat A) : un retour joué avant pourrait encore lire l'ancien jeton. */
    const voitLeStockageVide = (page: Page) => attendre(async () => (await range(page)) === null);
    const MARQUE = 'elenchos.message-impossible';
    const marque = (page: Page) => page.evaluate(`localStorage.getItem('${MARQUE}')`) as Promise<string | null>;
    /** Moi, puis les Réglages. */
    const versLesReglages = async (page: Page) => {
      await page.getByRole('button', { name: 'Moi' }).click();
      await attendreEcran(page, 'moi');
      await page.getByRole('button', { name: /^Réglages/ }).click();
      await attendreEcran(page, 'reglages');
    };
    /** « Me déconnecter », puis sa confirmation. */
    const meDeconnecter = async (page: Page) => {
      await page.getByRole('button', { name: 'Me déconnecter' }).click();
      await attendreEcran(page, 'reglages_deconnexion');
      await page.getByRole('button', { name: 'Me déconnecter' }).click();
      await attendreEcran(page, 'accueil');
    };
    const deconnexions = (recus: Demande[]) => recus.filter((x) => x.route === 'POST /api/deconnexion').map((x) => x.jeton);

    test('dans l’onglet resté sur l’ancienne session : tout le navigateur est déconnecté, le jeton de l’icône et son abonnement compris ; l’icône montre l’accueil à son retour', async () => {
      const d = await deuxPages(async (page) => {
        await versLesReglages(page);
        await page.getByRole('button', { name: 'Me déconnecter' }).click();
        await attendreEcran(page, 'reglages_deconnexion');
      });
      try {
        const page = d.onglet.page;
        await page.getByRole('button', { name: 'Me déconnecter' }).click();
        await attendreEcran(page, 'accueil');
        await attendre(async () => (await retraits(page)) === 1);
        assert.equal(await range(page), null, 'le jeton de l’icône est effacé');
        await attendre(() => deconnexions(d.recus).length === 2);
        assert.deepEqual(deconnexions(d.recus), [ANCIEN, NOUVEAU], 'la session de l’onglet, puis celle du jeton rangé, celui de l’icône (revue de code de D-109, constat 4)');
        assert.equal(d.valables.size, 0, 'plus aucune session au serveur, avant même le retour de l’icône');
        assert.ok(!d.refus.includes('POST /api/deconnexion'), 'le serveur répond ok, sans 401');
        // L'icône, qui tient encore son jeton, la quitte à son retour au premier plan : sa fermeture trouve la session
        // déjà fermée, et le serveur répond ok.
        await voitLeStockageVide(d.icone);
        await auPremierPlan(d.icone);
        await attendreEcran(d.icone, 'accueil');
        await attendre(() => deconnexions(d.recus).length === 3);
        assert.deepEqual(deconnexions(d.recus), [ANCIEN, NOUVEAU, NOUVEAU]);
        assert.equal(await retraits(d.icone), 0, 'l’icône ne retire rien : l’onglet l’a fait');
        assert.deepEqual(d.abonnes(), [ANCIEN, NOUVEAU], 'rien d’autre n’est envoyé');
        assert.deepEqual([d.onglet.erreurs, d.erreursIcone], [[], []]);
      } finally {
        await d.onglet.fermer();
      }
    });

    test('dans une page qui a perdu son jeton (un 401 sur un interrupteur des Réglages) : le jeton rangé part quand même, puis l’abonnement et la marque', async () => {
      const d = await deuxPages(versLesReglages);
      try {
        const page = d.onglet.page;
        // « Compter mes gestes » : refusé, l'avis neutre ; l'écran reste, et la page n'a plus de jeton. Le jeton rangé,
        // celui de l'icône, reste (la garde sans geste). L'interrupteur est dans « Tes données », et « Me déconnecter »
        // sur la page principale des Réglages, depuis le lot 7 écrans (intégration 3).
        await page.getByRole('button', { name: /^Tes données/ }).click();
        await attendreEcran(page, 'tes_donnees');
        await page.getByRole('switch', { name: 'Compter mes gestes dans les totaux' }).click();
        await attendre(() => d.refus.includes('POST /api/reglages/mesures'));
        await attendre(async () => (await texte(page)).includes(m('Ça n’a pas marché')));
        assert.equal(await range(page), NOUVEAU, 'sans geste, le jeton de l’icône reste');
        await page.getByRole('button', { name: '← Réglages' }).click();
        await attendreEcran(page, 'reglages');
        // La marque du garde-fou, posée dans ce navigateur (une autre version, une autre page) : elle part aussi.
        await page.evaluate(`localStorage.setItem('${MARQUE}', 'une-version')`);
        await meDeconnecter(page);
        await attendre(async () => (await retraits(page)) === 1);
        assert.equal(await range(page), null, 'le jeton de l’icône est effacé');
        assert.equal(await marque(page), null, 'la marque part');
        await attendre(() => deconnexions(d.recus).length === 2);
        assert.deepEqual(deconnexions(d.recus), [null, NOUVEAU], 'la demande part sans jeton, puis une seconde ferme la session du jeton rangé');
        assert.equal(d.valables.size, 0, 'plus aucune session au serveur');
        // L'icône suit à son retour.
        await voitLeStockageVide(d.icone);
        await auPremierPlan(d.icone);
        await attendreEcran(d.icone, 'accueil');
        await attendre(() => deconnexions(d.recus).length === 3);
        assert.deepEqual(deconnexions(d.recus), [null, NOUVEAU, NOUVEAU]);
        assert.deepEqual([d.onglet.erreurs, d.erreursIcone], [[], []]);
      } finally {
        await d.onglet.fermer();
      }
    });

    test('deux sessions vivantes : « Me déconnecter » dans l’icône ; l’onglet, revenu au premier plan, montre l’accueil et ferme sa session au serveur, sans toucher au stockage ni à l’abonnement', async () => {
      const d = await deuxPages(undefined, { ancienneVivante: true });
      try {
        await versLesReglages(d.icone);
        await meDeconnecter(d.icone);
        await attendre(async () => (await retraits(d.icone)) === 1);
        assert.deepEqual(deconnexions(d.recus), [NOUVEAU]);
        assert.equal(await range(d.icone), null);
        // L'onglet tient toujours l'ancienne session, vivante : à son retour, il la quitte.
        assert.ok(d.valables.has(ANCIEN));
        const page = d.onglet.page;
        const avantRetour = d.recus.length;
        await voitLeStockageVide(page);
        await auPremierPlan(page);
        await attendreEcran(page, 'accueil');
        await attendre(() => deconnexions(d.recus).length === 2);
        assert.deepEqual(deconnexions(d.recus), [NOUVEAU, ANCIEN], 'l’onglet ferme sa session, avec le jeton qu’il vient d’oublier');
        assert.equal(d.valables.size, 0);
        const apres = d.recus.slice(avantRetour).filter((x) => x.route !== 'POST /api/deconnexion');
        assert.ok(apres.length > 0 && apres.every((x) => x.jeton === null), 'plus aucun jeton envoyé par l’onglet');
        await page.waitForTimeout(300);
        assert.equal(await retraits(page), 0, 'l’onglet ne retire rien');
        assert.equal(await range(page), null);
        assert.deepEqual([d.onglet.erreurs, d.erreursIcone], [[], []]);
      } finally {
        await d.onglet.fermer();
      }
    });

    test('deux sessions vivantes, le serveur injoignable au retour de l’onglet : l’écran du réseau, jamais le jeu ; plus aucun jeton envoyé ensuite', async () => {
      const d = await deuxPages(undefined, { ancienneVivante: true });
      try {
        await versLesReglages(d.icone);
        await meDeconnecter(d.icone);
        const page = d.onglet.page;
        d.couper(true);
        await voitLeStockageVide(page);
        await auPremierPlan(page);
        await attendreEcran(page, 'injoignable');
        assert.equal(await page.locator('section.ecran').count(), 1, 'un seul écran, celui du réseau : le jeu ne se montre plus');
        // La session n'a pas pu être fermée au serveur ; la page n'en a plus le jeton.
        assert.ok(d.valables.has(ANCIEN));
        d.couper(false);
        const avant = d.recus.length;
        await page.getByRole('button', { name: 'Réessayer' }).click();
        await attendreEcran(page, 'accueil');
        assert.ok(d.recus.slice(avant).every((x) => x.jeton === null), 'plus aucun jeton envoyé par l’onglet');
        // Les seules erreurs : les échanges restés sans réponse, la connexion coupée.
        assert.deepEqual([d.onglet.erreurs.filter((e) => !e.includes('net::ERR_EMPTY_RESPONSE')), d.erreursIcone], [[], []]);
      } finally {
        await d.onglet.fermer();
      }
    });

    test('dans l’onglet resté sur l’ancienne session, le stockage refuse l’effacement : l’abonnement du navigateur part quand même', async () => {
      const d = await deuxPages(async (page) => {
        await versLesReglages(page);
        await page.getByRole('button', { name: 'Me déconnecter' }).click();
        await attendreEcran(page, 'reglages_deconnexion');
      });
      try {
        const page = d.onglet.page;
        await page.evaluate("Storage.prototype.removeItem = function () { throw new DOMException('refus', 'SecurityError'); }");
        await page.getByRole('button', { name: 'Me déconnecter' }).click();
        await attendreEcran(page, 'accueil');
        await attendre(async () => (await retraits(page)) === 1);
        assert.equal(await range(page), NOUVEAU, 'le stockage n’a rien effacé');
        await attendre(() => deconnexions(d.recus).length === 2);
        assert.deepEqual(deconnexions(d.recus), [ANCIEN, NOUVEAU], 'la session du jeton resté rangé est fermée au serveur');
        assert.equal(d.valables.size, 0);
        // L'icône, qui tient ce jeton, ne trouve pas le stockage vide et ne suit pas à son retour : elle relit l'état, y
        // trouve sa session disparue, et montre l'accueil (C6, limites).
        await auPremierPlan(d.icone);
        await attendreEcran(d.icone, 'accueil');
        assert.equal(deconnexions(d.recus).length, 2, 'elle n’a pas suivi : aucune fermeture de plus');
        await attendre(async () => (await range(d.icone)) === null);
        assert.deepEqual([d.onglet.erreurs, d.erreursIcone], [[], []]);
      } finally {
        await d.onglet.fermer();
      }
    });

    test('deux sessions vivantes, celle de l’icône disparaît sans geste et l’icône relit l’état : son jeton rangé part ; l’onglet suit à son retour, au lieu de jouer sans message (revue de code de D-109, constat 1 et essai P3)', async () => {
      const d = await deuxPages(undefined, { ancienneVivante: true });
      try {
        d.valables.delete(NOUVEAU);
        await relire(d.icone);
        await attendreEcran(d.icone, 'accueil');
        await attendre(async () => (await retraits(d.icone)) === 1);
        assert.equal(await range(d.icone), null, 'le jeton mort de l’icône part, comme après un 401');
        assert.ok(d.valables.has(ANCIEN));
        await voitLeStockageVide(d.onglet.page);
        await auPremierPlan(d.onglet.page);
        await attendreEcran(d.onglet.page, 'accueil');
        await attendre(() => deconnexions(d.recus).length === 1);
        assert.deepEqual(deconnexions(d.recus), [ANCIEN], 'l’onglet ferme sa session');
        assert.equal(await retraits(d.onglet.page), 0, 'l’onglet ne retire rien : l’icône l’a fait');
        assert.deepEqual([d.onglet.erreurs, d.erreursIcone], [[], []]);
      } finally {
        await d.onglet.fermer();
      }
    });

    test('le retour signalé deux fois, `visibilitychange` puis `pageshow` (retour par « précédent ») : une seule fermeture, l’accueil (revue de code de D-109, essai P1)', async () => {
      const d = await deuxPages(undefined, { ancienneVivante: true });
      try {
        await versLesReglages(d.icone);
        await meDeconnecter(d.icone);
        const page = d.onglet.page;
        await voitLeStockageVide(page);
        await page.evaluate("document.dispatchEvent(new Event('visibilitychange')); window.dispatchEvent(new PageTransitionEvent('pageshow', { persisted: true }))");
        await attendreEcran(page, 'accueil');
        await page.waitForTimeout(600);
        assert.deepEqual(deconnexions(d.recus), [NOUVEAU, ANCIEN], 'une fermeture par page');
        assert.equal(await retraits(page), 0);
        assert.equal(await range(page), null);
        assert.deepEqual([d.onglet.erreurs, d.erreursIcone], [[], []]);
      } finally {
        await d.onglet.fermer();
      }
    });

    test('deux pages qui reviennent ensemble sur un stockage vidé : chacune ferme sa session, aucune ne retire rien (revue de code de D-109, essai P2)', async () => {
      const d = await deuxPages(undefined, { ancienneVivante: true });
      try {
        await d.icone.evaluate("localStorage.removeItem('elenchos.jeton')");
        // Chromium rend le stockage vidé à l'autre page un court instant plus tard (seconde revue de code de D-109,
        // constat A) : sans cette attente, l'onglet peut encore lire l'ancien jeton à son retour.
        await attendre(async () => (await range(d.onglet.page)) === null);
        await Promise.all([auPremierPlan(d.onglet.page), auPremierPlan(d.icone)]);
        await attendreEcran(d.onglet.page, 'accueil');
        await attendreEcran(d.icone, 'accueil');
        await attendre(() => deconnexions(d.recus).length === 2);
        await d.icone.waitForTimeout(400);
        assert.deepEqual([...deconnexions(d.recus)].sort(), [ANCIEN, NOUVEAU].sort());
        assert.equal(d.valables.size, 0);
        assert.deepEqual([await retraits(d.onglet.page), await retraits(d.icone)], [0, 0]);
        assert.deepEqual([d.onglet.erreurs, d.erreursIcone], [[], []]);
      } finally {
        await d.onglet.fermer();
      }
    });

    test('la page qui a suivi se reconnecte par Google : l’abonnement repart au serveur sans geste du joueur (revue de code de D-109, essai P5)', async () => {
      const d = await deuxPages(undefined, { ancienneVivante: true });
      try {
        await versLesReglages(d.icone);
        await meDeconnecter(d.icone);
        await attendre(async () => (await retraits(d.icone)) === 1);
        const page = d.onglet.page;
        await voitLeStockageVide(page);
        await auPremierPlan(page);
        await attendreEcran(page, 'accueil');
        await page.getByRole('button', { name: 'J’ai déjà un compte' }).click();
        await page.getByRole('button', { name: 'Continuer avec Google' }).click();
        await attendreEcran(page, 'en_attendant');
        await attendre(() => d.abonnes().length === 3);
        assert.deepEqual(d.abonnes(), [ANCIEN, NOUVEAU, NOUVEAU], 'le dernier part avec la nouvelle session, depuis l’onglet');
        assert.equal(await page.evaluate('globalThis.__porteWeb.demandes'), 0, 'rien n’est demandé au joueur');
        // L'icône, sans jeton, revient : elle ne reprend pas le jeton que l'onglet vient de ranger (C6, limites).
        await auPremierPlan(d.icone);
        await d.icone.waitForTimeout(600);
        assert.equal(await d.icone.locator('section.ecran').getAttribute('data-ecran'), 'accueil');
        assert.equal(await range(d.icone), NOUVEAU);
        assert.equal(await retraits(d.icone), 1, 'rien de plus n’est retiré');
        assert.deepEqual([d.onglet.erreurs, d.erreursIcone], [[], []]);
      } finally {
        await d.onglet.fermer();
      }
    });

    test('une lecture de l’état partie avec l’ancien jeton et revenue après que la page a suivi : elle est écartée, le jeu ne revient pas à l’écran (revue de code de D-109, constat 3)', async () => {
      const d = await deuxPages(undefined, { ancienneVivante: true });
      try {
        await versLesReglages(d.icone);
        await meDeconnecter(d.icone);
        const page = d.onglet.page;
        await voitLeStockageVide(page);
        // Chaque écran que l'onglet montre, à partir d'ici.
        await page.evaluate(`(() => {
          const vus = globalThis.__ecransVus = [];
          new MutationObserver(() => { const e = document.querySelector('#application section.ecran'); if (e) vus.push(e.dataset.ecran); })
            .observe(document.getElementById('application'), { childList: true, subtree: true });
        })()`);
        // Le retour du réseau relit l'état avec l'ancien jeton, encore vivant : la réponse, « compte », arrive 1,5 seconde
        // plus tard. Entre-temps, la page revient au premier plan et suit.
        d.retarder((x) => (x.route === 'GET /api/etat' && x.jeton === ANCIEN ? 1500 : 0));
        const refusAvant = d.refus.length;
        await page.evaluate("window.dispatchEvent(new Event('online')); document.dispatchEvent(new Event('visibilitychange'))");
        await attendreEcran(page, 'accueil');
        await attendre(() => d.recus.some((x) => x.route === 'GET /api/etat' && x.jeton === ANCIEN));
        await page.waitForTimeout(2200);
        const vus = await page.evaluate('globalThis.__ecransVus') as string[];
        assert.ok(vus.length > 0 && vus.every((e) => e === 'chargement' || e === 'accueil'), `les écrans montrés : ${vus.join(', ')}`);
        assert.deepEqual(d.refus.slice(refusAvant), [], 'aucune route du jeu demandée sans jeton');
        assert.deepEqual(deconnexions(d.recus), [NOUVEAU, ANCIEN]);
        assert.deepEqual([d.onglet.erreurs, d.erreursIcone], [[], []]);
      } finally {
        await d.onglet.fermer();
      }
    });

    test('deux pages visibles ensemble : « Me déconnecter » dans l’icône ; l’onglet suit tout de suite, sans retour au premier plan (revue de code de D-109, constat 5)', async () => {
      const d = await deuxPages(undefined, { ancienneVivante: true, visibles: true });
      try {
        await versLesReglages(d.icone);
        await meDeconnecter(d.icone);
        await attendreEcran(d.onglet.page, 'accueil');
        await attendre(() => deconnexions(d.recus).length === 2);
        assert.deepEqual([...deconnexions(d.recus)].sort(), [ANCIEN, NOUVEAU].sort(), 'chaque page ferme sa session');
        assert.equal(d.valables.size, 0);
        await attendre(async () => (await retraits(d.icone)) === 1);
        assert.equal(await retraits(d.onglet.page), 0, 'l’onglet ne retire rien : l’icône l’a fait');
        assert.deepEqual([d.onglet.erreurs, d.erreursIcone], [[], []]);
      } finally {
        await d.onglet.fermer();
      }
    });

    test('l’icône et un second onglet sur le même jeton, qui entendent tous les deux : la session meurt, l’icône relit l’état ; le second onglet suit tout de suite, l’onglet d’une autre session aussi (D-113), et rien ne boucle (seconde revue de code de D-109, constat D)', async () => {
      const d = await deuxPages(undefined, { ancienneVivante: true, visibles: true });
      try {
        // Le second onglet s'ouvre sur le jeton rangé, celui de l'icône.
        const second = await d.onglet.contexte.newPage();
        const erreursSecond: string[] = [];
        second.on('pageerror', (e) => erreursSecond.push(e.message));
        await second.goto(`${d.onglet.adresse}/jouer/`, { waitUntil: 'load' });
        await attendreEcran(second, 'en_attendant');
        const pages = [d.onglet.page, d.icone, second];
        d.valables.delete(NOUVEAU);
        await relire(d.icone);
        for (const p of pages) await attendreEcran(p, 'accueil');
        await attendre(() => deconnexions(d.recus).length === 2);
        assert.deepEqual([...deconnexions(d.recus)].sort(), [ANCIEN, NOUVEAU].sort(), 'le second onglet ferme la session morte, l’onglet la sienne');
        assert.equal(d.valables.size, 0);
        await attendre(async () => (await retraits(d.icone)) === 1);
        assert.deepEqual([await retraits(d.onglet.page), await retraits(second)], [0, 0], 'seule l’icône retire l’abonnement');
        assert.equal(await range(second), null);
        // Chaque page revient au premier plan : elle reste à l'accueil, puis plus rien ne part.
        const n0 = d.recus.length;
        for (const p of pages) await auPremierPlan(p);
        // Le calme : une seconde et demie sans demande nouvelle, en dix secondes au plus (une boucle n'y arrive jamais).
        let calme = false;
        for (let i = 0, n = -1; i < 10 && !calme; i++) {
          calme = n === d.recus.length;
          n = d.recus.length;
          if (!calme) await d.icone.waitForTimeout(1500);
        }
        const apres = d.recus.slice(n0).map((x) => `${x.route} ${x.jeton?.[0] ?? '-'}`);
        assert.ok(calme, `rien ne boucle : ${apres.join(', ')}`);
        for (const p of pages) assert.equal(await p.locator('section.ecran').getAttribute('data-ecran'), 'accueil');
        assert.equal(apres.filter((x) => x.startsWith('GET /api/etat')).length, 3, `une lecture de l’état par retour : ${apres.join(', ')}`);
        assert.ok(apres.every((x) => x.endsWith(' -')), `aucune ne porte de jeton, pas même l’icône (constat E) : ${apres.join(', ')}`);
        assert.deepEqual([d.onglet.erreurs, d.erreursIcone, erreursSecond], [[], [], []]);
      } finally {
        await d.onglet.fermer();
      }
    });

    test('« Tout effacer » en cours d’envoi dans un second onglet, « Me déconnecter » dans l’icône, sur le même jeton : l’onglet suit, puis le refus arrive ; l’écran dit « Rien n’a été effacé. » (C6, limites ; seconde revue de code de D-109, constat F)', async () => {
      const d = await deuxPages(undefined, { ancienneVivante: true, visibles: true });
      try {
        // Le second onglet s'ouvre sur le jeton rangé, celui de l'icône : une seule session pour les deux pages.
        const second = await d.onglet.contexte.newPage();
        const erreursSecond: string[] = [];
        second.on('pageerror', (e) => erreursSecond.push(e.message));
        await second.goto(`${d.onglet.adresse}/jouer/`, { waitUntil: 'load' });
        await attendreEcran(second, 'en_attendant');
        // « Tout effacer », confirmé : la demande part, et reste en chemin, retenue avant le serveur.
        let retenue: Route | null = null;
        await second.route('**/api/tout-effacer', (route) => { retenue = route; });
        await versLesReglages(second);
        await second.getByRole('button', { name: 'Tout effacer' }).click();
        await attendreEcran(second, 'effacer');
        await second.getByRole('button', { name: 'Tout effacer' }).click();
        await attendre(() => retenue !== null);
        // Pendant ce temps, « Me déconnecter » dans l'icône : la session se ferme au serveur, et le second onglet, qui
        // entend le stockage se vider, suit tout de suite.
        await versLesReglages(d.icone);
        await meDeconnecter(d.icone);
        assert.ok(!d.valables.has(NOUVEAU), 'la session est fermée au serveur avant que « Tout effacer » y arrive');
        await attendreEcran(second, 'accueil');
        // La demande arrive enfin : le serveur la refuse, sans rien effacer, et l'écran le dit, jusqu'à « Fermer ».
        await (retenue as Route | null)?.continue();
        await attendreEcran(second, 'rien_efface');
        await attendre(() => d.refus.includes('POST /api/tout-effacer'));
        const recue = d.recus.findIndex((x) => x.route === 'POST /api/tout-effacer');
        const fermee = d.recus.findIndex((x) => x.route === 'POST /api/deconnexion' && x.jeton === NOUVEAU);
        assert.ok(fermee !== -1 && recue > fermee, 'le serveur a reçu « Tout effacer » après la fermeture de la session');
        assert.equal(d.recus[recue]?.jeton, NOUVEAU, 'envoyé avec le jeton de la session, avant qu’elle se ferme');
        contient(await texte(second), ['Rien n’a été effacé.']);
        await second.waitForTimeout(300);
        assert.equal(await second.locator('section.ecran').getAttribute('data-ecran'), 'rien_efface', 'l’écran reste, sans « Fermer »');
        await second.getByRole('button', { name: 'Fermer' }).click();
        await attendreEcran(second, 'accueil');
        assert.equal(await range(second), null);
        assert.deepEqual([d.onglet.erreurs, d.erreursIcone, erreursSecond], [[], [], []]);
      } finally {
        await d.onglet.fermer();
      }
    });

    test('deux pages visibles ensemble : une page sans session ne bouge pas quand l’autre se déconnecte (elle est au milieu de « J’ai déjà un compte »), ni quand l’autre range un nouveau jeton', async () => {
      const d = await deuxPages(undefined, { ancienneVivante: true, visibles: true });
      try {
        const page = d.onglet.page;
        await versLesReglages(d.icone);
        await meDeconnecter(d.icone);
        await attendreEcran(page, 'accueil');
        // L'onglet se reconnecte : son jeton rangé ne fait rien bouger dans l'icône, restée à l'accueil (C6, limites).
        await page.getByRole('button', { name: 'J’ai déjà un compte' }).click();
        await page.getByRole('button', { name: 'Continuer avec Google' }).click();
        await attendreEcran(page, 'en_attendant');
        await attendre(() => d.abonnes().length === 3);
        await d.icone.waitForTimeout(400);
        assert.equal(await d.icone.locator('section.ecran').getAttribute('data-ecran'), 'accueil');
        // L'icône ouvre la connexion, sans jeton ; l'onglet se déconnecte : l'icône y reste.
        await d.icone.getByRole('button', { name: 'J’ai déjà un compte' }).click();
        await d.icone.getByRole('button', { name: 'Continuer avec Google' }).waitFor();
        const avant = deconnexions(d.recus).length;
        await versLesReglages(page);
        await meDeconnecter(page);
        await attendre(() => deconnexions(d.recus).length === avant + 1);
        await d.icone.waitForTimeout(600);
        assert.ok(await d.icone.getByRole('button', { name: 'Continuer avec Google' }).isVisible(), 'la connexion en cours reste à l’écran');
        assert.equal(deconnexions(d.recus).length, avant + 1, 'l’icône ne ferme rien : elle n’a pas de jeton');
        assert.deepEqual([d.onglet.erreurs, d.erreursIcone], [[], []]);
      } finally {
        await d.onglet.fermer();
      }
    });

    test('deux pages visibles ensemble : seule la clé du jeton compte ; une autre clé changée dans le stockage ne fait rien suivre', async () => {
      const d = await deuxPages(undefined, { ancienneVivante: true, visibles: true });
      try {
        const page = d.onglet.page;
        // L'onglet retire lui-même le jeton rangé, celui de l'icône : l'icône suit, l'onglet garde sa session.
        await page.evaluate("localStorage.removeItem('elenchos.jeton')");
        await attendreEcran(d.icone, 'accueil');
        await attendre(() => deconnexions(d.recus).length === 1);
        // L'icône range une autre clé (la marque du garde-fou) : l'onglet, qui tient encore sa session, ne bouge pas.
        await d.icone.evaluate(`localStorage.setItem(${JSON.stringify(MARQUE)}, 'une autre version')`);
        await page.waitForTimeout(600);
        assert.equal(await page.locator('section.ecran').getAttribute('data-ecran'), 'en_attendant');
        assert.deepEqual(deconnexions(d.recus), [NOUVEAU]);
        assert.deepEqual([d.onglet.erreurs, d.erreursIcone], [[], []]);
      } finally {
        await d.onglet.fermer();
      }
    });

    test('sans geste, une page qui tient une session vivante reste connectée à son retour : le jeton d’une autre session rangé (l’icône vient de se connecter)', async () => {
      const d = await deuxPages(undefined, { ancienneVivante: true });
      try {
        const page = d.onglet.page;
        const etats = () => d.recus.filter((x) => x.route === 'GET /api/etat' && x.jeton === ANCIEN).length;
        const avant = etats();
        await auPremierPlan(page);
        await attendre(() => etats() > avant);
        await attendreEcran(page, 'en_attendant');
        await page.waitForTimeout(300);
        assert.deepEqual(deconnexions(d.recus), [], 'rien n’est fermé');
        assert.equal(await range(page), NOUVEAU);
        assert.deepEqual([await retraits(page), await retraits(d.icone)], [0, 0]);
        assert.deepEqual([d.onglet.erreurs, d.erreursIcone], [[], []]);
      } finally {
        await d.onglet.fermer();
      }
    });

    for (const [cas, abimer, deconnectee] of [
      ['le stockage refuse la lecture : la page reste', "Storage.prototype.getItem = function () { throw new DOMException('refus', 'SecurityError'); }", false],
      ['une valeur qui n’est pas un jeton : la page reste', "localStorage.setItem('elenchos.jeton', 'pas un jeton')", false],
      ['témoin, le stockage sans jeton : la page montre l’accueil et ferme sa session', "localStorage.removeItem('elenchos.jeton')", true],
    ] as const) {
      test(`une seule page, à son retour au premier plan : ${cas}`, async () => {
        const srv = serveur({ depart: 'compte' });
        const o = await ouvrirPage({ porte: 'web', api: srv.repondre, web: { jeton: COMPTE, notifications: 'accordees' } });
        try {
          const page = o.page;
          await attendreEcran(page, 'en_attendant');
          await attendre(() => srv.corpsDe('POST /api/abonnement/web').length === 1);
          const etats = () => srv.recus.filter((x) => x.route === 'GET /api/etat').length;
          const avant = etats();
          await page.evaluate(abimer);
          await auPremierPlan(page);
          await attendre(() => etats() > avant);
          if (deconnectee) {
            await attendreEcran(page, 'accueil');
            await attendre(() => deconnexions(srv.recus).length === 1);
            assert.deepEqual(deconnexions(srv.recus), [COMPTE]);
          } else {
            await attendreEcran(page, 'en_attendant');
            await page.waitForTimeout(300);
            assert.deepEqual(deconnexions(srv.recus), [], 'rien n’est fermé');
            assert.equal(srv.recus.filter((x) => x.route === 'GET /api/etat').at(-1)?.jeton, COMPTE, 'la page garde son jeton');
          }
          assert.equal(await retraits(page), 0);
          assert.deepEqual(o.erreurs, []);
        } finally {
          await o.fermer();
        }
      });
    }

    test('après « Me déconnecter » puis une reconnexion par Google, l’abonnement repart au serveur sans geste du joueur, même si la marque du garde-fou était posée', async () => {
      const srv = serveur({ depart: 'compte' });
      const o = await ouvrirPage({ porte: 'web', api: srv.repondre, web: { jeton: COMPTE, notifications: 'accordees' } });
      try {
        const page = o.page;
        await attendreEcran(page, 'en_attendant');
        await attendre(() => srv.corpsDe('POST /api/abonnement/web').length === 1);
        // La marque de cette version, comme si le garde-fou avait jugé ce navigateur : sans « Me déconnecter » qui la
        // retire, aucun abonnement ne serait plus demandé dans cette version.
        await page.evaluate(`localStorage.setItem('${MARQUE}', document.querySelector('meta[name="elenchos-version-web"]').content)`);
        await versLesReglages(page);
        await meDeconnecter(page);
        await attendre(async () => (await retraits(page)) === 1);
        assert.equal(await marque(page), null, 'la marque part avec le geste');
        // « Retrouver ton compte » : Google, puis le jeu ; aucun toucher sur « Recevoir le message de 18h ».
        await page.getByRole('button', { name: 'J’ai déjà un compte' }).click();
        await page.getByRole('button', { name: 'Continuer avec Google' }).click();
        await attendreEcran(page, 'en_attendant');
        await attendre(() => srv.corpsDe('POST /api/abonnement/web').length === 2);
        const abonnements = srv.recus.filter((x) => x.route === 'POST /api/abonnement/web');
        assert.deepEqual(abonnements.map((x) => x.jeton), [COMPTE, COMPTE], 'le second part avec la nouvelle session');
        assert.equal(await page.evaluate('globalThis.__porteWeb.demandes'), 0, 'rien n’est demandé au joueur');
        // Le bloc, dans la carte du soir sans titre depuis le lot A : compté lui-même, et non plus par le titre « Le message
        // de 18h », parti avec lui (intégration 3).
        assert.equal(await page.locator('section.soiree').count(), 1, 'la carte du soir');
        assert.equal(await page.locator('.soiree .soiree-message').count(), 0, 'pas de bloc au compte à rebours');
        assert.deepEqual(o.erreurs, []);
      } finally {
        await o.fermer();
      }
    });

    test('iPhone (règle 0) : « Me déconnecter », un effacement du trousseau, aucune lecture, rien du navigateur', async () => {
      const srv = serveur({ depart: 'compte', iphone: true });
      const o = await ouvrirPage({ pont: { jeton: COMPTE, accord: 'granted' }, api: srv.repondre });
      try {
        const page = o.page;
        await attendreEcran(page, 'en_attendant');
        await attendre(() => srv.corpsDe('POST /api/abonnement').length === 1);
        await versLesReglages(page);
        const avant = await page.evaluate('globalThis.__fauxPont.appels.length') as number;
        await meDeconnecter(page);
        await page.waitForTimeout(300);
        assert.equal(await page.evaluate('globalThis.__fauxPont.trousseau()'), null, 'le jeton part du trousseau');
        const appels = await page.evaluate(`globalThis.__fauxPont.appels.slice(${avant})`) as string[];
        assert.deepEqual(appels.filter((a) => /Jeton$/.test(a)), ['ElenchosNatif.effacerJeton'], 'un effacement, aucune lecture');
        assert.deepEqual(deconnexions(srv.recus), [COMPTE]);
        assert.equal(await page.evaluate('typeof globalThis.__porteWeb'), 'undefined');
        assert.deepEqual(o.erreurs, []);
      } finally {
        await o.fermer();
      }
    });
  });

  describe('un 401 sur un geste de l’ancienne page : seul le jeton qu’elle a envoyé part (corrections de la revue des constats du 24, le jeton rangé)', () => {
    // Un `non_connecte` effaçait le jeton rangé, quel qu'il soit : celui de l'onglet ou de l'icône qui venait d'ouvrir
    // une nouvelle session dans le même stockage, déconnectée alors à sa prochaine ouverture. Sur la porte web, il n'est
    // effacé que s'il est encore celui que la demande a envoyé ; l'abonnement, qui est alors celui de l'autre page,
    // reste aussi. Une seule page, et l'application iPhone : rien ne change.
    /** « Moi » : `GET /api/moi`, refusé, puis l'état relu. */
    const versMoi = async (page: Page) => { await page.getByRole('button', { name: 'Moi' }).click(); };

    test('« Moi » dans l’onglet : le jeton de l’icône reste, son abonnement aussi', async () => {
      const d = await deuxPages();
      try {
        await versMoi(d.onglet.page);
        await attendre(() => d.refus.includes('GET /api/moi'));
        await attendreEcran(d.onglet.page, 'accueil');
        await d.onglet.page.waitForTimeout(500);
        assert.equal(await range(d.onglet.page), NOUVEAU, 'le jeton de l’icône reste');
        assert.equal(await retraits(d.onglet.page), 0, 'son abonnement aussi');
        assert.deepEqual(d.abonnes(), [ANCIEN, NOUVEAU]);
        assert.deepEqual([d.onglet.erreurs, d.erreursIcone], [[], []]);
      } finally {
        await d.onglet.fermer();
      }
    });

    test('« Tout effacer » dans les Réglages de l’onglet : refusé, « Rien n’a été effacé. » ; le jeton de l’icône reste, son abonnement aussi', async () => {
      const d = await deuxPages(async (page) => {
        await versMoi(page);
        await attendreEcran(page, 'moi');
        await page.getByRole('button', { name: /^Réglages/ }).click();
        await attendreEcran(page, 'reglages');
      });
      try {
        const page = d.onglet.page;
        await page.getByRole('button', { name: 'Tout effacer' }).click();
        await attendreEcran(page, 'effacer');
        await page.getByRole('button', { name: 'Tout effacer' }).click();
        await attendre(() => d.refus.includes('POST /api/tout-effacer'));
        // L'écran de fin dit le refus (tout-effacer-session-morte.md ; rien-efface.test.ts) ; « Fermer » mène à l'accueil.
        await attendreEcran(page, 'rien_efface');
        await page.waitForTimeout(500);
        assert.equal(await range(page), NOUVEAU, 'le jeton de l’icône reste');
        assert.equal(await retraits(page), 0, 'son abonnement aussi');
        await page.getByRole('button', { name: 'Fermer' }).click();
        await attendreEcran(page, 'accueil');
        assert.equal(await range(page), NOUVEAU, 'il reste encore après « Fermer »');
        assert.deepEqual([d.onglet.erreurs, d.erreursIcone], [[], []]);
      } finally {
        await d.onglet.fermer();
      }
    });

    /** Le serveur commun, où `GET /api/moi` répond 401 une fois la session perdue. */
    const perdueSurMoi = (iphone: boolean) => {
      const srv = serveur({ depart: 'compte', iphone });
      let perdue = false;
      const api = (d: Demande) => (perdue && d.route === 'GET /api/moi' ? erreur('non_connecte', 401) : srv.repondre(d));
      return { srv, api, perdre: () => { perdue = true; srv.expirer(); } };
    };

    test('témoin, une seule page : son jeton part, et l’abonnement du navigateur', async () => {
      const t = perdueSurMoi(false);
      const o = await ouvrirPage({ porte: 'web', api: t.api, web: { jeton: COMPTE, notifications: 'accordees' } });
      try {
        await attendreEcran(o.page, 'en_attendant');
        await attendre(() => t.srv.corpsDe('POST /api/abonnement/web').length === 1);
        t.perdre();
        await versMoi(o.page);
        await attendreEcran(o.page, 'accueil');
        await attendre(async () => (await retraits(o.page)) === 1);
        assert.equal(await range(o.page), null, 'le jeton part');
        assert.deepEqual(o.erreurs, []);
      } finally {
        await o.fermer();
      }
    });

    test('témoin, iPhone (règle 0) : le jeton part du trousseau, par les mêmes appels au pont', async () => {
      const t = perdueSurMoi(true);
      const o = await ouvrirPage({ pont: { jeton: COMPTE, accord: 'granted' }, api: t.api });
      try {
        const page = o.page;
        await attendreEcran(page, 'en_attendant');
        await attendre(() => t.srv.corpsDe('POST /api/abonnement').length === 1);
        const avant = await page.evaluate('globalThis.__fauxPont.appels.length') as number;
        t.perdre();
        await versMoi(page);
        await attendreEcran(page, 'accueil');
        await page.waitForTimeout(300);
        assert.equal(await page.evaluate('globalThis.__fauxPont.trousseau()'), null, 'le jeton part du trousseau');
        const appels = await page.evaluate(`globalThis.__fauxPont.appels.slice(${avant})`) as string[];
        assert.deepEqual(appels.filter((a) => /Jeton$/.test(a)), ['ElenchosNatif.effacerJeton'], 'un effacement, aucune lecture');
        assert.equal(await page.evaluate('typeof globalThis.__porteWeb'), 'undefined');
        assert.deepEqual(o.erreurs, []);
      } finally {
        await o.fermer();
      }
    });
  });

  test('iPhone : le même chemin n’appelle rien de natif, et rien ne part (règle 0)', async () => {
    const srv = serveur({ depart: 'compte', iphone: true });
    const o = await ouvrirPage({ pont: { jeton: COMPTE, accord: 'granted' }, api: srv.repondre });
    try {
      const page = o.page;
      await attendreEcran(page, 'en_attendant');
      await attendre(() => srv.corpsDe('POST /api/abonnement').length === 1);
      const avant = await page.evaluate('globalThis.__fauxPont.appels.length') as number;
      srv.expirer();
      await relire(page);
      await attendreEcran(page, 'accueil');
      await page.waitForTimeout(300);
      assert.deepEqual(await page.evaluate(`globalThis.__fauxPont.appels.slice(${avant})`), [], 'aucun appel au pont');
      assert.equal(srv.corpsDe('POST /api/abonnement').length, 1, 'rien ne part');
      assert.equal(srv.recus.filter((d) => d.route === 'POST /api/abonnement/web').length, 0);
      assert.equal(await page.evaluate('typeof globalThis.__porteWeb'), 'undefined', 'aucun faux du navigateur');
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });
});

describe('le harnais de la porte web (revue de code de l’intégration du 24 décembre 2026, constat 4)', () => {
  // `remplacer`, `ecran` et `echelle` ne valent que pour la page embarquée. Avec `porte: 'web'`, le harnais les
  // ignorait en silence : un test aurait passé sans avoir essayé sa variante. Il les refuse, avant d'ouvrir quoi que ce
  // soit (si une page s'ouvre quand même, elle est refermée, et le test échoue).
  const OPTIONS = {
    remplacer: [{ fichier: 'ecrans/moi.js', de: 'a', par: 'b' }],
    ecran: { width: 393, height: 852 },
    echelle: 2,
  } as const;
  for (const [nom, valeur] of Object.entries(OPTIONS)) {
    test(`« ${nom} » avec porte: 'web' : refusé, nommé dans l’erreur`, async () => {
      const issue = await ouvrirPage({ porte: 'web', api: () => null, [nom]: valeur }).then((ouverte) => ({ ouverte }), (erreur: unknown) => ({ erreur }));
      if ('ouverte' in issue) {
        await issue.ouverte.fermer();
        assert.fail(`« ${nom} » a été ignoré en silence`);
      }
      assert.ok(issue.erreur instanceof Error);
      assert.match(issue.erreur.message, new RegExp(`\\b${nom}\\b`));
    });
  }

  test('« sansLesGestes » vide : refusé avant d’ouvrir quoi que ce soit (revue du troisième tour, remarque 4)', async () => {
    const issue = await ouvrirPage({ porte: 'web', api: () => null, web: { sansLesGestes: [] } }).then((ouverte) => ({ ouverte }), (erreur: unknown) => ({ erreur }));
    if ('ouverte' in issue) {
      await issue.ouverte.fermer();
      assert.fail('« sansLesGestes: [] » a été accepté sans rien retirer');
    }
    assert.ok(issue.erreur instanceof Error);
    assert.match(issue.erreur.message, /sansLesGestes vide/);
  });

  test('« sansLesGestes » : un geste que le pont n’a pas fait lever le fichier, nommé ; la page ne se dessine pas', async () => {
    // Sinon un test du chevauchement passerait sans avoir rien retiré (revue des corrections de l'intégration 1, constat A).
    const o = await ouvrirPage({ porte: 'web', api: serveur({ depart: 'compte' }).repondre, web: { jeton: COMPTE, sansLesGestes: ['pasUnGeste'] } });
    try {
      await attendre(async () => o.erreurs.length > 0);
      assert.deepEqual(o.erreurs, ['erreur de la page : harnais : pas de geste pasUnGeste']);
      assert.equal(await o.page.locator('section.ecran').count(), 0);
    } finally {
      await o.fermer();
    }
  });

  test('témoin : sans ces options, la porte web s’ouvre', async () => {
    const o = await ouvrirPage({ porte: 'web', api: serveur({ depart: 'compte' }).repondre, web: { jeton: COMPTE } });
    try {
      await attendreEcran(o.page, 'en_attendant');
    } finally {
      await o.fermer();
    }
  });
});
