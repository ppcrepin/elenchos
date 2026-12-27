// Le défi d'un joueur inscrit venu d'un lien, qui s'arrête (UX, docs/etape-6/rapports/defi-arrete-lien-rangee-ux.md,
// question 1 ; revue de la phase 5 du lot 7 écrans, constat 1), dans Chromium, avec un répondeur à la place du serveur.
// Ce défi se joue sous l'écran du lien jusqu'à Rejoindre ; Aujourd'hui ne l'a jamais montré. Quand ce téléphone apprend
// que le lien de ce défi ne marche plus, Aujourd'hui revient avec la phrase déjà décidée, « Ton défi s’arrête là. Il
// faudra une nouvelle invitation. », aux places décidées (Répondre, l'attente : en tête du corps ; Deviner : passée par
// `prendreAvisDuRetour`), dès son premier dessin ; jamais « Ce lien ne marche pas ». Les moments où ce téléphone
// l'apprend : la réponse à un texte, « Texte suivant », le bilan, l'ouverture de Rejoindre (« Continuer » du bilan),
// « Rejoindre » ; l'état relu au retour au premier plan ne rouvre pas le lien : c'est le geste suivant ; « Réessayer »,
// le serveur injoignable, le rouvre. Pas de phrase (D-118 7 a, 7 c, 7 d) : un cercle nouveau dans le relevé des cercles
// (relevés à l'ouverture du défi, puis au chargement de Rejoindre, puis à l'arrêt), la réponse de « Rejoindre » perdue,
// « Ce lien ne marche plus » montré, aucun relevé revenu, aucun cercle (5.1). Le même lien retouché : la phrase revient ;
// un autre lien inconnu, ou ce lien après « Me déconnecter » et une autre personne : l'écran « Ce lien ne marche pas ».
// Le serveur, comme le vrai (routes/entree.ts, routes/compte.ts) : l'invitant parti, son invitation et le défi
// s'effacent avec lui (migrations 0001 et 0007, ON DELETE CASCADE), et le lien devient inconnu. Le vrai « Quitter » de
// l'invitant n'est pas dans cette copie du lot 7 serveur (routes/quitter.ts, une ébauche) : ce test-là est à
// l'intégration. Textes, proches et cercles inventés.

import assert from 'node:assert/strict';
import { after, describe, test } from 'node:test';
import type { Aujourdhui, BilanEntree, CercleCourt, EtapeRepondre, Etat, ReponseAffichee, RevelationEntree, TexteARepondre, Visage } from '../../src/contrat.ts';
import {
  ADRESSE, attendreEcran, attendreEcranCharge, enveloppe, erreur, fermerLesNavigateurs, ouvrirPage, verifierEcran, type Demande, type PageOuverte, type Repondeur,
} from './harnais.ts';

after(fermerLesNavigateurs);

const COMPTE = 'C'.repeat(43);
const AUTRE_COMPTE = 'D'.repeat(43);
const JETON = 'L'.repeat(43);
const AUTRE_LIEN = 'M'.repeat(43);
const NOUVEAU_LIEN = 'N'.repeat(43);
const THOMAS: Visage = { id: 'm-thomas', pseudo: 'Thomas', rond: 'T' };
const PAUL: Visage = { id: 'm-paul', pseudo: 'Paul', rond: 'P' };
const CHEZ_PAUL: CercleCourt = { id: 'c-paul', nom: 'Chez Paul' };
const FAMILLE: CercleCourt = { id: 'c-famille', nom: 'Famille' };
const CHEZ_THOMAS: CercleCourt = { id: 'c-thomas', nom: 'Chez Thomas' };
const ARRETE = 'Ton défi s’arrête là. Il faudra une nouvelle invitation.';
const REPRISE: ReponseAffichee = { position: 4, raison: 'aucune' };
const v = (id: string, pseudo: string, rond: string) => ({ id, pseudo, rond });
const texteDe = (n: number): TexteARepondre => ({
  id: `T0${n}`, titre: `Bancs de l’essai numéro ${n}`,
  lignes: ['Une mesure inventée pour l’essai.', 'Elle ne décrit aucun vrai texte.', 'Ses effets seraient évalués au bout de trois ans.'],
  raisons: [1, 2, 3, 4].map((rang) => ({ rang: rang as 1, texte: `Argument numéro ${rang} du texte ${n}.` })),
});
const revelationDe = (rang: number): RevelationEntree => ({
  rang: rang as 1, pari: { position: 3, verdict: 'juste' }, reponseInvitant: { position: 2, raison: { rang: 1, texte: `Argument numéro 1 du texte ${rang}.` } },
  vote: { titre: 'Texte adopté.', ligne: 'Le 9\u00a0octobre 2026, à l’Assemblée nationale. Le Sénat devait encore voter.' },
  auteurTexte: 'Proposé par Alice Exemple, députée, Groupe inventé des Aulnes.', taRaison: null,
});
const BILAN: BilanEntree = { mode: 'invite', curseurs: (['S', 'EM', 'SR'] as const).map((tension) => ({ tension, net: false, centre: 500, largeur: 900 })),
  barre: { crans: 3, total: 60 }, autre: THOMAS, forme: 'score', trouves: 2, surprises: 1 };
const TEXTE: EtapeRepondre['texte'] = {
  id: 'T09', titre: 'Des bancs dans chaque parc',
  lignes: ['Chaque parc public aurait au moins dix bancs.', 'Les communes les installeraient.', 'La règle vaudrait dès 2028.'],
  raisons: [1, 2, 3, 4].map((rang) => ({ rang: rang as 1 | 2 | 3 | 4, texte: `Une raison inventée, la numéro ${rang}.` })),
};
const REPONDRE: Aujourdhui = {
  jour: 'mercredi', repere: { deviner: 'rien', repondre: 'en_cours', cercles: [] }, bandeau: null, arrivee: null,
  revoirRevelation: null, etape: { type: 'repondre', rienADeviner: null, texte: TEXTE },
};
const DEVINER: Aujourdhui = {
  jour: 'mercredi', repere: { deviner: 'en_cours', repondre: 'a_venir', cercles: [] }, bandeau: null, arrivee: null, revoirRevelation: null,
  etape: {
    type: 'deviner', ouverte: true, cercle: { id: 'c-martin', nom: 'Les Martin' }, rang: 1, total: 1, proposes: [v('m-hugo', 'Hugo', 'H'), v('m-ines', 'Inès', 'I')],
    texteHier: { id: 'T08', titre: 'Un texte d’hier inventé', lignes: ['Une ligne.', 'Une autre.', 'Une dernière.'] },
    raisonsHier: TEXTE.raisons,
    cartes: [{ id: 'k1', position: 2, raison: 'aucune', pose: null, pourquoi: null, passee: false }],
  },
};
const ATTENTE: Aujourdhui = {
  jour: 'mercredi', repere: { deviner: 'fait', repondre: 'fait', cercles: [] }, bandeau: null, arrivee: null, revoirRevelation: null,
  etape: { type: 'en_attendant', phraseDuJour: 'Aujourd’hui, tu as fait passer le commun avant le choix de chacun.', compteARebours: 'revelation', dejaJoue: [] },
};

/** Léa, inscrite, avec le cercle Famille (ou sans cercle : `cercles: 'aucun'`), relève par un lien le défi de Thomas.
 *  `arreter()` : Thomas quitte son cercle. Ses réponses aux trois textes sont reprises (règle 15).
 *  - `rejoindre: 'perdue'` : la réponse de « Rejoindre » se perd en route, Léa entrée ; `'expire'` : le lien a plus de
 *    7 jours, « Rejoindre » le dit (`lien_expire`) ;
 *  - `couper()` : le relevé des cercles ne répond plus ; `cercles: 'coupe'` : jamais ; `figer` : il ne change plus
 *    (pour essayer seule la règle de la réponse perdue) ;
 *  - `ouvertureTrop` : la première ouverture de Rejoindre est refusée pour « trop de demandes » ;
 *  - `servi` : le lien a servi à un autre pendant le premier texte (la réponse refusée, « déjà servi ») ;
 *  - `apresQuitter` : sans cercle, le joueur a quitté tous les siens (5.1, `premierCercle` faux) ;
 *  - `couperAujourdhui(oui)` : Aujourd'hui ne répond plus, ou de nouveau ;
 *  - `nouvelleInvitation()` : après l'arrêt, Paul invite Léa par un autre lien (`NOUVEAU_LIEN`) ; le lien de Thomas
 *    reste inconnu. */
function serveur(o: { cercles?: 'aucun' | 'coupe'; rejoindre?: 'perdue' | 'expire'; figer?: boolean; ouvertureTrop?: boolean; servi?: boolean; apresQuitter?: boolean } = {}) {
  let trop = o.ouvertureTrop === true;
  let faits = 0;
  let arrete = false;
  let rejoint = false;
  let perdue = false;
  let coupe = o.cercles === 'coupe';
  let lienCoupe = false;
  let aujourdhuiCoupe = false;
  let etatCoupe = false;
  let session: Etat['session'] = 'compte';
  let autre = false;
  let aujourdhui: Aujourdhui = REPONDRE;
  let cercles: readonly CercleCourt[] = o.cercles === 'aucun' ? [] : [FAMILLE];
  /** Le lien du défi de ce moment, son invitant et son cercle ; les liens morts, inconnus du serveur. */
  let lien = JETON;
  let invitant = THOMAS;
  let cercleDuDefi = CHEZ_THOMAS;
  const morts = new Set<string>();
  const recus: { route: string; corps: unknown }[] = [];
  const enDefi = () => session === 'compte' && !autre && faits > 0 && !arrete && !rejoint;
  const etat = (): Etat => ({
    session, accordAJour: true, revelationAOuvrir: false, annonces: [], defi: enDefi() ? { invitant, faits: faits as 1 } : null,
    voies: { apple: true, google: false, email: false }, message: { disponible: false },
    parcours: session === 'aucune' ? { etape: 'dehors' } : cercles.length === 0 && !autre ? { etape: 'nommer_cercle', premierCercle: !o.apresQuitter } : { etape: 'jeu' },
  });
  const entrer = () => {
    rejoint = true;
    if (!o.figer && !cercles.some((c) => c.id === cercleDuDefi.id)) cercles = [...cercles, cercleDuDefi];
  };
  const repondre = (d: Demande) => {
    recus.push({ route: d.route, corps: d.corps });
    switch (d.route) {
      case 'GET /api/etat': return etatCoupe ? null : enveloppe(etat());
      case 'GET /api/aujourdhui': return aujourdhuiCoupe ? null : enveloppe(aujourdhui);
      case 'POST /api/lien': {
        if (lienCoupe) { lienCoupe = false; return null; }
        const { jeton } = d.corps as { jeton: string };
        if (enDefi()) return enveloppe({ etat: 'entree_en_cours' });
        if (jeton !== lien || morts.has(jeton) || arrete) return enveloppe({ etat: 'inconnu' });
        // Comme le vrai serveur (migration 0009) : le lien qui l'a fait entrer, « déjà membre », avant « déjà servi ».
        if (rejoint) return enveloppe({ etat: 'deja_membre', cercle: cercleDuDefi });
        return enveloppe({ etat: 'ouvert', mode: 'invite', invitant, dejaInscrit: true, premierTexte: texteDe(1), reprise: REPRISE });
      }
      case 'POST /api/entree/repondre': {
        if (o.servi && faits === 0) return erreur('lien_deja_servi', 409);
        // Sans défi : au premier texte (le jeton du lien), « lien échu » ; ensuite, « étape incorrecte ».
        if (arrete || rejoint) return (d.corps as { jeton: string | null }).jeton !== null ? erreur('lien_expire', 410) : erreur('etape_incorrecte', 409);
        faits += 1;
        return enveloppe(revelationDe(faits));
      }
      case 'GET /api/entree':
        if (!enDefi()) return erreur('etape_incorrecte', 409);
        return enveloppe(faits < 3 ? { etat: 'texte', mode: 'invite', invitant, rang: faits + 1, texte: texteDe(faits + 1), reprise: REPRISE } : { etat: 'finie' });
      case 'GET /api/entree/bilan': return enDefi() && faits === 3 ? enveloppe({ ...BILAN, autre: invitant }) : erreur('etape_incorrecte', 409);
      case 'GET /api/rejoindre':
        if (trop) { trop = false; return erreur('trop_de_demandes', 429); }
        return enDefi() && faits === 3 ? enveloppe({ invitant, pseudo: 'Lea', pseudoPris: false, obstacle: null }) : erreur('etape_incorrecte', 409);
      case 'POST /api/rejoindre':
        if (!enDefi() || faits < 3) return erreur('etape_incorrecte', 409);
        if (o.rejoindre === 'expire') { arrete = true; return erreur('lien_expire', 410); }
        entrer();
        if (o.rejoindre === 'perdue' && !perdue) { perdue = true; return null; }
        return enveloppe({ cercle: cercleDuDefi });
      case 'GET /api/cercles':
        if (coupe) return null;
        return session === 'compte' ? enveloppe({ cercles: autre ? [] : cercles, peutCreer: cercles.length < 3 }) : erreur('non_connecte', 401);
      case 'GET /api/reglages': return enveloppe({ pseudo: 'Lea', voie: 'apple', cercles, message: { actif: false }, mesures: { compter: true }, finDuTest: null });
      case 'POST /api/connexion/debut': return enveloppe({ voie: 'apple', nonce: 'n'.repeat(43) });
      case 'POST /api/connexion/apple': session = 'compte'; autre = true; return enveloppe({ etat: 'connecte', jeton: AUTRE_COMPTE });
      case 'POST /api/deconnexion': session = 'aucune'; return enveloppe({ deconnecte: true });
      default: return erreur('introuvable', 404);
    }
  };
  const retard = enRetard(repondre);
  return {
    repondre: retard.repondre, recus, retenir: retard.armer, rejoindreEnvoye: retard.envoye,
    nombre: (route: string) => recus.filter((x) => x.route === route).length,
    arreter: () => { arrete = true; },
    etape: (a: Aujourdhui) => { aujourdhui = a; },
    /** Léa rejoint le cercle de Thomas sur un autre appareil. */
    ailleurs: () => { entrer(); },
    couper: () => { coupe = true; },
    couperLeLien: () => { lienCoupe = true; },
    /** Aujourd'hui ne répond plus (`true`), ou de nouveau. */
    couperAujourdhui: (oui: boolean) => { aujourdhuiCoupe = oui; },
    couperLEtat: (oui: boolean) => { etatCoupe = oui; },
    /** Léa entre dans un autre cercle, sur un autre appareil, par une autre invitation. */
    autreCercle: () => { cercles = [...cercles, { id: 'c-voisins', nom: 'Les voisins' }]; },
    /** Léa crée un cercle (5.1). */
    creerUnCercle: () => { cercles = [...cercles, { id: 'c-lea', nom: 'Les amis' }]; },
    nouvelleInvitation: () => {
      morts.add(lien);
      Object.assign(o, { rejoindre: undefined });
      lien = NOUVEAU_LIEN; invitant = PAUL; cercleDuDefi = CHEZ_PAUL; faits = 0; arrete = false; rejoint = false;
    },
  };
}
type Serveur = ReturnType<typeof serveur>;

const pause = (ms: number) => new Promise((r) => setTimeout(r, ms));
/** Un retour au premier plan pendant « Rejoindre » (revue de la phase 6, constat 1), une fois armé (`armer`) : l'état
 *  demandé pendant l'envoi est lu par le serveur avant l'entrée (il porte encore le défi), et arrive après la réponse de
 *  « Rejoindre » ; `ordre` : avant l'état demandé ensuite (`'avant'`), ou après lui (`'apres'`). @param {Repondeur} repondre */
function enRetard(repondre: (d: Demande) => ReturnType<Repondeur>) {
  let ordre: 'avant' | 'apres' | null = null;
  let etats = 0;
  const signal = () => { let fait = () => {}; const p = new Promise<void>((r) => { fait = r; }); return { p, fait: () => fait() }; };
  const lu = signal();
  const rejoint = signal();
  const premier = signal();
  const suivant = signal();
  let envoi = false;
  return {
    armer: (o: 'avant' | 'apres') => { ordre = o; },
    /** « Rejoindre » est arrivé, et attend l'état demandé pendant son envoi. */
    envoye: () => envoi,
    repondre: async (d: Demande) => {
      if (ordre === null) return repondre(d);
      if (d.route === 'POST /api/rejoindre') { envoi = true; await lu.p; const r = await repondre(d); rejoint.fait(); return r; }
      if (d.route !== 'GET /api/etat' || etats >= 2) return repondre(d);
      etats += 1;
      const r = await repondre(d);
      if (etats === 1) {
        lu.fait();
        await rejoint.p;
        await pause(150);
        if (ordre === 'apres') await suivant.p;
        await pause(50);
        premier.fait();
      } else {
        if (ordre === 'avant') await premier.p;
        await pause(30);
        suivant.fait();
      }
      return r;
    },
  };
}

/** Plus aucune demande depuis 200 ms : les relevés sont revenus, et leurs dessins faits. */
async function auRepos(srv: Serveur) {
  let n = -1;
  while (n !== srv.recus.length) {
    n = srv.recus.length;
    await new Promise((r) => setTimeout(r, 200));
  }
}

/** Un geste, puis Aujourd'hui : sa réponse demandée après lui, et son dessin. */
async function puisAujourdhui(p: PageOuverte, srv: Serveur, geste: () => Promise<unknown>, ecran: string) {
  const n = srv.nombre('GET /api/aujourdhui');
  await geste();
  const fin = Date.now() + 8000;
  while (srv.nombre('GET /api/aujourdhui') <= n) {
    if (Date.now() > fin) throw new Error(`Aujourd’hui n’a pas été redemandé (écran : ${await p.page.locator('section.ecran').getAttribute('data-ecran')})`);
    await new Promise((r) => setTimeout(r, 20));
  }
  await auRepos(srv);
  await attendreEcranCharge(p.page, ecran);
}

const premierPlan = (p: PageOuverte) => p.page.evaluate("globalThis.__fauxPont.emettre('App', 'resume', {})");
const toucherLeLien = (p: PageOuverte, jeton = JETON) =>
  p.page.evaluate(`globalThis.__fauxPont.emettre('App', 'appUrlOpen', { url: '${ADRESSE}/invitation#lien=${jeton}' })`);
/** La ligne d'avis du bas de Deviner (lot A), où Deviner écrit la phrase qu'il a prise (`prendreAvisDuRetour`, puis
 *  `annoncerSurDeviner`) ; elle s'y pose 50 ms après le dessin (ecrans/deviner.js, `ligneDAvis`). Depuis l'intégration 3,
 *  Deviner la prend lui-même : `prendre` rend ensuite null. */
async function phraseSurDeviner(p: PageOuverte) {
  const fin = Date.now() + 2000;
  let texte = '';
  while (texte === '' && Date.now() < fin) {
    texte = await p.page.evaluate(`document.querySelector('section.ecran[data-ecran="deviner"] .bas .avis-ligne')?.textContent?.trim() ?? ''`) as string;
    if (texte === '') await new Promise((r) => setTimeout(r, 20));
  }
  return texte;
}
/** `prendreAvisDuRetour`, comme Deviner l'appelle (ecrans/compte.js). */
const prendre = (p: PageOuverte) => p.page.evaluate("import(new URL('ecrans/compte.js', document.baseURI).href).then((x) => x.prendreAvisDuRetour())") as Promise<string | null>;
/** La phrase, ou la ligne du défi, en tête du corps. */
const laLigne = (p: PageOuverte) => p.page.evaluate(`({ arret: document.querySelector('section.ecran .corps > [data-ligne="defi_arrete"]')?.textContent ?? null,
  defi: document.querySelector('section.ecran .corps > [data-ligne="defi"]')?.textContent ?? null })`) as Promise<{ arret: string | null; defi: string | null }>;

/** Chaque dessin, noté dans la page à partir de maintenant : l'écran, la phrase, la ligne du défi. */
const filmer = (p: PageOuverte) => p.page.evaluate(`(() => { const vus = globalThis.__dessins = [];
  const noter = () => { const e = document.querySelector('section.ecran'); if (e === null) return;
    const x = { ecran: e.dataset.ecran, arret: e.querySelector('[data-ligne="defi_arrete"]') !== null, defi: e.querySelector('[data-ligne="defi"]') !== null };
    const d = vus[vus.length - 1]; if (d === undefined || d.ecran !== x.ecran || d.arret !== x.arret || d.defi !== x.defi) vus.push(x); };
  new MutationObserver(noter).observe(document.getElementById('application'), { childList: true, subtree: true }); })()`);
type Dessin = { ecran: string; arret: boolean; defi: boolean };
const dessins = (p: PageOuverte) => p.page.evaluate('globalThis.__dessins') as Promise<Dessin[]>;
/** Les dessins d'Aujourd'hui où la phrase a sa place : Répondre et l'attente. */
const placesDeLaPhrase = (d: Dessin[]) => d.filter((x) => x.ecran === 'repondre' || x.ecran === 'en_attendant');

/** Un texte du défi, sa réponse reprise : « Suivant », le pari, « Voir sa réponse ». */
async function repondreAuTexte(p: PageOuverte) {
  await attendreEcranCharge(p.page, 'entree_reprise');
  await p.page.getByRole('button', { name: 'Suivant' }).click();
  await attendreEcranCharge(p.page, 'entree_pari');
  await p.page.getByRole('button', { name: 'Neutre', exact: true }).click();
  await p.page.getByRole('button', { name: 'Voir sa réponse' }).click();
  await attendreEcranCharge(p.page, 'entree_revele');
}

/** L'application ouverte sur Aujourd'hui (Répondre), le lien de Thomas touché, le premier texte répondu ; l'application
 *  passe un moment en arrière-plan (l'état relu porte alors le défi : `etat.defi`). */
async function ouvrirEtCommencer(srv: Serveur, largeur: 375 | 360 = 375) {
  const p = await ouvrirPage({ taille: largeur === 375 ? 'iphoneSE' : 'iphone15', ecran: { width: largeur, height: largeur === 375 ? 667 : 780 },
    pont: { jeton: COMPTE, connexion: { issue: 'jeton', jetonIdentite: 'jeton.apple.test' } }, api: srv.repondre });
  await attendreEcranCharge(p.page, 'repondre');
  await toucherLeLien(p);
  await repondreAuTexte(p);
  const n = srv.nombre('GET /api/etat');
  await premierPlan(p);
  while (srv.nombre('GET /api/etat') === n) await new Promise((r) => setTimeout(r, 20));
  await auRepos(srv);
  await attendreEcranCharge(p.page, 'entree_revele');
  return p;
}

/** Du premier texte répondu au bilan. */
async function jusquAuBilan(p: PageOuverte) {
  for (let n = 2; n <= 3; n++) {
    await p.page.getByRole('button', { name: 'Texte suivant' }).click();
    await repondreAuTexte(p);
  }
  await p.page.getByRole('button', { name: 'Continuer' }).click();
  await attendreEcranCharge(p.page, 'entree_bilan');
}
const continuerDuBilan = (p: PageOuverte) => p.page.getByRole('button', { name: 'Continuer' }).and(p.page.locator(':not([aria-disabled="true"])')).click();

/** Rien n'a dit « Ce lien ne marche pas » ; la ligne du défi n'est jamais revenue. */
function jamaisLIllisible(d: Dessin[]) {
  assert.deepEqual(d.filter((x) => x.ecran === 'lien_illisible' || x.defi), [], JSON.stringify(d));
}

/** Le défi arrêté au « Continuer » du bilan, la phrase montrée, puis partie au premier geste. */
async function arreteEtVu(srv: Serveur) {
  const p = await ouvrirEtCommencer(srv);
  await jusquAuBilan(p);
  await puisAujourdhui(p, srv, async () => { srv.arreter(); await continuerDuBilan(p); }, 'repondre');
  assert.equal((await laLigne(p)).arret, ARRETE);
  await p.page.getByRole('button', { name: 'Moi', exact: true }).click();
  await attendreEcran(p.page, 'moi');
  await puisAujourdhui(p, srv, () => p.page.getByRole('button', { name: /^Aujourd’hui/ }).click(), 'repondre');
  assert.deepEqual(await laLigne(p), { arret: null, defi: null });
  return p;
}

/** Le lien de Thomas touché sur Aujourd'hui ; le premier texte, sa réponse envoyée. */
async function auPremierTexte(srv: Serveur, avant?: () => void) {
  const p = await ouvrirPage({ taille: 'iphoneSE', ecran: { width: 375, height: 667 }, pont: { jeton: COMPTE }, api: srv.repondre });
  await attendreEcranCharge(p.page, 'repondre');
  await toucherLeLien(p);
  await attendreEcranCharge(p.page, 'entree_reprise');
  await auRepos(srv);
  await p.page.getByRole('button', { name: 'Suivant' }).click();
  await attendreEcranCharge(p.page, 'entree_pari');
  await p.page.getByRole('button', { name: 'Neutre', exact: true }).click();
  avant?.();
  await filmer(p);
  return p;
}

/** Aujourd'hui sans la ligne du défi ni la phrase, à aucun dessin ; un état relu ensuite, rien non plus. */
async function verifierLeSilence(p: PageOuverte, srv: Serveur) {
  assert.deepEqual(await laLigne(p), { arret: null, defi: null });
  const d = await dessins(p);
  jamaisLIllisible(d);
  assert.deepEqual(d.filter((x) => x.arret), [], JSON.stringify(d));
  assert.equal(await prendre(p), null);
  await puisAujourdhui(p, srv, () => premierPlan(p), 'repondre');
  assert.deepEqual(await laLigne(p), { arret: null, defi: null });
}

describe('le défi venu d’un lien, arrêté : la phrase sur Aujourd’hui, dès son premier dessin (UX, test 1)', () => {
  const gestes = [
    ['« Continuer » du bilan (l’ouverture de Rejoindre refusée)', async (p: PageOuverte, srv: Serveur) => { srv.arreter(); await continuerDuBilan(p); }],
    ['« Rejoindre » refusé', async (p: PageOuverte, srv: Serveur) => {
      await continuerDuBilan(p);
      await attendreEcranCharge(p.page, 'rejoindre');
      srv.arreter();
      await p.page.getByRole('button', { name: 'Rejoindre', exact: true }).click();
    }],
  ] as const;
  for (const [nom, geste] of gestes) for (const [a, ecran] of [[REPONDRE, 'repondre'], [ATTENTE, 'en_attendant']] as const) {
    test(`${nom}, ${ecran === 'repondre' ? 'sur Répondre' : 'sur l’attente'} : la phrase dès le premier dessin, en tête du corps ; jamais « Ce lien ne marche pas »`, async () => {
      const srv = serveur();
      const p = await ouvrirEtCommencer(srv);
      try {
        await jusquAuBilan(p);
        srv.etape(a);
        await filmer(p);
        await puisAujourdhui(p, srv, () => geste(p, srv), ecran);
        assert.deepEqual(await laLigne(p), { arret: ARRETE, defi: null });
        const d = await dessins(p);
        jamaisLIllisible(d);
        assert.ok(placesDeLaPhrase(d).length > 0 && placesDeLaPhrase(d).every((x) => x.arret), `chaque dessin porte la phrase : ${JSON.stringify(d)}`);
        assert.equal(d.some((x) => x.ecran === 'rejoindre' && x.arret), false, 'jamais sur Rejoindre');
        assert.deepEqual(await verifierEcran(p.page), []);
        assert.equal(await prendre(p), null, 'montrée ici, elle n’est plus pour Deviner');
        // Elle part au premier geste, comme décidé.
        await p.page.getByRole('button', { name: 'Moi', exact: true }).click();
        await attendreEcran(p.page, 'moi');
        await puisAujourdhui(p, srv, () => p.page.getByRole('button', { name: /^Aujourd’hui/ }).click(), ecran);
        assert.deepEqual(await laLigne(p), { arret: null, defi: null });
        assert.deepEqual(p.erreurs, []);
      } finally {
        await p.fermer();
      }
    });
  }

  test('sur Deviner : la phrase passée à Deviner, une fois ; rien en tête du corps', async () => {
    const srv = serveur();
    const p = await ouvrirEtCommencer(srv);
    try {
      await jusquAuBilan(p);
      srv.etape(DEVINER);
      await puisAujourdhui(p, srv, async () => { srv.arreter(); await continuerDuBilan(p); }, 'deviner');
      assert.deepEqual(await laLigne(p), { arret: null, defi: null });
      assert.equal(await phraseSurDeviner(p), ARRETE);
      assert.equal(await prendre(p), null, 'une fois : Deviner l’a prise');
    } finally {
      await p.fermer();
    }
  });
});

describe('les autres moments où ce téléphone apprend l’arrêt (UX, test 2)', () => {
  const cas = [
    ['la réponse au deuxième texte refusée', async (p: PageOuverte, srv: Serveur) => {
      await p.page.getByRole('button', { name: 'Texte suivant' }).click();
      await attendreEcranCharge(p.page, 'entree_reprise');
      await p.page.getByRole('button', { name: 'Suivant' }).click();
      await attendreEcranCharge(p.page, 'entree_pari');
      await p.page.getByRole('button', { name: 'Neutre', exact: true }).click();
      srv.arreter();
      await p.page.getByRole('button', { name: 'Voir sa réponse' }).click();
    }],
    ['« Texte suivant » refusé', async (p: PageOuverte, srv: Serveur) => { srv.arreter(); await p.page.getByRole('button', { name: 'Texte suivant' }).click(); }],
    ['le bilan refusé', async (p: PageOuverte, srv: Serveur) => {
      for (let n = 2; n <= 3; n++) { await p.page.getByRole('button', { name: 'Texte suivant' }).click(); await repondreAuTexte(p); }
      srv.arreter();
      await p.page.getByRole('button', { name: 'Continuer' }).click();
    }],
    ['arrêté l’application en arrière-plan : l’état relu au premier plan ne dit rien, le geste suivant le dit', async (p: PageOuverte, srv: Serveur) => {
      srv.arreter();
      const n = srv.nombre('GET /api/etat');
      await premierPlan(p);
      while (srv.nombre('GET /api/etat') === n) await new Promise((r) => setTimeout(r, 20));
      await auRepos(srv);
      await attendreEcranCharge(p.page, 'entree_revele');
      await p.page.getByRole('button', { name: 'Texte suivant' }).click();
    }],
    ['le lien rouvert sans réponse, puis « Réessayer »', async (p: PageOuverte, srv: Serveur) => {
      srv.arreter();
      srv.couperLeLien();
      await p.page.getByRole('button', { name: 'Texte suivant' }).click();
      await attendreEcranCharge(p.page, 'lien');
      await p.page.getByRole('button', { name: 'Réessayer' }).click();
    }],
  ] as const;
  for (const [nom, geste] of cas) {
    test(`${nom} : la phrase, dès le premier dessin ; jamais « Ce lien ne marche pas »`, async () => {
      const srv = serveur();
      const p = await ouvrirEtCommencer(srv);
      try {
        await filmer(p);
        await puisAujourdhui(p, srv, () => geste(p, srv), 'repondre');
        assert.deepEqual(await laLigne(p), { arret: ARRETE, defi: null });
        const d = await dessins(p);
        jamaisLIllisible(d);
        assert.ok(placesDeLaPhrase(d).every((x) => x.arret), JSON.stringify(d));
        // Le lien rouvert sans réponse : la demande coupée, voulue, se lit dans la console.
        assert.deepEqual(p.erreurs.filter((e) => !e.includes('net::ERR_CONNECTION_FAILED')), []);
      } finally {
        await p.fermer();
      }
    });
  }
});

// UX, deja-membre-premier-dessin-ux.md, question 2 : du geste à la phrase, chaque dessin est l'écran vide d'Aujourd'hui
// (sans mot, marqué occupé, les onglets seuls) ou un écran qui porte la phrase ; jamais « Bientôt ici », jamais l'étape
// d'avant, jamais Répondre sans la phrase. VoiceOver se pose sur le titre du premier écran qui a du contenu. Depuis
// l'intégration 3, l'écran vide est celui du lot A (`enChargement`) : il porte un titre pour VoiceOver seul,
// « Aujourd'hui », caché à l'œil ; le relevé des mots ne lit que ce qui se voit (revue de code du septième tour du lot A).
describe('le premier dessin : l’écran vide, sans mot, puis la phrase', () => {
  /** Chaque dessin : son nom, ses mots hors onglets, s'il est marqué occupé, s'il porte la phrase. */
  const filmerMots = (p: PageOuverte) => p.page.evaluate(`(() => { const vus = globalThis.__mots = [];
    const noter = () => { const e = document.querySelector('section.ecran'); if (e === null) return;
      const copie = e.cloneNode(true); copie.querySelectorAll('.tabbar, .bandeau-reseau, .cache-a-l-oeil').forEach((x) => x.remove());
      const x = { ecran: e.dataset.ecran, mots: copie.textContent.replace(/\\s+/g, ' ').trim().slice(0, 80), occupe: e.querySelector('[aria-busy="true"]') !== null,
        arret: e.querySelector('[data-ligne="defi_arrete"]') !== null };
      const d = vus[vus.length - 1]; if (d === undefined || JSON.stringify(d) !== JSON.stringify(x)) vus.push(x); };
    new MutationObserver(noter).observe(document.getElementById('application'), { childList: true, subtree: true }); })()`);
  type Vu = { ecran: string; mots: string; occupe: boolean; arret: boolean };
  /** Les dessins d'après l'écran du geste ; chacun vide et occupé, ou portant la phrase ; le dernier, Répondre avec elle ;
   *  la main de VoiceOver sur son titre. */
  async function verifierLesDessins(p: PageOuverte, depart: string) {
    const vus = await p.page.evaluate('globalThis.__mots') as Vu[];
    const suite = vus.slice(vus.findIndex((x) => x.ecran !== depart));
    assert.ok(suite.length > 0 && suite[0] !== undefined, JSON.stringify(vus));
    const mauvais = suite.filter((x) => !x.arret && !(x.mots === '' && x.occupe));
    assert.deepEqual(mauvais, [], `seuls l’écran vide et la phrase : ${JSON.stringify(suite, null, 1)}`);
    assert.ok(suite.some((x) => x.ecran === 'aujourdhui' && x.mots === '' && x.occupe), `l’écran vide d’Aujourd’hui : ${JSON.stringify(suite)}`);
    assert.deepEqual(suite[suite.length - 1], { ...suite[suite.length - 1], ecran: 'repondre', arret: true });
    const main = await p.page.evaluate(`(() => { const a = document.activeElement; const h = document.querySelector('section.ecran h1, section.ecran h2');
      return { surLeTitre: a !== null && a === h, titre: h === null ? null : h.textContent }; })()`) as { surLeTitre: boolean; titre: string | null };
    assert.ok(main.surLeTitre, `VoiceOver sur le titre de Répondre (« ${main.titre} ») : ${await p.page.evaluate('document.activeElement?.outerHTML?.slice(0, 80)')}`);
  }

  test('« Continuer » du bilan, l’ouverture de Rejoindre refusée', async () => {
    const srv = serveur();
    const p = await ouvrirEtCommencer(srv);
    try {
      await jusquAuBilan(p);
      await filmerMots(p);
      srv.arreter();
      await puisAujourdhui(p, srv, () => continuerDuBilan(p), 'repondre');
      await verifierLesDessins(p, 'entree_bilan');
    } finally {
      await p.fermer();
    }
  });

  test('« Rejoindre » refusé', async () => {
    const srv = serveur();
    const p = await ouvrirEtCommencer(srv);
    try {
      await jusquAuBilan(p);
      await continuerDuBilan(p);
      await attendreEcranCharge(p.page, 'rejoindre');
      await auRepos(srv);
      await filmerMots(p);
      srv.arreter();
      await puisAujourdhui(p, srv, () => p.page.getByRole('button', { name: 'Rejoindre', exact: true }).click(), 'repondre');
      await verifierLesDessins(p, 'rejoindre');
    } finally {
      await p.fermer();
    }
  });

  test('le lien retouché après l’arrêt', async () => {
    const srv = serveur();
    const p = await arreteEtVu(srv);
    try {
      await filmerMots(p);
      await puisAujourdhui(p, srv, () => toucherLeLien(p), 'repondre');
      await verifierLesDessins(p, 'repondre');
    } finally {
      await p.fermer();
    }
  });

  // Sans réseau à l'arrêt : l'écran de panne du lot A, la phrase du système (cachée à l'œil sous le bandeau du réseau,
  // qui la dit déjà) et « Réessayer » ; la phrase du défi arrêté attend le retour du réseau. Avant l'intégration 3,
  // l'écran vide restait, sans mot ni bouton : c'était la limite dite au porteur, elle change (revue de code du septième
  // tour du lot A, « L'écran vide, comparé à celui du lot 7 écrans »).
  test('sans réseau à l’arrêt : l’écran de panne, avec le bandeau du réseau et « Réessayer » ; au retour du réseau, la phrase', async () => {
    const srv = serveur();
    const p = await ouvrirEtCommencer(srv);
    try {
      await jusquAuBilan(p);
      await filmerMots(p);
      srv.arreter();
      srv.couperAujourdhui(true);
      srv.couperLEtat(true);
      const n = srv.nombre('GET /api/etat');
      await continuerDuBilan(p);
      while (srv.nombre('GET /api/etat') <= n) await pause(20);
      await auRepos(srv);
      await p.page.waitForTimeout(500);
      const vu = await p.page.evaluate(`(() => { const e = document.querySelector('section.ecran'); const h = e.querySelector('h1');
        return { ecran: e.dataset.ecran, occupe: e.querySelector('[aria-busy="true"]') !== null, bandeau: e.querySelector('.bandeau-reseau') !== null,
          titre: h === null ? null : h.textContent, titreCache: h !== null && h.classList.contains('cache-a-l-oeil'),
          mots: (() => { const c = e.cloneNode(true); c.querySelectorAll('.tabbar, .bandeau-reseau, .cache-a-l-oeil').forEach((x) => x.remove()); return c.textContent.trim(); })() }; })()`);
      assert.deepEqual(vu, { ecran: 'aujourdhui', occupe: false, bandeau: true, titre: 'Elenchos ne répond pas. Réessaie dans un moment.', titreCache: true,
        mots: 'Réessayer' });
      srv.couperAujourdhui(false);
      srv.couperLEtat(false);
      await puisAujourdhui(p, srv, async () => { await p.page.evaluate("window.dispatchEvent(new Event('online'))"); await premierPlan(p); }, 'repondre');
      assert.deepEqual(await laLigne(p), { arret: ARRETE, defi: null });
    } finally {
      await p.fermer();
    }
  });

  test('« lien échu » au premier texte', async () => {
    const srv = serveur();
    const p = await auPremierTexte(srv, () => srv.arreter());
    try {
      await filmerMots(p);
      await puisAujourdhui(p, srv, () => p.page.getByRole('button', { name: 'Voir sa réponse' }).click(), 'repondre');
      await verifierLesDessins(p, 'entree_pari');
    } finally {
      await p.fermer();
    }
  });
});

// UX, defi-arrete-lien-cinq-questions-ux.md, question 2 : au premier texte, « lien échu » pour le lien suivi d'un compte
// est un arrêt comme les autres ; N13 reste au lien d'un joueur provisoire (entree.test.ts).
describe('le lien suivi, échu ou déjà servi au premier texte', () => {
  test('« lien échu » : la phrase sur Aujourd’hui dès son premier dessin, jamais N13 ; le lien retouché, la phrase de nouveau', async () => {
    const srv = serveur();
    const p = await auPremierTexte(srv, () => srv.arreter());
    try {
      await puisAujourdhui(p, srv, () => p.page.getByRole('button', { name: 'Voir sa réponse' }).click(), 'repondre');
      assert.deepEqual(await laLigne(p), { arret: ARRETE, defi: null });
      let d = await dessins(p);
      assert.deepEqual(d.filter((x) => x.ecran === 'lien_mort'), [], `jamais N13 : ${JSON.stringify(d)}`);
      jamaisLIllisible(d);
      assert.ok(placesDeLaPhrase(d).every((x) => x.arret), JSON.stringify(d));
      await p.page.locator('[data-ligne="defi_arrete"]').click();
      await filmer(p);
      await puisAujourdhui(p, srv, () => toucherLeLien(p), 'repondre');
      assert.deepEqual(await laLigne(p), { arret: ARRETE, defi: null });
      d = await dessins(p);
      jamaisLIllisible(d);
    } finally {
      await p.fermer();
    }
  });

  test('« déjà servi » : 5.14, une fin dite ; « Continuer », Aujourd’hui sans phrase', async () => {
    const srv = serveur({ servi: true });
    const p = await auPremierTexte(srv);
    try {
      await p.page.getByRole('button', { name: 'Voir sa réponse' }).click();
      await attendreEcranCharge(p.page, 'lien_servi');
      await filmer(p);
      await puisAujourdhui(p, srv, () => p.page.getByRole('button', { name: 'Continuer' }).click(), 'repondre');
      await verifierLeSilence(p, srv);
    } finally {
      await p.fermer();
    }
  });
});

// UX, deja-membre-premier-dessin-ux.md, question 1 (revue de la phase 6, constat 3) : le serveur répond « déjà membre »
// à celui qui est entré par ce lien (migration 0009 : avant « déjà servi »). Un seul texte, vrai dans chaque cas ; pour
// le lien suivi, le défi se conclut comme rejoint : pas de phrase, ni maintenant, ni au lien retouché.
describe('« déjà membre » : le lien qui l’a fait entrer', () => {
  const DEJA = 'Ce lien mène à un cercle où tu joues déjà. L’ouvrir ne change rien.';
  async function dejaMembre(p: PageOuverte) {
    await attendreEcranCharge(p.page, 'lien_deja_membre');
    const tout = (await p.page.locator('section.ecran').innerText()).replace(/[\u00a0\u202f]/g, ' ').replace(/\s+/g, ' ');
    assert.ok(tout.includes('Tu es déjà dans Chez Thomas') && tout.includes(DEJA), tout);
  }

  test('entré ici par « Rejoindre », puis le lien retouché : « Tu es déjà dans Chez Thomas », le nouveau texte ; l’invitant parti, retouché, sans phrase', async () => {
    const srv = serveur();
    const p = await ouvrirEtCommencer(srv);
    try {
      await jusquAuBilan(p);
      await continuerDuBilan(p);
      await attendreEcranCharge(p.page, 'rejoindre');
      await puisAujourdhui(p, srv, () => p.page.getByRole('button', { name: 'Rejoindre', exact: true }).click(), 'repondre');
      await toucherLeLien(p);
      await dejaMembre(p);
      await filmer(p);
      await puisAujourdhui(p, srv, () => p.page.getByRole('button', { name: 'Continuer' }).click(), 'repondre');
      await verifierLeSilence(p, srv);
      srv.arreter();
      await filmer(p);
      await puisAujourdhui(p, srv, () => toucherLeLien(p), 'repondre');
      await verifierLeSilence(p, srv);
    } finally {
      await p.fermer();
    }
  });

  for (const figer of [false, true]) {
    test(`entré sur un autre appareil pendant le défi, puis « Texte suivant » ici : le nouveau texte ; sans phrase, ni ensuite, ni au lien retouché, l’invitant parti${figer ? ' ; le relevé des cercles figé : la règle seule' : ''}`, async () => {
      const srv = serveur({ figer });
      const p = await ouvrirEtCommencer(srv);
      try {
        srv.ailleurs();
        await p.page.getByRole('button', { name: 'Texte suivant' }).click();
        await dejaMembre(p);
        await filmer(p);
        await puisAujourdhui(p, srv, () => p.page.getByRole('button', { name: 'Continuer' }).click(), 'repondre');
        await verifierLeSilence(p, srv);
        srv.arreter();
        await filmer(p);
        await puisAujourdhui(p, srv, () => toucherLeLien(p), 'repondre');
        await verifierLeSilence(p, srv);
      } finally {
        await p.fermer();
      }
    });
  }
});

// Revue de la phase 7, remarque 6 : la seconde branche de `lienDejaRejoint` (ecrans/compte.js). Un lien déjà conclu, sa
// phrase dite, que le serveur dit ensuite « déjà membre ». Le cas réel : le faux positif entre deux lectures (les limites
// de la phase 6). Léa entre chez Thomas sur un autre appareil, et aucun relevé des cercles ne le voit (ici, figé) :
// l'arrêt qui suit dit la phrase, à tort. Le lien retouché : « Tu es déjà dans Chez Thomas ». Ce lien se conclut alors
// comme rejoint : l'invitant parti, le lien retouché ne redit pas la phrase.
describe('« déjà membre » pour un lien déjà conclu', () => {
  test('la phrase dite à tort, puis « déjà membre » : le lien se conclut comme rejoint ; l’invitant parti, le lien retouché, sans phrase', async () => {
    const srv = serveur({ figer: true });
    const p = await ouvrirEtCommencer(srv);
    try {
      await jusquAuBilan(p);
      await continuerDuBilan(p);
      await attendreEcranCharge(p.page, 'rejoindre');
      await auRepos(srv);
      srv.ailleurs();
      await puisAujourdhui(p, srv, () => p.page.getByRole('button', { name: 'Rejoindre', exact: true }).click(), 'repondre');
      assert.deepEqual(await laLigne(p), { arret: ARRETE, defi: null }, 'le faux positif');
      await toucherLeLien(p);
      await attendreEcranCharge(p.page, 'lien_deja_membre');
      assert.ok((await p.page.locator('section.ecran').innerText()).includes('Tu es déjà dans Chez Thomas'));
      await puisAujourdhui(p, srv, () => p.page.getByRole('button', { name: 'Continuer' }).click(), 'repondre');
      assert.deepEqual(await laLigne(p), { arret: null, defi: null });
      srv.arreter();
      await filmer(p);
      await puisAujourdhui(p, srv, () => toucherLeLien(p), 'repondre');
      await verifierLeSilence(p, srv);
    } finally {
      await p.fermer();
    }
  });
});

describe('les cercles de départ, relevés à l’ouverture du défi, puis au chargement de Rejoindre', () => {
  test('un autre cercle rejoint ailleurs avant Rejoindre : le relevé de Rejoindre le compte ; l’arrêt, la phrase', async () => {
    const srv = serveur();
    const p = await ouvrirEtCommencer(srv);
    try {
      await jusquAuBilan(p);
      srv.autreCercle();
      await continuerDuBilan(p);
      await attendreEcranCharge(p.page, 'rejoindre');
      await auRepos(srv);
      await puisAujourdhui(p, srv, async () => { srv.arreter(); await p.page.getByRole('button', { name: 'Rejoindre', exact: true }).click(); }, 'repondre');
      assert.deepEqual(await laLigne(p), { arret: ARRETE, defi: null });
    } finally {
      await p.fermer();
    }
  });
});

describe('pas de phrase : la fin connue, ou inconnue (UX, tests 3 à 6)', () => {
  /** Jusqu'à Rejoindre chargé (ses cercles relevés). */
  async function versRejoindre(p: PageOuverte, srv: Serveur) {
    await jusquAuBilan(p);
    await continuerDuBilan(p);
    await attendreEcranCharge(p.page, 'rejoindre');
    await auRepos(srv);
  }

  test('rejoint sur un autre appareil avant « Rejoindre » : le cercle de Thomas, nouveau dans le relevé (test 3)', async () => {
    const srv = serveur();
    const p = await ouvrirEtCommencer(srv);
    try {
      await versRejoindre(p, srv);
      srv.ailleurs();
      await filmer(p);
      await puisAujourdhui(p, srv, () => p.page.getByRole('button', { name: 'Rejoindre', exact: true }).click(), 'repondre');
      await verifierLeSilence(p, srv);
    } finally {
      await p.fermer();
    }
  });

  test('rejoint ici, l’état d’avant portant encore le défi : ni la ligne du défi, ni la phrase', async () => {
    const srv = serveur();
    const p = await ouvrirEtCommencer(srv);
    try {
      await versRejoindre(p, srv);
      await filmer(p);
      await puisAujourdhui(p, srv, () => p.page.getByRole('button', { name: 'Rejoindre', exact: true }).click(), 'repondre');
      await verifierLeSilence(p, srv);
    } finally {
      await p.fermer();
    }
  });

  // Revue de la phase 6, constat 1 : l'application revient au premier plan pendant « Rejoindre » ; l'état demandé alors
  // porte encore le défi, et arrive après la réponse de « Rejoindre », avant ou après l'état demandé ensuite. Il est
  // demandé avant la fin conclue : il ne remontre pas le défi (`defiAffiche`), et l'état suivant ne dit rien.
  for (const ordre of ['avant', 'apres'] as const) {
    test(`rejoint ici, un état demandé pendant « Rejoindre » arrivé après sa réponse (${ordre === 'avant' ? 'avant' : 'après'} l’état suivant) : ni la ligne du défi, ni la phrase`, async () => {
      const srv = serveur();
      const p = await ouvrirEtCommencer(srv);
      try {
        await versRejoindre(p, srv);
        await filmer(p);
        srv.retenir(ordre);
        const n = srv.nombre('GET /api/etat');
        await p.page.getByRole('button', { name: 'Rejoindre', exact: true }).click();
        while (!srv.rejoindreEnvoye()) await pause(10);
        await premierPlan(p);
        while (srv.nombre('GET /api/etat') < n + 2) await pause(20);
        await auRepos(srv);
        await attendreEcranCharge(p.page, 'repondre');
        await verifierLeSilence(p, srv);
      } finally {
        await p.fermer();
      }
    });
  }

  // Revue de la phase 7, constat 2 : de même pour un compte sans cercle. L'état demandé pendant « Rejoindre », arrivé en
  // dernier, ramenait 5.1 (« Nomme ton cercle ») et l'y laissait, au joueur à peine entré. Demandé avant l'état déjà
  // rangé, il n'en change rien (app.js, `actualiser`) : Aujourd'hui reste.
  test('un compte sans cercle, rejoint ici ; l’état demandé pendant « Rejoindre » arrivé en dernier : Aujourd’hui reste, rien après lui', async () => {
    const srv = serveur({ cercles: 'aucun' });
    const p = await ouvrirPage({ taille: 'iphoneSE', ecran: { width: 375, height: 667 }, pont: { jeton: COMPTE, adresseAuLancement: `${ADRESSE}/invitation#lien=${JETON}` }, api: srv.repondre });
    try {
      await repondreAuTexte(p);
      await jusquAuBilan(p);
      await continuerDuBilan(p);
      await attendreEcranCharge(p.page, 'rejoindre');
      await auRepos(srv);
      await filmer(p);
      srv.retenir('apres');
      const n = srv.nombre('GET /api/etat');
      await p.page.getByRole('button', { name: 'Rejoindre', exact: true }).click();
      while (!srv.rejoindreEnvoye()) await pause(10);
      await premierPlan(p);
      while (srv.nombre('GET /api/etat') < n + 2) await pause(20);
      await auRepos(srv);
      const d = await dessins(p);
      assert.equal(await p.page.locator('section.ecran').getAttribute('data-ecran'), 'repondre', `l’écran, après le dernier état : ${JSON.stringify(d)}`);
      const premier = d.findIndex((x) => x.ecran === 'repondre');
      assert.deepEqual(d.slice(premier).filter((x) => x.ecran !== 'repondre'), [], `rien après Répondre : ${JSON.stringify(d)}`);
      await attendreEcranCharge(p.page, 'repondre');
      await verifierLeSilence(p, srv);
    } finally {
      await p.fermer();
    }
  });

  // Revue de la phase 6, remarque 5 : un refus passager de l'ouverture de Rejoindre n'est pas un arrêt. Le défi reste en
  // cours ; rejoint ensuite, puis l'invitant parti, le lien retouché ne dit pas la phrase. Le relevé des cercles figé, pour
  // essayer la règle seule (revue de la phase 7, constat 4) : sinon, le relevé du lien retouché voit le cercle rejoint et
  // tait la phrase, même quand ce refus est compté comme un arrêt.
  test('l’ouverture de Rejoindre refusée pour « trop de demandes » : le défi reste en cours ; rejoint ensuite, l’invitant parti, le lien retouché sans phrase ; le relevé des cercles figé', async () => {
    const srv = serveur({ ouvertureTrop: true, figer: true });
    const p = await ouvrirEtCommencer(srv);
    try {
      await jusquAuBilan(p);
      await filmer(p);
      await puisAujourdhui(p, srv, () => continuerDuBilan(p), 'repondre');
      assert.deepEqual(await laLigne(p), { arret: null, defi: 'Défi de Thomas à finir ›' });
      await p.page.getByRole('button', { name: 'Finir le défi de Thomas' }).click();
      await attendreEcranCharge(p.page, 'entree_bilan');
      await continuerDuBilan(p);
      await attendreEcranCharge(p.page, 'rejoindre');
      await puisAujourdhui(p, srv, () => p.page.getByRole('button', { name: 'Rejoindre', exact: true }).click(), 'repondre');
      assert.deepEqual(await laLigne(p), { arret: null, defi: null });
      srv.arreter();
      await puisAujourdhui(p, srv, () => toucherLeLien(p), 'repondre');
      assert.deepEqual(await laLigne(p), { arret: null, defi: null });
      const d = await dessins(p);
      assert.deepEqual(d.filter((x) => x.arret || x.ecran === 'lien_illisible'), [], JSON.stringify(d));
      assert.deepEqual(p.erreurs, []);
    } finally {
      await p.fermer();
    }
  });

  for (const figer of [false, true]) {
    test(`la réponse de « Rejoindre » perdue, puis un second toucher refusé (test 4)${figer ? ', le relevé des cercles figé : la règle de la réponse perdue, seule' : ''}`, async () => {
      const srv = serveur({ rejoindre: 'perdue', figer });
      const p = await ouvrirEtCommencer(srv);
      try {
        await versRejoindre(p, srv);
        await p.page.getByRole('button', { name: 'Rejoindre', exact: true }).click();
        await p.page.getByText('Pas encore envoyé', { exact: false }).waitFor();
        await filmer(p);
        await puisAujourdhui(p, srv, () => p.page.getByRole('button', { name: 'Rejoindre', exact: true }).click(), 'repondre');
        await verifierLeSilence(p, srv);
      } finally {
        await p.fermer();
      }
    });
  }

  test('« Ce lien ne marche plus » de Rejoindre, puis « Continuer » (test 5)', async () => {
    const srv = serveur({ rejoindre: 'expire' });
    const p = await ouvrirEtCommencer(srv);
    try {
      await versRejoindre(p, srv);
      await p.page.getByRole('button', { name: 'Rejoindre', exact: true }).click();
      await attendreEcranCharge(p.page, 'rejoindre_expire');
      await filmer(p);
      await puisAujourdhui(p, srv, () => p.page.getByRole('button', { name: 'Continuer' }).click(), 'repondre');
      await verifierLeSilence(p, srv);
      // La fin dite par un écran : le lien retouché, que le serveur ne connaît plus, dit la phrase (UX,
      // defi-arrete-lien-cinq-questions-ux.md, 3 a).
      await puisAujourdhui(p, srv, () => toucherLeLien(p), 'repondre');
      assert.deepEqual(await laLigne(p), { arret: ARRETE, defi: null });
      jamaisLIllisible(await dessins(p));
    } finally {
      await p.fermer();
    }
  });

  for (const [nom, o] of [['le relevé de l’arrêt coupé', {}], ['aucun relevé, de l’ouverture à l’arrêt', { cercles: 'coupe' }]] as const) {
    test(`${nom} : Aujourd’hui sans phrase, et rien ne tourne en boucle (test 6)`, async () => {
      const srv = serveur(o);
      const p = await ouvrirEtCommencer(srv);
      try {
        await versRejoindre(p, srv);
        srv.couper();
        srv.arreter();
        await filmer(p);
        await puisAujourdhui(p, srv, () => p.page.getByRole('button', { name: 'Rejoindre', exact: true }).click(), 'repondre');
        const avant = srv.recus.length;
        await p.page.waitForTimeout(1500);
        assert.equal(srv.recus.length, avant, `rien ne part de lui-même : ${srv.recus.slice(avant).map((x) => x.route).join(', ')}`);
        await verifierLeSilence(p, srv);
      } finally {
        await p.fermer();
      }
    });
  }

});

// UX, defi-arrete-lien-cinq-questions-ux.md, question 1 : un compte sans cercle, l'arrêt mène à 5.1 ; la phrase y a sa
// place, sous le titre, une fois.
describe('un compte sans cercle : la phrase sur 5.1', () => {
  /** 5.1 : la phrase sous le titre, en paragraphe, et ce qui la suit. */
  const sous = (p: PageOuverte) => p.page.evaluate(`(() => {
    const c = document.querySelector('section.ecran .corps');
    const h1 = c.querySelector('h1');
    const suivant = h1 === null ? null : h1.nextElementSibling;
    return { apres: suivant === null ? null : (suivant.dataset.ligne ?? suivant.textContent), forme: suivant === null ? null : suivant.tagName + '.' + suivant.className,
      quitter: c.textContent.includes('Tu n’es plus dans aucun cercle') };
  })()`) as Promise<{ apres: string | null; forme: string | null; quitter: boolean }>;
  /** Le lien de Thomas au lancement, un compte sans cercle ; l'arrêt au « Continuer » du bilan : 5.1. */
  async function arreteSur51(srv: Serveur) {
    const p = await ouvrirPage({ taille: 'iphoneSE', ecran: { width: 375, height: 667 }, pont: { jeton: COMPTE, adresseAuLancement: `${ADRESSE}/invitation#lien=${JETON}` }, api: srv.repondre });
    await repondreAuTexte(p);
    await jusquAuBilan(p);
    await filmer(p);
    srv.arreter();
    await continuerDuBilan(p);
    await attendreEcranCharge(p.page, 'nommer_cercle');
    await auRepos(srv);
    return p;
  }

  test('l’arrêt mène à 5.1 : la phrase sous le titre, dès son premier dessin ; elle reste pendant la frappe, part au dessin suivant ; le cercle créé, Répondre sans elle', async () => {
    const srv = serveur({ cercles: 'aucun' });
    const p = await arreteSur51(srv);
    try {
      const d = await dessins(p);
      jamaisLIllisible(d);
      assert.deepEqual(d.filter((x) => x.ecran === 'nommer_cercle').map((x) => x.arret), d.filter((x) => x.ecran === 'nommer_cercle').map(() => true), `dès le premier dessin de 5.1 : ${JSON.stringify(d)}`);
      assert.deepEqual(await sous(p), { apres: 'defi_arrete', forme: 'P.p', quitter: false });
      await p.page.getByRole('textbox', { name: 'Nom du cercle' }).click();
      await p.page.getByRole('textbox', { name: 'Nom du cercle' }).fill('Les cousins');
      assert.equal((await sous(p)).apres, 'defi_arrete', 'pendant la frappe');
      const n = srv.nombre('GET /api/etat');
      await premierPlan(p);
      while (srv.nombre('GET /api/etat') === n) await pause(20);
      await auRepos(srv);
      await attendreEcranCharge(p.page, 'nommer_cercle');
      assert.notEqual((await sous(p)).apres, 'defi_arrete', 'partie au dessin suivant');
      assert.equal(await p.page.getByRole('textbox', { name: 'Nom du cercle' }).inputValue(), 'Les cousins', 'la saisie gardée');
      srv.creerUnCercle();
      await puisAujourdhui(p, srv, () => premierPlan(p), 'repondre');
      assert.deepEqual(await laLigne(p), { arret: null, defi: null });
      assert.equal(await prendre(p), null);
    } finally {
      await p.fermer();
    }
  });

  test('vue sur 5.1 sans geste, puis le cercle créé ailleurs : rien n’est gardé pour Répondre', async () => {
    const srv = serveur({ cercles: 'aucun' });
    const p = await arreteSur51(srv);
    try {
      assert.equal((await sous(p)).apres, 'defi_arrete');
      srv.creerUnCercle();
      await puisAujourdhui(p, srv, () => premierPlan(p), 'repondre');
      assert.deepEqual(await laLigne(p), { arret: null, defi: null });
      assert.equal(await prendre(p), null);
    } finally {
      await p.fermer();
    }
  });

  test('le lien retouché : 5.1 avec la phrase, à chaque fois', async () => {
    const srv = serveur({ cercles: 'aucun' });
    const p = await arreteSur51(srv);
    try {
      for (let fois = 0; fois < 2; fois++) {
        await p.page.getByRole('textbox', { name: 'Nom du cercle' }).click();
        await filmer(p);
        await toucherLeLien(p);
        await auRepos(srv);
        await attendreEcranCharge(p.page, 'nommer_cercle');
        await auRepos(srv);
        assert.equal((await sous(p)).apres, 'defi_arrete');
        const d = await dessins(p);
        jamaisLIllisible(d);
        assert.ok(d.filter((x) => x.ecran === 'nommer_cercle').every((x) => x.arret), JSON.stringify(d));
      }
    } finally {
      await p.fermer();
    }
  });

  test('a quitté tous ses cercles : la phrase du défi d’abord, pour cet affichage ; « Tu n’es plus dans aucun cercle… » revient au dessin suivant', async () => {
    const srv = serveur({ cercles: 'aucun', apresQuitter: true });
    const p = await arreteSur51(srv);
    try {
      assert.deepEqual(await sous(p), { apres: 'defi_arrete', forme: 'P.p', quitter: false });
      await p.page.getByRole('textbox', { name: 'Nom du cercle' }).click();
      const n = srv.nombre('GET /api/etat');
      await premierPlan(p);
      while (srv.nombre('GET /api/etat') === n) await pause(20);
      await auRepos(srv);
      await attendreEcranCharge(p.page, 'nommer_cercle');
      const apres = await sous(p);
      assert.deepEqual([apres.apres === 'defi_arrete', apres.quitter], [false, true]);
    } finally {
      await p.fermer();
    }
  });

  // Mesuré à 375 × 667 (barre d'état de 20 px), 360 × 640 et 360 × 780, clavier fermé puis ouvert (simulé par une
  // fenêtre moins haute de 260 px, comme droits-sans-cercle.test.ts) : rien ne défile (D-112), le champ et le bouton
  // restent au-dessus du clavier (D-117 4 a).
  for (const [largeur, hauteur, zoneHaut] of [[375, 667, 20], [360, 640, 0], [360, 780, 0]] as const) for (const apresQuitter of [false, true]) {
    test(`mesuré à ${largeur} × ${hauteur}${apresQuitter ? ', après « Quitter »' : ''} : tout tient, clavier fermé puis ouvert`, async () => {
      const srv = serveur({ cercles: 'aucun', apresQuitter });
      const p = await ouvrirPage({ taille: largeur === 375 ? 'iphoneSE' : 'iphone15', ecran: { width: largeur, height: hauteur }, pont: { jeton: COMPTE, adresseAuLancement: `${ADRESSE}/invitation#lien=${JETON}` }, api: srv.repondre });
      try {
        if (zoneHaut > 0) {
          const cdp = await p.contexte.newCDPSession(p.page);
          await cdp.send('Emulation.setSafeAreaInsetsOverride' as never, { insets: { top: zoneHaut, bottom: 0 } } as never);
        }
        await repondreAuTexte(p);
        await jusquAuBilan(p);
        srv.arreter();
        await continuerDuBilan(p);
        await attendreEcranCharge(p.page, 'nommer_cercle');
        await auRepos(srv);
        assert.equal((await sous(p)).apres, 'defi_arrete');
        assert.deepEqual(await verifierEcran(p.page), []);
        const { contenu, visible } = await p.page.evaluate(`document.fonts.ready.then(() => {
          const c = document.querySelector('section.ecran > .corps');
          const visible = c.clientHeight;
          c.style.flex = 'none';
          const contenu = c.getBoundingClientRect().height;
          c.style.flex = '';
          return { contenu, visible };
        })`) as { contenu: number; visible: number };
        const champ = p.page.getByRole('textbox', { name: 'Nom du cercle' });
        await champ.click();
        await p.page.setViewportSize({ width: largeur, height: hauteur - 260 });
        await champ.scrollIntoViewIfNeeded();
        const boites = [];
        for (const e of [champ, p.page.getByRole('button', { name: 'Créer le cercle' })]) boites.push(await e.boundingBox());
        console.log(`MESURE 5.1 ${largeur} × ${hauteur}${apresQuitter ? ' après Quitter' : ''} : contenu ${Math.round(contenu)} px, visible ${visible} px, budget ${visible - 24} px ; clavier ouvert (${hauteur - 260} px) : champ ${boites.map((r) => r === null ? '?' : `${Math.round(r.y)}–${Math.round(r.y + r.height)}`).join(', bouton ')}`);
        assert.ok(contenu <= visible - 24 + 1, `${Math.round(contenu)} px de contenu pour ${visible} px visibles`);
        for (const r of boites) assert.ok(r !== null && r.y >= 0 && r.y + r.height <= hauteur - 260, JSON.stringify(r));
        assert.equal((await sous(p)).apres, 'defi_arrete', 'la phrase, encore là pendant la frappe');
      } finally {
        await p.fermer();
      }
    });
  }

  test('contre-épreuve : un cercle créé ailleurs avant l’arrêt, le relevé le compte : Aujourd’hui sans phrase', async () => {
    const srv = serveur({ cercles: 'aucun' });
    const p = await ouvrirPage({ taille: 'iphoneSE', ecran: { width: 375, height: 667 }, pont: { jeton: COMPTE, adresseAuLancement: `${ADRESSE}/invitation#lien=${JETON}` }, api: srv.repondre });
    try {
      await repondreAuTexte(p);
      await jusquAuBilan(p);
      srv.creerUnCercle();
      await filmer(p);
      srv.arreter();
      await puisAujourdhui(p, srv, () => continuerDuBilan(p), 'repondre');
      await verifierLeSilence(p, srv);
    } finally {
      await p.fermer();
    }
  });
});

describe('le même lien retouché après l’arrêt (UX, test 7)', () => {
  test('Aujourd’hui, avec la phrase, à chaque fois ; sur Deviner, passée à Deviner', async () => {
    const srv = serveur();
    const p = await arreteEtVu(srv);
    try {
      for (let fois = 0; fois < 2; fois++) {
        await filmer(p);
        await puisAujourdhui(p, srv, () => toucherLeLien(p), 'repondre');
        assert.deepEqual(await laLigne(p), { arret: ARRETE, defi: null });
        const d = await dessins(p);
        jamaisLIllisible(d);
        assert.ok(placesDeLaPhrase(d).every((x) => x.arret), JSON.stringify(d));
        await p.page.locator('[data-ligne="defi_arrete"]').click();
      }
      srv.etape(DEVINER);
      await puisAujourdhui(p, srv, () => toucherLeLien(p), 'deviner');
      assert.equal(await phraseSurDeviner(p), ARRETE);
      assert.equal(await prendre(p), null, 'Deviner l’a prise');
    } finally {
      await p.fermer();
    }
  });

  // UX, defi-arrete-lien-cinq-questions-ux.md, 3 b, et deja-membre-premier-dessin-ux.md, question 3 (revue de la
  // phase 6, remarque 10) : au lien retouché, les cercles se relèvent avant la phrase.
  test('une nouvelle invitation acceptée (« Rejoindre »), puis l’ancien lien retouché : Aujourd’hui, sans phrase', async () => {
    const srv = serveur();
    const p = await arreteEtVu(srv);
    try {
      srv.nouvelleInvitation();
      await toucherLeLien(p, NOUVEAU_LIEN);
      await repondreAuTexte(p);
      await jusquAuBilan(p);
      await continuerDuBilan(p);
      await attendreEcranCharge(p.page, 'rejoindre');
      await puisAujourdhui(p, srv, () => p.page.getByRole('button', { name: 'Rejoindre', exact: true }).click(), 'repondre');
      assert.deepEqual(await laLigne(p), { arret: null, defi: null });
      await filmer(p);
      await puisAujourdhui(p, srv, () => toucherLeLien(p), 'repondre');
      assert.deepEqual(await laLigne(p), { arret: null, defi: null });
      const d = await dessins(p);
      jamaisLIllisible(d);
      assert.deepEqual(d.filter((x) => x.arret), [], JSON.stringify(d));
      assert.equal(await prendre(p), null);
    } finally {
      await p.fermer();
    }
  });

  // Le serveur répond « un défi à la fois » avant de lire l'ancien lien (routes/entree.ts). Pour un compte, l'application
  // revient sur Aujourd'hui, qui montre la ligne du défi en cours ; le bandeau « Un défi à la fois » n'est que sur les
  // écrans du défi, ceux d'un joueur provisoire (ecrans/entree.js, `ouvrirLeLien`).
  test('une nouvelle invitation en cours, puis l’ancien lien retouché : Aujourd’hui avec la ligne du défi en cours, sans phrase', async () => {
    const srv = serveur();
    const p = await arreteEtVu(srv);
    try {
      srv.nouvelleInvitation();
      await toucherLeLien(p, NOUVEAU_LIEN);
      await repondreAuTexte(p);
      await filmer(p);
      await puisAujourdhui(p, srv, () => toucherLeLien(p), 'repondre');
      assert.deepEqual(await laLigne(p), { arret: null, defi: 'Défi de Paul à finir ›' });
      const d = await dessins(p);
      assert.deepEqual(d.filter((x) => x.arret || x.ecran === 'lien_illisible'), [], JSON.stringify(d));
      assert.equal(await prendre(p), null);
    } finally {
      await p.fermer();
    }
  });

  test('le relevé des cercles coupé au lien retouché : Aujourd’hui, sans phrase', async () => {
    const srv = serveur();
    const p = await arreteEtVu(srv);
    try {
      srv.couper();
      await filmer(p);
      await puisAujourdhui(p, srv, () => toucherLeLien(p), 'repondre');
      assert.deepEqual(await laLigne(p), { arret: null, defi: null });
      const d = await dessins(p);
      jamaisLIllisible(d);
      assert.deepEqual(d.filter((x) => x.arret), [], JSON.stringify(d));
    } finally {
      await p.fermer();
    }
  });

  test('contre-épreuve : sur le 5.1 de « Créer », le lien retouché ; la phrase n’y est jamais, elle attend Répondre', async () => {
    const srv = serveur();
    const p = await arreteEtVu(srv);
    try {
      await p.page.getByRole('button', { name: 'Moi', exact: true }).click();
      await attendreEcran(p.page, 'moi');
      await p.page.getByRole('button', { name: /^Réglages/ }).click();
      await attendreEcranCharge(p.page, 'reglages');
      await p.page.getByRole('button', { name: 'Créer un cercle' }).click();
      await attendreEcranCharge(p.page, 'nommer_cercle');
      await filmer(p);
      await toucherLeLien(p);
      await auRepos(srv);
      await p.page.waitForTimeout(300);
      await auRepos(srv);
      const d = await dessins(p);
      assert.ok(d.some((x) => x.ecran === 'nommer_cercle'), `le 5.1 de « Créer » redessiné : ${JSON.stringify(d)}`);
      assert.deepEqual(d.filter((x) => x.arret), [], JSON.stringify(d));
      await p.page.getByRole('button', { name: '← Réglages' }).click();
      await attendreEcranCharge(p.page, 'reglages');
      await puisAujourdhui(p, srv, () => p.page.getByRole('button', { name: /^Aujourd’hui/ }).click(), 'repondre');
      assert.deepEqual(await laLigne(p), { arret: ARRETE, defi: null });
    } finally {
      await p.fermer();
    }
  });

  test('contre-épreuve : un autre lien inconnu, l’écran « Ce lien ne marche pas »', async () => {
    const srv = serveur();
    const p = await arreteEtVu(srv);
    try {
      await toucherLeLien(p, AUTRE_LIEN);
      await attendreEcranCharge(p.page, 'lien_illisible');
    } finally {
      await p.fermer();
    }
  });

  test('contre-épreuve : « Me déconnecter », puis une autre personne ; ce lien, l’écran « Ce lien ne marche pas »', async () => {
    const srv = serveur();
    const p = await arreteEtVu(srv);
    try {
      await p.page.getByRole('button', { name: 'Moi', exact: true }).click();
      await attendreEcran(p.page, 'moi');
      await p.page.getByRole('button', { name: /^Réglages/ }).click();
      await attendreEcranCharge(p.page, 'reglages');
      await p.page.getByRole('button', { name: 'Me déconnecter' }).click();
      await attendreEcranCharge(p.page, 'reglages_deconnexion');
      await p.page.locator('section.ecran .bas').getByRole('button', { name: 'Me déconnecter' }).click();
      await attendreEcran(p.page, 'accueil');
      await p.page.getByRole('button', { name: 'J’ai déjà un compte' }).click();
      await attendreEcran(p.page, 'connexion');
      await p.page.getByRole('button', { name: 'Se connecter avec Apple' }).click();
      await attendreEcran(p.page, 'moi');
      assert.equal(await p.page.evaluate('globalThis.__fauxPont.trousseau()'), AUTRE_COMPTE);
      await toucherLeLien(p);
      await attendreEcranCharge(p.page, 'lien_illisible');
    } finally {
      await p.fermer();
    }
  });
});
