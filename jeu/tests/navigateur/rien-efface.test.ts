// « Rien n'a été effacé. » (avis de Juridique et d'UX, docs/etape-6/rapports/tout-effacer-session-morte.md ; CONTRAT.md,
// 2.12 et partie 6), dans Chromium, avec un répondeur à la place du serveur. Un effacement touché sur une session morte
// est refusé par le serveur (`non_connecte`, avant tout effacement), et ce refus est juste. L'écran de fin le dit, à la
// place de « C'est effacé. », dans la même forme, avec le même « Fermer », vers l'accueil. Chaque chemin, sur l'iPhone
// (la page embarquée, le faux pont de Capacitor) et dans Chrome (la porte web) :
// - « Tout effacer » d'un compte (reglages.js, `toutEffacer`), par ses trois entrées : les Réglages, le refus d'une
//   nouvelle carte, l'écran d'arrêt. Le titre reçoit la main (VoiceOver le lit en premier). Depuis les Réglages, ce que
//   dit la phrase est vrai : « J'ai déjà un compte », la connexion, puis de nouveau « Tout effacer », qui efface ;
// - « Effacer mes réponses » d'un joueur provisoire : depuis le refus d'une nouvelle carte (entree.js), depuis l'écran
//   du compte et depuis « Ce cercle est complet » (compte.js, `effacerMesReponses`), et depuis « Ce lien ne marche
//   plus », le défi arrêté (defi-arrete.js, `effacer` ; intégration 3, partie 4) ;
// - D-109 tient : dans Chrome, l'abonnement du navigateur et la marque du garde-fou partent sur ce chemin, puis
//   l'abonnement revient à la reconnexion, sans geste du joueur. Le jeton rangé d'une autre session, lui, reste
//   (porte-web.test.ts, « un 401 sur un geste de l'ancienne page ») ;
// - témoins : les autres refus (le réseau, une erreur du serveur) gardent leur écran, la confirmation et son avis ;
// - le cas incertain (revue de code de « Rien n'a été effacé », constat 1 ; docs/etape-6/rapports/
//   tout-effacer-cas-incertain.md) : le premier envoi efface tout, mais sa réponse se perd ; le joueur réessaie, et le
//   refus qui suit ne prouve plus rien. L'écran ne dit pas « Rien n'a été effacé. », mais qu'on ne sait pas.
// Chaque écran de fin d'un refus tient d'un bloc en 375 × 667, sans défiler (D-112).
// Les mots eux-mêmes, mot pour mot ceux d'UX : tests/interface/textes.test.ts. Chaque écran passe les vérifications
// communes (rien ne déborde, le geste principal se voit, 44 px, un nom pour chaque bouton, aucun « % ») ; sur la porte
// web, aucun mot de l'iPhone.

import assert from 'node:assert/strict';
import { after, describe, test } from 'node:test';
import type { Page } from 'playwright-core';
import type { Aujourdhui, BilanEntree, CarteAccord, EcranCompte, Etat, Reglages, Visage } from '../../src/contrat.ts';
import { ADRESSE, attendreEcran, attendreEcranCharge, enveloppe, erreur, fermerLesNavigateurs, ouvrirPage, verifierEcran, type Demande, type PageOuverte } from './harnais.ts';

after(fermerLesNavigateurs);

type Porte = 'iphone' | 'web';
const PORTES: readonly Porte[] = ['iphone', 'web'];

const COMPTE = 'C'.repeat(43);
const NOUVEAU = 'D'.repeat(43);
const PROVISOIRE = 'P'.repeat(43);
const CLE_WEB = Buffer.from(Uint8Array.from({ length: 65 }, (_x, i) => (i === 0 ? 4 : i))).toString('base64url');
const CODE_APPLE = 'code.apple.k7';
const THOMAS: Visage = { id: 'm-thomas', pseudo: 'Thomas', rond: 'T' };
const CARTE: CarteAccord = {
  version: '2', empreinte: 'e'.repeat(64), titre: 'Avant ta première réponse',
  paragraphes: ['Tes réponses révèlent tes opinions politiques.', 'Seul ton cercle les voit.', 'Elenchos est publié à titre personnel par Prénom Nom.'],
};
const CURSEURS = (['S', 'EM', 'SR'] as const).map((tension) => ({ tension, net: false, centre: 500, largeur: 900 }));
const BILAN: BilanEntree = { mode: 'invite', curseurs: CURSEURS, barre: { crans: 3, total: 60 }, autre: THOMAS, forme: 'score', trouves: 2, surprises: 1 };
const EN_ATTENDANT: Aujourdhui = {
  jour: 'jeudi', repere: { deviner: 'fait', repondre: 'fait', cercles: [] }, bandeau: null, arrivee: null, revoirRevelation: null,
  etape: { type: 'en_attendant', phraseDuJour: 'Aujourd’hui, tu as fait passer la sécurité avant la liberté.', compteARebours: 'revelation', dejaJoue: [] },
};
const MARQUE = 'elenchos.message-impossible';

/** Les mots d'UX (tout-effacer-session-morte.md, partie 2), tels que l'écran les montre, espaces insécables ramenées. */
const TITRE = 'Rien n’a été effacé.';
const PHRASE_COMPTE = 'La connexion à ton compte avait pris fin : touche « J’ai déjà un compte » pour te reconnecter, puis de nouveau « Tout effacer ».';
const PHRASE_PROVISOIRE = 'Tes réponses s’effacent quand même d’elles-mêmes au bout de 7 jours : tu n’as rien à faire.';
/** Le cas incertain (tout-effacer-cas-incertain.md, partie 1) : un compte, puis un joueur provisoire. */
const INCERTAIN_COMPTE = ['On ne sait pas si c’est effacé.',
  'Pour le savoir, touche « J’ai déjà un compte » : si le jeu ne trouve aucun compte, tout est effacé ; sinon, touche de nouveau « Tout effacer ».'];
const INCERTAIN_PROVISOIRE = ['C’est effacé, ou ça le sera.',
  'Si ce n’est pas déjà fait, tes réponses s’effacent d’elles-mêmes au bout de 7 jours : tu n’as rien à faire.'];

/** D'où part l'effacement. Un compte : les Réglages, le refus d'une nouvelle carte, l'écran d'arrêt. Un joueur
 *  provisoire : le refus d'une nouvelle carte (entree.js), l'écran du compte, « Ce cercle est complet » (compte.js), le
 *  défi arrêté (defi-arrete.js). */
type Entree = 'reglages' | 'carte' | 'fin_du_test' | 'provisoire_carte' | 'provisoire_compte' | 'provisoire_complet' | 'provisoire_arrete';

/**
 * Le serveur joué : une session vivante, que `tuer` fait disparaître (échue entre la confirmation ouverte et le toucher).
 * Comme le vrai (routes/reglages.ts), `POST /api/tout-effacer` sans session valable répond `non_connecte` (401) avant
 * tout effacement ; toute route qui demande une session aussi. `panne` : le témoin d'un autre refus, sur
 * `POST /api/tout-effacer` seulement. `perdre` : le premier effacement accepté se fait, mais sa réponse se perd (une
 * réponse illisible, que client.js traite comme rien de revenu : la sonde S1 de la revue). `tenir` : la réponse de
 * `POST /api/tout-effacer` attend que la promesse se tienne (la sonde S2) ; avec `apres`, l'effacement est fait avant,
 * et seule la réponse attend. `appleSeule` : sur l'iPhone, Apple est la seule voie (« Me connecter » ouvre alors
 * la feuille d'Apple tout de suite, app.js, `connexionApple`, qui range la session par `changerJeton` ; sinon
 * « Retrouver ton compte », compte.js, par `rangerJeton`). La connexion (Apple sur l'iPhone, Google dans
 * Chrome) ouvre une nouvelle session ; un lien d'invitation est mort (`expire`). `premier` : le premier envoi de
 * `POST /api/tout-effacer` répond cette erreur ; avec `efface`, l'effacement s'est fait avant (la base perdue au moment
 * de valider, puis le second passage en échec : routes/reglages.ts).
 */
function serveur(porte: Porte, entree: Entree, o: {
  panne?: 'reseau' | 'erreur_serveur'; perdre?: boolean; tenir?: { promesse: Promise<void>; apres?: boolean }; appleSeule?: boolean;
  premier?: { erreur: 'erreur_serveur' | 'trop_de_demandes'; efface: boolean };
} = {}) {
  const provisoire = entree.startsWith('provisoire');
  const web = porte === 'web';
  const valables = new Map<string, 'compte' | 'provisoire'>([[provisoire ? PROVISOIRE : COMPTE, provisoire ? 'provisoire' : 'compte']]);
  const recus: Demande[] = [];
  let effaces = 0;
  /** La carte attend l'accord (une nouvelle version) : seulement pour la session de départ. */
  const carte = entree === 'carte' || entree === 'provisoire_carte';
  const voies = web ? { apple: false, google: true, email: false } : { apple: true, google: !o.appleSeule, email: false };
  const reglages: Reglages = {
    pseudo: 'Hélène', voie: web ? 'google' : 'apple', cercles: [{ id: 'c-famille', nom: 'Famille' }], message: { actif: true }, mesures: { compter: true },
    finDuTest: null,
  };
  const etat = (jeton: string | null, session: Etat['session']): Etat => ({
    session, accordAJour: !(carte && jeton !== NOUVEAU && session !== 'aucune'), revelationAOuvrir: false, annonces: [], defi: null, voies,
    message: session === 'compte' ? (web ? { disponible: true, cleWeb: CLE_WEB } : { disponible: true }) : { disponible: false },
    parcours: session === 'aucune' ? { etape: 'dehors' } : session === 'compte' ? { etape: 'jeu' }
      : entree === 'provisoire_carte' ? { etape: 'entree', mode: 'invite', invitant: THOMAS, faits: 1 }
        : entree === 'provisoire_arrete' ? { etape: 'defi_arrete' } : { etape: 'entree_finie', mode: 'invite' },
    finDuTest: entree === 'fin_du_test' && jeton === COMPTE && session === 'compte' ? 'mercredi 31\u00a0mars' : null,
  });
  const compte = (session: Etat['session']): EcranCompte => (session === 'provisoire'
    ? { but: 'creation', pour: 'invite', invitant: THOMAS, pseudo: null, voies, cercleComplet: entree === 'provisoire_complet' }
    : { but: 'connexion', pour: null, invitant: null, pseudo: null, voies, cercleComplet: false });
  const LIBRES = new Set(['GET /api/etat', 'GET /api/droits', 'GET /api/compte', 'POST /api/connexion/debut', 'POST /api/connexion/apple',
    'POST /api/connexion/echanger', 'POST /api/compteur', 'POST /api/deconnexion', 'POST /api/lien']);
  const repondre = async (d: Demande) => {
    recus.push(d);
    if (d.route === 'POST /api/tout-effacer' && o.tenir && !o.tenir.apres) await o.tenir.promesse;
    const session = d.jeton === null ? 'aucune' : valables.get(d.jeton) ?? 'aucune';
    if (d.route === 'POST /api/tout-effacer' && session !== 'aucune' && o.panne) return o.panne === 'reseau' ? null : erreur('erreur_serveur', 500);
    if (d.route === 'POST /api/tout-effacer' && session !== 'aucune' && o.premier && recus.filter((x) => x.route === d.route).length === 1) {
      if (o.premier.efface) {
        if (d.jeton !== null) valables.delete(d.jeton);
        effaces += 1;
      }
      return o.premier.erreur === 'erreur_serveur' ? erreur('erreur_serveur', 500) : erreur('trop_de_demandes', 429);
    }
    if (session === 'aucune' && !LIBRES.has(d.route)) return erreur('non_connecte', 401);
    switch (d.route) {
      case 'GET /api/etat': return enveloppe(etat(d.jeton, session));
      case 'GET /api/aujourdhui': return enveloppe(EN_ATTENDANT);
      case 'GET /api/reglages': return session === 'compte' ? enveloppe(reglages) : erreur('etape_incorrecte', 409);
      case 'GET /api/accord': return enveloppe(CARTE);
      case 'GET /api/entree': return enveloppe(entree === 'provisoire_carte' ? { etat: 'texte', mode: 'invite', invitant: THOMAS, rang: 2,
        texte: { id: 'T02', titre: 'Un texte inventé', lignes: ['Une ligne.', 'Une autre.', 'Une dernière.'], raisons: [1, 2, 3, 4].map((rang) => ({ rang: rang as 1, texte: `Raison ${rang}.` })) },
        reprise: null } : { etat: 'finie' });
      case 'GET /api/entree/bilan': return enveloppe(BILAN);
      case 'GET /api/compte': return enveloppe(compte(session));
      case 'POST /api/connexion/debut':
        return enveloppe(web ? { voie: 'google', adresse: 'https://accounts.google.com/o/oauth2/v2/auth?client_id=x&scope=openid', schemaRetour: 'elenchos' }
          : { voie: 'apple', nonce: 'n'.repeat(43) });
      case 'POST /api/connexion/apple': case 'POST /api/connexion/echanger':
        valables.set(NOUVEAU, 'compte');
        return enveloppe({ etat: 'connecte', jeton: NOUVEAU });
      case 'POST /api/abonnement': case 'POST /api/abonnement/web': return enveloppe({ abonne: true });
      case 'POST /api/compteur': case 'POST /api/vu': return enveloppe({ note: true });
      case 'POST /api/deconnexion': if (d.jeton !== null) valables.delete(d.jeton); return enveloppe({ deconnecte: true });
      case 'POST /api/lien': return enveloppe({ etat: 'expire', invitant: 'Thomas' });
      case 'POST /api/tout-effacer':
        if (d.jeton !== null) valables.delete(d.jeton);
        effaces += 1;
        if (o.perdre && effaces === 1) return { statut: 502, corps: 'réponse perdue' };
        if (o.tenir?.apres) await o.tenir.promesse;
        return enveloppe({ efface: true, voie: session === 'compte' ? reglages.voie : null, revoque: false });
      default: return erreur('introuvable', 404);
    }
  };
  return {
    repondre, recus,
    /** La session meurt sans geste de la page : échue, entre la confirmation ouverte et le toucher. */
    tuer: () => { valables.clear(); },
    effaces: () => effaces,
    jetons: (route: string) => recus.filter((x) => x.route === route).map((x) => x.jeton),
  };
}

const m = (s: string) => s.replace(/[\u00a0\u202f]/g, ' ').replace(/\s+/g, ' ').trim();
const texte = async (page: Page) => m(await page.locator('#application').innerText()).toLowerCase();

async function attendre(condition: () => Promise<boolean> | boolean, delaiMs = 8000): Promise<void> {
  const fin = Date.now() + delaiMs;
  while (!(await condition())) {
    if (Date.now() > fin) throw new Error('condition jamais remplie');
    await new Promise((r) => setTimeout(r, 50));
  }
}

async function verifie(page: Page, porte: Porte, ecran: string): Promise<void> {
  await attendreEcranCharge(page, ecran);
  assert.deepEqual(await verifierEcran(page), [], ecran);
  if (porte === 'web') {
    const tout = await texte(page);
    for (const x of ['iphone', 'ipad', 'app store', 'apple', 'android']) assert.ok(!tout.includes(x), `« ${x} » sur ${ecran} : « ${tout} »`);
  }
}

/** D-112 : l'écran tient d'un bloc en 375 × 667 (l'iPhone SE), sans défiler, ni la page, ni une zone de l'écran. Rend
 *  les défauts ; la taille de la fenêtre est remise ensuite. */
async function tientDUnBloc(page: Page): Promise<string[]> {
  const avant = page.viewportSize();
  await page.setViewportSize({ width: 375, height: 667 });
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
      if (b && (b.bottom > innerHeight + 1 || b.top < -1)) d.push('l’écran sort de la fenêtre');
      return d;
    })()`) as string[];
  } finally {
    if (avant !== null) await page.setViewportSize(avant);
  }
}

/** L'écran de fin, lu tel qu'il se montre : son titre, ses phrases, ses boutons ; et ce qui a la main. */
async function lireEcranDeFin(page: Page): Promise<{ titre: string; phrases: string[]; boutons: string[]; titreALaMain: boolean }> {
  const l = await page.evaluate(`(() => {
    const s = document.querySelector('section.ecran');
    const t = s.querySelector('h1');
    return {
      titre: t ? t.textContent : '',
      phrases: [...s.querySelectorAll('.corps p')].map((x) => x.textContent),
      boutons: [...s.querySelectorAll('button')].map((x) => x.textContent),
      titreALaMain: t !== null && document.activeElement === t,
    };
  })()`) as { titre: string; phrases: string[]; boutons: string[]; titreALaMain: boolean };
  return { ...l, titre: m(l.titre), phrases: l.phrases.map(m), boutons: l.boutons.map(m) };
}

/** Ouvre la page sur la session de départ ; pour un compte, attend l'abonnement envoyé à l'ouverture. */
async function ouvrir(porte: Porte, srv: ReturnType<typeof serveur>, provisoire: boolean): Promise<PageOuverte> {
  const jeton = provisoire ? PROVISOIRE : COMPTE;
  const o = porte === 'web'
    ? await ouvrirPage({ porte: 'web', api: srv.repondre, web: { jeton, notifications: 'accordees' } })
    : await ouvrirPage({
      api: srv.repondre,
      pont: { jeton, accord: 'granted', autorisation: { issue: 'code', codeAutorisation: CODE_APPLE }, connexion: { issue: 'jeton', jetonIdentite: 'jeton.apple.k7' } },
    });
  if (!provisoire) await attendre(() => srv.recus.some((x) => x.route === (porte === 'web' ? 'POST /api/abonnement/web' : 'POST /api/abonnement')));
  return o;
}

/** De l'ouverture à la confirmation de l'effacement ; rend le nom de l'écran de confirmation et le bouton qui efface. */
async function versLaConfirmation(page: Page, porte: Porte, entree: Entree): Promise<{ confirmation: string; bouton: string }> {
  switch (entree) {
    case 'reglages':
      // L'onglet Moi, d'où que l'on parte : Aujourd'hui à l'ouverture ; après une reconnexion sur l'iPhone, l'onglet
      // ouvert avant, Moi.
      await page.getByRole('button', { name: 'Moi' }).click();
      await attendreEcran(page, 'moi');
      await page.getByRole('button', { name: /^Réglages/ }).click();
      await attendreEcranCharge(page, 'reglages');
      await page.getByRole('button', { name: 'Tout effacer' }).click();
      return { confirmation: 'effacer', bouton: 'Tout effacer' };
    case 'fin_du_test':
      await attendreEcranCharge(page, 'fin_du_test');
      await page.getByRole('button', { name: 'Tout effacer dès maintenant' }).click();
      return { confirmation: 'effacer', bouton: 'Tout effacer' };
    case 'carte':
      await attendreEcranCharge(page, 'entree_carte');
      await page.getByRole('button', { name: 'Non merci' }).click();
      await attendreEcran(page, 'entree_refus');
      await page.getByRole('button', { name: 'Tout effacer' }).click();
      return { confirmation: 'effacer', bouton: 'Tout effacer' };
    case 'provisoire_carte':
      await attendreEcranCharge(page, 'entree_carte');
      await page.getByRole('button', { name: 'Non merci' }).click();
      await attendreEcran(page, 'entree_refus');
      await page.getByRole('button', { name: 'Effacer mes réponses' }).click();
      return { confirmation: 'entree_effacer', bouton: 'Effacer' };
    case 'provisoire_compte':
      await attendreEcranCharge(page, 'entree_bilan');
      await page.getByRole('button', { name: 'Créer mon compte' }).click();
      await attendreEcranCharge(page, 'compte');
      await page.getByRole('button', { name: 'Effacer mes réponses' }).click();
      return { confirmation: 'compte_effacer', bouton: 'Effacer' };
    case 'provisoire_complet':
      await attendreEcranCharge(page, 'entree_bilan');
      await page.getByRole('button', { name: 'Créer mon compte' }).click();
      await attendreEcranCharge(page, 'compte_complet');
      await page.getByRole('button', { name: 'Les effacer maintenant' }).click();
      return { confirmation: 'compte_effacer', bouton: 'Effacer' };
    case 'provisoire_arrete':
      await attendreEcranCharge(page, 'defi_arrete');
      await page.getByRole('button', { name: 'Effacer mes réponses' }).click();
      return { confirmation: 'defi_arrete_effacer', bouton: 'Effacer' };
  }
}

/** Ce qui reste du jeton dans l'appareil : le trousseau de l'iPhone, ou le stockage du navigateur. */
const jetonRange = (o: PageOuverte, porte: Porte) => o.page.evaluate(porte === 'web' ? "localStorage.getItem('elenchos.jeton')" : 'globalThis.__fauxPont.trousseau()') as Promise<string | null>;
const retraits = (page: Page) => page.evaluate('globalThis.__porteWeb.desabonnements') as Promise<number>;
const marque = (page: Page) => page.evaluate(`localStorage.getItem('${MARQUE}')`) as Promise<string | null>;
/** La marque du garde-fou de cette version, comme si le garde-fou avait jugé ce navigateur : sans un geste qui la
 *  retire, plus aucun abonnement ne serait demandé dans cette version (D-099 point 2, D-109 point 2). */
const poserLaMarque = (page: Page) => page.evaluate(`localStorage.setItem('${MARQUE}', document.querySelector('meta[name="elenchos-version-web"]').content)`);

const ENTREES: readonly { entree: Entree; nom: string; ecran: string; phrase: string }[] = [
  { entree: 'reglages', nom: '« Tout effacer » d’un compte, depuis les Réglages', ecran: 'rien_efface', phrase: PHRASE_COMPTE },
  { entree: 'carte', nom: '« Tout effacer » d’un compte, depuis le refus d’une nouvelle carte', ecran: 'rien_efface', phrase: PHRASE_COMPTE },
  { entree: 'fin_du_test', nom: '« Tout effacer » d’un compte, depuis l’écran d’arrêt', ecran: 'rien_efface', phrase: PHRASE_COMPTE },
  { entree: 'provisoire_carte', nom: '« Effacer mes réponses » d’un joueur provisoire, depuis le refus d’une nouvelle carte', ecran: 'entree_rien_efface', phrase: PHRASE_PROVISOIRE },
  { entree: 'provisoire_compte', nom: '« Effacer mes réponses » d’un joueur provisoire, depuis l’écran du compte', ecran: 'compte_rien_efface', phrase: PHRASE_PROVISOIRE },
  { entree: 'provisoire_complet', nom: '« Effacer mes réponses » d’un joueur provisoire, depuis « Ce cercle est complet »', ecran: 'compte_rien_efface', phrase: PHRASE_PROVISOIRE },
  { entree: 'provisoire_arrete', nom: '« Effacer mes réponses » d’un joueur provisoire, depuis « Ce lien ne marche plus »', ecran: 'defi_arrete_rien_efface', phrase: PHRASE_PROVISOIRE },
];

describe('un effacement refusé faute de session : l’écran de fin dit « Rien n’a été effacé. »', () => {
  for (const porte of PORTES) {
    for (const { entree, nom, ecran, phrase } of ENTREES) {
      test(`${porte === 'web' ? 'Chrome' : 'iPhone'} : ${nom}`, async () => {
        const provisoire = entree.startsWith('provisoire');
        const srv = serveur(porte, entree);
        const o = await ouvrir(porte, srv, provisoire);
        try {
          const page = o.page;
          const { confirmation, bouton } = await versLaConfirmation(page, porte, entree);
          await verifie(page, porte, confirmation);
          if (porte === 'web') await poserLaMarque(page);
          // La session meurt, la confirmation ouverte ; puis le toucher.
          srv.tuer();
          await page.getByRole('button', { name: bouton, exact: true }).click();
          await verifie(page, porte, ecran);
          const fin = await lireEcranDeFin(page);
          assert.deepEqual([fin.titre, fin.phrases, fin.boutons], [TITRE, [phrase], ['Fermer']], 'le titre, la phrase, « Fermer », rien d’autre');
          await attendre(async () => (await lireEcranDeFin(page)).titreALaMain);
          assert.deepEqual(await tientDUnBloc(page), [], 'D-112, 375 × 667');
          // Le refus du serveur, avant tout effacement ; un seul envoi.
          assert.deepEqual(srv.jetons('POST /api/tout-effacer'), [provisoire ? PROVISOIRE : COMPTE]);
          assert.equal(srv.effaces(), 0, 'rien n’est effacé');
          if (!provisoire && porte === 'iphone') {
            assert.ok((await page.evaluate('globalThis.__fauxPont.appels') as string[]).includes('ElenchosNatif.autorisationApple'),
              'la fenêtre d’Apple a demandé sa confirmation, juste avant');
          }
          // Le jeton part de l'appareil ; dans Chrome, la marque du garde-fou aussi, et l'abonnement du navigateur d'un
          // compte (D-109 point 2).
          assert.equal(await jetonRange(o, porte), null, 'le jeton part');
          if (porte === 'web') {
            await attendre(async () => (await marque(page)) === null);
            if (!provisoire) await attendre(async () => (await retraits(page)) === 1);
          }
          // « Fermer » : l'accueil, où est « J'ai déjà un compte » ; plus aucun jeton envoyé.
          const avant = srv.recus.length;
          await page.getByRole('button', { name: 'Fermer' }).click();
          await verifie(page, porte, 'accueil');
          assert.ok((await texte(page)).includes('j’ai déjà un compte'));
          assert.ok(srv.recus.slice(avant).every((x) => x.jeton === null), 'plus aucun jeton envoyé');
          assert.deepEqual(o.refusees, []);
          assert.deepEqual(o.erreurs, []);
        } finally {
          await o.fermer();
        }
      });
    }
  }
});

describe('la phrase dit vrai : « J’ai déjà un compte », la connexion, puis de nouveau « Tout effacer » (D-109 tient)', () => {
  for (const porte of PORTES) {
    test(`${porte === 'web' ? 'Chrome' : 'iPhone'} : après « Rien n’a été effacé. », la reconnexion${porte === 'web' ? ' rend l’abonnement du navigateur sans geste,' : ''} et le second « Tout effacer » efface`, async () => {
      const srv = serveur(porte, 'reglages');
      const o = await ouvrir(porte, srv, false);
      try {
        const page = o.page;
        await versLaConfirmation(page, porte, 'reglages');
        await attendreEcranCharge(page, 'effacer');
        if (porte === 'web') await poserLaMarque(page);
        srv.tuer();
        await page.getByRole('button', { name: 'Tout effacer', exact: true }).click();
        await attendreEcranCharge(page, 'rien_efface');
        if (porte === 'web') {
          await attendre(async () => (await retraits(page)) === 1);
          assert.equal(await marque(page), null, 'la marque part sur ce chemin');
        }
        await page.getByRole('button', { name: 'Fermer' }).click();
        await attendreEcran(page, 'accueil');
        // « J'ai déjà un compte » : Apple sur l'iPhone, Google dans Chrome (la page part chez Google et revient).
        await page.getByRole('button', { name: 'J’ai déjà un compte' }).click();
        await page.getByRole('button', { name: porte === 'web' ? 'Continuer avec Google' : 'Se connecter avec Apple' }).click();
        const abonnement = porte === 'web' ? 'POST /api/abonnement/web' : 'POST /api/abonnement';
        await attendre(() => srv.jetons(abonnement).length === 2);
        assert.deepEqual(srv.jetons(abonnement), [COMPTE, NOUVEAU], 'l’abonnement repart avec la nouvelle session');
        if (porte === 'web') assert.equal(await page.evaluate('globalThis.__porteWeb.demandes'), 0, 'rien n’est demandé au joueur');
        // De nouveau « Tout effacer » : cette fois, c'est effacé.
        await versLaConfirmation(page, porte, 'reglages');
        await attendreEcranCharge(page, 'effacer');
        await page.getByRole('button', { name: 'Tout effacer', exact: true }).click();
        await verifie(page, porte, 'efface');
        const fin = await lireEcranDeFin(page);
        assert.equal(fin.titre, 'C’est effacé.');
        assert.equal(srv.effaces(), 1);
        assert.deepEqual(srv.jetons('POST /api/tout-effacer'), [COMPTE, NOUVEAU]);
        assert.deepEqual(o.erreurs, []);
      } finally {
        await o.fermer();
      }
    });
  }
});

describe('témoins : les autres refus gardent leur écran, la confirmation et son avis', () => {
  for (const [panne, avis] of [['erreur_serveur', 'Ça n’a pas marché'], ['reseau', 'Elenchos ne répond pas. Réessaie dans un moment.']] as const) {
    for (const entree of ['reglages', 'provisoire_carte', 'provisoire_compte'] as const) {
      test(`iPhone, ${entree}, ${panne === 'reseau' ? 'le réseau' : 'une erreur du serveur'} : la confirmation reste, avec « ${avis} »`, async () => {
        const srv = serveur('iphone', entree, { panne });
        const o = await ouvrir('iphone', srv, entree !== 'reglages');
        try {
          const page = o.page;
          const { confirmation, bouton } = await versLaConfirmation(page, 'iphone', entree);
          await attendreEcranCharge(page, confirmation);
          await page.getByRole('button', { name: bouton, exact: true }).click();
          await attendre(async () => (await texte(page)).includes(m(avis).toLowerCase()));
          await verifie(page, 'iphone', confirmation);
          assert.ok(!(await texte(page)).includes('rien n’a été effacé'));
          assert.equal(await jetonRange(o, 'iphone'), entree === 'reglages' ? COMPTE : PROVISOIRE, 'la session reste');
        } finally {
          await o.fermer();
        }
      });
    }
  }
});

describe('un envoi resté sans réponse, puis un refus faute de session : l’écran dit qu’on ne sait pas (revue de code, constat 1)', () => {
  for (const porte of PORTES) {
    for (const { entree, nom } of ENTREES) {
      test(`${porte === 'web' ? 'Chrome' : 'iPhone'} : ${nom}`, async () => {
        const provisoire = entree.startsWith('provisoire');
        const srv = serveur(porte, entree, { perdre: true });
        const o = await ouvrir(porte, srv, provisoire);
        try {
          const page = o.page;
          const { confirmation, bouton } = await versLaConfirmation(page, porte, entree);
          await attendreEcranCharge(page, confirmation);
          if (porte === 'web') await poserLaMarque(page);
          // Le premier envoi efface tout ; sa réponse se perd : la confirmation reste, avec l'avis du réseau.
          await page.getByRole('button', { name: bouton, exact: true }).click();
          await attendre(async () => (await texte(page)).includes('elenchos ne répond pas. réessaie dans un moment.'));
          await verifie(page, porte, confirmation);
          assert.equal(srv.effaces(), 1, 'tout est effacé');
          // Le joueur réessaie : la session n'existe plus, le serveur refuse.
          await page.getByRole('button', { name: bouton, exact: true }).click();
          const ecranAttendu = entree === 'provisoire_carte' ? 'entree_efface_incertain' : entree === 'provisoire_arrete' ? 'defi_arrete_efface_incertain'
            : provisoire ? 'compte_efface_incertain' : 'efface_incertain';
          await verifie(page, porte, ecranAttendu);
          const fin = await lireEcranDeFin(page);
          const [titreAttendu, phraseAttendue] = provisoire ? INCERTAIN_PROVISOIRE : INCERTAIN_COMPTE;
          assert.deepEqual([fin.titre, fin.phrases, fin.boutons], [titreAttendu, [phraseAttendue], ['Fermer']], 'le titre, la phrase, « Fermer », rien d’autre');
          assert.ok(!(await texte(page)).includes('rien n’a été effacé'));
          await attendre(async () => (await lireEcranDeFin(page)).titreALaMain);
          assert.deepEqual(await tientDUnBloc(page), [], 'D-112, 375 × 667');
          assert.deepEqual(srv.jetons('POST /api/tout-effacer'), provisoire ? [PROVISOIRE, PROVISOIRE] : [COMPTE, COMPTE]);
          assert.equal(await jetonRange(o, porte), null, 'le jeton part');
          if (porte === 'web') {
            await attendre(async () => (await marque(page)) === null);
            if (!provisoire) await attendre(async () => (await retraits(page)) === 1);
          }
          await page.getByRole('button', { name: 'Fermer' }).click();
          await verifie(page, porte, 'accueil');
          assert.deepEqual(o.erreurs, []);
        } finally {
          await o.fermer();
        }
      });
    }
  }
});

// Revue des écrans de l'intégration 3, partie 4, constat 2 : une erreur du serveur revenue en bonne forme ne posait pas
// la marque, et l'écran disait « Rien n'a été effacé. » alors que tout l'était.
describe('une erreur du serveur pendant l’effacement, tout effacé quand même, puis un refus faute de session : l’écran dit qu’on ne sait pas', () => {
  const CHEMINS: readonly { entree: Entree; nom: string; ecran: string }[] = [
    { entree: 'reglages', nom: '« Tout effacer » d’un compte, les Réglages (reglages.js)', ecran: 'efface_incertain' },
    { entree: 'provisoire_carte', nom: '« Effacer mes réponses », le refus d’une nouvelle carte (entree.js)', ecran: 'entree_efface_incertain' },
    { entree: 'provisoire_compte', nom: '« Effacer mes réponses », l’écran du compte (compte.js)', ecran: 'compte_efface_incertain' },
    { entree: 'provisoire_arrete', nom: '« Effacer mes réponses », le défi arrêté (defi-arrete.js)', ecran: 'defi_arrete_efface_incertain' },
  ];
  // Les quatre chemins sur l'iPhone ; dans Chrome, le code est le même : les Réglages suffisent, avec ce que Chrome y
  // ajoute (la marque du garde-fou et l'abonnement du navigateur, qui partent avec le jeton ; relecture des corrections
  // de la partie 4, la remarque).
  const CAS: readonly { porte: Porte; entree: Entree; nom: string; ecran: string }[] = [
    ...CHEMINS.map((c) => ({ ...c, porte: 'iphone' as const })),
    ...CHEMINS.filter((c) => c.entree === 'reglages').map((c) => ({ ...c, porte: 'web' as const })),
  ];
  for (const { porte, entree, nom, ecran } of CAS) {
    test(`${porte === 'web' ? 'Chrome' : 'iPhone'} : ${nom}`, async () => {
      const provisoire = entree.startsWith('provisoire');
      const srv = serveur(porte, entree, { premier: { erreur: 'erreur_serveur', efface: true } });
      const o = await ouvrir(porte, srv, provisoire);
      try {
        const page = o.page;
        const { confirmation, bouton } = await versLaConfirmation(page, porte, entree);
        await attendreEcranCharge(page, confirmation);
        if (porte === 'web') await poserLaMarque(page);
        // Le premier envoi efface tout, mais le serveur répond 500 : « Ça n'a pas marché », la confirmation reste.
        await page.getByRole('button', { name: bouton, exact: true }).click();
        await attendre(async () => (await texte(page)).includes('ça n’a pas marché'));
        await verifie(page, porte, confirmation);
        assert.equal(srv.effaces(), 1, 'tout est effacé');
        // Le joueur réessaie : la session est partie avec lui, le serveur refuse ; l'écran dit qu'on ne sait pas.
        await page.getByRole('button', { name: bouton, exact: true }).click();
        await verifie(page, porte, ecran);
        const fin = await lireEcranDeFin(page);
        const [titre, phrase] = provisoire ? INCERTAIN_PROVISOIRE : INCERTAIN_COMPTE;
        assert.deepEqual([fin.titre, fin.phrases, fin.boutons], [titre, [phrase], ['Fermer']], 'le titre, la phrase, « Fermer », rien d’autre');
        assert.ok(!(await texte(page)).includes('rien n’a été effacé'));
        assert.equal(await jetonRange(o, porte), null, 'le jeton part');
        if (porte === 'web') {
          await attendre(async () => (await marque(page)) === null);
          if (!provisoire) await attendre(async () => (await retraits(page)) === 1);
        }
        await page.getByRole('button', { name: 'Fermer' }).click();
        await verifie(page, porte, 'accueil');
        assert.deepEqual(o.erreurs, []);
      } finally {
        await o.fermer();
      }
    });
  }

  // Témoin : un refus qui vient avant le travail de la route (« trop de demandes ») ne pose pas la marque.
  test('témoin, iPhone, les Réglages : « trop de demandes » (429), rien d’effacé, puis la session échue : « Rien n’a été effacé. »', async () => {
    const srv = serveur('iphone', 'reglages', { premier: { erreur: 'trop_de_demandes', efface: false } });
    const o = await ouvrir('iphone', srv, false);
    try {
      const page = o.page;
      const { confirmation, bouton } = await versLaConfirmation(page, 'iphone', 'reglages');
      await attendreEcranCharge(page, confirmation);
      await page.getByRole('button', { name: bouton, exact: true }).click();
      // L'avis du refus paraît, la confirmation reste.
      await attendre(async () => srv.jetons('POST /api/tout-effacer').length === 1
        && (await page.locator('section.ecran .avis-ligne').allInnerTexts()).some((x) => x.trim() !== ''));
      await verifie(page, 'iphone', confirmation);
      assert.equal(srv.effaces(), 0);
      srv.tuer();
      await page.getByRole('button', { name: bouton, exact: true }).click();
      await verifie(page, 'iphone', 'rien_efface');
      const fin = await lireEcranDeFin(page);
      assert.deepEqual([fin.titre, fin.phrases], ['Rien n’a été effacé.', [PHRASE_COMPTE]]);
    } finally {
      await o.fermer();
    }
  });
});

/** Le retour au premier plan : `resume` de Capacitor sur l'iPhone, `visibilitychange` dans Chrome ; puis l'état relu. */
async function auPremierPlan(page: Page, porte: Porte, srv: ReturnType<typeof serveur>): Promise<void> {
  const avant = srv.jetons('GET /api/etat').length;
  await page.evaluate(porte === 'web' ? "document.dispatchEvent(new Event('visibilitychange'))" : "globalThis.__fauxPont.emettre('App', 'resume', {})");
  await attendre(() => srv.jetons('GET /api/etat').length > avant);
  await page.waitForTimeout(400);
}

const ecranNom = (page: Page) => page.locator('section.ecran').getAttribute('data-ecran');

describe('un refus reste jusqu’à « Fermer », même au retour au premier plan ; « C’est effacé. » part (revue de code, constat 2)', () => {
  for (const porte of PORTES) {
    const ici = porte === 'web' ? 'Chrome' : 'iPhone';
    for (const [entree, ecranRefus, ecranIncertain] of [['reglages', 'rien_efface', 'efface_incertain'], ['provisoire_carte', 'entree_rien_efface', 'entree_efface_incertain'],
      ['provisoire_compte', 'compte_rien_efface', 'compte_efface_incertain'], ['provisoire_arrete', 'defi_arrete_rien_efface', 'defi_arrete_efface_incertain']] as const) {
      for (const incertain of [false, true]) {
        test(`${ici} : ${entree}, ${incertain ? 'le cas incertain' : '« Rien n’a été effacé. »'}`, async () => {
          const provisoire = entree !== 'reglages';
          const srv = serveur(porte, entree, { perdre: incertain });
          const o = await ouvrir(porte, srv, provisoire);
          try {
            const page = o.page;
            const { confirmation, bouton } = await versLaConfirmation(page, porte, entree);
            await attendreEcranCharge(page, confirmation);
            if (incertain) {
              await page.getByRole('button', { name: bouton, exact: true }).click();
              await attendre(async () => (await texte(page)).includes('elenchos ne répond pas. réessaie dans un moment.'));
            } else {
              srv.tuer();
            }
            await page.getByRole('button', { name: bouton, exact: true }).click();
            const attendu = incertain ? ecranIncertain : ecranRefus;
            await attendreEcranCharge(page, attendu);
            // Le joueur quitte l'application, puis revient : l'état relu ne connaît plus de session, et l'écran reste.
            await auPremierPlan(page, porte, srv);
            await verifie(page, porte, attendu);
            assert.equal(await ecranNom(page), attendu);
            await auPremierPlan(page, porte, srv);
            assert.equal(await ecranNom(page), attendu, 'et encore à un second retour');
            // « Fermer » : l'accueil, et rien ne revient ensuite.
            await page.getByRole('button', { name: 'Fermer' }).click();
            await verifie(page, porte, 'accueil');
            await auPremierPlan(page, porte, srv);
            assert.equal(await ecranNom(page), 'accueil');
            assert.deepEqual(o.erreurs, []);
          } finally {
            await o.fermer();
          }
        });
      }
    }
    test(`${ici} : « C’est effacé. » part au retour au premier plan, comme avant ; c’est l’accueil`, async () => {
      const srv = serveur(porte, 'reglages');
      const o = await ouvrir(porte, srv, false);
      try {
        const page = o.page;
        await versLaConfirmation(page, porte, 'reglages');
        await attendreEcranCharge(page, 'effacer');
        await page.getByRole('button', { name: 'Tout effacer', exact: true }).click();
        await attendreEcranCharge(page, 'efface');
        assert.equal(srv.effaces(), 1);
        await auPremierPlan(page, porte, srv);
        await verifie(page, porte, 'accueil');
        assert.deepEqual(o.erreurs, []);
      } finally {
        await o.fermer();
      }
    });
  }
});

describe('une nouvelle session rangée emporte l’écran de fin : il ne se montre jamais à un joueur reconnecté (revue de code, constat 3)', () => {
  /** La feuille d'Apple, depuis l'accueil : « J'ai déjà un compte », puis Apple ; la nouvelle session est rangée. */
  const seReconnecter = async (o: PageOuverte) => {
    await o.page.getByRole('button', { name: 'J’ai déjà un compte' }).click();
    await o.page.getByRole('button', { name: 'Se connecter avec Apple' }).click();
    await attendre(async () => (await jetonRange(o, 'iphone')) === NOUVEAU);
  };
  /** Moi s'ouvre sur Moi, et les Réglages sur les Réglages : aucun écran de fin d'un effacement. */
  const moiEstMoi = async (page: Page) => {
    await page.getByRole('button', { name: 'Moi' }).click();
    await verifie(page, 'iphone', 'moi');
    assert.ok(!(await texte(page)).includes('effacé'), await texte(page));
    await page.getByRole('button', { name: /^Réglages/ }).click();
    await verifie(page, 'iphone', 'reglages');
  };

  for (const appleSeule of [false, true]) {
  test(`iPhone : « Rien n’a été effacé. », gardé sur l’accueil ; un lien mort arrive, « Me connecter »${appleSeule ? ', la feuille d’Apple tout de suite (`changerJeton`)' : ', « Retrouver ton compte » (`rangerJeton`)'} ; Moi s’ouvre sur Moi`, async () => {
    const srv = serveur('iphone', 'reglages', { appleSeule });
    const o = await ouvrir('iphone', srv, false);
    try {
      const page = o.page;
      await versLaConfirmation(page, 'iphone', 'reglages');
      await attendreEcranCharge(page, 'effacer');
      srv.tuer();
      await page.getByRole('button', { name: 'Tout effacer', exact: true }).click();
      await attendreEcranCharge(page, 'rien_efface');
      await auPremierPlan(page, 'iphone', srv);
      assert.equal(await ecranNom(page), 'rien_efface', 'gardé jusqu’à « Fermer » (constat 2)');
      // Sans « Fermer » : un lien d'invitation arrive, mort ; « Me connecter », puis la feuille d'Apple, et une nouvelle
      // session est rangée (app.js, `changerJeton`).
      await page.evaluate(`globalThis.__fauxPont.emettre('App', 'appUrlOpen', { url: '${ADRESSE}/invitation#lien=${'M'.repeat(43)}' })`);
      await attendreEcranCharge(page, 'lien_mort');
      await page.getByRole('button', { name: 'Me connecter' }).click();
      // Deux voies : « Retrouver ton compte », puis Apple.
      if (!appleSeule) await page.getByRole('button', { name: 'Se connecter avec Apple' }).click();
      await attendre(async () => (await jetonRange(o, 'iphone')) === NOUVEAU);
      await moiEstMoi(page);
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });
  }

  test('iPhone : « C’est effacé. » revenu sur l’accueil après un retour au premier plan ; la reconnexion ; Moi s’ouvre sur Moi', async () => {
    let lacher = () => {};
    const promesse = new Promise<void>((r) => { lacher = r; });
    const srv = serveur('iphone', 'reglages', { tenir: { promesse, apres: true } });
    const o = await ouvrir('iphone', srv, false);
    try {
      const page = o.page;
      await versLaConfirmation(page, 'iphone', 'reglages');
      await attendreEcranCharge(page, 'effacer');
      await page.getByRole('button', { name: 'Tout effacer', exact: true }).click();
      await attendre(() => srv.effaces() === 1);
      // L'effacement est fait, sa réponse en route ; le joueur quitte l'application, revient : c'est l'accueil. La
      // réponse arrive alors : « C'est effacé. » ne se montre pas sur l'accueil, qui dit vrai (constat 2).
      await auPremierPlan(page, 'iphone', srv);
      await attendreEcranCharge(page, 'accueil');
      lacher();
      await page.waitForTimeout(600);
      assert.equal(await ecranNom(page), 'accueil');
      await seReconnecter(o);
      await moiEstMoi(page);
      assert.deepEqual(o.erreurs, []);
    } finally {
      lacher();
      await o.fermer();
    }
  });

  test('iPhone : un refus revenu après la reconnexion ne montre rien, et le jeton de la nouvelle session reste', async () => {
    let lacher = () => {};
    const promesse = new Promise<void>((r) => { lacher = r; });
    const srv = serveur('iphone', 'reglages', { tenir: { promesse } });
    const o = await ouvrir('iphone', srv, false);
    try {
      const page = o.page;
      await versLaConfirmation(page, 'iphone', 'reglages');
      await attendreEcranCharge(page, 'effacer');
      srv.tuer();
      await page.getByRole('button', { name: 'Tout effacer', exact: true }).click();
      await attendre(() => srv.jetons('POST /api/tout-effacer').length === 1);
      // L'envoi en route, le joueur quitte l'application, revient : l'état relu ne connaît plus de session, c'est
      // l'accueil. Il se reconnecte.
      await auPremierPlan(page, 'iphone', srv);
      await attendreEcranCharge(page, 'accueil');
      await seReconnecter(o);
      await attendre(() => srv.jetons('GET /api/etat').includes(NOUVEAU));
      // La réponse de l'ancien envoi arrive enfin : le refus faute de session de l'ancien jeton.
      lacher();
      await page.waitForTimeout(800);
      assert.equal(await jetonRange(o, 'iphone'), NOUVEAU, 'le jeton de la nouvelle session reste');
      await moiEstMoi(page);
      assert.equal(srv.effaces(), 0);
      assert.deepEqual(o.erreurs, []);
    } finally {
      lacher();
      await o.fermer();
    }
  });
});

describe('« C’est effacé. » d’un joueur provisoire, depuis le refus de la carte : dans Chrome, aucun mot de l’iPhone (revue de code, constat 4)', () => {
  const ICONE = 'Tu peux aussi retirer l’icône de ton écran d’accueil.';
  for (const [porte, icone, lignes] of [['iphone', false, ['Tu peux aussi supprimer l’application de ton iPhone.']], ['web', false, []], ['web', true, [ICONE]]] as const) {
    test(`${porte === 'web' ? `Chrome, l’icône ${icone ? 'posée' : 'absente'}` : 'iPhone'} : ${lignes.length === 0 ? 'le titre seul' : `« ${lignes[0]} »`}`, async () => {
      const srv = serveur(porte, 'provisoire_carte');
      const o = await ouvrir(porte, srv, true);
      try {
        const page = o.page;
        const { bouton } = await versLaConfirmation(page, porte, 'provisoire_carte');
        await attendreEcranCharge(page, 'entree_effacer');
        if (icone) await page.evaluate("localStorage.setItem('elenchos.icone', 'installee')");
        await page.getByRole('button', { name: bouton, exact: true }).click();
        // Sur la porte web, `verifie` refuse « iphone », « apple » et « app store » à l'écran.
        await verifie(page, porte, 'entree_efface');
        const fin = await lireEcranDeFin(page);
        assert.deepEqual([fin.titre, fin.phrases, fin.boutons], ['C’est effacé.', [...lignes], ['Fermer']]);
        assert.equal(srv.effaces(), 1);
        await page.getByRole('button', { name: 'Fermer' }).click();
        await verifie(page, porte, 'accueil');
        assert.deepEqual(o.erreurs, []);
      } finally {
        await o.fermer();
      }
    });
  }
});

describe('« C’est effacé. » d’un compte : le titre reçoit la main, comme celui du refus (revue de code, constat 5)', () => {
  for (const porte of PORTES) {
    for (const { entree, nom } of ENTREES.filter((x) => !x.entree.startsWith('provisoire'))) {
      test(`${porte === 'web' ? 'Chrome' : 'iPhone'} : ${nom}`, async () => {
        const srv = serveur(porte, entree);
        const o = await ouvrir(porte, srv, false);
        try {
          const page = o.page;
          const { bouton } = await versLaConfirmation(page, porte, entree);
          await attendreEcranCharge(page, 'effacer');
          await page.getByRole('button', { name: bouton, exact: true }).click();
          await verifie(page, porte, 'efface');
          assert.equal((await lireEcranDeFin(page)).titre, 'C’est effacé.');
          await attendre(async () => (await lireEcranDeFin(page)).titreALaMain);
          assert.equal(srv.effaces(), 1);
          assert.deepEqual(o.erreurs, []);
        } finally {
          await o.fermer();
        }
      });
    }
  }
});
